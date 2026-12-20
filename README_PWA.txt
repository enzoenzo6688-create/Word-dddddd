# 仲仲的單字挑戰 PWA 上傳包

把這個壓縮檔解開後，直接把裡面的檔案丟進你的 GitHub repo 根目錄（再搭配你改名為 `index.html` 的單字挑戰檔）：

- `manifest.json`
- `sw.js`
- `icons/apple-touch-icon.png`（請替換成你裁好的小豬圖 180x180）
- `icons/icon-192.png`（請替換成你裁好的小豬圖 192x192）
- `icons/icon-512.png`（請替換成你裁好的小豬圖 512x512）

記得在你的 `index.html` 的 `<head>` 加上 `manifest` 與 `apple-touch-icon` 連結，並在 `</body>` 前註冊 `/sw.js`。
