# TODO

## 交付成果

- [x] 建立更專業、貼地的 Property Hero 品牌系統：海岸住宅 editorial 視覺、幾何 H／海岸線 icon、favicon 及 web manifest。
- [x] 深度打磨海瑅灣 I 詳情頁：首屏資訊層級、資料摘要、地段敘事、圖片來源標籤、周邊參考圖、會所圖集、FAQ、來源區及 WhatsApp 預約流程。
- [x] 補齊新盤索引中的圖片位置：已完成項目使用項目圖片；未完成項目使用清楚標示的公開／氛圍參考圖，禁止把參考圖當成實景。
- [x] 完善 SEO：每條公開路由有獨立 title、description、keywords、canonical、Open Graph、Twitter Card、robots、sitemap 及路由 manifest。
- [x] 完善 GEO/AEO：加入可掃讀的項目資料、FAQ、來源連結、更新日期、JSON-LD（Organization、WebSite、WebPage、Residence、BreadcrumbList、FAQPage）。
- [x] 保留並統一所有 WhatsApp CTA，使用 `85253241737`，包含 header、hero、表單、浮動按鈕、手機 CTA、footer 及未完成項目卡片。
- [x] 支援手機、平板及桌面版，補上 focus 狀態、鍵盤 Escape 關閉燈箱、prefers-reduced-motion 及圖片 width/height 屬性。

## 驗收條件

- [x] `npm run build` 通過，`git diff --check` 沒有格式錯誤。
- [x] `/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/manus-routes.json` 回應正常；unknown route 不靜默顯示另一個項目。
- [x] 桌面 1280px、平板 768px、手機 375px 沒有水平溢出、文字裁切、破圖或固定 CTA 遮擋內容。
- [x] 圖片均有描述性 alt text；公開／參考圖片均有可見用途標籤。
- [x] 每條公開路由均有正確 H1、H2、metadata、canonical、JSON-LD；首頁 raw HTML 有可讀 fallback 內容。
