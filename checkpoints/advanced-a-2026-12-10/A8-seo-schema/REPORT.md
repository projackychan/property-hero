# A8 七盤 SEO 與結構化資料 — checkpoint

日期：2026-12-10

## 驗收結果

七個詳情頁的靜態 HTML fallback keywords 均限於項目中英文名稱及「盤名＋價單／入票／平面圖／開售」字詞；每頁最多六項。沒有擴展至一般房地產關鍵字群。

七份 JSON-LD 均可解析，並包含 `Event` 與 `RealEstateAgent`。程式亦會在瀏覽器渲染時更新對應結構化資料。逐頁檢查確認 JSON-LD 沒有 `price` 或 `offers` 欄位，亦沒有填入頁面未顯示的售價。

## 驗收範圍

Node.js 斷言逐頁解析七個 HTML fallback，核對關鍵字範圍、JSON-LD 語法、兩種 schema 類型及價格欄位缺席，全部通過。

## 保存內容

`source/` 保存七個詳情頁 HTML、共用 renderer、資料、主程式及樣式快照。