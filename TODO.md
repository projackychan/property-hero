## 第三輪素材優化（2026-11-28）

- [x] 七個項目的圖片來源研究已記錄於 `research-notes.md`。
- [x] 將五張具項目／所在地關聯的本地素材接入樓盤卡；保留描述性 alt、畫面用途標籤與可追溯來源連結。
- [x] PARK SILICON 與 33 清水灣移除不相干通用卡片圖，改用明確說明原因的佔位；33 清水灣只連至官方鳥瞰 PDF，未複製政府版權影像。
- [x] 西沙卡改用新鴻基地產 2025-02-13 官方新聞稿附近／在建期修飾影像，不再使用中原地產地段氛圍參考圖；保留原素材檔但不在此卡使用。
- [x] 把已核實地區與「資料待更新」狀態分開；篩選器依 `data-status` 過濾待更新項目，避免地區資料修正破壞原篩選功能。
- [x] `npm run build`、`node --check src/main.js`、`node --check vite.config.js` 及本輪 `git diff --check` 通過；`/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/manus-routes.json` 均回應 HTTP 200。
- [x] Playwright 重查四個主要路由 × 1280／768／375px，共 12 個組合：無水平溢出、broken／pending images、console errors 或 failed requests；CTA 選盤器未選項目不可確認，選擇後預覽與 WhatsApp URL 相同，Escape 關閉並還原焦點。
- [x] 卡片專項測試：7 張卡、5 張本地圖片、2 個實景待補佔位、7 個來源連結；圖片全載入且 alt 非空。港島／九龍／新界篩選分別顯示 1／3／3 張，「資料待更新」顯示 5 張；未知路由以自訂 not-found 畫面 fallback。
- [ ] 除 Wikimedia 圖片頁明確標示 CC0 1.0 的海瑅灣施工照外，正式公開前確認明翹峯、擎海、西沙及映匯官方圖片的再用權；不要把官方來源誤當成開放授權。
- [ ] 目前未建立本輪 commit／Manus checkpoint，亦未推送；Git 工作副本只確認有 GitHub `origin`。先核實 canonical remote／checkpoint 流程並取得適當授權，才考慮提交或推送，不得 force-push。

## 第二輪深度優化已實作範圍

- [x] 使用已核實的官方 LA MIRABELLE I desktop／mobile hero 素材，並在 hero、社交預覽及圖片說明中清楚標示「官方網站宣傳視覺／畫家想像／非實景」。
- [x] 保留並分層現場施工相片、示範單位圖片、泳池效果視覺及將軍澳地段參考圖；每張圖片有描述性 alt、用途 label、來源／provenance reveal。
- [x] 加入 sticky project fact rail、scroll progress、section reveal、低幅 hero parallax、圖片及 FAQ 微互動；hover 有 focus／tap 替代並支援 `prefers-reduced-motion`。
- [x] 燈箱支援上一張／下一張、左右方向鍵、Escape、背景點擊關閉、focus trap 及關閉後焦點還原。
- [x] 表單顯示提交狀態及 WhatsApp 開啟 feedback；瀏覽器阻擋 popup 時提供 fallback link；電話維持 `85253241737`。
- [x] 地段／圖片敘事使用已核對的項目及康城公開資料；不可把 I／II 合計設施數據寫成 I 期獨有。
- [x] `/projects` 及主要項目頁設 route-level initial HTML head、canonical、OG/Twitter、JSON-LD；Vite 對無尾斜線 URL 做對應 entry rewrite。
- [x] CTA 優化已整合：首頁選盤器、詳情頁帶入樓盤名稱、一般查詢分流、手機固定 CTA 與 safe-area 樣式。

## Git／相依套件狀態

目前 `HEAD`／`origin/main` 為 `bea7d0a`（`docs: add CTA conversion handoff brief`）。本工作副本有未提交變更；沒有已確認的 Manus remote 或本輪 checkpoint。`origin` 是私有 GitHub <https://github.com/projackychan/property-hero>，不可宣稱本輪變更已推送。前次 `npm ci` audit 顯示 2 項相依套件弱點（1 moderate、1 high），尚未自動修復；未在本輪圖片工作中升級依賴。


## 展廳式新盤圖庫整合（2026-11-29）

- [x] 七個屋苑一張卡，使用核實的美聯平台索引；明翹峯 E000019788 由美聯一手新盤頁確認。
- [x] 五個新增新盤詳情路由、圖庫與素材已整合；路由 manifest 和 Vite 預覽重寫同步更新。
- [x] 圖片交叉核對資料留在 `research/`，不輸出圖片來源用途標籤到公開介面；仍保留圖片 alt 與一般免責聲明。
- [ ] 擎海、西沙及 33 清水灣平面圖仍連官方售樓書，未抽取單頁；部分來源照有水印未裁除。
- [ ] 保持未正式發布；管理式 Preview 可供檢視。

## 第六輪交接狀態（2026-11-29）

- [x] 首頁項目圖片連結到各自詳情頁；alt、焦點及 WhatsApp CTA 分離。
- [x] 詳情頁留白與視覺層次一併調整，不只縮短間距；使用索引圓章、建築圖紙底紋、不對稱對應樓盤照片及圖則區塊，並尊重 reduced-motion。
- [x] Refresh Platform 概念轉譯研究加入 `research/design-references/`；保持 PH 品牌色、字體及查詢流程。
- [x] 最終雙副本驗證完成；WebDev checkpoint `b74987b3` 及 GitHub `main` commit `721a6df` 已正常推送；`publishing.auto_publish=false`，未正式發布。
- [ ] 保留素材權利、三盤單頁樓書圖則及水印待辦（詳見上文及 HANDOFF.md），不可為完成本輪而抹除。
