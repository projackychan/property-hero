# Property Hero 最終驗收報告

**驗收日期：** 2026-12-09
**結果：** Preview 功能驗收通過；`publishing.auto_publish` 的平台即時值未能本輪確認。源碼、交接文件及報告已以一般推送同步到 GitHub `main`；網站沒有發布，也沒有 force-push。

## 驗收範圍與路由

在本機 Preview `http://127.0.0.1:3100` 逐頁檢查九條路由。所有路由回應 HTTP 200，未發現頁面執行錯誤或載入失敗。

| 路由 | 結果 | WhatsApp 連結 | 圖片元素／載入 |
|---|---:|---:|---:|
| `/` | HTTP 200 | 11 | 10／10 |
| `/projects` | HTTP 200 | 11 | 10／10 |
| `/la-mirabelle` | HTTP 200 | 9 | 12／11 |
| `/mount-grand` | HTTP 200 | 8 | 8／7 |
| `/the-atlas` | HTTP 200 | 8 | 8／7 |
| `/sierra-sea` | HTTP 200 | 8 | 9／8 |
| `/chester-ii` | HTTP 200 | 8 | 8／7 |
| `/park-silicon` | HTTP 200 | 8 | 8／7 |
| `/33-clear-water-bay` | HTTP 200 | 8 | 7／6 |
| **合計** | **9／9** | **79** | **80／73** |

## 全站連結、圖片與版面

全站共檢查 249 個連結元素，內部和外部連結失敗數均為 0。另有兩個選盤器停用狀態的佔位連結；用戶選擇項目之前，這兩個位置不提供目的地。沒有空白標籤連結。

全站有 80 個圖片元素。73 個有來源的圖片均成功載入；其餘 7 個是詳情頁預設隱藏、開啟燈箱時才會指定圖片來源的圖片槽，並非可見破圖。可見圖片破損數、缺少替代文字數均為 0。375、768、1280 像素檢查沒有水平溢出。Console error、page error 及網絡請求失敗均為 0。

九頁桌面全頁截圖保存在 `screenshots/`。本輪已目視複查首頁及海瑅灣 I 頁面。逐頁及全站 QA 數據見 `reports/rendered-qa.json` 和 `reports/site-qa.json`。

## WhatsApp、電話與文字規則

79 條 WhatsApp 連結全部使用 `wa.me/85253241737`，每條預填訊息均有 `【來源：Property Hero｜項目：〈項目名〉】` 標記；按鈕同時有 WhatsApp 圖示及可見文字。電話號碼、標記缺失、WhatsApp 預填中的價格字眼，以及 `tel:` anchor 均為 0 項錯誤。

選盤器 14 個項目選項、兩個預約表格流程及七個詳情頁手機固定 CTA 通過互動檢查。頁面可見文字、FAQ、WhatsApp 預填及 Preview 輸出掃描，均未發現價單、價格、折扣、付款安排等字眼或實際金額格式。

本輪將詳情頁共用 CTA 統一為「WhatsApp 查詢最新安排」，並移除 CTA 中涉及電話或價格查詢的字眼及多餘預填句。首頁與海瑅灣 I 的相關價單、價格、付款安排文案亦已移除。修正位於 `src/main.js`。

## 建置與源碼檢查

以下命令已通過：`npm run check`、`npm run build`、`npm run check:build`、`node --check src/main.js` 及 `node --check vite.config.js`。Preview build 含有 `PREVIEW-ONLY.txt`。本輪另在 GitHub inspection clone 對修改執行 `git diff --check`，沒有空白錯誤；源碼和交接文件的掃描沒有找到價格相關詞語。

主工作副本沒有 `.git` metadata。GitHub inspection clone 的推送前 HEAD 為 `c1f5d40e56a6cf468668b8372cc3fcae8b46000c`。本輪源碼、AGY 交接文件、最終報告及 QA JSON 已一般方式推送到 `main`；沒有 force-push。最終 commit SHA 以推送後的遠端驗證結果為準。

## `auto_publish` 與發布狀態

本輪透過 WebDev 查詢設定收到 `not_attached`；目前 session config 也沒有 `publishing` 欄位。因此本輪無法獨立核實平台上的 `publishing.auto_publish` 即時值。Task 7 交接記錄曾記錄其值為 `false`，本輪沒有修改設定。交接 AGY 前，須由已綁定的 WebDev 專案確認即時值仍為 `false`。

網站沒有發布，沒有執行正式發布或 release 流程。Build 只產生 Preview。

## 未解事項與放行限制

清水灣 33 示範單位 A／B／D 的戶型映射仍待核對。素材權利登記目前有 414 項，其中 351 項被引用；405 項狀態為 pending/restricted，只有 9 項 release-eligible。展示權未確認的素材只限 Preview，不能據此宣稱已獲授權。正式發布前仍須核對戶型映射、完成素材權利審核，並即時確認 `auto_publish=false`。

## Checkpoint 內容

同一 checkpoint 內包含本報告、更新後的 `AGY-HANDOVER.md` 源碼副本、完整可重建源碼、三份 QA 證據 JSON、重跑腳本及九張全頁截圖。完整壓縮交接包位於 checkpoint 目錄旁，雜湊清單供收件人驗證檔案完整性。
