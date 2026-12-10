# Property Hero — AGY 交接文件

**交接日期：** 2026-12-10
**交接自：** Muse（一次性改善批次）→ AGY（Antigravity，之後全權管理新增及優化）
**網站：** Property Hero（property-showflat.com）— 香港一手新盤導流網站
**技術：** Vite 6 + 原生 JavaScript + 原生 CSS（冇框架、冇後台）。保留呢個架構，除非 Boss 明確要求重構（見 `AGENTS.md`）。
**本批次改動清單：** 見 `CHANGES-2026-12-06.md`。更早的歷史交接見 `HANDOFF.md`，未完成事項見 `TODO.md`。

---

## 一、Boss 的長期規則（最重要，唔可以違反）

1. **詳情頁不刊任何樓盤實際價格。** 不展示實際售價、呎價、入場價、折扣或付款金額，不按價格篩選。A3 是明確例外：只提供由訪客自行輸入全部假設值的按揭試算；不得預填或暗示任何項目的實際售價，輸入不得保存或傳送。價單／付款計劃查詢導向 WhatsApp，並以發展商最新文件為準。
2. **所有 WhatsApp／電話 CTA 必須用 +852 5324 1737**（WhatsApp URL 數字：`85253241737`）。程式內集中在 `src/main.js` 的 `whatsappNumber` 常數，唔好散寫。
3. **新增樓盤前必須核實廣告物業編號**，並以至少兩個公開物業／代理來源交叉核對；唔好把中介平台的 Ref no. 當成物業編號（完整流程見 `skills/add-new-property-project/SKILL.md`）。
4. **圖片授權未確認，唔好當已授權。** 詳見第三節。官方來源 ≠ 開放再用授權；效果圖、合成圖、施工照、示範單位、地段參考圖唔可以冒稱落成實景；所有公開圖片保留「公開圖片／僅供參考」標示及頁尾免責聲明。
5. **唔好正式發布。** `publishing.auto_publish` 保持 `false`，直至 Boss 明確講可以發布先改。亦唔好 force-push GitHub。
6. 文案用繁體中文／廣東話語氣；唔好虛構樓盤資料；未知路由唔好靜默指向另一個樓盤（現有 404 頁面保留）。

---

## 二、網站架構

### 路由（共 9 條，與 `public/manus-routes.json` 一致）

| 路由 | 頁面 | HTML 入口 | Renderer（src/main.js） |
|---|---|---|---|
| `/` | 全港新盤索引（主頁） | `index.html` | `renderHub()` |
| `/projects` | 全港新盤索引 | `projects/index.html` | `renderHub()` |
| `/la-mirabelle` | 海瑅灣 I | `la-mirabelle/index.html` | `renderDetail()` |
| `/mount-grand` | 明翹峯 MOUNT GRAND | `mount-grand/index.html` | `renderMountGrand()` |
| `/the-atlas` | 擎海 THE ATLAS | `the-atlas/index.html` | `renderProjectDetail()` |
| `/sierra-sea` | 西沙 SIERRA SEA | `sierra-sea/index.html` | `renderProjectDetail()` |
| `/chester-ii` | 映匯 CHESTER II | `chester-ii/index.html` | `renderProjectDetail()` |
| `/park-silicon` | PARK SILICON | `park-silicon/index.html` | `renderProjectDetail()` |
| `/33-clear-water-bay` | 33 清水灣 | `33-clear-water-bay/index.html` | `renderProjectDetail()` |

每頁的 HTML 入口只負責 head（title／description／OG／canonical／JSON-LD）+ SEO fallback + 載入 `/src/main.js`；實際內容由 main.js 按 `window.location.pathname` 路由渲染（檔案最底的 if/else）。

`vite.config.js` 有兩處要同步維護：
- `routeEntries`：dev／preview server 將乾淨 URL rewrite 去對應 HTML 檔；
- `build.rollupOptions.input`：正式 build 的入口清單。
**新增路由時兩處都要加**，否則該頁在 build 後會 404（呢個正正係 2026-12-06 修復的問題）。

### src/main.js 結構

- 頂部常數：`SITE_ORIGIN`、`whatsappNumber`、`lastUpdated`（頁尾「資料整理／更新」日期，改版時記得更新）、`GA_MEASUREMENT_ID`（見第四節）。
- `assets`／`assetMeta`：海瑅灣及共用素材路徑與來源 metadata。
- `hubProjects`（陣列）：索引頁 7 張卡的資料 — `number、slug、district（港島／九龍／新界）、location、phase、name、english、summary、image、alt、status、query（自訂 WhatsApp 訊息）`。卡片由 `projectCardMarkup()` 生成；`data-search` 屬性由 name／english／location／district／phase／summary 組成，供主頁搜尋使用。
- `projectMedia`（物件，以 slug 為 key）：5 個共用 renderer 詳情頁的資料 — `title、phase、type、building（主圖）、flat／flatCaption（示範單位）、plan／planCaption（圖則）、plans（可選，多張圖則陣列 [{src, caption}]，有此欄位時優先於 plan）、planLink／brochureUrl（官方文件）、facts、address、mapQuery、facilityTitle／facilityText／facilityImage`。
- `projectFaqs`：各共用詳情頁的 FAQ（連 FAQPage JSON-LD）。
- 海瑅灣（`renderDetail`）同明翹峯（`renderMountGrand`）係獨立、內容寫死在 renderer 內的頁面，改佢哋要直接改該 function。
- 互動 setup：`setupPage()` 統一呼叫 — 燈箱、圖片來源 provenance、選盤器（`setupProjectPicker`）、預約表格（`setupReserveForm`）、篩選＋搜尋（`setupFilters`）。

### 其他

- 樣式全在 `src/styles.css`（品牌色、字體見 `brand-spec.md`：深海墨綠 #19353a、海藍 #4e7d80、砂岩金 #c7ad8e、暖米白；Noto Serif TC 標題 + Noto Sans TC 內文）。
- `public/`：`sitemap.xml`（9 條 URL，改路由時人手同步）、`robots.txt`、`manus-routes.json`、`site.webmanifest`、`favicon.svg`、`assets/`（網站圖片）。
- `research/`、`research-notes.md`、`handoff/`：內部研究及來源證據，**唔好刪除**，亦唔好當成網站內容發布。

---

## 三、圖片授權狀態（未清，發布前必須處理）

以下係由 `TODO.md`／`HANDOFF.md` 承接的未確認事項，**本批次冇改變呢個狀態**：

- 明翹峯、擎海、西沙、映匯的官方圖片：再用權未確認（官方來源不等于開放授權）。只有海瑅灣施工照有 Wikimedia CC0 1.0 標示。
- 33 清水灣：官方航拍含政府版權，未經許可唔好複製／嵌入。
- 明翹峯及部分媒體素材仍可見水印（TODO.md 第五輪記錄）：水印跨越主體，不可裁走、遮蓋或修除；要取得已授權的無水印版本先可以換。
- PARK SILICON、擎海、西沙、映匯、33 清水灣的圖像缺口清單：`research/five-new-launches/image-assets-needed.md`。
- 處理原則：逐張確認「有 Property Hero 網站展示權」先可以用；未確認的用「相片待補」佔位，唔用無關 stock 圖冒充現場。

---

## 四、本批次（2026-12-06）改咗咩 — AGY 要知的細節

1. **補齊 5 個詳情頁 HTML 入口 + vite build inputs**（見第二節表格）。新增樓盤時跟足同一 pattern。
2. **Sitemap** 已擴至 9 條、lastmod 2026-12-06。
3. **`lastUpdated`** 已改為 2026年12月6日（`src/main.js` 頂部常數）。
4. **Analytics 預留位**：`src/main.js` 頂部 `GA_MEASUREMENT_ID = ''`。Boss 之後俾 GA4 編號你時，填入去就會自動載入 gtag.js；現時留空 = 零外部追蹤。`trackEvent(event, {project, location, path})` 已接好：所有 `wa.me`／`tel:` 連結點擊會以事件委派推 `whatsapp_click`／`phone_click` 入 `window.dataLayer`。
5. **預約表格 lead 安全**：
   - 香港電話驗證：8 位數字，容許空格、連字號、+852／852 前綴；不合格顯示 `#phone-error` 行內訊息並停止提交。
   - 提交後查詢寫入訪客本機 `localStorage` key `ph_enquiries`（陣列，每筆含 timestamp、page、name、phone、unit、visit、message）。**呢個只係訪客自己部機的留底，Boss／AGY 喺後台睇唔到** — 係防 WhatsApp 中斷即全失的最低限度安全網，唔係 CRM。
6. **主頁搜尋**：`#project-search` 輸入框與地區篩選在 `setupFilters()` 內組合運作；卡片靠 `data-search` 屬性比對。新增項目時只要 hubProjects 資料齊，搜尋自動涵蓋。
7. **圖片瘦身**：圖則 PNG 已轉 WebP（檔名由 `.png` 變 `.webp`，引用已更新）；大 JPEG 已重壓（最闊 1600px、q78）。`public/assets` 總量 28,464,307 → 18,925,294 bytes。之後加圖請跟同一標準：圖則用 WebP、相片最闊 1600px。
   - 注意：`park-silicon-phase2-showflat-clean.png`（195KB）未過門檻所以冇轉 WebP。
8. **補圖批次（2026-12-06 同日第二批次）**：
   - 海瑅灣 I 爛圖則已修復：新增 `public/assets/projects/floorplans/la-mirabelle-2b-38a.webp`，係發展商售樓說明書第 11 節（住宅平面圖）分冊第 18 頁（印刷頁 44）原頁渲染 — 第 2 座（2A）及（2B）7–51 樓標準層，涵蓋 38 樓。舊圖說「印刷頁 30」係錯的，唔好改返。
   - `projectMedia` 支援可選 `plans` 陣列（多張圖則）；冇 `plans` 時自動用 `plan`／`planCaption` 單圖，舊格式兼容。西沙（p38 標準層 + p36 第 1 座 1 樓 AL007）及映匯（p14 23 樓 + p4 6/11/18 樓，印刷頁 26）已用 `plans` 展示兩張。
   - 明翹峯圖則區加了售樓書電子第 20 頁（印刷頁 18）「發展項目的布局圖」；電子第 21 頁（印刷頁 19）只係圖例頁，刻意唔展示，唔好當圖則加返。
   - 詳情見 `CHANGES-2026-12-06.md` 的「補圖批次」一節。

---

## 五、待辦（交俾 AGY 跟進）

1. **圖片授權**：完成第三節的逐張確認／替換，先至可以正式公開。
2. **真正 lead 後台**：將 `ph_enquiries` 的 localStorage 安全網升級為後台收集（例如 Google Sheet／Formspree／自建端點），令 Boss 實際收到每筆查詢；表單流程及 WhatsApp 跳轉保持不變。
3. **GA4 編號**：等 Boss 提供 `GA_MEASUREMENT_ID` 後填入（第四節第 4 點），並喺 GA4 後台核實 `whatsapp_click` 事件有正確 project／location。
4. **圖則單頁嵌入缺口**（承 TODO.md）：擎海、33 清水灣尚未嵌入更多精確單頁圖則（現時各有一張已核實圖頁 + 官方樓書連結）。海瑅灣爛圖則已於 2026-12-06 補圖批次修復（見第四節第 8 點）；西沙及映匯已各展示兩張核實圖則。未展示的圖則素材：明翹峯電子第 21 頁係圖例頁（唔使展示）；其餘未用檔案多為舊版重複的建築／示範單位相片（已被較新版本取代），保留原位即可，唔好誤加。
5. **水印素材**：明翹峯及部分媒體圖的水印版本待已授權無水印原圖替換（唔好自行移除水印）。
6. **依賴弱點**：舊交接記錄 `npm ci` audit 曾有 2 項弱點（1 moderate、1 high），本批次未升級依賴；AGY 可安排一次 Vite 依賴審計及升級（升級後必須重跑 build + 全路由檢查）。
7. **發布流程**：Boss 未批准發布前，`publishing.auto_publish` 保持 `false`；要推送 GitHub 先核實 remote／checkpoint 流程，唔好 force-push。

---

## 六、點樣行同驗證

```bash
npm install
npm run dev          # 開發服務，port 3000
npm run check        # 路由、sitemap、素材登記及權利狀態
npm run build        # 預設只輸出 dist-preview/（Preview-only）
npm run check:build  # 驗證建置後路由、sitemap 及 Preview-only 標示
npm run preview      # 預覽 dist-preview，port 3000
npm run release      # 只有所有公開素材權利明確核准後才可通過
```

每次修改後至少執行 build、`node --check src/main.js`、`node --check vite.config.js`，並逐條檢查 9 條路由、`/manus-routes.json`、`/sitemap.xml`。路由及 sitemap 的入口／lastmod 以 `public/manus-routes.json` 為單一來源。預設 build 不會發布；release 模式另受素材權利 gate 阻擋。

### 新增一個樓盤（步驟摘要，完整版見 `skills/add-new-property-project/SKILL.md`）

1. 核實廣告物業編號（兩個公開來源交叉核對），整理地址、期數、戶型、面積等已核實資料，圖片先確認展示權。
2. 在 `hubProjects` 加一張卡（slug 用新路由）。
3. 如用共用 renderer：在 `projectMedia` 及 `projectFaqs` 加該 slug 的資料；如屬重點盤要獨立版面，先至新寫 renderer。
4. 建立 `<slug>/index.html`（抄現有詳情頁 pattern：head、OG 用該盤主圖、Residence JSON-LD、SEO fallback）。
5. `vite.config.js` 的 `routeEntries` + build inputs 各加一項。
6. `public/manus-routes.json` + `public/sitemap.xml` 各加一條。
7. 跑齊上面驗證清單；更新 `lastUpdated`。

## 第八輪：架構還債（2026-12-08；Task 6）

- 七盤目錄、媒體、FAQ、相關樓盤、交通／配套證據、圖庫及素材路徑已由 `src/main.js` 抽到 `src/data/project-data.js`；Vite + 原生 JavaScript/CSS 架構及 renderer 分流保留。CSS 以精確既有色值 token 化，沒有把不同灰綠文字色合併；只移除少量完全重複宣告。
- `ASSET-RIGHTS-REGISTER.json` 及 `.csv` 涵蓋 `public/assets/` 全部 414 檔，逐檔記錄來源狀態與展示權；其中 9 檔（CC0 原施工照及直接衍生尺寸／格式）有明確 CC0 記錄，405 檔仍為 pending。來源可追溯或官方發布均不代表已獲網站展示權。33 清水灣 A／B／D 示範單位映射仍待核。
- `npm run check` 檢查九路由／HTML 入口、靜態與生成 sitemap 路徑及 lastmod、引用素材存在、衍生圖與登記冊完整、SHA-256 及 override 權利狀態。預設 `npm run build` 僅產生 `dist-preview/` 及 `PREVIEW-ONLY.txt`；release 只有每個實際輸出素材均明確獲核准才可進行。
- 驗證紀錄：`npm run check`、`npm run build`、`npm run check:build` 通過；直接執行 `PROPERTY_HERO_BUILD_MODE=release npx vite build` 被 gate 拒絕（405 個 pending/restricted 素材），沒有建立 `dist-release/`。本輪沒有發布、推送或更改 auto-publish 設定。
- Task 7 全站 QA 已完成；最終結果及 checkpoint 見以下驗收紀錄。


## Task 7：全站 QA 最終驗收（2026-12-08）

- 九路由 × 三尺寸（375／768／1440）共 27 張截圖已捕捉並比較；contact sheet 逐頁掃描未見結構位移。Console errors、page errors、bad HTTP、失敗／破損／可見空 src 圖片及水平溢出全為 0。色彩對比修正造成基線像素差異，完整數據見 checkpoint。
- 最終網站 QA：9/9 頁 HTTP 200；242 個連結元素檢查，內部／外部失敗均 0；無標籤連結、破圖、缺 alt、價格金額／促銷詞、FAQ 價格詞、錯誤 WhatsApp、JSON-LD 錯誤或重複 ID 均為 0。網站沒有表格（0 tables）。
- 選盤／燈箱互動測試 4/4 通過。Lighthouse 13.7 行動模式 9/9 報告；Accessibility、Best Practices、SEO 全頁均 100，Performance 94–99，CLS 全為 0；Lab 數據不是 CrUX 或正式 WCAG 認證。
- 修正 logo/gallery/floorplan accessible name 與低對比小字；保留品牌核心色，淺底小字採 `--sea-text:#486e71`／`--muted:#5f6e69`，trust-strip 用白字。移除回 403 的第三方 Century21 PDF CTA，保留發展商官方售樓資料入口。
- 素材權利登記 414 項、351 引用、405 項仍 pending/restricted、9 項 release-eligible；release gate 實測拒絕 release，沒有建立 `dist-release/`。33 清水灣 A／B／D 示範單位映射仍待核。
- The Atlas 官方頁曾短暫 timeout，後續 HEAD／GET 回 200，最後一次全站連結 QA 為 0 外部失敗。專案沒有 `.git` metadata；本輪不提交、不推送、不發布，`publishing.auto_publish=false` 保持不變。
- 最終總報告、QA JSON、27 張截圖、九份 Lighthouse JSON、重跑腳本、SHA-256 及 ZIP checkpoint 位於 `checkpoints/task7-final-2026-12-08/`；以其中 `FINAL-REPORT.md` 為本輪最終驗收摘要。


## Task 9：最終驗收及 AGY 交接（2026-12-09）

- 最終 Preview 來源仍是 Vite 6 + 原生 JavaScript／CSS。修正詳情頁共用 WhatsApp CTA，移除可見的價單、價格、付款安排及電話查詢字眼；按鈕統一顯示「WhatsApp 查詢最新安排」，預填仍帶來源網站及對應項目。
- 最新瀏覽器驗收涵蓋九條路由：`/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/the-atlas`、`/sierra-sea`、`/chester-ii`、`/park-silicon`、`/33-clear-water-bay`，全部 HTTP 200。249 個實際連結元素的內部／外部失敗均為 0；另有 2 個選盤器停用佔位 anchor 尚未選項時沒有目的地。沒有無標籤連結或其他空 href。
- 九頁合計檢查 79 個 WhatsApp 連結，號碼均為 `85253241737`，預填均以 `【來源：Property Hero｜項目：〈項目名〉】` 起首，並有 WhatsApp 圖示及可見文字；錯誤號碼、缺標記或價格字眼均為 0。選盤器 14 個選項、兩個預約表格流程、七個詳情頁手機固定 CTA 全部通過；`tel:` 連結為 0。
- 全頁捲動觸發延遲載入後，九頁共 80 個 `<img>` 元素；73 個有來源的圖片元素成功載入，另 7 個是詳情頁內預設隱藏、開啟燈箱時才指定來源的圖片槽。可見空圖片或破圖、缺 alt、console error、page error、失敗網絡請求及 375／768／1280px 水平溢出均為 0。九頁截圖保留於 Task 9 checkpoint ZIP；GitHub 內 QA JSON 位於 `reports/task9-final-2026-12-09/`。
- 可見頁面文字、FAQ、WhatsApp 預填及編譯後 Preview 均未發現價格／價單／付款字眼或實際價格格式；價格金額匹配為 0。素材權利登記維持 414 項、351 引用、405 項 pending/restricted、9 項 release-eligible；圖片再用權仍按第三節的逐項狀態處理。
- `npm run check`、`npm run build`、`npm run check:build`、`node --check src/main.js` 及 `node --check vite.config.js` 通過。最後一項 `git diff --check` 於 GitHub inspection clone 驗證；主工作副本本身沒有 `.git` metadata。
- `publishing.auto_publish` 的最新平台值本輪未能獨立查證：WebDev `GET config` 回覆 `not_attached`，本輪 session config 也沒有 publishing 欄位。Task 7 handover 曾記錄 `false`；本輪沒有改動此設定。Task 9 源碼及交接文件以一般方式同步到 GitHub `main`；此操作沒有發布網站，也沒有 force-push。要在 AGY 接手前由已綁定的 WebDev 專案重新確認設定。
- 未解事項保持不變：33 清水灣示範單位 A／B／D 戶型對應仍待核；405 項素材展示權仍 pending/restricted，未獲確認的素材只可用於 Preview。不要把本輪 QA 通過解讀為素材授權已取得，亦不要嘗試 release build 或正式發布。
- 本輪最終驗收報告位於 `FINAL-REPORT-2026-12-09.md`，QA JSON 位於 `reports/task9-final-2026-12-09/`。完整源碼快照、重跑腳本、截圖、雜湊清單及 ZIP 交接包保存在本地 Task 9 checkpoint。


## Advanced A：詳情頁深化（2026-12-10）

- A1 銷售時間軸、A2 官方文件中心及 A3 使用者自填假設式按揭試算已完成；A5 開售分析、A6 人工提醒與 PDF 資源、A7 信任／合規欄位及 A8 七盤 SEO／結構化資料亦已完成。每項獨立驗收報告及源碼快照位於 `checkpoints/advanced-a-2026-12-10/A1-sales-timeline/`、`A2-document-center/`、`A3-mortgage-estimator/`、`A5-opening-analysis/`、`A6-lead-magnets/`、`A7-trust-compliance/`、`A8-seo-schema/`。A4 不在本次要求內。
- A3 欄位不預填任何值、不存入 localStorage 或傳送至伺服器；只根據當次頁面輸入估算月供、首期及一般住宅從價印花稅。這項試算不構成任何項目的實際售價展示。
- A5 同區二手呎價因全站禁價規則不展示，改列有來源的二手成交活動觀察；口徑不足時不作趨勢判讀。交通時間沒有可核實分鐘資料時會直接註明未核實。
- A6 WhatsApp 提醒由訪客主動送出查詢後人工跟進；網站沒有後端訂閱、集中收集或自動發送提醒。兩份 PDF 位於 `public/downloads/`。
- A7 牌照、SPOB、公司名稱及廣告日期欄位維持空白，待負責人提供；個別 SRPE 專頁未核實時只連官方搜尋入口。
- A8 關鍵字限於七盤名稱及「盤名＋價單／入票／平面圖／開售」；JSON-LD 包含 `Event` 與 `RealEstateAgent`，不填未顯示的價格欄位。
- 本輪未發布網站、未推送 GitHub、未改 `publishing.auto_publish`。該設定仍按 Task 9 記錄由已綁定 WebDev 專案另行核實；圖片再用權仍未確認，33 清水灣 A／B／D 示範單位映射亦待核，不要將 Preview 素材當作已獲公開展示權。
- 最終瀏覽器 QA 曾發現海瑅灣 I 與明翹峯獨立 renderer 把 WhatsApp URL 字串誤當 callback 傳入 Advanced A 元件；已改為傳入 `whatsappLink` 函式，最小重現、七盤 renderer 測試與海瑅灣 I 瀏覽器回歸均通過。之後改動 `advancedProjectSectionsMarkup()` 參數時，請同時檢查三種 renderer 呼叫點。
- 最終驗收：`npm run check`、`npm run build`、`npm run check:build`、四個 JS 語法檢查及 `git diff --check` 通過；9 路由檢查通過，七個 checkpoint 的 `main.js` 快照均與修正版一致。明翹峯瀏覽器回歸確認六個 Advanced A 區塊、9 個合規 WhatsApp 連結、A3 空白／試算／清除且不改 localStorage、空白合規欄位及無價格 JSON-LD；兩份 PDF 回應 200。完整摘要見 `checkpoints/advanced-a-2026-12-10/FINAL-REPORT.md`。
- 自動發布設定本輪未更改；Task 9 記錄其值未能由未連接的 WebDev 專案獨立查證。AGY 接手後須於已連接專案確認 `publishing.auto_publish=false`。本輪沒有發布或推送 GitHub。
