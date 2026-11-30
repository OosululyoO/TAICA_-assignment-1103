# 好好提案｜政策介紹網站

繁體中文、可直接部署至 GitHub Pages 的靜態政策網站。首頁與政策詳情頁共用 `data/policies.js`，新增一筆資料即可同步更新首頁卡片及獨立政策頁。

## 本機瀏覽

直接開啟 `index.html`，或用任何靜態 HTTP 伺服器提供此資料夾。

## 新增政策

閱讀 [`AGENTS.md`](AGENTS.md) 的資料格式，然後在 `data/policies.js` 的 `window.POLICIES` 陣列新增政策物件。首頁分類篩選與計數會自動依資料生成；政策頁網址格式為 `policy.html?id=<id>`。

目前頁面內容為示範草案，請在正式發布前替換為提供的政策內容並補上來源。

## GitHub Pages

將此專案推送至 GitHub 儲存庫的 `main` 分支，在儲存庫設定中把 Pages 建置來源設為 **GitHub Actions**。之後每次推送至 `main` 都會自動部署。

此為TAICA_生成式AI：文字與圖像生成的原理與實務_國立雲林科技大學衛星課程作業
