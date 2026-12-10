# A3｜假設式按揭試算 checkpoint

**資料截點：**2026-12-10（香港時間）

## 完成內容

按揭試算收集使用者自行輸入的假設樓價、按揭成數、還款年期及年利率，計算估算月供、首期與一般住宅從價印花稅粗略估算。四個欄位沒有預填值，頁面不讀取任何樓盤售價。輸入與結果只存在目前頁面 DOM 中，沒有寫入 localStorage／sessionStorage，也沒有網絡請求。

月供採用等額本息公式，年利率為零時按本金除以期數處理。印花稅階梯依據稅務局住宅從價印花稅問答與 GovHK 稅率表。結果旁連結香港金融管理局按揭說明，並標明試算不是銀行批核、貸款報價或最終稅款。

## 來源

- [稅務局住宅從價印花稅問答](https://www.ird.gov.hk/chi/faq/avd.htm)
- [GovHK 住宅物業印花稅率](https://www.gov.hk/tc/residents/taxes/stamp/stamp_duty_rates.htm)
- [香港金融管理局按揭說明](https://www.hkma.gov.hk/chi/smart-consumers/mortgages/)

## 驗證

Node.js 純函式測試通過零利率及非零利率月供、零按揭成數，以及 17 個稅階邊界。另確認四個欄位存在、表單 markup 沒有 `value` 預設值，模組沒有瀏覽器儲存或 fetch 呼叫。

整站建置與瀏覽器操作驗收留待 A 清單完成後執行。
