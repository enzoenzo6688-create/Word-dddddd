'use strict';
/* 仲仲的單字挑戰 v5 — SRS + 四題型 + PWA + 房間對戰 */
const OLD_KEY = 'zhongzhong_vocab_challenge_clean_v1';
const KEY = 'zhongzhong_vocab_challenge_v5';
const PLAYER_KEY = 'zhongzhong_room_player_id_v1';
const INTERVALS = [1, 3, 7, 14, 30, 60]; // 熟練度 0..5 對應天數
const PRAISE = ['Kobe!','好強喔仲仲好愛🫶🏻','這麼強是不是學測要頂標？','不是吧～班排五實力這麼屌的','6767676767676767'];
const AVATARS = ['😎','🐷','🦊','🐰','🐼','🦁','🐸','🦄','🔥','⚡','👑','🍌'];
const BADGES = [{"id": "kiss_100", "category": "進度里程碑", "icon": "💋", "title": "仲仲的濕潤大飛吻一個啾咪", "condition": "學完 100 個單字"}, {"id": "whisper_streak", "category": "連勝與神速", "icon": "🔥", "title": "仲仲在你耳邊輕喘：好棒喔寶貝～", "condition": "首次答對 / 連對 5 題"}, {"id": "saliva_comfort", "category": "錯題與復活", "icon": "📖", "title": "仲仲貼貼安慰：笨笨沒關係，我用口水幫你擦乾眼淚", "condition": "錯題本累積達 5 題"}, {"id": "baby_oil_clear", "category": "錯題與復活", "icon": "🧹", "title": "仲仲全身塗滿嬰兒油滑過來蹭蹭你", "condition": "清空錯題本"}, {"id": "ultimate_1000", "category": "進度里程碑", "icon": "👑", "title": "仲仲的終極黏踢踢舌吻十連發＋一輩子纏著你", "condition": "完成全部 1000 單字挑戰"}, {"id": "words_200", "category": "進度里程碑", "icon": "🫧", "title": "仲仲吹了一顆沾滿口水的愛心泡泡送給你", "condition": "學完 200 個單字"}, {"id": "words_300", "category": "進度里程碑", "icon": "🥵", "title": "仲仲咬下唇盯著你看：你怎麼這麼會背啦", "condition": "學完 300 個單字"}, {"id": "words_500", "category": "進度里程碑", "icon": "🫦", "title": "仲仲在你脖子旁邊吹一口溫熱的氣說：一半了喔", "condition": "學完 500 個單字"}, {"id": "words_700", "category": "進度里程碑", "icon": "🫶🏻", "title": "仲仲雙手捧著你的臉深情對看三分鐘不眨眼", "condition": "學完 700 個單字"}, {"id": "streak_3", "category": "連勝與神速", "icon": "💦", "title": "仲仲用剛擦完汗的毛巾輕輕幫你拍拍臉", "condition": "連對 3 題"}, {"id": "streak_10", "category": "連勝與神速", "icon": "🤤", "title": "仲仲直接撲到你背上當無尾熊黏整天", "condition": "連對 10 題"}, {"id": "streak_20", "category": "連勝與神速", "icon": "🫠", "title": "仲仲跪在旁邊幫你搧風兼餵葡萄吃", "condition": "連對 20 題"}, {"id": "fast_2s", "category": "連勝與神速", "icon": "⚡", "title": "仲仲尖叫：手速這麼快是要電死誰啦～", "condition": "2 秒內秒殺一題"}, {"id": "fast_2s_5", "category": "連勝與神速", "icon": "🚀", "title": "仲仲抱住你大腿喊：以後我的人生都交給你了", "condition": "累計 5 次 2 秒內秒殺"}, {"id": "speak_5", "category": "特殊彩蛋", "icon": "🎧", "title": "仲仲貼著你的耳機跟你同步呼吸唸單字", "condition": "發音狂魔：點擊發音 5 次"}, {"id": "timeout_1", "category": "錯題與復活", "icon": "🐢", "title": "仲仲彈你額頭一下：發呆在想我喔？", "condition": "超時 (>5s) 1 次"}, {"id": "timeout_5", "category": "錯題與復活", "icon": "🥺", "title": "仲仲把你鎖在小房間陪他背單字直到天亮", "condition": "超時 (>5s) 5 次"}, {"id": "mistake_10", "category": "錯題與復活", "icon": "🩹", "title": "仲仲含淚幫你貼滿全身的可愛 OK 繃", "condition": "錯題本累積達 10 題"}, {"id": "mistake_20", "category": "錯題與復活", "icon": "🛁", "title": "仲仲放好熱水澡等你進來一起背單字", "condition": "錯題本累積達 20 題"}, {"id": "login_3", "category": "進度里程碑", "icon": "🧴", "title": "仲仲幫你擠好凡士林準備深情護手按摩", "condition": "連續登入 3 天"}, {"id": "midnight", "category": "特殊彩蛋", "icon": "🌙", "title": "仲仲鑽進你的被窩跟你蓋同一條棉被", "condition": "深夜學習 (23:00-05:00)"}, {"id": "sim_next_day", "category": "特殊彩蛋", "icon": "💘", "title": "仲仲直接從螢幕裡爬出來給你一個大熊抱", "condition": "點擊「模擬隔天打開網頁」"}, {"id": "import_custom", "category": "特殊彩蛋", "icon": "🍌", "title": "仲仲露出壞笑：喜歡自己加料喔，我很可以", "condition": "匯入自訂單字成功"}, {"id": "tab_switch_10", "category": "特殊彩蛋", "icon": "🪞", "title": "仲仲問你：狂切分頁是不是偷偷在找我？", "condition": "切換分頁 10 次"}, {"id": "foil_ring_10", "category": "特殊彩蛋", "icon": "💍", "title": "仲仲單膝下跪掏出鋁箔紙戒指：嫁給我好不好", "condition": "解鎖任意 10 枚勳章"}];

let WORDS = [];          // 合併後單字庫
let BASE_WORDS = [];     // words.csv
let state = defaultState();
let ui = { tab:'home', studyQueue:[], studyIdx:0, studyFlip:false,
  quizQueue:[], quizIdx:0, quizMode:'mixed', quizTimer:null, quizDeadline:0, quizAnswered:false, quizScore:0, quizSource:'today',
  libQuery:'', libFilter:'all', badgeCat:'全部',
  room:{ code:'', role:'', data:null, poll:null, timer:null, answering:false } };

function defaultState(){
  return { version:5, profile:{nickname:'',avatar:'😎',bio:'目標學測英文頂標！5 秒內秒殺一切'},
    settings:{dailyGoal:20, quizSeconds:5, sound:true, examDate:''},
    progress:{},           // id -> {level,due,seen,correct,wrong,last}
    mistakes:[],           // id 陣列（與舊版相容）
    customWords:[], overrides:{}, hidden:[],
    history:{},            // 'YYYY-MM-DD' -> {answered,correct,learned}
    stats:{totalCorrect:0,totalAnswered:0,maxStreak:0,currentStreak:0,fastAnswerCount:0,timeoutCount:0,
      speakCount:0,tabSwitchCount:0,hasImported:false,visitedMidnight:false,maxMistakesEver:0,clearedMistakes:false,
      learnedCount:0,loginStreak:1,lastStudyDate:'',roomWins:0,roomGames:0} };
}
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function todayStr(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function addDays(dateStr,n){const d=new Date(dateStr+'T12:00:00');d.setDate(d.getDate()+n);return todayStr(d)}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.remove('hidden');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.add('hidden'),2400)}
function praise(){return PRAISE[Math.floor(Math.random()*PRAISE.length)]}

function save(){
  try{ localStorage.setItem(KEY, JSON.stringify(state)); }catch(e){}
  // 同步一份舊格式，讓舊版也能讀到基本進度
  try{
    const old = JSON.parse(localStorage.getItem(OLD_KEY)||'{}');
    old.mistakes = state.mistakes.map(id=>({id}));
    old.profile = state.profile;
    old.totalCorrect = state.stats.totalCorrect;
    old.maxStreak = state.stats.maxStreak;
    old.learnedCount = learnedCount();
    old.lastStudyDate = new Date().toDateString();
    localStorage.setItem(OLD_KEY, JSON.stringify(old));
  }catch(e){}
}
function load(){
  try{
    const raw = localStorage.getItem(KEY);
    if(raw){ const p=JSON.parse(raw); state=Object.assign(defaultState(),p);
      state.settings=Object.assign(defaultState().settings,p.settings||{});
      state.stats=Object.assign(defaultState().stats,p.stats||{});
      state.profile=Object.assign(defaultState().profile,p.profile||{});
      return;
    }
  }catch(e){}
  // 從舊版遷移
  try{
    const old = JSON.parse(localStorage.getItem(OLD_KEY)||'null');
    if(old){
      if(old.profile) state.profile=Object.assign(state.profile,old.profile);
      const ms = Array.isArray(old.mistakes)?old.mistakes:[];
      state.mistakes = ms.map(m=>typeof m==='string'?m:m.id).filter(Boolean);
      state.mistakes.forEach(id=>{ state.progress[id]={level:0,due:todayStr(),seen:1,correct:0,wrong:1,last:''}; });
      if(Array.isArray(old.words)){
        const baseIds={}; BASE_WORDS.forEach(w=>baseIds[w.id]=1);
        state.customWords = old.words.filter(w=>w&&w.id&&!baseIds[w.id]);
      }
      const s=state.stats;
      s.totalCorrect=old.totalCorrect||0; s.maxStreak=old.maxStreak||0;
      s.fastAnswerCount=old.fastAnswerCount||0; s.timeoutCount=old.timeoutCount||0;
      s.speakCount=old.speakCount||0; s.tabSwitchCount=old.tabSwitchCount||0;
      s.hasImported=!!old.hasImported; s.visitedMidnight=!!old.visitedMidnight;
      s.maxMistakesEver=old.maxMistakesEver||state.mistakes.length;
      s.clearedMistakes=!!old.clearedMistakes; s.loginStreak=old.loginStreak||1;
      s.learnedCount=old.learnedCount||0;
      if(s.learnedCount>0){ // 舊版已學的先標記為已看過，避免今日任務全部重來
        BASE_WORDS.slice(0,Math.min(s.learnedCount,BASE_WORDS.length)).forEach(w=>{
          if(!state.progress[w.id]) state.progress[w.id]={level:1,due:addDays(todayStr(),3),seen:1,correct:1,wrong:0,last:''};
        });
      }
    }
  }catch(e){}
  const h=new Date().getHours();
  if(h>=23||h<5) state.stats.visitedMidnight=true;
  // 連續登入
  const today=todayStr(), last=state.stats.lastStudyDate;
  if(last!==today){
    state.stats.loginStreak = (last===addDays(today,-1)) ? (state.stats.loginStreak||1)+1 : (last?1:(state.stats.loginStreak||1));
    state.stats.lastStudyDate=today;
  }
}
function rebuildWords(){
  const hidden=new Set(state.hidden);
  WORDS = state.customWords.concat(BASE_WORDS)
    .filter(w=>!hidden.has(w.id))
    .map(w=>Object.assign({},w,state.overrides[w.id]||{}));
}
function wordById(id){return WORDS.find(w=>w.id===id)}
function prog(id){return state.progress[id]||null}
function learnedCount(){return Object.values(state.progress).filter(p=>p.seen>0).length}
function masteredCount(){return Object.values(state.progress).filter(p=>p.level>=4).length}
function dueWords(){const t=todayStr();return WORDS.filter(w=>{const p=prog(w.id);return p&&p.seen>0&&p.due<=t})}
function newWords(){return WORDS.filter(w=>!prog(w.id)||prog(w.id).seen===0)}
function todayQueue(){
  const goal=state.settings.dailyGoal;
  const due=shuffle(dueWords());
  const fresh=newWords().slice(0,Math.max(0,goal-due.length));
  return due.concat(fresh);
}
function histToday(){
  const t=todayStr();
  if(!state.history[t]) state.history[t]={answered:0,correct:0,learned:0};
  return state.history[t];
}
function recordAnswer(id,correct,elapsedMs,timeout){
  const p=state.progress[id]||{level:0,due:todayStr(),seen:0,correct:0,wrong:0,last:''};
  const firstTime=p.seen===0;
  p.seen++; p.last=todayStr();
  const h=histToday(); h.answered++;
  state.stats.totalAnswered++;
  if(correct){
    p.correct++; h.correct++; state.stats.totalCorrect++;
    state.stats.currentStreak++;
    state.stats.maxStreak=Math.max(state.stats.maxStreak,state.stats.currentStreak);
    if(elapsedMs!=null&&elapsedMs<=2000) state.stats.fastAnswerCount++;
    p.level=Math.min(INTERVALS.length-1,p.level+1);
    p.due=addDays(todayStr(),INTERVALS[p.level-1]);
    if(p.level>=2) state.mistakes=state.mistakes.filter(x=>x!==id);
  }else{
    p.wrong++; state.stats.currentStreak=0;
    if(timeout) state.stats.timeoutCount++;
    p.level=0; p.due=todayStr();
    if(!state.mistakes.includes(id)) state.mistakes.push(id);
    state.stats.maxMistakesEver=Math.max(state.stats.maxMistakesEver,state.mistakes.length);
  }
  if(firstTime) h.learned++;
  state.progress[id]=p;
  if(state.mistakes.length===0&&state.stats.maxMistakesEver>0) state.stats.clearedMistakes=true;
  save(); updatePill();
}
function speak(text,countIt){
  if(countIt){state.stats.speakCount++;save();}
  if(!state.settings.sound && !countIt) return;
  try{
    speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(text);
    u.lang='en-US'; u.rate=0.92;
    const v=speechSynthesis.getVoices().find(v=>/^en[-_]US/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));
    if(v)u.voice=v;
    speechSynthesis.speak(u);
  }catch(e){}
}
function updatePill(){$('wrong-pill').textContent=state.mistakes.length}
function parseCSV(text){
  const rows=[];let row=[],cur='',q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++} else q=false } else cur+=c; }
    else if(c==='"')q=true;
    else if(c===','){row.push(cur);cur=''}
    else if(c==='\n'){row.push(cur);rows.push(row);row=[];cur=''}
    else if(c!=='\r')cur+=c;
  }
  if(cur!==''||row.length){row.push(cur);rows.push(row)}
  const head=rows.shift().map(h=>h.trim());
  return rows.filter(r=>r.length>1&&r.join('').trim()).map(r=>{
    const o={};head.forEach((h,i)=>o[h]=(r[i]||'').trim());return o;
  });
}
function toCSV(rows,fields){
  const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  return fields.join(',')+'\n'+rows.map(r=>fields.map(f=>q(r[f])).join(',')).join('\n');
}
function download(name,content,type){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([content],{type:type||'text/plain;charset=utf-8'}));
  a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}

/* ---------- 首頁 ---------- */
function streakDays(){
  let n=0,d=todayStr();
  if(!state.history[d]||!state.history[d].answered) d=addDays(d,-1);
  while(state.history[d]&&state.history[d].answered>0){n++;d=addDays(d,-1)}
  return Math.max(n,0);
}
function renderHome(){
  const due=dueWords().length, queue=todayQueue(), h=state.history[todayStr()]||{answered:0,correct:0,learned:0};
  const total=WORDS.length, learned=learnedCount();
  const acc=state.stats.totalAnswered?Math.round(state.stats.totalCorrect/state.stats.totalAnswered*100):0;
  let exam='';
  if(state.settings.examDate){
    const days=Math.ceil((new Date(state.settings.examDate+'T12:00:00')-new Date(todayStr()+'T12:00:00'))/86400000);
    exam=`<div class="card center"><div class="muted small">學測倒數</div><div style="font-size:40px;font-weight:900">${days>=0?days+' 天':'已結束'}</div><div class="muted small">${esc(state.settings.examDate)} · 還剩 ${total-learned} 個字沒學，平均每天要學 ${days>0?Math.ceil((total-learned)/days):'—'} 個</div></div>`;
  }
  // 近 28 天日曆
  let cal='';
  for(let i=27;i>=0;i--){const d=addDays(todayStr(),-i);const done=state.history[d]&&state.history[d].answered>0;
    cal+=`<div class="cal-day ${done?'done':''} ${i===0?'today':''}" title="${d}">${d.slice(8)}</div>`;}
  const weak=WORDS.map(w=>({w,p:prog(w.id)})).filter(x=>x.p&&x.p.wrong>0)
    .sort((a,b)=>b.p.wrong-a.p.wrong).slice(0,8);
  $('view-home').innerHTML=`
  <div class="card">
    <h2>${state.profile.avatar} ${esc(state.profile.nickname||'仲仲')}，今天的任務來了</h2>
    <p class="muted">${esc(state.profile.bio||'')}</p>
    <div class="grid grid4">
      <div class="stat"><b>${queue.length}</b><span>今日任務（複習 ${Math.min(due,queue.length)}＋新字 ${Math.max(0,queue.length-due)}）</span></div>
      <div class="stat"><b>${h.correct}/${h.answered}</b><span>今日答對</span></div>
      <div class="stat"><b>🔥 ${streakDays()}</b><span>連續學習天數</span></div>
      <div class="stat"><b>${acc}%</b><span>總正確率</span></div>
    </div>
    <div class="progress" style="margin:14px 0"><div style="width:${total?learned/total*100:0}%"></div></div>
    <p class="muted small">已學 ${learned} / ${total} · 熟練（Lv4+）${masteredCount()} · 錯題本 ${state.mistakes.length} 題</p>
    <div class="btnrow">
      <button class="btn" onclick="startStudy()">📖 先學習今日單字</button>
      <button class="btn" onclick="startQuiz('today')">⚡ 直接 ${state.settings.quizSeconds} 秒驗收</button>
    </div>
  </div>
  ${exam}
  <div class="card"><h3>近 28 天學習日曆</h3><div class="calendar">${cal}</div></div>
  ${weak.length?`<div class="card"><h3>最弱的單字</h3>${weak.map(x=>`
    <div class="list-item"><div><b>${esc(x.w.word)}</b> <span class="muted">${esc(x.w.meaning)}</span></div>
    <span class="tag rose">錯 ${x.p.wrong} 次</span></div>`).join('')}
    <button class="btn secondary" style="margin-top:12px" onclick="startQuiz('wrong')">🔥 複習錯題本</button></div>`:''}`;
}

/* ---------- 學習模式 ---------- */
function startStudy(){ ui.studyQueue=todayQueue(); ui.studyIdx=0; ui.studyFlip=false; switchTab('study'); }
function renderStudy(){
  if(!ui.studyQueue.length) ui.studyQueue=todayQueue();
  const el=$('view-study');
  if(ui.studyIdx>=ui.studyQueue.length){
    el.innerHTML=`<div class="card center"><h2>🎉 今日單字學完了</h2><p class="muted">趁記憶還熱，馬上驗收一次效果最好。</p>
      <button class="btn" onclick="startQuiz('today')">⚡ 開始驗收</button></div>`;return;
  }
  const w=ui.studyQueue[ui.studyIdx], p=prog(w.id);
  el.innerHTML=`
  <div class="card">
    <div class="row"><span class="muted small">學習 ${ui.studyIdx+1} / ${ui.studyQueue.length}</span>
      <span class="tag ${p&&p.seen?'amber':'green'}">${p&&p.seen?'複習 Lv'+p.level:'新單字'}</span></div>
    <div class="progress" style="margin:12px 0"><div style="width:${ui.studyIdx/ui.studyQueue.length*100}%"></div></div>
    <div class="center" style="padding:18px 0">
      <div class="word">${esc(w.word)}</div>
      <div class="ipa">${esc(w.ipa)} <span class="muted">${esc(w.pos)}</span></div>
      <button class="iconbtn" style="margin-top:12px" onclick="speakWord('${w.id}')">🔊 播放發音</button>
      ${ui.studyFlip?`<div class="meaning" style="margin-top:20px">${esc(w.meaning)}</div>
        ${w.collocation?`<p class="collocation">${esc(w.collocation)}</p>`:''}
        ${w.example?`<p class="example">${esc(w.example)}</p>`:''}`
      :`<p class="muted" style="margin-top:24px">先在心裡唸出中文意思，再翻面對答案</p>`}
    </div>
    ${ui.studyFlip?`<div class="btnrow">
        <button class="btn danger" onclick="studyAnswer(false)">😵 還不熟，進錯題本</button>
        <button class="btn" onclick="studyAnswer(true)">✅ 記住了，下一個</button></div>`
      :`<button class="btn" onclick="ui.studyFlip=true;renderStudy()">🔄 翻面看中文</button>`}
    <div class="row" style="margin-top:10px">
      <button class="btn secondary" ${ui.studyIdx===0?'disabled':''} onclick="ui.studyIdx--;ui.studyFlip=false;renderStudy()">← 上一個</button>
      <button class="btn secondary" onclick="ui.studyIdx++;ui.studyFlip=false;renderStudy()">跳過 →</button>
    </div>
  </div>`;
}
function speakWord(id){const w=wordById(id);if(w)speak(w.word,true)}
function studyAnswer(known){
  const w=ui.studyQueue[ui.studyIdx];
  recordAnswer(w.id,known,null,false);
  ui.studyIdx++;ui.studyFlip=false;renderStudy();
}

/* ---------- 驗收（四題型） ---------- */
function startQuiz(source){
  ui.quizSource=source||'today';
  if(ui.quizSource==='wrong'){
    ui.quizQueue=shuffle(state.mistakes.map(wordById).filter(Boolean));
    if(!ui.quizQueue.length){toast('錯題本是空的，太強了🎉');return;}
  }else ui.quizQueue=todayQueue();
  ui.quizIdx=0;ui.quizScore=0;switchTab('quiz');renderQuizSetup();
}
function renderQuizSetup(){
  stopQuizTimer();
  $('view-quiz').innerHTML=`<div class="card">
    <h2>⚡ ${ui.quizSource==='wrong'?'錯題本複習':'今日驗收'}（${ui.quizQueue.length} 題）</h2>
    <p class="muted">每題 ${state.settings.quizSeconds} 秒，答錯或超時自動進錯題本，明天強制再複習。</p>
    <label>題型</label>
    <div class="chips" id="mode-chips">
      ${[['mixed','🎲 混合'],['meaning','👀 看英文選中文'],['listening','🎧 聽發音選字'],['spelling','⌨️ 拼字'],['cloze','📝 例句填空']]
        .map(m=>`<button data-mode="${m[0]}" class="${ui.quizMode===m[0]?'active':''}">${m[1]}</button>`).join('')}
    </div>
    <button class="btn" style="margin-top:18px" onclick="ui.quizIdx=0;ui.quizScore=0;nextQuestion()">開始</button>
  </div>`;
  document.querySelectorAll('#mode-chips button').forEach(b=>b.onclick=()=>{
    ui.quizMode=b.dataset.mode;renderQuizSetup();
  });
}
function pickMode(w){
  if(ui.quizMode!=='mixed')return ui.quizMode;
  const modes=['meaning','meaning','listening','spelling'];
  if(w.example&&w.example.toLowerCase().includes(w.word.toLowerCase().slice(0,4)))modes.push('cloze');
  return modes[Math.floor(Math.random()*modes.length)];
}
function distractors(w,field,n){
  return shuffle(WORDS.filter(x=>x.id!==w.id&&x[field]&&x[field]!==w[field])).slice(0,n);
}
function stopQuizTimer(){if(ui.quizTimer){clearInterval(ui.quizTimer);ui.quizTimer=null}}
function nextQuestion(){
  stopQuizTimer();
  if(ui.quizIdx>=ui.quizQueue.length)return renderQuizDone();
  const w=ui.quizQueue[ui.quizIdx], mode=pickMode(w);
  ui.quizAnswered=false;ui.quizMode_current=mode;ui.quizStart=Date.now();
  const limit=state.settings.quizSeconds*1000;
  let body='';
  if(mode==='meaning'){
    const opts=shuffle([w].concat(distractors(w,'meaning',3)));
    body=`<div class="center"><div class="word">${esc(w.word)}</div><div class="ipa">${esc(w.ipa)} ${esc(w.pos)}</div></div>
      <div class="options">${opts.map(o=>`<button class="option" onclick="answerChoice('${w.id}','${o.id}',this)">${esc(o.meaning)}</button>`).join('')}</div>`;
  }else if(mode==='listening'){
    const opts=shuffle([w].concat(distractors(w,'word',3)));
    body=`<div class="center"><div style="font-size:52px">🎧</div><p class="muted">聽發音，選出正確單字</p>
      <button class="iconbtn" onclick="speakWord('${w.id}')">🔊 再聽一次</button></div>
      <div class="options">${opts.map(o=>`<button class="option" onclick="answerChoice('${w.id}','${o.id}',this)">${esc(o.word)} <span class="muted small">${esc(o.meaning)}</span></button>`).join('')}</div>`;
    setTimeout(()=>speak(w.word,false),250);
  }else if(mode==='spelling'){
    body=`<div class="center"><div class="meaning">${esc(w.meaning)}</div><div class="ipa">${esc(w.ipa)} ${esc(w.pos)}</div>
      <p class="muted small">提示：${esc(w.word[0])}${'_'.repeat(Math.max(0,w.word.length-1))}（${w.word.length} 個字母）</p></div>
      <div class="row" style="margin-top:14px"><input type="text" id="spell-input" autocomplete="off" autocapitalize="none" placeholder="輸入英文單字">
      <button class="btn shrink" style="width:auto" onclick="answerSpelling('${w.id}')">送出</button></div>`;
  }else{ // cloze
    const re=new RegExp(w.word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[a-z]*','i');
    const sentence=w.example.replace(re,'＿＿＿＿');
    const opts=shuffle([w].concat(distractors(w,'word',3)));
    body=`<p class="example" style="font-size:19px">${esc(sentence)}</p><p class="muted small">中文提示：${esc(w.meaning)}</p>
      <div class="options">${opts.map(o=>`<button class="option" onclick="answerChoice('${w.id}','${o.id}',this)">${esc(o.word)}</button>`).join('')}</div>`;
  }
  $('view-quiz').innerHTML=`<div class="card">
    <div class="row"><span class="muted small">第 ${ui.quizIdx+1} / ${ui.quizQueue.length} 題 · 答對 ${ui.quizScore}</span>
    <b id="quiz-sec">${state.settings.quizSeconds}.0</b></div>
    <div class="timerbar" style="margin:10px 0 18px"><div id="quiz-bar" style="width:100%"></div></div>
    ${body}<div id="quiz-feedback"></div></div>`;
  const input=$('spell-input');
  if(input){input.focus();input.addEventListener('keydown',e=>{if(e.key==='Enter')answerSpelling(w.id)});}
  ui.quizDeadline=Date.now()+limit;
  ui.quizTimer=setInterval(()=>{
    const left=ui.quizDeadline-Date.now();
    const bar=$('quiz-bar'),sec=$('quiz-sec');
    if(!bar){stopQuizTimer();return;}
    bar.style.width=Math.max(0,left/limit*100)+'%';
    bar.style.background=left<2000?'#fb7185':'#22d3ee';
    sec.textContent=(Math.max(0,left)/1000).toFixed(1);
    if(left<=0){stopQuizTimer();finishAnswer(w,false,true);}
  },80);
}
function answerChoice(correctId,pickedId,btn){
  if(ui.quizAnswered)return;
  const w=wordById(correctId), ok=correctId===pickedId;
  document.querySelectorAll('.option').forEach(b=>b.disabled=true);
  if(btn)btn.classList.add(ok?'correct':'wrong');
  finishAnswer(w,ok,false);
}
function answerSpelling(id){
  if(ui.quizAnswered)return;
  const w=wordById(id), val=($('spell-input').value||'').trim().toLowerCase();
  finishAnswer(w,val===w.word.toLowerCase(),false);
}
function finishAnswer(w,correct,timeout){
  if(ui.quizAnswered)return;
  ui.quizAnswered=true;stopQuizTimer();
  const elapsed=Date.now()-ui.quizStart;
  recordAnswer(w.id,correct,elapsed,timeout);
  if(correct)ui.quizScore++;
  const p=prog(w.id);
  $('quiz-feedback').innerHTML=`<div class="feedback ${correct?'ok':'bad'}">
    <b>${correct?'✅ '+praise():(timeout?'⏰ 超時了！':'❌ 答錯了')}</b><br>
    <b>${esc(w.word)}</b> ${esc(w.ipa)} ${esc(w.pos)} — ${esc(w.meaning)}
    ${w.collocation?`<br><span class="collocation">${esc(w.collocation)}</span>`:''}
    ${w.example?`<br><span class="example">${esc(w.example)}</span>`:''}
    <br><span class="muted small">${correct?'下次複習：'+p.due+'（Lv'+p.level+'）':'已加入錯題本，今天稍後或明天再戰'}</span>
    <div class="btnrow" style="margin-top:12px">
      <button class="btn secondary" onclick="speakWord('${w.id}')">🔊 聽發音</button>
      <button class="btn" onclick="ui.quizIdx++;nextQuestion()">${ui.quizIdx+1>=ui.quizQueue.length?'看結果':'下一題 →'}</button>
    </div></div>`;
}
function renderQuizDone(){
  const total=ui.quizQueue.length, pct=total?Math.round(ui.quizScore/total*100):0;
  $('view-quiz').innerHTML=`<div class="card center">
    <div style="font-size:54px">${pct>=90?'👑':pct>=70?'🎉':pct>=50?'💪':'📖'}</div>
    <h2>${ui.quizScore} / ${total} 答對（${pct}%）</h2>
    <p class="muted">${pct>=90?'這實力學測英文穩了':pct>=70?'很不錯，錯的已經收進錯題本':'沒關係，錯題本會陪你複習到會'}</p>
    <div class="btnrow">
      <button class="btn secondary" onclick="switchTab('home')">回首頁</button>
      <button class="btn" onclick="startQuiz('${state.mistakes.length?'wrong':'today'}')">${state.mistakes.length?'🔥 複習錯題本':'再來一輪'}</button>
    </div></div>`;
}

/* ---------- 錯題本 ---------- */
function renderWrong(){
  const list=state.mistakes.map(wordById).filter(Boolean);
  $('view-wrong').innerHTML=`<div class="card">
    <h2>📖 錯題本（${list.length} 題）</h2>
    <p class="muted">答錯自動進來，熟練度到 Lv2 自動畢業。也可以手動移出。</p>
    ${list.length?`<button class="btn" onclick="startQuiz('wrong')">🔥 開始錯題複習</button>
    <div style="margin-top:10px">${list.map(w=>{const p=prog(w.id)||{};return `
      <div class="list-item"><div><b>${esc(w.word)}</b> <span class="ipa small">${esc(w.ipa)}</span><br>
      <span class="muted">${esc(w.meaning)}</span> <span class="tag rose">錯 ${p.wrong||0} 次</span></div>
      <div class="row shrink"><button class="iconbtn" onclick="speakWord('${w.id}')">🔊</button>
      <button class="iconbtn" onclick="removeMistake('${w.id}')">移出</button></div></div>`}).join('')}</div>
    <button class="btn danger" style="margin-top:14px" onclick="if(confirm('確定清空錯題本？')){state.mistakes=[];state.stats.clearedMistakes=true;save();updatePill();renderWrong()}">清空錯題本</button>`
    :'<p class="center muted" style="padding:24px">🎉 錯題本是空的，繼續保持！</p>'}
  </div>`;
}
function removeMistake(id){state.mistakes=state.mistakes.filter(x=>x!==id);save();updatePill();renderWrong()}

/* ---------- 單字庫 ---------- */
function renderLibrary(){
  const q=ui.libQuery.toLowerCase();
  let list=WORDS.filter(w=>!q||w.word.toLowerCase().includes(q)||w.meaning.includes(q));
  if(ui.libFilter==='mistake')list=list.filter(w=>state.mistakes.includes(w.id));
  if(ui.libFilter==='mastered')list=list.filter(w=>prog(w.id)&&prog(w.id).level>=4);
  if(ui.libFilter==='custom')list=list.filter(w=>state.customWords.some(c=>c.id===w.id));
  if(ui.libFilter==='unseen')list=list.filter(w=>!prog(w.id)||!prog(w.id).seen);
  const shown=list.slice(0,100);
  $('view-library').innerHTML=`<div class="card">
    <h2>📚 單字庫（${WORDS.length} 字）</h2>
    <input type="text" id="lib-search" placeholder="搜尋英文或中文…" value="${esc(ui.libQuery)}">
    <div class="chips" style="margin:12px 0">
      ${[['all','全部'],['unseen','未學'],['mistake','錯題'],['mastered','已熟練'],['custom','自訂']]
        .map(f=>`<button data-f="${f[0]}" class="${ui.libFilter===f[0]?'active':''}">${f[1]}</button>`).join('')}
    </div>
    <p class="muted small">符合 ${list.length} 字${list.length>100?'，先顯示前 100 字':''}</p>
    ${shown.map(w=>{const p=prog(w.id);return `<div class="list-item">
      <div><b>${esc(w.word)}</b> <span class="ipa small">${esc(w.ipa)}</span> <span class="muted small">${esc(w.pos)}</span><br>
      <span class="muted">${esc(w.meaning)}</span>
      ${p&&p.seen?`<span class="tag ${p.level>=4?'green':'amber'}">Lv${p.level} · ${p.due} 複習</span>`:'<span class="tag">未學</span>'}</div>
      <div class="row shrink"><button class="iconbtn" onclick="speakWord('${w.id}')">🔊</button>
      <button class="iconbtn" onclick="editWord('${w.id}')">編輯</button></div></div>`}).join('')||'<p class="muted center">找不到單字</p>'}
  </div>
  <div class="card"><h3>➕ 新增 / 匯入單字</h3>
    <p class="muted small">格式：一行一個，<code>word,中文意思</code> 或完整 CSV（word,pos,ipa,meaning,collocation,example）</p>
    <textarea id="import-text" rows="5" placeholder="apple,蘋果&#10;banana,香蕉"></textarea>
    <button class="btn" style="margin-top:10px" onclick="importWords()">匯入</button>
  </div>`;
  const s=$('lib-search');
  s.addEventListener('input',()=>{ui.libQuery=s.value;const pos=s.selectionStart;renderLibrary();const n=$('lib-search');n.focus();n.setSelectionRange(pos,pos);});
  document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{ui.libFilter=b.dataset.f;renderLibrary()});
}
function importWords(){
  const text=$('import-text').value.trim();
  if(!text)return toast('先貼上單字');
  let added=0;
  const lines=text.split(/\n/).map(l=>l.trim()).filter(Boolean);
  const isCSV=lines[0].toLowerCase().startsWith('word,')||lines[0].toLowerCase().startsWith('id,');
  const rows=isCSV?parseCSV(text):lines.map(l=>{const p=l.split(/[,，\t]/);return{word:(p[0]||'').trim(),meaning:(p[1]||'').trim()}});
  rows.forEach(r=>{
    if(!r.word||!r.meaning)return;
    if(WORDS.some(w=>w.word.toLowerCase()===r.word.toLowerCase()))return;
    state.customWords.unshift({id:'c_'+Date.now()+'_'+added,word:r.word,pos:r.pos||'',ipa:r.ipa||'',
      meaning:r.meaning,collocation:r.collocation||'',example:r.example||''});
    added++;
  });
  if(added){state.stats.hasImported=true;save();rebuildWords();toast('匯入 '+added+' 個單字🎉');renderLibrary();}
  else toast('沒有新單字被匯入（可能已存在）');
}
function editWord(id){
  const w=wordById(id);if(!w)return;
  const isCustom=state.customWords.some(c=>c.id===id);
  openModal(`<h3>編輯單字</h3>
    <label>英文</label><input type="text" id="ew-word" value="${esc(w.word)}">
    <label>中文意思</label><input type="text" id="ew-meaning" value="${esc(w.meaning)}">
    <label>詞性</label><input type="text" id="ew-pos" value="${esc(w.pos)}">
    <label>音標</label><input type="text" id="ew-ipa" value="${esc(w.ipa)}">
    <label>搭配詞</label><input type="text" id="ew-col" value="${esc(w.collocation)}">
    <label>例句</label><input type="text" id="ew-ex" value="${esc(w.example)}">
    <div class="btnrow" style="margin-top:16px">
      <button class="btn danger" onclick="deleteWord('${id}')">${isCustom?'刪除這個字':'隱藏這個字'}</button>
      <button class="btn" onclick="saveWord('${id}')">儲存</button>
    </div>
    <button class="btn secondary" style="margin-top:10px" onclick="closeModal()">取消</button>`);
}
function saveWord(id){
  const data={word:$('ew-word').value.trim(),meaning:$('ew-meaning').value.trim(),pos:$('ew-pos').value.trim(),
    ipa:$('ew-ipa').value.trim(),collocation:$('ew-col').value.trim(),example:$('ew-ex').value.trim()};
  if(!data.word||!data.meaning)return toast('英文跟中文不能空白');
  const c=state.customWords.find(x=>x.id===id);
  if(c)Object.assign(c,data); else state.overrides[id]=data;
  save();rebuildWords();closeModal();toast('已儲存');renderLibrary();
}
function deleteWord(id){
  if(!confirm('確定要移除這個單字嗎？'))return;
  state.customWords=state.customWords.filter(c=>c.id!==id);
  if(BASE_WORDS.some(w=>w.id===id)&&!state.hidden.includes(id))state.hidden.push(id);
  delete state.overrides[id];
  state.mistakes=state.mistakes.filter(x=>x!==id);
  save();rebuildWords();updatePill();closeModal();toast('已移除');renderLibrary();
}

/* ---------- 勳章 ---------- */
function badgeUnlocked(b){
  const s=state.stats, learned=learnedCount();
  switch(b.id){
    case 'kiss_100':return learned>=100; case 'words_200':return learned>=200;
    case 'words_300':return learned>=300; case 'words_500':return learned>=500;
    case 'words_700':return learned>=700; case 'ultimate_1000':return learned>=1000;
    case 'whisper_streak':return s.totalCorrect>=1||s.maxStreak>=5;
    case 'streak_3':return s.maxStreak>=3; case 'streak_10':return s.maxStreak>=10;
    case 'streak_20':return s.maxStreak>=20;
    case 'fast_2s':return s.fastAnswerCount>=1; case 'fast_2s_5':return s.fastAnswerCount>=5;
    case 'speak_5':return s.speakCount>=5;
    case 'timeout_1':return s.timeoutCount>=1; case 'timeout_5':return s.timeoutCount>=5;
    case 'saliva_comfort':return s.maxMistakesEver>=5;
    case 'mistake_10':return s.maxMistakesEver>=10; case 'mistake_20':return s.maxMistakesEver>=20;
    case 'baby_oil_clear':return s.clearedMistakes;
    case 'login_3':return s.loginStreak>=3||streakDays()>=3;
    case 'midnight':return s.visitedMidnight;
    case 'sim_next_day':return streakDays()>=7||s.loginStreak>=7;
    case 'import_custom':return s.hasImported;
    case 'tab_switch_10':return s.tabSwitchCount>=10;
    case 'foil_ring_10':return BADGES.filter(x=>x.id!=='foil_ring_10'&&badgeUnlocked(x)).length>=10;
    default:return false;
  }
}
function renderBadges(){
  const cats=['全部'].concat([...new Set(BADGES.map(b=>b.category))]);
  const list=BADGES.filter(b=>ui.badgeCat==='全部'||b.category===ui.badgeCat);
  const unlocked=BADGES.filter(badgeUnlocked).length;
  $('view-badges').innerHTML=`<div class="card">
    <h2>🏅 勳章 ${unlocked} / ${BADGES.length}</h2>
    <div class="progress"><div style="width:${unlocked/BADGES.length*100}%"></div></div>
    <div class="chips" style="margin:14px 0">${cats.map(c=>`<button data-cat="${c}" class="${ui.badgeCat===c?'active':''}">${c}</button>`).join('')}</div>
    <div class="grid grid3">${list.map(b=>{const u=badgeUnlocked(b);return `
      <div class="card badge ${u?'unlocked':''}" style="margin:0"><div class="icon">${u?b.icon:'🔒'}</div>
      <b>${esc(b.title)}</b><span class="muted small">${b.id==='sim_next_day'?'連續學習 7 天':esc(b.condition)}</span></div>`}).join('')}
    </div>
    <button class="btn secondary" style="margin-top:16px" onclick="shareText()">📋 複製炫耀文案</button>
  </div>`;
  document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{ui.badgeCat=b.dataset.cat;renderBadges()});
}
function shareText(){
  const text=`我在「仲仲的單字挑戰」已學 ${learnedCount()} 個單字、連續學習 ${streakDays()} 天、解鎖 ${BADGES.filter(badgeUnlocked).length} 枚勳章🏅 你敢來房間對戰嗎？`;
  (navigator.clipboard?navigator.clipboard.writeText(text):Promise.reject())
    .then(()=>toast('已複製炫耀文案')).catch(()=>prompt('複製這段文案',text));
}

/* ---------- 設定 / 備份 ---------- */
function renderSettings(){
  const s=state.settings;
  $('view-settings').innerHTML=`<div class="card">
    <h2>⚙️ 設定</h2>
    <label>每日目標單字數（複習＋新字）</label>
    <input type="number" id="set-goal" min="5" max="100" value="${s.dailyGoal}">
    <label>驗收每題秒數</label>
    <input type="number" id="set-sec" min="3" max="30" value="${s.quizSeconds}">
    <label>學測日期（可空白）</label>
    <input type="date" id="set-exam" value="${esc(s.examDate)}">
    <label><input type="checkbox" id="set-sound" ${s.sound?'checked':''} style="width:auto"> 自動播放發音</label>
    <button class="btn" style="margin-top:16px" onclick="saveSettings()">儲存設定</button>
  </div>
  <div class="card"><h3>💾 資料備份</h3>
    <p class="muted small">進度存在這台裝置的瀏覽器裡。換手機前先匯出備份，新手機再匯入。</p>
    <div class="btnrow">
      <button class="btn secondary" onclick="exportBackup()">匯出備份 JSON</button>
      <button class="btn secondary" onclick="document.getElementById('backup-file').click()">匯入備份</button>
    </div>
    <input type="file" id="backup-file" accept=".json,application/json" class="hidden">
    <button class="btn secondary" style="margin-top:10px" onclick="download('words.csv',toCSV(WORDS,['id','word','pos','ipa','meaning','collocation','example']),'text/csv;charset=utf-8')">匯出目前單字庫 CSV</button>
  </div>
  <div class="card"><h3>⚠️ 重置</h3>
    <button class="btn danger" onclick="resetAll()">清除全部進度（單字庫保留）</button>
  </div>`;
  $('backup-file').addEventListener('change',e=>{
    const f=e.target.files[0];if(!f)return;
    f.text().then(t=>{
      try{const p=JSON.parse(t);if(!p||typeof p!=='object'||!p.stats)throw new Error('格式不對');
        state=Object.assign(defaultState(),p);save();rebuildWords();updatePill();syncHeader();
        toast('備份匯入成功🎉');renderSettings();
      }catch(err){toast('備份檔讀取失敗：'+err.message)}
    });
  });
}
function saveSettings(){
  state.settings.dailyGoal=Math.min(100,Math.max(5,parseInt($('set-goal').value)||20));
  state.settings.quizSeconds=Math.min(30,Math.max(3,parseInt($('set-sec').value)||5));
  state.settings.examDate=$('set-exam').value||'';
  state.settings.sound=$('set-sound').checked;
  save();toast('設定已儲存');
}
function exportBackup(){download('zhong-vocab-backup-'+todayStr()+'.json',JSON.stringify(state,null,2),'application/json')}
function resetAll(){
  if(!confirm('確定清除全部學習進度？這個動作不能復原。'))return;
  const keep={profile:state.profile,settings:state.settings,customWords:state.customWords,overrides:state.overrides,hidden:state.hidden};
  state=defaultState();Object.assign(state,keep);
  save();rebuildWords();updatePill();toast('進度已清除');switchTab('home');
}

/* ---------- 個人檔案 / Modal ---------- */
function openModal(html){$('modal-card').innerHTML=html;$('modal').classList.remove('hidden')}
function closeModal(){$('modal').classList.add('hidden')}
function syncHeader(){$('header-avatar').textContent=state.profile.avatar;$('header-name').textContent=state.profile.nickname||'設定暱稱'}
function openProfile(){
  openModal(`<h3>😎 個人檔案</h3>
    <label>頭像</label>
    <div class="avatar-grid">${AVATARS.map(a=>`<button data-av="${a}" class="${state.profile.avatar===a?'sel':''}">${a}</button>`).join('')}</div>
    <label>暱稱（最多 12 字，房間對戰會用到）</label>
    <input type="text" id="pf-name" maxlength="12" value="${esc(state.profile.nickname)}" placeholder="輸入你的暱稱">
    <label>個人簽名 / 目標（最多 30 字）</label>
    <input type="text" id="pf-bio" maxlength="30" value="${esc(state.profile.bio)}">
    <div class="btnrow" style="margin-top:16px">
      <button class="btn secondary" onclick="closeModal()">取消</button>
      <button class="btn" onclick="saveProfile()">儲存</button></div>`);
  document.querySelectorAll('[data-av]').forEach(b=>b.onclick=()=>{
    state.profile.avatar=b.dataset.av;
    document.querySelectorAll('[data-av]').forEach(x=>x.classList.toggle('sel',x===b));
  });
}
function saveProfile(){
  state.profile.nickname=$('pf-name').value.trim().slice(0,12);
  state.profile.bio=$('pf-bio').value.trim().slice(0,30);
  save();syncHeader();closeModal();toast('檔案已儲存');
  if(ui.tab==='home')renderHome();
}

/* ---------- 房間對戰 ---------- */
function playerId(){
  let id=localStorage.getItem(PLAYER_KEY);
  if(!id){id='p_'+Math.random().toString(36).slice(2,12);localStorage.setItem(PLAYER_KEY,id);}
  return id;
}
async function roomApi(method,body,code){
  const url='/api/rooms'+(code?'?code='+encodeURIComponent(code):'');
  const res=await fetch(url,{method,headers:{'Content-Type':'application/json'},
    body:body?JSON.stringify(body):undefined});
  const data=await res.json().catch(()=>({}));
  if(!res.ok)throw new Error(data.error||('連線失敗 '+res.status));
  return data;
}
function roomName(){return (state.profile.nickname||'玩家').slice(0,12)}
function renderRoom(){
  const r=ui.room, el=$('view-room');
  if(!r.code){
    el.innerHTML=`<div class="card">
      <h2>⚔️ 房間對戰</h2>
      <p class="muted">2 人即時搶答 10 題，答對 +100、答錯 -50 並鎖定 1.5 秒。你的暱稱：<b>${esc(roomName())}</b></p>
      <button class="btn" onclick="createRoom()">➕ 建立房間</button>
      <label>或輸入 6 位房號加入</label>
      <div class="row"><input type="text" id="room-code" inputmode="numeric" maxlength="6" placeholder="例如 123456">
      <button class="btn shrink" style="width:auto" onclick="joinRoom(document.getElementById('room-code').value)">🚪 加入</button></div>
      <p class="muted small">戰績：${state.stats.roomWins} 勝 / ${state.stats.roomGames} 場</p>
    </div>`;
    const q=new URLSearchParams(location.search).get('room');
    if(q&&/^\d{6}$/.test(q))$('room-code').value=q;
    return;
  }
  const d=r.data;
  if(!d){el.innerHTML='<div class="card center">連線中…</div>';return;}
  const invite=location.origin+location.pathname+'?room='+r.code;
  const head=`<div class="card">
    <div class="row"><h2 style="margin:0">房號 ${r.code}</h2><span class="tag">${r.role==='host'?'房主':'挑戰者'}</span></div>
    <div class="scoreboard" style="margin-top:14px">
      <div><span class="muted small">${esc(d.host?d.host.name:'房主')}</span><b>${d.host?d.host.score:0}</b></div>
      <div class="muted">VS</div>
      <div><span class="muted small">${esc(d.guest?d.guest.name:'等待加入…')}</span><b>${d.guest?d.guest.score:0}</b></div>
    </div></div>`;
  if(d.status==='waiting'){
    el.innerHTML=head+`<div class="card center">
      <p>${d.guest?'對手已加入，房主可以開始了！':'把邀請連結傳給朋友，等他加入…'}</p>
      <input type="text" readonly value="${esc(invite)}" onclick="this.select()">
      <button class="btn secondary" style="margin-top:10px" onclick="copyInvite('${esc(invite)}')">📋 複製邀請連結</button>
      ${r.role==='host'?`<button class="btn" style="margin-top:10px" ${d.guest?'':'disabled'} onclick="startRoomBattle()">▶️ 開始對戰（10 題）</button>`
        :'<p class="muted">等待房主開始…</p>'}
      <button class="btn danger" style="margin-top:10px" onclick="leaveRoom()">離開房間</button></div>`;
  }else if(d.status==='playing'){
    const q=(d.questions||[])[d.roundIndex];
    if(!q){el.innerHTML=head+'<div class="card center">載入題目中…</div>';return;}
    const locked=d.locks&&d.locks[r.role]&&Date.now()<d.locks[r.role];
    el.innerHTML=head+`<div class="card">
      <div class="row"><span class="muted small">第 ${d.roundIndex+1} / ${d.questions.length} 題</span><b id="room-sec"></b></div>
      <div class="timerbar" style="margin:10px 0 16px"><div id="room-bar"></div></div>
      <div class="center"><div class="word">${esc(q.word)}</div><div class="ipa">${esc(q.ipa||'')} ${esc(q.pos||'')}</div></div>
      ${d.roundWinner?`<div class="feedback ok center">🏆 ${esc(d.roundWinner)} 搶答成功！</div>`:''}
      ${locked&&!d.roundWinner?'<div class="feedback bad center">🔒 答錯鎖定中…</div>':''}
      <div class="options">${q.options.map(o=>`<button class="option" ${d.roundWinner||locked?'disabled':''}
        onclick="answerRoom('${o.id}')">${esc(o.meaning)}</button>`).join('')}</div>
      <button class="btn danger" style="margin-top:14px" onclick="leaveRoom()">離開房間</button></div>`;
    startRoomTimer(d);
  }else if(d.status==='finished'){
    const hs=d.host?d.host.score:0, gs=d.guest?d.guest.score:0;
    const myScore=r.role==='host'?hs:gs, opScore=r.role==='host'?gs:hs;
    el.innerHTML=head+`<div class="card center">
      <div style="font-size:52px">${myScore>opScore?'👑':myScore===opScore?'🤝':'💪'}</div>
      <h2>${myScore>opScore?'你贏了！':myScore===opScore?'平手！':'惜敗，再來一局？'}</h2>
      <p class="muted">最終比分 ${hs} : ${gs}</p>
      ${r.role==='host'?'<button class="btn" onclick="rematchRoom()">🔁 再來一局</button>':'<p class="muted">等房主決定要不要再來一局…</p>'}
      <button class="btn secondary" style="margin-top:10px" onclick="leaveRoom()">離開房間</button></div>`;
    if(!r.counted){r.counted=true;state.stats.roomGames++;if(myScore>opScore)state.stats.roomWins++;save();}
  }else{
    el.innerHTML=head+`<div class="card center"><p>房間已結束或過期。</p>
      <button class="btn" onclick="leaveRoom(true)">回對戰大廳</button></div>`;
  }
}
function copyInvite(link){
  (navigator.clipboard?navigator.clipboard.writeText(link):Promise.reject())
    .then(()=>toast('邀請連結已複製')).catch(()=>prompt('複製邀請連結',link));
}
function makeRoomQuestions(){
  return shuffle(WORDS).slice(0,10).map(w=>({
    word:w.word,ipa:w.ipa,pos:w.pos,correctId:w.id,
    options:shuffle([w].concat(distractors(w,'meaning',3))).map(o=>({id:o.id,meaning:o.meaning}))
  }));
}
async function createRoom(){
  try{
    const d=await roomApi('POST',{action:'create',nickname:roomName(),playerId:playerId()});
    ui.room={code:d.code,role:'host',data:d.room,counted:false};
    localStorage.setItem('zhong_room_session',JSON.stringify({code:d.code,role:'host'}));
    startRoomPolling();renderRoom();
  }catch(e){toast('建立失敗：'+e.message)}
}
async function joinRoom(code){
  code=String(code||'').trim();
  if(!/^\d{6}$/.test(code))return toast('請輸入 6 位數字房號');
  try{
    const d=await roomApi('POST',{action:'join',code,nickname:roomName(),playerId:playerId()});
    ui.room={code,role:d.role,data:d.room,counted:false};
    localStorage.setItem('zhong_room_session',JSON.stringify({code,role:d.role}));
    startRoomPolling();renderRoom();
  }catch(e){toast('加入失敗：'+e.message)}
}
async function startRoomBattle(){
  try{await roomApi('POST',{action:'start',code:ui.room.code,playerId:playerId(),questions:makeRoomQuestions()});pollRoomOnce();}
  catch(e){toast(e.message)}
}
async function rematchRoom(){
  ui.room.counted=false;
  try{await roomApi('POST',{action:'rematch',code:ui.room.code,playerId:playerId(),questions:makeRoomQuestions()});pollRoomOnce();}
  catch(e){toast(e.message)}
}
async function answerRoom(selectedId){
  if(ui.room.answering)return;ui.room.answering=true;
  try{
    const d=await roomApi('POST',{action:'answer',code:ui.room.code,role:ui.room.role,playerId:playerId(),selectedId});
    if(d.correct===false)toast('答錯 -50，鎖定 1.5 秒');
    await pollRoomOnce();
  }catch(e){/* 鎖定中或已被搶答，忽略 */}
  ui.room.answering=false;
}
function startRoomTimer(d){
  clearInterval(ui.room.timer);
  const limit=Math.max(5,state.settings.quizSeconds)*1000;
  const deadline=(d.roundStartedAt||Date.now())+limit;
  ui.room.timer=setInterval(()=>{
    const bar=$('room-bar'),sec=$('room-sec');
    if(!bar){clearInterval(ui.room.timer);return;}
    const left=deadline-Date.now();
    bar.style.width=Math.max(0,left/limit*100)+'%';
    bar.style.background=left<2000?'#fb7185':'#22d3ee';
    sec.textContent=(Math.max(0,left)/1000).toFixed(1);
    if(left<=0){clearInterval(ui.room.timer);
      if(ui.room.role==='host'&&ui.room.data&&ui.room.data.status==='playing')advanceRoom();}
  },100);
  if(d.roundWinner&&ui.room.role==='host'&&!ui.room.advancing){
    ui.room.advancing=true;
    setTimeout(()=>{ui.room.advancing=false;advanceRoom();},1800);
  }
}
async function advanceRoom(){
  try{await roomApi('POST',{action:'advance',code:ui.room.code,playerId:playerId()});pollRoomOnce();}catch(e){}
}
async function pollRoomOnce(){
  if(!ui.room.code)return;
  try{
    const d=await roomApi('GET',null,ui.room.code);
    const sig=d=>d?d.status+'/'+d.roundIndex+'/'+d.roundWinner+'/'+(d.guest?d.guest.score:'-')+'/'+(d.host?d.host.score:'-'):'';
    const prev=sig(ui.room.data);
    ui.room.data=d;
    const now=sig(d);
    if(ui.tab==='room'&&(prev!==now||d.status==='waiting'))renderRoom();
  }catch(e){
    if(/找不到|過期/.test(e.message)){toast('房間已過期');leaveRoom(true);}
  }
}
function startRoomPolling(){
  clearInterval(ui.room.poll);
  ui.room.poll=setInterval(pollRoomOnce,900);
}
async function leaveRoom(silent){
  const code=ui.room.code;
  clearInterval(ui.room.poll);clearInterval(ui.room.timer);
  ui.room={code:'',role:'',data:null,poll:null,timer:null};
  localStorage.removeItem('zhong_room_session');
  if(code&&!silent){try{await roomApi('POST',{action:'leave',code,playerId:playerId()})}catch(e){}}
  if(ui.tab==='room')renderRoom();
}

/* ---------- 路由 / 啟動 ---------- */
const RENDER={home:renderHome,study:renderStudy,quiz:()=>{if(!ui.quizQueue.length)startQuiz('today');else renderQuizSetup()},
  wrong:renderWrong,room:renderRoom,library:renderLibrary,badges:renderBadges,settings:renderSettings};
function switchTab(tab){
  if(ui.tab!==tab){state.stats.tabSwitchCount++;save();}
  ui.tab=tab;stopQuizTimer();
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
  document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
  $('view-'+tab).classList.remove('hidden');
  RENDER[tab]();
  window.scrollTo({top:0});
}
async function init(){
  // 先綁按鈕，就算單字載入失敗介面也不會死掉
  document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
  $('brand-home').onclick=()=>switchTab('home');
  $('profile-chip').onclick=openProfile;
  $('modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
  load();syncHeader();updatePill();
  try{
    let res=await fetch('/data/words.csv');
    if(!res.ok)res=await fetch('/words.csv'); // 相容 words.csv 放在根目錄的上傳方式
    if(!res.ok)throw new Error('words.csv 載入失敗');
    BASE_WORDS=parseCSV(await res.text());
    if(!BASE_WORDS.length)throw new Error('words.csv 是空的');
  }catch(e){
    $('loading').innerHTML='單字載入失敗，請確認 words.csv 有上傳到 repo。('+esc(e.message)+')<br><button class="btn" style="margin-top:12px" onclick="location.reload()">重新載入</button>';
    return;
  }
  rebuildWords();save();updatePill();syncHeader();
  $('loading').remove();
  // 還原房間 / 邀請連結
  const inviteCode=new URLSearchParams(location.search).get('room');
  const saved=JSON.parse(localStorage.getItem('zhong_room_session')||'null');
  if(inviteCode&&/^\d{6}$/.test(inviteCode)){switchTab('room');}
  else if(saved&&saved.code){
    ui.room.code=saved.code;ui.room.role=saved.role;
    startRoomPolling();pollRoomOnce();switchTab('home');
  }else switchTab('home');
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('/sw.js').catch(()=>{});
  }
}
document.addEventListener('DOMContentLoaded',init);
