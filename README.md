# 仲仲的單字挑戰 v5

學測 1000 單字 × 間隔重複（SRS）× 5 秒極速驗收 × 房間對戰 PWA。

## 檔案結構

```text
index.html          首頁骨架
styles.css          樣式
app.js              主程式（學習、驗收、錯題本、單字庫、勳章、對戰）
data/words.csv      1000 單字（改單字只改這個檔）
manifest.json       PWA 設定
sw.js               離線快取（Service Worker）
icon-192.png / icon-512.png / apple-touch-icon.png
api/rooms.js        房間對戰後端（Vercel Serverless）
firebase-rules.json Firebase Realtime Database 規則範本
```

## 部署步驟

1. 把這包檔案全部上傳到 GitHub repo（覆蓋舊檔即可，舊進度會自動遷移）。
2. Vercel 會自動重新部署，不用改任何設定。
3. 房間對戰需要 Vercel 環境變數（Settings → Environment Variables）：
   - `FIREBASE_DB_URL`：例如 `https://你的專案-default-rtdb.firebaseio.com`
   - `FIREBASE_DB_SECRET`：Firebase 主控台 → 專案設定 → 服務帳戶 → 資料庫密鑰
   - ⚠️ 這兩個值只放 Vercel 環境變數，絕對不要寫進程式碼或上傳 GitHub。
4. Firebase Realtime Database 規則請用 `firebase-rules.json` 的內容
   （主控台 → Realtime Database → 規則 → 貼上 → 發布）。
   後端是用 secret 存取的，所以規則可以全關，別人直接連資料庫會被擋。

## 功能

- 今日任務：到期複習的舊字 + 新字自動排程（間隔 1→3→7→14→30→60 天）
- 四種題型：看英文選中文、聽發音選字、拼字、例句填空
- 錯題本：答錯自動收錄，熟練度 Lv2 自動畢業
- 學習日曆、正確率、最弱單字、學測倒數
- 單字庫搜尋 / 編輯 / 刪除 / 匯入自訂單字
- 進度備份匯出 / 匯入（換手機用）
- 房間對戰：邀請連結、再來一局、擋第三人、答案不外露給前端
- PWA：可加到手機桌面，離線也能背（對戰需要網路）

## 改單字

編輯 `data/words.csv`，欄位：`id,word,pos,ipa,meaning,collocation,example`。
新增單字 id 不要跟現有重複（例如 `g1001`）。
