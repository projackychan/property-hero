# Property Hero AI Handoff

## 目前狀態

Property Hero 是香港一手新盤索引及導流網站。技術棧是 Vite、原生 JavaScript 及原生 CSS，主要程式在 `src/main.js` 和 `src/styles.css`。`/` 及 `/projects` 顯示全港新盤索引；`/la-mirabelle` 和 `/mount-grand` 是獨立詳情頁。路由清單在 `public/manus-routes.json`。

目前已核實並展示的物業編號如下：海瑅灣 I La Mirabelle 為 `P000001226`；明翹峯 MOUNT GRAND 為 `E000019788`。美聯及香港置業公開一手新盤頁面均列出以上編號。中原的 `2457`（La Mirabelle）及 `2534`（Mount Grand）是中原自家 Ref no.，不可當作 Property Hero 物業編號。

## 重要業務規則

所有 WhatsApp／電話 CTA 必須指向 `+852 5324 1737`，URL digits 使用 `85253241737`。每一個真正新增的新盤都要先查找廣告物業編號，再以至少兩個公開來源核實。未核實的數字、價格、付款計劃、管理費、銷售數字不可自行填寫。公開網上圖片要在 alt、圖說及適當頁面位置標註「公開圖片／僅供參考」。網站是非發展商官方網站，資料以最新官方公布及售樓說明書為準。

## 目前資料來源

- Mount Grand 官方網站：https://www.mountgrand.com.hk/
- Mount Grand 美聯頁面：https://www.midland.com.hk/zh-hk/new-property/%E6%B8%AF%E5%B3%B6-%E5%8C%97%E8%A7%92-%E7%82%AE%E5%8F%B0%E5%B1%B1-%E6%98%8E%E7%BF%B9%E5%B3%AF-E000019788
- Mount Grand 香港置業頁面：https://www.hkp.com.hk/zh-hk/new-property/%E6%B8%AF%E5%B3%B6-%E6%98%8E%E7%BF%B9%E5%B3%AF-E000019788
- La Mirabelle 美聯頁面：https://www.midland.com.hk/zh-hk/new-property/%E4%B9%9D%E9%BE%8D-%E5%BA%B7%E5%9F%8E-%E6%97%A5%E5%87%BA%E5%BA%B7%E5%9F%8E-%E6%B5%B7%E7%91%85%E7%81%A3I-P000001226
- La Mirabelle 香港置業頁面：https://www.hkp.com.hk/zh-hk/new-property/%E4%B9%9D%E9%BE%8D-%E6%B5%B7%E7%91%85%E7%81%A3-I-P000001226

## 交接前檢查

```bash
npm install
npm run build
git diff --check
```

修改路由後必須同步 `public/manus-routes.json`。修改後請以本地服務檢查 `/`、`/projects`、`/la-mirabelle`、`/mount-grand` 及 `/manus-routes.json`。繼續新增樓盤前，先讀 `skills/add-new-property-project/SKILL.md`、`research-notes.md` 及現有 renderer。

## 建議開場訊息

> 請先 clone 呢個 repository，讀取 `HANDOFF.md`、`README.md`、`AGENTS.md`、`skills/add-new-property-project/SKILL.md`、`research-notes.md`，再檢查目前 Git diff、路由及 build。請保留 Property Hero 品牌、繁體中文／廣東話語氣、+852 5324 1737 CTA，以及每個新盤必須核實廣告物業編號的規則。先報告你理解的現況和準備修改的檔案，未經確認不要大幅重構。
