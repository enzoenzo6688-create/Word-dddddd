// 房間對戰後端（Vercel Serverless + Firebase Realtime Database）
// 環境變數：FIREBASE_DB_URL、FIREBASE_DB_SECRET（只放 Vercel，不要寫進程式碼）
const ROOM_TTL_MS = 2 * 60 * 60 * 1000;

function isValidCode(code) {
  return /^\d{6}$/.test(String(code || '').trim());
}

function getDbUrl(path) {
  const base = (process.env.FIREBASE_DB_URL || '').replace(/\/+$/, '');
  if (!base) throw new Error('Missing FIREBASE_DB_URL');
  const secret = (process.env.FIREBASE_DB_SECRET || '').trim();
  const auth = secret ? `?auth=${encodeURIComponent(secret)}` : '';
  return `${base}/rooms/${path}.json${auth}`;
}

async function dbReq(path, method = 'GET', body) {
  const res = await fetch(getDbUrl(path), {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`Firebase ${res.status}`);
  return res.json();
}

// 回傳給前端前移除正確答案，避免從 API 直接看答案
function sanitize(room) {
  if (!room) return room;
  const copy = JSON.parse(JSON.stringify(room));
  if (Array.isArray(copy.questions)) {
    copy.questions = copy.questions.map((q) => {
      const { correctId, ...rest } = q;
      return rest;
    });
  }
  return copy;
}

function cleanQuestions(questions) {
  if (!Array.isArray(questions)) return [];
  return questions.slice(0, 10).filter(
    (q) => q && q.word && q.correctId && Array.isArray(q.options) && q.options.length >= 2
  );
}

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const code = String(req.query.code || '').trim();
      if (!isValidCode(code)) return res.status(400).json({ error: '房號需為 6 位數字' });
      const room = await dbReq(code, 'GET');
      if (!room) return res.status(404).json({ error: '找不到房間' });
      if (room.expiresAt && Date.now() > room.expiresAt) {
        return res.status(410).json({ error: '房間已過期' });
      }
      return res.status(200).json(sanitize(room));
    }

    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    const { action, code, nickname, playerId, questions, selectedId, role } = req.body || {};
    const cleanName = String(nickname || '玩家').trim().slice(0, 12) || '玩家';

    if (action === 'create') {
      let newCode = '';
      for (let i = 0; i < 5; i++) {
        const candidate = String(Math.floor(100000 + Math.random() * 900000));
        const existing = await dbReq(candidate, 'GET');
        if (!existing || (existing.expiresAt && Date.now() > existing.expiresAt)) {
          newCode = candidate;
          break;
        }
      }
      if (!newCode) return res.status(503).json({ error: '房號產生失敗，請再試一次' });
      const now = Date.now();
      const payload = {
        code: newCode,
        status: 'waiting',
        createdAt: now,
        expiresAt: now + ROOM_TTL_MS,
        host: { id: playerId, name: cleanName, score: 0 },
        guest: null,
        roundIndex: 0,
        roundStartedAt: 0,
        roundWinner: null,
        hadWrongThisRound: false,
        locks: { host: 0, guest: 0 },
        questions: [],
      };
      await dbReq(newCode, 'PUT', payload);
      return res.status(200).json({ code: newCode, role: 'host', room: sanitize(payload) });
    }

    if (!isValidCode(code)) return res.status(400).json({ error: '房號需為 6 位數字' });
    const room = await dbReq(code, 'GET');
    if (!room) return res.status(404).json({ error: '找不到房間' });
    if (room.expiresAt && Date.now() > room.expiresAt) {
      return res.status(410).json({ error: '房間已過期' });
    }

    if (action === 'join') {
      if (room.host && room.host.id === playerId) {
        return res.status(200).json({ code, role: 'host', room: sanitize(room) });
      }
      if (room.guest && room.guest.id === playerId) {
        return res.status(200).json({ code, role: 'guest', room: sanitize(room) });
      }
      if (room.guest) return res.status(409).json({ error: '房間已滿（2 人）' });
      if (room.status !== 'waiting') return res.status(409).json({ error: '對戰已開始，無法加入' });
      const guest = { id: playerId, name: cleanName, score: 0 };
      await dbReq(`${code}/guest`, 'PUT', guest);
      room.guest = guest;
      return res.status(200).json({ code, role: 'guest', room: sanitize(room) });
    }

    if (action === 'leave') {
      if (room.guest && room.guest.id === playerId) {
        await dbReq(`${code}/guest`, 'DELETE');
        if (room.status === 'playing') await dbReq(`${code}/status`, 'PUT', 'finished');
      } else if (room.host && room.host.id === playerId) {
        await dbReq(`${code}/status`, 'PUT', 'closed');
      }
      return res.status(200).json({ ok: true });
    }

    if (action === 'start' || action === 'rematch') {
      if (!room.host || room.host.id !== playerId) {
        return res.status(403).json({ error: '只有房主可以開始對戰' });
      }
      if (!room.guest) return res.status(409).json({ error: '還沒有對手加入' });
      const safeQuestions = cleanQuestions(questions);
      if (!safeQuestions.length) return res.status(400).json({ error: '題目格式錯誤' });
      await dbReq(code, 'PATCH', {
        status: 'playing',
        roundIndex: 0,
        roundStartedAt: Date.now(),
        roundWinner: null,
        hadWrongThisRound: false,
        locks: { host: 0, guest: 0 },
        'host/score': 0,
        'guest/score': 0,
        questions: safeQuestions,
        expiresAt: Date.now() + ROOM_TTL_MS,
      });
      return res.status(200).json({ ok: true });
    }

    if (action === 'answer') {
      const activeRole = role === 'host' ? 'host' : 'guest';
      const player = room[activeRole];
      if (!player || player.id !== playerId) {
        return res.status(403).json({ error: '不是這個房間的玩家' });
      }
      const idx = room.roundIndex || 0;
      const q = (room.questions || [])[idx];
      if (room.status !== 'playing' || room.roundWinner || !q) {
        return res.status(200).json({ ignored: true });
      }
      const lockUntil = (room.locks && room.locks[activeRole]) || 0;
      if (Date.now() < lockUntil) {
        return res.status(423).json({ error: '鎖定中' });
      }
      if (selectedId === q.correctId) {
        const nextScore = (player.score || 0) + 100;
        await dbReq(code, 'PATCH', {
          roundWinner: player.name,
          [`${activeRole}/score`]: nextScore,
        });
        return res.status(200).json({ correct: true, winner: player.name, score: nextScore });
      }
      const nextScore = Math.max(0, (player.score || 0) - 50);
      const nextLock = Date.now() + 1500;
      await dbReq(code, 'PATCH', {
        hadWrongThisRound: true,
        [`${activeRole}/score`]: nextScore,
        [`locks/${activeRole}`]: nextLock,
      });
      return res.status(200).json({ correct: false, score: nextScore, lockedUntil: nextLock });
    }

    if (action === 'advance') {
      if (!room.host || room.host.id !== playerId) {
        return res.status(403).json({ error: '只有房主可以推進回合' });
      }
      if (room.status !== 'playing') return res.status(200).json({ ok: true, ignored: true });
      const nextIdx = (room.roundIndex || 0) + 1;
      const total = (room.questions || []).length;
      if (nextIdx >= total) {
        await dbReq(code, 'PATCH', { status: 'finished' });
      } else {
        await dbReq(code, 'PATCH', {
          roundIndex: nextIdx,
          roundStartedAt: Date.now(),
          roundWinner: null,
          hadWrongThisRound: false,
          locks: { host: 0, guest: 0 },
        });
      }
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ error: '未知操作' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
