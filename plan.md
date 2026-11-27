

## 第二輪實施補充：evidence-led motion

第二輪沿用「編輯式海岸住宅」方向，並把對標研究落實為三層路徑：官方／公開宣傳 hero 建立氣氛；sticky facts、地段敘事及圖片 provenance 提供可核對證據；FAQ、來源區、表單及 WhatsApp 完成轉換。這是 Extension／Preserve 模式，不重寫原有 SPA 路由及資料流。

### 新增設計決定

- Hero 使用官方已核實的 LA MIRABELLE I 宣傳素材，桌面與手機採獨立圖片構圖；所有 hero 文案及標籤明確寫「官方網站宣傳視覺／畫家想像／非實景」。
- 以 `provenanceMarkup()` 作共用來源揭示元件，顯示影像用途、來源連結及短版 disclaimer；第三方地段參考仍獨立於項目圖庫。
- 以 sticky project fact rail、scroll progress、section reveal、低幅 hero parallax、圖片 hover／focus reveal、lightbox transition 及表單狀態回饋建立動效層級；不加入沒有證據支持的重型視差、WebGL 或不可跳過 preloader。
- Lightbox 支援 Escape、左右方向鍵、圖片切換、focus restoration；`prefers-reduced-motion` 下回退為靜態內容。
- 手機優先使用 lazy loading、明確圖片尺寸、獨立 hero asset、底部 CTA safe area 及無 hover 依賴的 provenance 展開。

### 第二輪實作檔案

- `src/main.js`：官方 hero、圖片用途及來源 metadata、fact rail、provenance drawer、lightbox navigation、scroll motion、表單 feedback。
- `src/styles.css`：hero media layer、progress、sticky rail、provenance detail、transition、focus、mobile 及 reduced-motion。
- `public/assets/official/`：官方 hero desktop、horizontal、vertical 素材。
- `research-notes.md`：官方聲明、28Hse／HKT 交叉核對、素材用途及淘汰清單。
- `benchmark-research.md`：五個香港新盤展示網站的交叉對標 synthesis。
- `TODO.md`：第二輪交付及驗收條件。
