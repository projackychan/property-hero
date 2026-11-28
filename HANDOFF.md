# Property Hero｜下一個 Manus 接手包

> 這份文件是下一個 Manus 的第一閱讀入口。請先讀本文件，再讀 `handoff/CTA-OPTIMIZATION-BRIEF.md`、`README.md`、`AGENTS.md`、`TODO.md`、`plan.md`、`research-notes.md`、`benchmark-research.md`，最後才修改 `src/main.js` 或 `src/styles.css`。

## 目前狀態

Property Hero 是香港一手新盤索引及導流網站，使用 Vite 6、原生 JavaScript 及原生 CSS。現有主要路由是 `/`、`/projects`、`/la-mirabelle` 及 `/mount-grand`；公開路由清單在 `public/manus-routes.json`。主要 renderer、SPA route、metadata、JSON-LD、圖片 provenance、lightbox、表單及 motion 都集中在 `src/main.js`；視覺系統及 responsive CSS 在 `src/styles.css`。

目前已完成的 Manus checkpoint 是 `e52d95120b7f62e9128cf6f35f70539563f84bf9`。這個版本已完成第二輪深度優化，包括官方 LA MIRABELLE hero desktop／mobile art direction、sticky facts、scroll progress、reveal、低幅 parallax、provenance drawer、lightbox controls、focus restoration、WhatsApp fallback、safe-area CTA，以及 route-level initial HTML metadata。

現有 Manus remote 是 `origin`；GitHub handoff repository 是 `github`：

- GitHub repository：<https://github.com/projackychan/property-hero>
- GitHub visibility：private
- GitHub `main` 在上一輪同步後的 commit 是 `cfe4e903f5c39c1aea778938276f8558ece73910`
- GitHub repo 原有 `README.md`、`AGENTS.md`、`HANDOFF.md` 及新增樓盤 skill 文件已保留
- 不要 force-push；不要把 GitHub remote 改成 Manus origin

## 已核實的核心資料

- 海瑅灣 I／LA MIRABELLE：康城路 1 號、LOHAS PARK Phase XIIIB、公開資料約 1,266 伙、實用面積約 323–1,716 平方呎、一房至四房。
- 海瑅灣 I 廣告物業編號：`P000001226`。
- 明翹峯／MOUNT GRAND：北角堡壘街 66 號與建華街 57 號，公開物業編號 `E000019788`。
- WhatsApp／電話 CTA 必須維持 `+852 5324 1737`；WhatsApp URL digits 必須是 `85253241737`。
- Kerry Properties 的 2,550 伙是 LA MIRABELLE I 及 II 合計，不可套用為 I 期單獨數字。
- 網站是非發展商官方網站；價格、可售單位、付款計劃、距離、景觀、會所數據及交樓標準必須以最新官方公布及售樓說明書為準。

## 圖片與 provenance 規則

所有公開圖片必須有描述性 `alt`、用途 label 及適當的來源／用途揭示。效果圖、畫家想像、施工中相片、示範單位及地段氛圍參考圖不可寫成最終實景。若未能由來源 caption、項目頁或影像語境核實圖片與項目／地段關係，寧可保留為泛參考或不使用，不要因色調相近而冒充實景。

目前官方 hero 素材在 `public/assets/official/`：

- `la-mirabelle-official-horizontal.webp`
- `la-mirabelle-official-vertical.webp`
- `la-mirabelle-official-kv.webp`

官方來源：<https://www.lamirabelle.hk/en/LM1/>。官方網站聲明相關照片、圖像、繪圖及素描只代表畫家想像，不能當作實景或合約承諾。

## 尚未套用的 preview edit

附上的 preview edit 檔案已完整保存於：

- `handoff/preview-edits/preview-edits-a4841c90-2fb3-4480-8dad-3e6527e44791.json`
- `handoff/preview-edits/preview-a4841c90-2fb3-4480-8dad-3e6527e44791-0.webp`
- `handoff/preview-edits/centanet-sierra-reference.jpg`

JSON 的唯一修改要求是：首頁 `/` 的第 04 張項目卡片，即 `西沙／SIERRA SEA`，把目前的：

```text
/assets/references/lohas-park-aerial.jpg
```

換成指定圖片：

```text
https://hkcms.centanet.com/FileUpload/20260121/2894f334-c834-44db-8ecc-c6026f4eb447.jpg
```

目前 `src/main.js` 的 `hubProjects` 第 04 項仍使用 `assets.lohasAerial`，因此這項 preview edit 在本 checkpoint **尚未套用**。

### 已完成的來源重核

- 指定 URL 可下載，HTTP 200，JPEG，尺寸 1600×900。
- 影像內容是高樓住宅群、園景、道路及山景的鳥瞰／高角度視覺。
- 指定圖片直鏈本身沒有 caption 或項目名稱；不能只憑畫面認定它是西沙實景。
- 中原地產公開文章確認 `SIERRA SEA` 是西沙灣發展項目，並描述山、海、天及西沙社區語境：<https://hk.centanet.com/info/property-news/%E4%B8%80%E6%89%8B%E5%BF%AB%E8%A8%8A/SIERRA-SEA-%E6%96%B0%E6%9C%9F%E6%95%B8%E7%99%BB%E5%A0%B4-%E8%A5%BF%E6%B2%99%E7%81%A3%E6%B4%BB%E5%8A%9B%E7%A4%BE%E5%8D%80%E4%B8%A8%E5%B1%B1-%E6%B5%B7-%E5%A4%A9%E5%A3%AF%E9%BA%97%E6%99%AF%E8%87%B4-%E8%B6%85%E5%A4%A7%E5%9E%8B%E6%9C%83%E6%89%80/194509>。
- 因此若下一個 Manus 套用圖片，建議使用本地檔 `handoff/preview-edits/centanet-sierra-reference.jpg`，並保留保守標籤：`中原地產公開圖片／地段氛圍參考圖`、`僅供參考，並非西沙 SIERRA SEA 實景或保證景觀`。provenance 來源應連至上面的中原地產文章或已核實的中原西沙項目頁，不要使用 hotlink。
- 建議的 alt：`西沙及香港新界住宅群公開鳥瞰圖片，僅供參考，並非西沙 SIERRA SEA 實景`。

## 新增：CTA 轉化優化規格

2026-11-28 的 `/grill-me` 訪問已確認下一輪工作以 WhatsApp 轉化為首要目標。完整規格已保存於 `handoff/CTA-OPTIMIZATION-BRIEF.md`，包括最終主 CTA「查詢及預約參觀」、首頁選樓盤後再開 WhatsApp、項目詳情頁直接帶入項目、未決定樓盤的一般查詢分流、24 小時專人跟進／通常 30 分鐘內回覆的服務承諾、自然訊息格式、現況程式缺口及驗收要求。

這份規格是產品決策，不是已完成的程式修改；目前網站仍有舊版 CTA、直接 WhatsApp 入口及部分姓名／電話表單，下一個 Manus 必須先盤點後再統一，不要誤以為方案已經落地。

## 下一步實作建議

1. 先檢查 `handoff/preview-edits/preview-edits-a4841c90-2fb3-4480-8dad-3e6527e44791.json`，確認 selector 與 `hubProjects` 第 04 項仍然一致。
2. 重新核對 `centanet-sierra-reference.jpg` 與來源 URL 的內容；不要把它寫成海瑅灣 I 或西沙落成實景。
3. 將本地圖片放到適當的 `public/assets/references/` 路徑，更新 `assets` 及 `hubProjects`，同步 alt、用途 label、provenance source／note。不要 hotlink。
4. 保留第 04 卡片現有「待核實」及 WhatsApp 查詢行為，不要因換圖而新增未核實的物業編號、價格、伙數或距離。
5. 執行 `npm ci`、`npm run build`、`node --check src/main.js`、`git diff --check`；啟動 `npm run dev` 後 reload `/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/manus-routes.json`。
6. 至少檢查 1280px、768px、375px：第 04 卡片 crop、用途 label、provenance reveal、無水平溢出及圖片沒有 404。
7. 修改完成後更新 `TODO.md`，commit 到 Manus `origin/main` 建立 checkpoint，再將相同完成版本同步到 GitHub `projackychan/property-hero` 的 `main`；不可 force-push。

## 目前驗收證據

在 `e52d951` 已通過：

- `npm run build`
- `node --check src/main.js`
- `node --check vite.config.js`
- `git diff --check`
- `/`、`/projects`、`/la-mirabelle`、`/mount-grand`、`/manus-routes.json` HTTP 200
- route-specific initial title、description、canonical、OG/Twitter 及 JSON-LD
- official hero asset HTTP 200
- 1280px desktop screenshot、375px mobile screenshot
- lightbox keyboard／Escape／focus restoration 測試
- reduced-motion、safe-area CTA、provenance drawer 及 popup fallback 檢查

## 接手開場指令

請先 clone `https://github.com/projackychan/property-hero.git`，讀取本文件、`README.md`、`AGENTS.md`、`TODO.md`、`plan.md`、`research-notes.md` 及 `benchmark-research.md`。先報告你理解的現況及 preview edit 的來源風險，再修改；不要大幅重構 Vite + 原生 JavaScript／CSS 架構，不要把參考圖片改寫成實景，不要刪除現有 provenance 或研究來源。
