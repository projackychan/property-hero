# RED phase: baseline pressure test

在未載入 `add-new-property-project` skill 的單次代理壓力測試中，代理提出的流程暴露以下風險：

- 現有 renderer 對未知路徑會默默顯示海瑅灣，新增 `/mount-grand` 若只改卡片會誤導訪客。
- 容易把搜尋結果 URL 尾碼、中介平台編號或 CMS ID 當成 Property Hero 物業編號。
- 容易把已下載的公開圖片當成官方實景或已授權素材。
- 容易只改 header WhatsApp，遺漏表單提交、浮動 CTA、手機 CTA、頁尾電話及卡片連結。
- 容易把搜尋摘要的日期、步行時間、樓層、校網、管理公司或售價當永久正確資料。
- 容易只更新 route manifest 或只更新 source，沒有驗證兩者、深連結及 build 輸出。
- 容易複製 La Mirabelle 頁面後殘留舊戶型、康城文案、舊圖片 alt、canonical 或電話。
- 只跑 `npm run build`，未測試 `/mount-grand` 和 `/manus-routes.json` 的 HTTP 回應。

代理的合理化包括：「先交付骨架，來源之後補」、「公開平台圖片應該可以當官方圖」、「先沿用舊 detail route 以節省時間」及「build 通過代表路由完成」。本 skill 以硬性欄位、顯式 route 分支、圖片標註、全 CTA 搜尋及 HTTP 深連結驗證封堵上述漏洞。


## RED regression: property-number interpretation

The delivered implementation incorrectly treated the required advertising property number as an optional internal Property Hero ID and displayed `資料待提供`. The failure came from confusing the number with a portal-specific reference: Centaline uses `2534`, while Midland and Hong Kong Property Services both label `E000019788` as the property number. A future run must search public advertising/property pages for the EAA-style project number, cross-check it across sources, and reserve `資料待提供` only for a genuinely unresolved number.
