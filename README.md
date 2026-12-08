# Property Hero

香港一手新盤導流網站，使用 Vite、原生 JavaScript 及 CSS 建立。主頁 `/` 與 `/projects` 是全港新盤索引，按地區瀏覽項目。

## 開發與驗證

```bash
npm install
npm run dev          # 開發服務，port 3000
npm run check        # 路由、sitemap、素材登記及 rights 狀態檢查
npm run build        # 預設只產生 dist-preview/（Preview-only）
npm run check:build  # 驗證 Preview 產物路由、sitemap 及標示
npm run preview      # 預覽 dist-preview，port 3000
```

素材新增／變更後，更新內部全素材權利登記冊：

```bash
npm run assets:register
```

`npm run release` 及直接以 `PROPERTY_HERO_BUILD_MODE=release` 執行 Vite 都會先核對 `ASSET-RIGHTS-OVERRIDES.json`。任何未明確記錄為 `cc0` 或 `licensed` 的素材（包括衍生圖）都會阻擋 release；官方來源本身不代表已取得網站展示權。預覽輸出會包含 `dist-preview/PREVIEW-ONLY.txt`，本專案本輪只更新 Preview，不發布。

## 路由

九條頁面路由與 HTML 入口以 `public/manus-routes.json` 為準：`/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/the-atlas`、`/sierra-sea`、`/chester-ii`、`/park-silicon`、`/33-clear-water-bay`。`/manus-routes.json` 是公開路由 manifest。

## 重要規則

所有 WhatsApp／電話 CTA 使用 `+852 5324 1737`。新增樓盤必須先核實廣告物業編號，並以至少兩個公開物業／代理來源交叉核對；不要把中介平台的 Ref no. 當成物業編號。圖片若屬公開參考素材，頁面必須標註「公開圖片／僅供參考」。33 清水灣示範單位 A／B／D 戶型對應仍待核，不可視為已解決。

詳細交接資料見 [`AGY-HANDOVER.md`](./AGY-HANDOVER.md)、[`HANDOFF.md`](./HANDOFF.md)；新增樓盤流程見 [`skills/add-new-property-project/SKILL.md`](./skills/add-new-property-project/SKILL.md)。
