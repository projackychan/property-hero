

## 第二輪深度優化

- [x] 使用已核實的官方 LA MIRABELLE I desktop／mobile hero 素材，並在 hero、社交預覽及圖片說明中清楚標示「官方網站宣傳視覺／畫家想像／非實景」。
- [x] 保留及分層現場施工相片、示範單位圖片、泳池效果視覺及將軍澳地段參考圖；每張圖片要有描述性 alt、用途 label、來源／provenance reveal，禁止把參考圖寫成海瑅灣 I 實景。
- [x] 加入 sticky project fact rail、scroll progress、section reveal、低幅 hero parallax、圖片及 FAQ 微互動；所有 hover 都有 focus／tap 替代，並支援 `prefers-reduced-motion`。
- [x] 燈箱支援可點擊上一張／下一張、左右方向鍵、Escape、背景點擊關閉、transition、focus trap 及關閉後焦點還原；手機不應被 fixed CTA 或 lightbox 控制遮擋。
- [x] 表單顯示提交狀態及 WhatsApp 開啟 feedback；如瀏覽器阻擋 popup，提供可點擊 fallback link；維持 `85253241737`、required 欄位、accessible status 及原有訊息內容。
- [x] 地段／圖片敘事只使用已核對的項目及康城公開資料；價格、可售單位、距離、景觀及 I／II 合計設施資料不得虛構或誤寫成 I 期獨有。
- [x] 官方 hero 及三張地段參考圖均有可展開來源揭示；hero 連結官方 LA MIRABELLE 網站，Canon、Substack 及美聯物業參考圖分別保留來源標籤，並明確聲明不代表海瑅灣 I 實景。
- [x] 為 `/projects`、`/la-mirabelle` 及 `/mount-grand` 建立 route-level initial HTML head，包含 crawler-visible title、description、canonical、OG/Twitter 及基本 JSON-LD；Vite dev／preview 對無尾斜線 URL 直接 rewrite 到對應 entry。

## 第二輪驗收條件

- [x] `npm run build`、`node --check src/main.js` 及 `git diff --check` 通過。
- [x] `/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/manus-routes.json` 回應正常；unknown route 仍安全 fallback。
- [x] 1280px、768px、375px 檢查 hero crop、official mobile art direction、sticky rail、gallery、provenance、表單及底部 CTA，沒有水平溢出、文字裁切或 broken image。
- [x] DOM audit 檢查 title、description、canonical、OG/Twitter、H1/H2、JSON-LD、alt、用途標籤、官方圖片載入及 provenance links。
- [x] reduced-motion audit 確認 reveal、parallax、lightbox transition 會回退；低階手機優先 lazy-load 非首屏圖片並保留 CLS 尺寸。
- [x] 對照 `benchmark-research.md` 及 `research-notes.md` 做一次 read-only UX／內容 review，確認圖片 provenance、三層敘事及 CTA 層級沒有倒退。
- [x] 更新第二輪 checkpoint commit，fetch 並 push 到 `origin/main`；只報告 checkpoint SHA，不把 checkpoint 說成已公開發布。
