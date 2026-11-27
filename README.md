# Property Hero

香港一手新盤導流網站，使用 Vite、原生 JavaScript 及 CSS 建立。主頁 `/` 與 `/projects` 是全港新盤索引，按地區瀏覽項目；目前包含海瑅灣 I La Mirabelle 及北角明翹峯 MOUNT GRAND。

## 開發

```bash
npm install
npm run dev
npm run build
```

開發服務使用 port 3000。主要路由如下：

- `/`、`/projects`：全港新盤索引
- `/la-mirabelle`：海瑅灣 I，物業編號 `P000001226`
- `/mount-grand`：明翹峯 MOUNT GRAND，物業編號 `E000019788`
- `/manus-routes.json`：公開路由 manifest

## 重要規則

所有 WhatsApp／電話 CTA 使用 `+852 5324 1737`。新增樓盤必須先核實廣告物業編號，並以至少兩個公開物業／代理來源交叉核對；不要把中介平台的 Ref no. 當成物業編號。圖片若屬公開參考素材，頁面必須標註「公開圖片／僅供參考」。

詳細交接資料見 [`HANDOFF.md`](./HANDOFF.md)，可重用新增樓盤流程見 [`skills/add-new-property-project/SKILL.md`](./skills/add-new-property-project/SKILL.md)。
