# Property Hero Advanced A 最終驗收報告

日期：2026-12-10

## 完成範圍

已完成 A1、A2、A3、A5、A6、A7、A8；不重做已驗收的七階段或 Task 9。七個工作項目各有獨立報告與源碼快照：

- [A1 銷售時間軸](A1-sales-timeline/REPORT.md)
- [A2 官方文件中心](A2-document-center/REPORT.md)
- [A3 假設式按揭試算](A3-mortgage-estimator/REPORT.md)
- [A5 開售分析](A5-opening-analysis/REPORT.md)
- [A6 提醒與下載資源](A6-lead-magnets/REPORT.md)
- [A7 信任及合規欄位](A7-trust-compliance/REPORT.md)
- [A8 SEO 與結構化資料](A8-seo-schema/REPORT.md)

## 最終驗收結果

`npm run check`、`npm run build`、`npm run check:build`、四個 JavaScript 檔案的 `node --check` 及 `git diff --check` 均通過。專案檢查報告九條路由、414 項素材、351 項引用素材；預設 build 輸出 `dist-preview/`。七個 checkpoint 內的 `src/main.js` 快照與目前修正版逐一比對一致。

瀏覽器抽查明翹峯獨立 renderer：六個 Advanced A 內容區塊均已渲染；9 條 WhatsApp 連結均使用 `85253241737` 並帶正確項目來源標記，沒有 `tel:` CTA。A3 欄位初始空白，可計算並清除，測試前後 localStorage 未改變；牌照、SPOB、公司及廣告日期四欄維持待填。JSON-LD 的 `@graph` 包含 `Event` 與 `RealEstateAgent`，沒有價格／`offers` 欄位。兩份 PDF 下載路徑均回應 HTTP 200 與 `application/pdf`。

瀏覽器首次驗收曾發現海瑅灣 I 與明翹峯 renderer 把 WhatsApp URL 字串誤傳給 callback，造成 `TypeError: waLink is not a function`。已修正為傳入 `whatsappLink` 函式；七盤 renderer regression、build 與上述瀏覽器回歸通過。修正紀錄已列入 A6 checkpoint 與 `AGY-HANDOVER.md`。

## 規則與未解事項

全站不展示樓盤實際售價、呎價、折扣或付款金額；A3 只按訪客自行輸入的假設值計算，不預填、不保存、不傳送。A5 二手比較改用成交活動觀察，不展示呎價。A6 只提供訪客主動選擇的 WhatsApp 人工提醒，不會自動提醒或集中收集訂閱。

本輪沒有發布網站、推送 GitHub 或改動自動發布設定。Task 9 記錄 `publishing.auto_publish` 當時未能從未連接的 WebDev 專案獨立查證；本輪未更改設定，接手時仍須由已連接的 WebDev 專案確認其值為 `false`。圖片展示權仍待逐項確認；33 清水灣 A／B／D 示範單位映射仍待核。這些素材只留 Preview，不得視為已獲公開展示權。
