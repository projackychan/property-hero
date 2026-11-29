# Property Hero｜Agent 交接（2026-11-29）

## 專案與預覽

- GitHub 工作副本：`/home/ubuntu/property-hero`；Vite 6 + 原生 JavaScript/CSS。功能 commit `721a6df69fb55a80ebcc1f693db3186c98804f8d`（`feat: link project imagery and enrich property details`）與後續交接文件更新均已推至 `main`／`origin/main`；最新文件 HEAD 請以 `git log -1` 查閱。
- 分支 `main`；最後確認遠端基線 `451898d`。`origin` 為 `https://github.com/projackychan/property-hero.git`。
- WebDev 專案目錄：`/home/ubuntu/propertyhero`。管理式 Preview（交接用，請先確認仍有效）：https://8328-i0cnzrqjtutgu0txesidx-c32c4f93.sg2.manus.computer 。正式網站未發布；需以 WebDev 專案設定確認 `publishing.auto_publish=false`。
- WebDev checkpoint：`1941a4e7bfc69336c433d56299b3e6e798ddffc7`，已推至 WebDev `origin/main`。保留 GitHub 版 `vite.config.js` 的五個明確項目路由 rewrite，勿以 WebDev 版覆蓋。兩份副本已分別正常提交／推送；不可 force-push。

## 本輪改動

- 首頁每張可瀏覽項目圖片卡可直接進詳情頁；保留描述性 alt，與 WhatsApp CTA 分開、沒有巢狀連結。
- 詳情頁間距更緊湊並增加物業展廳感：樓盤索引圓章、建築圖紙細網格、非對稱現場／示範單位圖像、圖則底紋與錯落揭示；保留海岸定位線、主 CTA「查詢及預約參觀」、圖庫／圖則次要導覽、品牌色與字體。新增互動尊重 reduced-motion，圖片放大僅限 hover 裝置。
- 同步 PH brand mark、favicon，加入 Refresh Platform 設計轉譯研究；不顯示逐圖來源／用途 UI。

## 路由

`/`, `/projects`, `/la-mirabelle`, `/mount-grand`, `/the-atlas`, `/sierra-sea`, `/chester-ii`, `/park-silicon`, `/33-clear-water-bay`。路由 manifest：`public/manus-routes.json`。

## 驗證與後續

- WebDev 與 GitHub 工作副本均已 `npm run build`；`node --check src/main.js`、`node --check vite.config.js`、`git diff --check` 通過。管理式 Preview 九個頁面路由均 HTTP 200，`/manus-routes.json` 亦 HTTP 200 且含九路由；首頁圖片連結使用各項目 slug。WebDev 截圖檢視七個桌面詳情頁及首頁、擎海、海瑅灣 I 三個 375px 手機首屏。
- 保留尚未解決的圖片再用權確認、擎海／西沙／33 清水灣單頁圖則、部分水印原檔問題；不得擅自去水印或破壞原圖。
- WebDev checkpoint 與 GitHub `main` 更新均已保存。已確認 `publishing.auto_publish=false`；網站未正式發布。管理式 Preview 可用來查看，交接 URL 使用前請再核實專案設定。

研究補充：五個新盤交叉查核、索引編號、圖片缺口與照片提交表已納入 `research/five-new-launches/`；候選圖片原檔沒有重複複製進 GitHub，以免擴大 repo，網站實際使用素材仍在 `public/assets/`。新增樓盤操作流程位於 `skills/add-new-property-project/`。

## 第七輪交接補記（2026-11-29）
- GitHub 副本已同步七份逐盤核實研究檔（`research/property-detail-content/01-*.md` 至 `07-*.md`）、更新後的 TODO 與本輪交接資訊，以及已核實地址、會所／設施、圖則、索引移除和圖片素材修改。
- 詳情頁優先突出項目位置；不在客戶介面展示美聯內部索引。明翹峯索引卡採用售樓展示場樓宇模型照，不是室內示範單位相片。擎海為第2期頁面，保留第2期官方圖則文件，不混用第1期圖則。
- 多期設施的開放、住戶使用及分期安排未核實時，以限制說明呈現；規劃效果圖、施工照及整體項目參考照沒有稱作落成實景。
- GitHub 工作副本已通過 build、JS 語法與 diff 檢查並推送至 `main`；專屬 `vite.config.js` 詳情路由 rewrite 保持原樣。GitHub `main` 是程式碼同步副本，正式網站未發布。

## 最終保存狀態（2026-11-29）
- GitHub 本輪程式與素材同步 commit `f1d8a9f7ece0566ffaf6b508eb1a489852d1b565` 已推送至 GitHub `main`；七份逐盤研究檔及兩份綜合研究紀錄均已同步。
- WebDev `main` 已保存 checkpoint `fde8b464b727405ec974c8f26418bda0375c2cc2`；其靜態建置宣告為 `npm ci && npm run build`，輸出 `dist`。
- WebDev `publishing.auto_publish=false`，網站未正式發布。九個路由、路由 manifest 與五項新增素材於預覽均 HTTP 200；公開 bundle 未發現 Midland P／E 內部索引碼。
