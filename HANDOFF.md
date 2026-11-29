# Property Hero｜工作交接（2026-11-28）

## 目前真實狀態

- 專案目錄：`/home/ubuntu/property-hero`。Vite 6、原生 JavaScript、原生 CSS；本地開發預覽為 `http://127.0.0.1:3000`。
- 主要路由：`/`、`/projects`、`/la-mirabelle`、`/mount-grand`；路由清單為 `public/manus-routes.json`。
- Git 分支 `main`；檢查時 `HEAD` 與 `origin/main` 都是 `bea7d0a`（`docs: add CTA conversion handoff brief`）。唯一 remote `origin` 指向私有 GitHub `https://github.com/projackychan/property-hero.git`。
- **目前工作副本未提交；沒有已確認的 Manus remote 或本輪 Manus checkpoint；未推送本輪變更。** 不要把舊交接文件曾寫的 `e52d951`、`github` remote 或已完成 checkpoint 當成目前已驗證狀態；不要 force-push。
- 現有未提交工作包括 CTA 及圖片卡片更新、研究筆記／TODO／本交接文件，以及本輪新增的圖片素材。若要提交或推送，需先核實 canonical remote／checkpoint 流程並取得適當授權。

## 產品與受保護資料

Property Hero 是香港一手新盤索引及導流網站，並非發展商官方網站。現有 WhatsApp／電話 CTA 必須維持 `+852 5324 1737`，WhatsApp URL digits 為 `85253241737`。首頁選盤器在選擇項目後才可開啟 WhatsApp；項目頁 CTA 帶入項目名稱；一般查詢有獨立分流；手機固定 CTA 考慮 safe-area。不可因素材更新改動這些 CTA 行為或既有路由。

已核實核心資料：海瑅灣 I／LA MIRABELLE 位於康城路 1 號、LOHAS PARK Phase XIIIB，廣告物業編號 `P000001226`；Kerry Properties 公布的 2,550 伙是 I、II 合計，不可寫成 I 期單獨數據。明翹峯／MOUNT GRAND 位於北角堡壘街 66 號與建華街 57 號，公開物業編號 `E000019788`。售價、可售單位、付款計劃、距離、景觀、會所數據、交樓標準及銷售日期須以最新官方公布及售樓說明書為準。

## 本輪圖片卡片素材

七個樓盤來源與限制詳記於 `research-notes.md`。海瑅灣 I 使用 `public/assets/references/la-mirabelle-site-construction-apr-2026.webp`，Wikimedia Commons 標示 CC0 1.0，為 2026-04-09 施工照；標示工地實拍、樓宇仍在施工，不是落成外觀。明翹峯使用 `mount-grand-north-point-aerial-2026-06.webp`，是官方北角附近修飾航拍，項目約略位置為合成標示，不是明翹峯建築實照。擎海使用 `the-atlas-yau-tong-aerial-2026-07.webp`，是官方油塘附近修圖航拍，光束只示意位置，不代表建成外觀或實際環境。

西沙／SIERRA SEA 使用 `sierra-sea-press-photo-2025-02.webp`，新地 2025-02-13 新聞稿影像，附近／在建期、經電腦修飾，不能代表現況；前一版的 `centanet-sierra-reference.jpg` 保留但不再供此卡使用。映匯／CHESTER II 使用 `chester-ii-official-composite.webp`，官方合成視覺，前景樓宇為設計概念圖，背景為附近無人機實景並經修色，並非項目實景。

PARK SILICON 目前沒有可核實實景，使用「目前未有可核實實景」佔位並連官方鳥瞰照片頁。33 清水灣官方航拍文件含政府版權且明言未經許可不得複製；卡片不嵌入航拍，改用說明原因的佔位並連官方 PDF。33 清水灣地區為牛池灣，不是清水灣區。

官方來源不等於開放再用授權。明翹峯、擎海、西沙及映匯圖片的公開使用權仍須在正式公開前確認；不要因 source link 或下載為本地檔便視為獲授權。每張卡都應保留描述性 alt、用途 label、可追溯來源連結及不冒稱實景的說明。不要把官方效果圖、合成圖、施工照、示範單位或地段參考圖稱為落成實景。

## CTA、篩選及無障礙注意

首頁／項目索引的選盤器預設不可確認；選擇後訊息預覽與 WhatsApp URL 一致，Escape 關閉後還原焦點。詳情頁 WhatsApp 訊息帶入對應樓盤；一般查詢有不同訊息；電話固定使用 `85253241737`。地區 filter 使用 `data-district`；「資料待更新」使用獨立 `data-status="pending"` 判斷，不可依賴地區名稱。佔位需保留可讀文字；來源連結使用原生 `<a>` 語義，不可把含來源連結的整個容器標成 `role="img"`。

## 本輪驗收結果

本輪程式碼變更後已重跑 `npm run build`、`node --check src/main.js`、`node --check vite.config.js`、`git diff --check`；build 完成，語法與差異檢查回傳通過。`/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/manus-routes.json` 在本地預覽均回應 HTTP 200。

Playwright 在 1280×900、768×1024、375×844 檢查四個主要路由，共 12 組合：沒有水平溢出、broken／pending images、console errors 或 failed requests。選盤器未選時沒有 href 且 aria-disabled；選取後預覽與 WhatsApp URL 相同，Escape 可關閉並還原焦點。卡片專項確認七卡、五張圖片、兩個佔位與七個來源連結；五張圖片均載入且 alt 非空。港島／九龍／新界篩選顯示 1／3／3 張，「資料待更新」顯示 5 張。375px 最後卡片的查詢連結與固定 CTA 沒有交疊；未知路由顯示自訂 not-found 畫面。

## 尚待處理

1. 正式公開前確認明翹峯、擎海、西沙及映匯官方素材的再用授權；不要自動複製 33 清水灣政府版權航拍。
2. 目前未有 Manus remote／本輪 checkpoint；保持未提交、未推送，直至 remote／checkpoint 流程及適當授權核實。
3. 前次 `npm ci` audit 顯示 2 項相依套件弱點（1 moderate、1 high），本輪未自動修復亦未升級依賴。

## 常用檔案

- `src/main.js`：路由、卡片 renderer、來源連結、選盤器、WhatsApp 流程與 filter。
- `src/styles.css`：頁面視覺、響應式規則、手機固定 CTA 及卡片佔位樣式。
- `research-notes.md`：素材來源、用途、地點關聯與授權限制。
- `TODO.md`：本輪已完成驗收與仍待處理事項。


## 第七輪：位置優先、會所與圖則補齊（2026-11-29）

- 已將客戶頁上的 Midland P／E 索引隱藏；公開程式碼及結構化資料不含索引編號。
- 七個項目詳情頁均加入／補強位置資訊及 Google Maps 入口。海瑅灣 I 與明翹峯沿用各自頁面；其餘五盤使用共用 renderer 的地址卡、設施區及圖則區。
- 明翹峯沒有住客會所，頁面明確寫明不設；海瑅灣 I、擎海、映匯、PARK SILICON、西沙及 33 清水灣均標示規劃狀態、未核實開放或分期使用安排，未把規劃配套描述為現時已開放。
- 擎海頁維持第 2 期官方 PDF 圖則入口；第 1 期示範單位保留清楚說明「非第 2 期戶型」，沒有套用第 1 期圖則。因地址來源涉及擎海 I，二期位置文案不把東源街臨時門牌寫成已核實的二期門牌。
- 新增本地會所素材：`public/assets/projects/the-atlas-club-impression.webp`（效果圖）、`sierra-sea-club-photo.jpg`（整體項目實景參考）、`park-silicon-pool-impression.webp`（效果圖）。兩張新索引圖已保留：明翹峯售樓展示場模型、擎海施工現場；不把模型、效果圖或施工相片稱作落成實景。來源與查核保留於 `research/property-detail-content/2026-11-29-verified-project-content.md` 和 `research/preview-edits/2026-11-29/source-validation.md`。
- 最新驗證：`npm run build`、`node --check src/main.js`、`node --check vite.config.js`、`git diff --check` 通過；九個頁面路由、`/manus-routes.json` 及七項本地素材 HTTP 200。公開 JS bundle 未發現 Midland P／E 索引碼。
- WebDev 專案仍綁定 `/home/ubuntu/propertyhero`，端口 3000；`publishing.auto_publish=false`。本輪不正式發布。WebDev `origin` 是專案 artifact remote，GitHub 專用副本為 `/home/ubuntu/property-hero`，兩份程式尚待本輪必要檔案整合／提交。

## 第七輪交接補記（2026-11-29，最終狀態）
- 七份逐盤核實研究檔 `research/property-detail-content/01-*.md` 至 `07-*.md` 已納入本輪版本；GitHub 副本亦同步七份逐盤檔、綜合核實備忘及 preview 圖片來源查核。
- 客戶頁不展示美聯內部索引；位置資訊置前，七個詳情頁均有位置／地圖、圖則及會所／設施資訊，未核實或規劃中內容清楚保留限制。
- 明翹峯索引卡圖片為售樓展示場樓宇模型照，並非室內示範單位相片。擎海第2期頁只連第2期官方圖則文件，不混用第1期戶型。
- WebDev 專案目錄 `/home/ubuntu/propertyhero` 綁定 Manus 管理式專案；GitHub 工作副本 `/home/ubuntu/property-hero` 使用獨立 GitHub remote。GitHub `vite.config.js` 的八個詳情路由 rewrite 必須保留，不以 WebDev 版本覆蓋。
- 兩份副本已分別完成 build、JS 語法與差異格式驗證；WebDev `origin/main` 已推送並記錄 checkpoint，GitHub `origin/main` 已獨立同步。本輪未正式發布。

## 最終保存狀態（2026-11-29）
- WebDev 程式與研究內容 commit `fde8b464b727405ec974c8f26418bda0375c2cc2` 已推送至 `origin/main` 並保存為 checkpoint；後續交接文件更新亦會另行保存。
- 已設定靜態建置宣告 `npm ci && npm run build`，輸出目錄 `dist`，僅供可重現建置；`publishing.auto_publish=false`，網站未正式發布。
- WebDev 工作樹仍有既存未追蹤目錄 `handoff/`、`research/asset-candidates/`、`research/five-new-launches/`、`skills/`；不應在後續提交中順手納入。
