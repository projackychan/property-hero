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

## 第四輪：多期屋苑索引與展廳式視覺改版（2026-11-28）

- [x] 使用者確認美聯平台索引作為樓盤物業編號來源；同一屋苑即使有第1、2、3期，也只保留一張卡，卡片只顯示最新一個已核實的美聯新盤 P 編號；跨期資料不得把單一期數的伙數／面積冒充整個屋苑數據。五盤最新一期編號核查已完成。
- [x] 使用者確認展廳式圖片索引方向：延續現有海藍、深海墨綠、暖米白和砂岩金；獨立設計 PH／海平線 icon；加強但不阻塞互動的動態效果；網站介面不顯示逐張圖片來源或用途。
- [x] 五個新盤各自只出現一張屋苑卡，並使用最新已核實美聯 P 編號：擎海 `P000001305`（第2期）、西沙 SIERRA SEA `P000001279`（第2C(2)期）、映匯 CHESTER II `P000001292`、PARK SILICON `P000001272`（第2期 PALO SPRINGS）、33 清水灣 `P000001299`（目前核實第1期）。只展示已交叉驗證且與全盤口徑相符的資料；擎海第3期及33清水灣後續期數 P 編號未核實時不猜測。來源及期數證據只留內部研究檔。
- [ ] 圖片必須與項目或附近地點相關，且有 Property Hero 網站展示權；未授權素材不嵌入，政府航拍未獲許可不複製，不用無關 stock 圖冒充現場。裁圖另存、不覆寫原始檔；若是第三方權利水印，先提供已授權無水印版本或處理許可。擎海、西沙、映匯、PARK SILICON、33清水灣圖像缺口見 `research/five-new-launches/image-assets-needed.md`。逐張圖片來源／用途留內部，不在網站 UI 顯示；保留合適 alt 及一般資料免責聲明。
- [x] 索引卡採圖片先行、非對稱展廳版面和清晰資訊層級，參考 onehse-showroom.com 的概念但不複製其品牌資產、商標、配色或文案；保持桌面與手機響應式版面。圖片未補交前使用不冒認實景的項目專屬佔位。（索引版式 v0 已建置，待使用者 Preview 視覺回饋。）
- [x] 原創 PH 建築／海平線品牌圖標作為可重用 SVG 檔，供站內品牌標記與 favicon 引用；動態支援 `prefers-reduced-motion`，並保留鍵盤焦點和觸控替代。
- [x] 保留既有 `/`、`/projects`、`/la-mirabelle`、`/mount-grand` 路由、完整路由清單、區域篩選、燈箱、WhatsApp／電話 CTA、選盤器、SEO 資訊與主要互動；路由及路由清單已以 HTTP 核查。
- [ ] 完成本輪實作後讓使用者在管理式 Preview 檢視；`publishing.auto_publish` 保持 `false`，不正式發布網站。
- [ ] 使用者要求更新 GitHub；驗收方向及收到素材後，比較 `/home/ubuntu/propertyhero` 與 `/home/ubuntu/property-hero`、檢查 GitHub 最新 `main`、保留兩份副本的既有修改，再正常整合推送本輪必要變更；不得 force-push。

圖片補交清單：`research/five-new-launches/image-assets-needed.md`。最新編號整合：`research/five-new-launches/latest-id-synthesis.md`。


## 第五輪素材整合進度（2026-11-29）

- [x] 七個項目的實景／施工照與已核實示範單位候選已複製至 `public/assets/projects/`；原始候選保留在 `research/asset-candidates/`，來源與期數證據保存在內部核對紀錄。
- [x] 擎海、西沙、映匯、PARK SILICON、33 清水灣新增共用詳情頁；路由清單已列出七盤詳情頁；多期示範單位均標明對應期數／戶型。
- [x] 海瑅灣 I 加入官方圖則 PDF 入口；明翹峯加入示範單位照及單頁戶型圖；映匯、PARK SILICON 直接嵌入可讀戶型圖。
- [ ] 擎海、西沙及33清水灣圖則暫連官方樓書 PDF，尚未嵌入精確單頁；海瑅灣 I 官方 PDF 直連回應403，先使用已核對的第三方樓書下載入口。
- [ ] 明翹峯及部分媒體素材仍可見水印；因水印跨越主體且裁除會破壞辨識度，本輪保留來源原貌，需取得無水印授權版本才可再作處理。
- [ ] GitHub 副本仍有既有修改，尚未與本輪 Preview 工作副本完成無損整合及推送；網站未正式發布。


## 第六輪：主頁卡片導覽、詳情頁密度及品牌動態（2026-11-29）

- [x] 主頁按任何可瀏覽新盤的圖片卡，要能進入對應項目頁；不要只可按「了解項目」。以語意化連結實作，圖片保留替代文字及鍵盤焦點，亦不得包住巢狀 WhatsApp 連結。
- [x] 每一個新盤分頁減少過多空白位置並令視覺更豐富；涵蓋五個共用 renderer 詳情頁及海瑅灣 I、明翹峯獨立 renderer。透過相片拼貼、索引圓章、建築圖紙底紋及圖則區塊增加與物業主題相關的視覺層次；保留項目內容與查詢轉化路徑，不以刪資料製造密集感。
- [x] 參考 https://peekpaper.com/2026/09/30/refreshplatform-com 及其原站 https://refreshplatform.com/，選用適合物業客源及查詢轉化的設計概念；增加 Property Hero 獨特感和有目的的動態效果，同時保留原品牌理念。
- [x] 使用者於 2026-11-29 確認沿用 Property Hero 原色／字體、Refresh 主次 CTA 及海岸定位線概念與上述動態強度。
- [x] 依核准方向建立／更新管理式 Preview；詳情頁留白及動態細節已更新，動態尊重 `prefers-reduced-motion`，CTA／鍵盤導覽保持可用；已確認 `publishing.auto_publish=false`。
- [x] WebDev／GitHub 建置、語法、差異檢查通過；九個頁面路由及 manifest HTTP 200、路由清單九項；主頁圖卡採各項目 slug 連結，reduced-motion 樣式已核對。WebDev checkpoint 及 GitHub main 已正常推送；`publishing.auto_publish=false`，未正式發布。

- [ ] 保留舊有待辦：正式公開前確認未核實圖片再用權；擎海、西沙、33 清水灣尚未嵌入單頁圖則；部分水印素材未移除；不要破壞原圖。


## 第七輪：客戶視角、位置優先與會所／圖則（2026-11-29）

- [x] 公開頁面不顯示供內部識別使用的美聯平台索引；移除詳情頁可見索引號及結構化資料中的索引值，保留位置、期數等客人需要的資訊。
- [x] 每個項目詳情頁優先讓訪客看清楚項目所在區域／地址，並有地圖入口；只呈現有來源支持的地點描述，不以模糊搜尋結果冒充精確地址。
- [x] 每個項目詳情頁均有平面圖入口或可讀圖則，以及會所／設施介紹；擎海保留第2期官方圖則文件入口，沒有把第1期圖則混入。未能核實的開放狀態及分期住戶使用權均明示。
- [x] 素材以與樓盤或附近地點直接相關者優先；模型、效果圖、施工照與實景分別用準確 alt／caption，不使用無關 stock；圖片來源及用途資訊不在客戶 UI 展示。
- [x] 保留既有項目路由、WhatsApp／電話查詢流程及 Property Hero 品牌；管理式 Preview 仍可用，`publishing.auto_publish=false`，本輪沒有正式發布網站。

本輪資料來源及限制記錄於 `research/property-detail-content/2026-11-29-verified-project-content.md`；圖片素材核對記錄於 `research/preview-edits/2026-11-29/source-validation.md`。建置、語法、差異檢查通過；九個頁面路由、路由 manifest 及七個代表性新增／現有本地資產均 HTTP 200。WebDev checkpoint 及 GitHub 推送狀態以交接紀錄更新為準。


## 第八輪：七個項目頁圖片、平面圖與官方樓書（2026-11-29）
- [x] 七個樓盤詳情頁（海瑅灣 I、明翹峯、擎海、西沙 SIERRA SEA、映匯 CHESTER II、PARK SILICON／PALO SPRINGS、33 清水灣）均提供可辨識的發展商官方售樓說明書連結；顯示正確期數／項目名稱，外部連結於新分頁開啟，來源連結使用官方已核實頁或 PDF。
- [x] 七個項目頁均以更清楚的圖片編排區分項目／現場照片、示範單位、會所／設施圖像與平面圖；每張相片保留描述性 alt、合適的期數／樓層／戶型 caption，並準確區分實景、施工照、模型或效果圖。
- [x] 提升可讀平面圖的視覺份量；已有本地平面圖素材的頁面以可讀大圖呈現並可放大，未有核實單頁圖則的項目保留官方樓書入口及期數核對說明，不猜圖、不混期、不暗示單位仍可出售。
- [x] 按已確認方向參考明翹峯 Mount Grand 網頁的圖片豐富度及資料層次，但不複製其品牌、文案或不相干樓盤影像；新增參考圖必須與所屬項目相符，保留可追溯來源及圖像權利待確認紀錄。
- [x] 保留 Property Hero 色彩與字體、七個詳情頁路由、既有 SEO／結構化資料、位置與設施文字、所有 WhatsApp／電話 CTA、焦點及鍵盤互動；新增圖庫在桌面與手機可用並尊重 `prefers-reduced-motion`。
- [x] 恢復管理式 Preview 所需的既有 Vite 相依套件與服務；以專案現有指令建置，檢查 JavaScript 診斷、路由 manifest、七個頁面路由及主要圖片／PDF 回應狀態；`publishing.auto_publish` 維持 `false`，不正式發布。
- [x] `src/main.js`、`src/styles.css`、相關素材及內部研究／授權註記完成後，執行 `npm run build`、語法檢查及 `git diff --check`，保存 Webdev checkpoint；若圖像展示權仍未核實，明確保留正式公開前確認授權的待辦。


## 第九輪：七盤圖像化平面圖、示範單位圖片與 Clear answers first（2026-11-29）
- [ ] 七個樓盤分頁的平面圖都以頁內圖片展示，不能只放一條售樓說明書連結；需清楚標示期數、座數／樓層／戶型，使用可核對的官方平面圖原頁，並可打開大圖；售樓說明書連結只能作補充閱讀。
- [ ] 七個樓盤分頁都加入與該項目及正確期數相關的示範單位圖片；使用實際示範單位相片，不可把效果圖、施工照、模型或錯期單位誤稱示範單位實景，並附描述性 alt 與圖說。
- [ ] 任何第三方來源的水印不得被修除／覆蓋；優先搜尋發展商官方無水印原圖或其他合適的乾淨版本。使用者已承諾自行處理來源與授權；如素材仍只有水印版本則應換圖或保留待補，不可用假淨圖。
- [x] 七個項目詳情頁均有「Clear answers first」常見問題區；至少 4 題各盤定制問題，覆蓋準買家真實會比較的資訊，答案直接、有來源支持，並把可變或未公布事項清楚標明待確認。已接入頁面與 FAQPage 結構化資料。
- [ ] 保留既有 Property Hero 色彩與字體、全部七條路由、SEO／結構化資料、地圖／設施文字、既有表單及所有 WhatsApp／電話 CTA；FAQ 與圖庫支援鍵盤與手機使用，尊重 `prefers-reduced-motion`。
- [x] 搜集並記錄各項目平面圖頁碼、圖片原始 URL、期數／單位證據與 FAQ 資料來源；保持圖片與來源記錄可追溯且不混用相鄰期數。未取得乾淨圖的項目保留缺口，不以水印修補圖替代。
- [ ] 執行專案 build、JavaScript 語法、差異、路由 manifest、七頁 HTTP、主要圖檔及外部官方文件連結檢查；保持 `publishing.auto_publish=false`，不正式發布，保存 Webdev checkpoint。
