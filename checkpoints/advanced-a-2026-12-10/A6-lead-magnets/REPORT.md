

## 整合回歸修正

最終瀏覽器 QA 首次發現兩個獨立 renderer 把 WhatsApp URL 字串傳給需要 callback 的共用元件，觸發 `TypeError: waLink is not a function`。已修正海瑅灣 I 與明翹峯兩個呼叫點，改傳 `whatsappLink` 函式。最小 renderer 重現確認修正前會失敗；修正後七盤共用輸出都能生成六個 Advanced A 區塊。最新 `main.js` 已同步至所有 A1、A2、A3、A5、A6、A7、A8 checkpoint 快照。海瑅灣 I 瀏覽器回歸亦確認六區完整渲染，A3 可試算並清除、A6 連結帶正確來源標記。
