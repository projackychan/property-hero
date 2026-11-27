# 海瑅灣 I／Property Hero 深度優化實施計劃

**目標：** 在不破壞現有路由及查詢流程的前提下，將海瑅灣 I 展示頁及新盤索引升級為更專業、貼地、細緻且具轉化力的物業資訊網站，補齊圖片位置，同時改善 SEO、GEO/AEO、可及性及網站 icon。

**架構：** 沿用現有 Vite + 原生 JavaScript 單頁路由架構，不引入新框架。以共用的頁面 metadata、品牌 header/footer、圖片標籤、FAQ／項目摘要及 JSON-LD 結構化資料補強所有公開路由；視覺上以 CSS token、內容節奏及更清晰的卡片元件完成改版。

**技術：** Vite 6、原生 JavaScript、CSS、SVG favicon、JSON-LD、公開／本地網站圖片資產。

## 全域約束

- 所有 WhatsApp CTA 維持 `85253241737`。
- 不虛構價格、銷售狀態、景觀、距離、見證或官方授權；未核實資料使用清楚的待更新／僅供參考標籤。
- 公開搜尋圖片必須保存來源記錄，並在畫面及 alt text 標示「公開圖片／僅供參考」；氛圍圖標示「氛圍參考圖」。
- 保留 `/`、`/projects`、`/la-mirabelle`、`/mount-grand` 及 `/manus-routes.json`。
- Canonical、Open Graph 及 sitemap 只使用已配置的 `https://property-showflat.com` 公開 origin。

## 設計方向

- **Design movement：** 編輯式海岸住宅（Editorial Coastal Residential）。
- **Core principles：** 先講清楚地段與資料，再用影像建立生活想像；留白有節奏；資料卡片精準；每個 CTA 都自然地指向 WhatsApp。
- **Color philosophy：** 深海墨綠建立信任，霧藍承接臨海氣質，砂岩色作暖點與 CTA，米白確保長文閱讀舒適。
- **Layout paradigm：** 以不對稱 editorial rail、編號、細線與影像比例切換段落，避免每段都是中央對稱的普通 grid。
- **Signature elements：** H 型品牌印記、細線編號系統、海岸弧線／羅盤式 orbit、每張圖片下方的來源與用途標籤。
- **Interaction：** 動畫只作進場及 hover 提示，不阻礙閱讀；所有按鈕、表單、燈箱均有 focus、Escape 及 reduced-motion 支援。
- **Typography：** Noto Serif TC 用於項目名及主要標題，Noto Sans TC 用於資料、導航及 CTA；標題採短句，避免過長 SEO 文案破壞視覺。
- **Brand essence：** 「把一手新盤資料，整理成你真正看得明、行得近的下一步。」個性：可靠、清楚、貼地。
- **Brand voice：** 不誇張、不硬銷、先講已知資料再邀請查詢。例句：「先看清楚資料，再安排你的下一步。」、「想睇官方最新安排？WhatsApp 同我哋講。」
- **Wordmark & icon：** 以幾何 H 與海岸水平線組成簡潔 mark；favicon 使用獨立 SVG mark，避免只用文字 H。
- **Signature brand color：** 深海墨綠 `#19353A`。

## 檔案結構與責任

- 修改 `index.html`：補充 favicon、theme、robots、可變 metadata 基礎及社交預覽預設。
- 修改 `app.config.ts`：維持穩定 HTTPS logo URL，改用網站 icon 的公開路徑或已上傳 URL。
- 修改 `src/main.js`：整理 metadata helper、品牌 icon/header、圖片來源標籤、首頁／詳情頁 FAQ 與 JSON-LD、更完整的頁面語義及互動可及性。
- 修改 `src/styles.css`：建立更完整的 token、focus 狀態、hero/卡片/表單細節、手機 sticky CTA、圖片 fallback 與 reduced-motion。
- 新增 `public/favicon.svg`：Property Hero 幾何 H／海岸線 favicon。
- 新增 `public/site.webmanifest`：網站名稱、theme color、icon 及 standalone metadata。
- 修改 `public/manus-routes.json`：保持所有實際公開頁面聲明一致。
- 修改 `research-notes.md`：補記新增／沿用圖片用途及來源策略。
- 修改 `TODO.md`：以交付成果及驗收條件取代初步階段描述。

## 交付任務

### Task 1：穩定 Preview 及診斷
- [ ] 重新啟動平台管理的 Vite dev command，確認 `GET /` 可回應。
- [ ] 註冊 JavaScript diagnostics，修正新增程式碼的 actionable diagnostics。

### Task 2：品牌系統、icon 及共用 SEO 基礎
- [ ] 新增 SVG favicon 及 web manifest。
- [ ] 讓每個路由使用一致的品牌 mark、title、description、canonical、OG/Twitter metadata。
- [ ] 在可索引頁面加入 `RealEstateAgent`／`Residence`、`BreadcrumbList`、FAQ JSON-LD，內容只用已核實資料。

### Task 3：海瑅灣 I 詳情頁內容及視覺
- [ ] 保留現有四張公開圖片，統一顯示用途標籤及描述性 alt text。
- [ ] 在現有敘事中補上可掃讀的資料摘要、FAQ、資料來源／更新提醒，讓搜尋引擎與答案引擎可直接理解項目、地段、戶型、物業編號及查詢方式。
- [ ] 優化 header、hero、section rail、gallery lightbox、表單及浮動 CTA 的層次與 focus 狀態。

### Task 4：新盤索引補圖及轉化
- [ ] 將純文字 placeholder 改為有明確用途標示的氛圍參考圖片／保留待更新狀態，不把 generic visual 當成項目實景。
- [ ] 保留單一 accessible card link，改善地區 filter 的 tab semantics、空結果狀態及卡片資訊密度。
- [ ] 加入索引頁 FAQ/內容摘要，讓「香港一手新盤」、「按地區瀏覽」等意圖有可索引內容。

### Task 5：驗收
- [ ] `npm run build`、`git diff --check` 通過。
- [ ] 確認 `/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/manus-routes.json` 回應正常。
- [ ] 檢查 375px、768px、1280px 視窗截圖，確認沒有溢出、文字裁切、CTA 遮擋或圖片 broken。
- [ ] 檢查 `title`、description、canonical、OG/Twitter、JSON-LD、H1/H2、alt text、favicon 及 WhatsApp number。

## Review focus

- 深層路由直接載入時必須仍有正確頁面 metadata，而不是只依賴首頁預設。
- 所有圖片都要有可理解的 alt text 及用途標籤，避免誤導為實景或官方素材。
- 手機底部 CTA 不得遮擋表單內容，且 touch target 需足夠大。
- filter、lightbox、表單及焦點狀態要可用鍵盤及 Escape 操作。
- unknown route 不應靜默渲染另一個物業頁；應維持現有安全 fallback 或明確索引頁。
