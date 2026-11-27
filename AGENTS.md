# AI Agent Instructions

先讀 `HANDOFF.md`、`README.md`、`skills/add-new-property-project/SKILL.md` 及 `research-notes.md`。保留 Vite + 原生 JavaScript/CSS 架構，除非使用者明確要求重構。

網站文案使用繁體中文／廣東話語氣。所有 CTA 使用 +852 5324 1737。新增樓盤必須核實廣告物業編號，至少以兩個公開來源交叉核對；不要把中介 Ref no. 當物業編號。所有公開圖片要標註「公開圖片／僅供參考」。

每次修改後至少執行 `npm run build`、`git diff --check`，並檢查頁面路由及 `public/manus-routes.json`。提交前不要刪除研究來源、不要虛構樓盤資料、不要把未知路徑靜默指向另一個樓盤。
