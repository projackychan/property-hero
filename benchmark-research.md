# Property Hero 第二輪升級：跨案例 UX／互動設計 synthesis

## 研究範圍與判讀原則

本報告綜合五個香港住宅項目網站案例：The YOHO Hub、NOVO LAND、The Pavilia Farm 柏傲莊、KOKO RESERVE，以及 MIAMI CRESCENT（邁阿密豪園／邁爾豪園）。目標不是複製任何一個品牌，而是抽取可用於 Property Hero 第二輪升級的資訊架構、影像策略、互動模式與轉換敘事。

案例證據的可信度並不完全相同：NOVO LAND、柏傲莊、KOKO RESERVE、MIAMI CRESCENT 主要以官方頁面、HTML、CSS、JavaScript 或官方資產核對；The YOHO Hub 則同時參考官方入口、發展商企業頁及一個明確聲明「並不是發展項目之官方網站網頁」的公開展示替代頁。因此，替代頁只能用來觀察公開展示結構，不能當作官方實作或官方品牌規範。

## 案例比較

| 案例 | 首屏／入口策略 | 資訊分層 | 動效與互動證據 | 影像策略 | 對 Property Hero 的主要啟示 |
|---|---|---|---|---|---|
| The YOHO Hub | 先以 Phase B／Phase C 分流，再進入長頁敘事；公開替代頁以 01–06 編號組織內容 | 項目資料 → 城市軸線／交通 → 會所與設施 → 圖像 → 圖則 → 聯絡 | 可確認 SCROLL 與分段結構；官方 fetch 未足以證明視差、hover 或自動播放 | 建築、交通、商場、會所、室內、圖則分組；官方反覆提醒圖片／影片可能經修飾或非實景 | 以單一敘事漏斗將情緒內容逐步導向文件與聯絡；手機版可用錨點與 sticky CTA 降低迷失感 |
| NOVO LAND | 品牌先行；大型 NOVO LAND 字標、tagline 與主影片構成極簡 hero，並提供多期入口 | Hero 品牌 → 期數入口 → 地段／項目資料 → 合規與賣方資訊 | 官方 HTML／CSS／JS 證實 autoplay、loop、muted、playsinline 影片、載入狀態、opacity／transform transition、menu reveal；未把未觸發的 hover 細節誇大 | 桌面／手機有獨立 logo、GIF、SVG 與影片資產；使用項目專屬動態品牌資產 | 動態 hero 應低干擾、靜音、可降級；桌面與手機可有不同 crop／資產；合規資料不要壓在首屏 |
| The Pavilia Farm 柏傲莊 | Phase I／II／III 全屏分屏入口；Phase III 在手機上優先並改為垂直堆疊 | 期數入口 → 項目介紹 → 影片／介紹書冊／相片 → 銷售文件與合規資料 | 官方 JS 證實入口 hover overlay、Swiper fade、每 5 秒輪播並在互動後停止、gallery scroll、desktop hover submenu、mobile click drawer | 按期數命名 KV 圖、hero swiper、影片、書冊與相片；同時清楚聲明 artist’s impression／非按比例／電腦修飾 | 期數入口可作產品分流；輪播只應作輔助，不能讓重要資訊只存在於輪播中；mobile 互動必須用 tap／drawer 取代 hover |
| KOKO RESERVE | 全幅藍色品牌首屏、簡短定位語與 Scroll For More Information；內頁以設計／地段等內容入口延伸 | 品牌／設計理念 → 地段地圖 → 平面圖、Gallery、銷售資料、VR、Agent Corner | 可確認 Loading screen、固定／垂直 VIP SUITE RESERVATION CTA、Scroll 提示；未足以確認特定 hover easing 或顏色 | 地段專屬交通插畫地圖、設計師／設計理念圖片；頁面警告效果圖與插畫不等於實景或比例證據 | 用情緒 hero 建立氣質，但必須立即接上可核對的地段和購買資料；固定 CTA 要不遮擋內容並考慮手機安全區 |
| MIAMI CRESCENT | 傳統資料型兩欄：左側標題、地址、短賣點，右側主圖及資料圖像連結 | 概要規格 → Floor Plan／設施／Master Layout → 地圖；第三方頁再延伸成交、放盤與 FAQ | 可確認 dropdown、javascript popupImg／圖片彈窗、另開圖則；沒有足夠證據支持視差或 scroll reveal | 鳥瞰總體圖、設施圖、平面圖、總體布局圖、地圖，均直接對應決策資料 | 將影像直接綁定決策問題；以現代 responsive grid、lightbox／bottom sheet 與 sticky enquiry CTA 改造舊式資料頁 |

## 可採用模式

### 1. 「情緒 hero → 證據模組 → 文件／聯絡」三層敘事

五個案例共同顯示，首屏不應一次塞入所有規格，但也不能停留在純品牌動畫。可把 Property Hero 的內容分成三層：第一層用一個項目身份、定位句及代表性視覺建立氣氛；第二層立即提供地段、期數、交通、規模或設施等可核對賣點；第三層再引導至戶型／平面圖、銷售文件、VR 或預約。

The YOHO Hub 的公開展示結構由項目資料、城市軸線、交通、會所、圖像、圖則再到聯絡；KOKO RESERVE 則將設計、Location、Floor Plan、Gallery、Sales Information、360° Virtual Tour 及 Agent Corner 並列。兩者共同支持「先建立興趣，再提供證據，最後促成行動」的層級，而非把所有資料擠在 hero。

Evidence：
- https://theyohohub-hk.info/
- https://www.kokoreserve.hk/design/
- https://www.kokoreserve.hk/location/

### 2. 以「影像用途標籤」避免實景、效果圖與參考圖錯配

Property Hero 應建立影像 metadata，而不是只依賴檔名或設計師記憶。至少區分：實景照片、建築／園林效果圖、室內示意圖、交通／地段示意地圖、平面圖／總體布局圖、品牌／裝飾素材，以及第三方參考圖。每張圖在 UI 上顯示用途與項目／期數，例如「Phase 2｜效果圖」「現場實景｜拍攝日期」「地段示意圖｜非按比例」「銷售文件平面圖」。

NOVO LAND、The YOHO Hub、柏傲莊及 KOKO RESERVE 的官方免責均提醒相片、影像、繪圖可能經電腦修飾、為 artist’s impression、非按比例，甚至可能與期數或附近環境無關。這些不是頁尾才處理的法律細節，而是直接影響 UX 信任與圖片配對的產品需求。MIAMI CRESCENT 的資產分類則示範如何把鳥瞰圖、設施圖、平面圖、總體布局圖與地圖對應到不同決策問題。

Evidence：
- https://www.theyohohub.com.hk/entrance?lang=en
- https://www.theyohohub-hk.info/
- https://www.novoland.com.hk/en/home/index.html
- http://www.shkp.com/zh-HK/our-business/hong-kong-properties/residential-for-sale/novo-land
- https://www.thepaviliafarm.com.hk/tc/
- https://www.kokoreserve.hk/design/
- https://www.chineseestates.com/eng/propdetails/50/94/934.aspx

### 3. 以資料 schema 與期數／項目 ID 做影像防錯

錯配圖片不只是視覺問題，也可能造成錯誤銷售暗示。建議每個資產至少帶有 `projectId`、`phaseId`、`assetType`、`sourceStatus`、`location`、`captureDate`、`disclaimer` 與 `altText`。前端只允許同一 `projectId`／`phaseId` 的 hero、gallery、平面圖和 CTA 組合；第三方參考圖必須進入獨立「參考靈感」集合，不可混入「項目實景／官方圖庫」。

The YOHO Hub 官方首頁同時涵蓋 Phase B 與 Phase C；NOVO LAND 也有多個期數入口，而官方企業頁列出各期官方網站。這兩個案例都說明「一個樓盤名稱」不足以作資產關聯鍵，Property Hero 應把期數作為一級資料欄位。柏傲莊則以 KV-p1、KV-p2、KV-p3 等按期數命名的資產，提供了可借鑑的資產組織方向，但正式系統仍應使用結構化 metadata，而非只靠檔名。

Evidence：
- https://www.theyohohub.com.hk/
- https://www.novoland.com.hk/en/home/index.html
- http://www.shkp.com/zh-HK/our-business/hong-kong-properties/residential-for-sale/novo-land
- https://www.thepaviliafarm.com.hk/tc/

### 4. 「一個主動效 + 多個低成本微互動」的動效層級

動效可以更深入，但不必用多段影片、視差或全站重型 WebGL。建議分成三層：

1. **Hero 層**：一段短、靜音、循環、可暫停的影片或極短動態背景；必須有 poster fallback，並在 `prefers-reduced-motion` 或低頻寬條件下改用靜態圖。
2. **敘事層**：以 opacity／transform、section reveal、數字或地圖標記的輕量入場，讓內容有節奏但不阻塞閱讀。
3. **操作層**：按鈕 hover／focus、gallery lightbox、mobile drawer、tab 切換等即時回饋；所有互動均須有 tap、鍵盤與螢幕閱讀器替代。

NOVO LAND 證實 muted、autoplay、loop、playsinline 的主影片可以作品牌 hero，並配合 body loading、IntersectionObserver、Swiper、opacity／transform transition。柏傲莊則示範有限度的 5 秒 fade 輪播，且使用者互動後停止；其入口 overlay、drawer 與 gallery scroll 也比持續視差更容易控制。MIAMI CRESCENT 的 popup image 則提醒，決策資料可用 lightbox 提升深入程度，而不必把首頁做成重型動畫。

Evidence：
- https://www.novoland.com.hk/en/home/index.html
- https://www.novoland.com.hk/filemanager/template/common/video/main.mp4?v1_1
- https://www.novoland.com.hk/filemanager/template/common/css/custom.css
- https://www.novoland.com.hk/filemanager/template/common/css/media_query.css
- https://www.thepaviliafarm.com.hk/js/index.js?v=34
- https://www.thepaviliafarm.com.hk/js/script.js?v=34
- https://www.chineseestates.com/eng/propdetails/50/94/934.aspx

### 5. 以「手機優先的動效降級」深入互動而不犧牲速度

手機版不應只是把 desktop hero 縮小。建議採用以下策略：桌面可載入較寬的影片或多層構圖，手機改用獨立 poster／短 GIF／較低解析度影片；首屏只預載第一張 hero 圖，其餘 gallery 以 lazy loading；影片使用 poster、壓縮編碼、可見暫停按鈕，並在 `Save-Data`、低速網路或 reduced motion 下停用自動播放。所有 reveal 動效應只使用 transform／opacity，避免觸發大量 layout reflow。

NOVO LAND 官方確實提供 desktop／mobile 分開的 logo、GIF 與影片資產，證明 responsive art direction 比單純縮放更適合房地產 hero。柏傲莊的 CSS／JS 也顯示手機採垂直堆疊、mobile drawer，而不是將 desktop 三欄原樣壓縮。KOKO RESERVE 的 Loading screen 則是一個反面提醒：品牌載入體驗若阻塞內容，會造成可達性與效能風險。因此 Property Hero 應優先讓標題、地段及 CTA 在未載入動態資產時也可用。

Evidence：
- https://www.novoland.com.hk/filemanager/template/common/images/novo-land-video-m.gif
- https://www.novoland.com.hk/filemanager/template/common/images/novo-land-outline-m.svg
- https://www.novoland.com.hk/filemanager/template/common/video/main.mp4?v1_1
- https://www.thepaviliafarm.com.hk/tc/
- https://www.thepaviliafarm.com.hk/css/index.css?v=34
- https://www.kokoreserve.hk/design/

### 6. 用「決策問題」而不是單純圖庫分類組織內容

圖庫不應只標示「相片／影片／圖片」。可按準買家的決策問題分組：我在哪裡？（地圖、車站、生活圈）；我會住在甚麼環境？（外觀、園林、會所）；單位是否適合？（戶型、平面圖、景觀方向）；資料是否可信？（銷售文件、日期、免責）；如何採取下一步？（預約、電話、WhatsApp）。

KOKO RESERVE 將地段地圖、設計理念、平面圖、Gallery、Sales Information、VR 與 Agent Corner 置於同一導航骨架；MIAMI CRESCENT 把設施圖、總體布局、平面圖和地圖變成清楚的文字入口；柏傲莊則將影片、介紹書冊與相片分成媒體資料庫。這些做法可轉化成 Property Hero 的「任務導向」內容，而不是讓使用者在長圖庫內猜圖像用途。

Evidence：
- https://www.kokoreserve.hk/design/
- https://www.kokoreserve.hk/location/
- https://www.chineseestates.com/eng/propdetails/50/94/934.aspx
- https://www.thepaviliafarm.com.hk/tc/
- https://www.thepaviliafarm.com.hk/en/property-sales-brochure?token=1sqmf2hin6v1or1n

### 7. 把 CTA 設計成「探索—驗證—轉換」三段式敘事

CTA 不應只在 hero 放一個「立即查詢」。建議建立三個階段：

- **探索 CTA**：查看項目、了解地段、瀏覽設施或選擇期數；目標是降低首次進入門檻。
- **驗證 CTA**：查看戶型／平面圖、下載銷售文件、查看地圖、開啟 VR 或比較單位；目標是回答高意向使用者的理性問題。
- **轉換 CTA**：預約參觀、WhatsApp、電話或表單；目標是把已形成興趣的使用者帶到人工跟進。

The YOHO Hub 的公開展示替代頁以 01–06 逐步由項目資料、交通、設施、圖像、圖則走到 CONTACT／PRIORITY VIEWING；KOKO RESERVE 以固定 VIP SUITE RESERVATION、電話及 enquiry email 持續承接；NOVO LAND 則把期數入口、語言、社交及合規資訊放在品牌骨架內。三者合併後，Property Hero 可在首屏提供一個探索 CTA 和一個轉換 CTA，中段再補驗證 CTA，而不是讓所有按鈕同等搶焦點。

Evidence：
- https://theyohohub-hk.info/
- https://www.kokoreserve.hk/location/
- https://www.kokoreserve.hk/
- https://www.novoland.com.hk/en/home/index.html

### 8. 固定 CTA 要持續可見，但不能遮蓋證據與合規內容

電話／WhatsApp／預約入口應在手機上保持拇指可達，卻不能遮住圖則、地圖、cookie 或法定文字。建議 desktop 使用右側或底部固定 CTA；mobile 使用底部安全區內的雙按鈕（例如「查看資料」與「預約參觀」），在 lightbox、表單或鍵盤焦點狀態下自動收起或調整。CTA 文案要隨敘事階段變化，而不是每一屏都重複同一個「立即購買」。

KOKO RESERVE 以垂直 VIP SUITE RESERVATION 及頁內電話重複提供轉換入口；The YOHO Hub 的公開替代頁並列 WhatsApp、電話和表單；MIAMI CRESCENT 的舊式頁面則提供圖像／地圖彈窗，說明資料檢視與 enquiry 可以並存。這些案例支持「持續可見但分層」的 CTA，而非把所有行動按鈕固定在同一個視覺層級。

Evidence：
- https://www.kokoreserve.hk/location/
- https://theyohohub-hk.info/
- https://www.chineseestates.com/eng/propdetails/50/94/934.aspx

## 不應照搬

### 1. 不應照搬未被證實的視差、hover 或自動播放效果

The YOHO Hub 官方 fetch 無法可靠證明視差、hover 或完整首屏動畫；KOKO RESERVE 也未能核實特定 hover easing；MIAMI CRESCENT 沒有足夠證據支持 scroll reveal。Property Hero 不應把研究推測寫成需求，也不應為了「看起來高級」加入缺乏目的的效果。

### 2. 不應照搬品牌資產或把案例色彩當成通用設計系統

NOVO LAND 的 logo、tagline、GIF、SVG、影片及項目色彩是該品牌資產，不應複製。The Pavilia Farm 的紙張紋理、黑色 overlay 及三欄期數入口也不適合無條件移植到單一物業。Property Hero 應從自身項目定位建立視覺語言，而只借鑑層級與互動原則。

Evidence：
- https://www.novoland.com.hk/en/home/index.html
- https://www.novoland.com.hk/filemanager/template/en/css/style.css
- https://www.thepaviliafarm.com.hk/tc/

### 3. 不應把全屏 Loading 或品牌動畫放在核心資料之前

KOKO RESERVE 的實際觀察曾停留於 Loading 狀態，顯示這種模式有內容可達性與速度風險。即使保留品牌 preloader，也應設定短時間上限、允許跳過，並讓 title、location、主要 CTA 在資產失敗時立即可見。

Evidence：
- https://www.kokoreserve.hk/design/

### 4. 不應以效果圖、artist’s impression 或示意地圖取代正式證據

五個案例的官方免責均指出不同形式的圖像可能經修飾、非按比例或不代表已落成實況。效果圖可以建立情緒，但不能用來承諾景觀、比例、設施或周邊距離。Property Hero 應把正式文件、更新日期、來源及影像用途放在可理解的位置。

Evidence：
- https://www.theyohohub.com.hk/entrance?lang=en
- http://www.shkp.com/zh-HK/our-business/hong-kong-properties/residential-for-sale/novo-land
- https://www.thepaviliafarm.com.hk/tc/
- https://www.kokoreserve.hk/design/

### 5. 不應照搬 MIAMI CRESCENT 的舊式固定寬度與弱 CTA 呈現

MIAMI CRESCENT 的資料分類值得借鑑，但其固定寬度／表格式、細字、Click here 連結和下拉選單不應直接複製。應改為 responsive grid、清晰按鈕、可鍵盤操作的 lightbox／bottom sheet、可讀的地圖及明確 enquiry CTA。

Evidence：
- https://www.chineseestates.com/eng/propdetails/50/94/934.aspx

## 對 Property Hero 的具體建議

### 建議的第二輪頁面架構

1. **Hero（0–3 秒）**：項目名稱、期數、地址／區域一句話、短定位語、一張 poster 或低碼率靜音短片。立即顯示「探索項目」與「預約參觀」兩個 CTA。影片不是必要條件，載入失敗時用靜態 poster。
2. **地段證據（3–8 秒）**：以專屬地圖或實景圖說明車站、生活圈、地標與時間距離；所有距離與時間標明資料日期／來源，示意地圖標示「非按比例」。
3. **項目／期數切換**：若有多期，先顯示 phase selector，再載入對應 hero、gallery、平面圖及 CTA。切換時更新頁面標題、alt text、影像標籤與文件連結，避免只換文字不換資產。
4. **產品與設施**：用 3–5 個可核對賣點卡片，分別連到外觀／園林、會所、戶型／平面圖及其他資料，不要以一張無語境的渲染圖承擔所有訊息。
5. **媒體／文件中心**：分成「現場／實景」「效果圖／示意」「地圖／交通」「平面圖／布局」「影片／VR」「正式文件」六類；每項顯示期數、來源、日期與用途標籤。
6. **階段式 CTA**：在 hero 放探索＋預約；地段和產品模組放「查看地圖／戶型」；文件中心放「下載／查看正式資料」；頁尾及手機 sticky bar 放 WhatsApp／電話／表單。
7. **合規與信任**：在每個高風險資訊旁放短版提示，例如「效果圖，非按比例」或「資料以正式銷售文件為準」，並提供完整免責與文件索引，不要只藏在頁尾。

### 動效實作驗收清單

- 桌面 hero 可使用短片；手機預設使用 poster 或獨立低解析資產。
- 影片必須 muted、playsinline、可暫停，並在 reduced motion／低頻寬時停用或改靜態圖。
- 首屏文字、地段和 CTA 不依賴影片載入完成；不使用不可跳過的全屏 preloader。
- 入場效果以 opacity／transform 為主，避免大範圍 layout reflow。
- 輪播有 pagination、pause、上一頁／下一頁與鍵盤操作；使用者互動後停止自動切換。
- 所有 hover 都有 focus、tap 及非動效替代；手機不可依賴 hover 才能看見資訊。
- 圖片 lazy loading、尺寸明確、使用 responsive `srcset`，並先載入 hero poster與主要 CTA。
- 建立 Core Web Vitals 監測，至少檢查 LCP、CLS、INP，以及低階 Android／4G 模擬下的首屏可用時間。

### 影像與資料治理驗收清單

- 每個資產有 project／phase ID，不能只靠檔名。
- UI 明確標示實景、效果圖、示意圖、地圖、平面圖及參考圖。
- 期數切換後，hero、gallery、文件、alt text、CTA 和 disclaimer 必須同步更新。
- 所有價格、面積、景觀、設施及距離均顯示來源或「以正式文件為準」提示。
- 第三方／靈感圖片放入獨立區塊，禁止混入官方項目圖庫。
- 圖片缺失時顯示文字與資料，不以其他項目圖片作 fallback。

## 來源

以下為本報告採用的主要 evidence URL；URL 按案例與用途分組，並保留官方來源優先原則。

### The YOHO Hub

- https://www.theyohohub.com.hk/
- https://www.theyohohub.com.hk/entrance?lang=en
- https://www.theyohohub.com.hk/entrance?lang=zh
- https://www.shkp.com/zh-HK/our-business/hong-kong-properties/residential-for-sale/the-yoho-hub
- https://theyohohub-hk.info/
- https://www.theyohohub2.com.hk/home?lang=zh

### NOVO LAND

- https://www.novoland.com.hk/en/home/index.html
- https://www.novoland.com.hk/tc/home/index.html
- https://www.novoland.com.hk/filemanager/template/common/images/novo-land-outline.svg
- https://www.novoland.com.hk/filemanager/template/common/images/novo-land-video.gif
- https://www.novoland.com.hk/filemanager/template/common/images/novo-land-outline-m.svg
- https://www.novoland.com.hk/filemanager/template/common/images/novo-land-video-m.gif
- https://www.novoland.com.hk/filemanager/template/common/images/tagline.svg
- https://www.novoland.com.hk/filemanager/template/common/video/main.mp4?v1_1
- https://www.novoland.com.hk/filemanager/template/common/css/custom.css
- https://www.novoland.com.hk/filemanager/template/common/css/media_query.css
- http://www.shkp.com/zh-HK/our-business/hong-kong-properties/residential-for-sale/novo-land
- https://www.novoland.com.hk/filemanager/template/en/css/style.css

### The Pavilia Farm 柏傲莊

- https://www.thepaviliafarm.com.hk/tc/
- https://www.thepaviliafarm.com.hk/en/
- https://www.thepaviliafarm.com.hk/css/common.css?v=34
- https://www.thepaviliafarm.com.hk/css/style.css?v=34
- https://www.thepaviliafarm.com.hk/css/index.css?v=34
- https://www.thepaviliafarm.com.hk/css/gallery-section.css?v=34
- https://www.thepaviliafarm.com.hk/js/index.js?v=34
- https://www.thepaviliafarm.com.hk/js/script.js?v=34
- https://www.thepaviliafarm.com.hk/en/property-sales-brochure?token=1sqmf2hin6v1or1n

### KOKO RESERVE

- https://www.kokoreserve.hk/
- https://www.kokoreserve.hk/design/
- https://www.kokoreserve.hk/location/
- https://www.kokoreserve.hk/floorplan
- https://www.wheelockpropertieshk.com/zh-hk/properties/content/64

### MIAMI CRESCENT

- https://www.chineseestates.com/eng/propdetails/50/94/934.aspx
- https://www.chineseestates.com/SiteElements/CEHL_Website/Images/Properties/Property_Misc/miami_crescent_fullview.jpg
- https://www.chineseestates.com/SiteElements/CEHL_Website/Images/Properties/Property_for_sale/prop_sale_miami.jpg
- https://www.chineseestates.com/SiteElements/CEHL_Website/Images/Properties/Property_Misc/miami_crescent_facilities.jpg
- https://www.chineseestates.com/SiteElements/CEHL_Website/Images/Properties/Property_Misc/Miami_FloorPlan/miami_crescent_floorplan.asp
- https://hk.centanet.com/estate/%E9%82%88%E7%88%BE%E8%B1%AA%E5%9C%92/2-GEPPWPPJPS
- https://www.midland.com.hk/zh-hk/estate/%E6%96%B0%E7%95%8C-%E5%8C%97%E5%8D%80%E8%B1%AA%E5%AE%85-%E9%82%81%E7%88%BE豪園-E000002245

## 總結

Property Hero 第二輪升級的重點不是加入更多動畫，而是建立更可靠的「視覺吸引 → 地段證據 → 產品驗證 → 文件信任 → 預約轉換」路徑。最值得採用的共通模式是：用一個有 poster fallback 的低干擾動態 hero 建立氣氛；以 project／phase metadata 防止影像錯配；把實景、效果圖、示意圖與正式文件清楚分層；再以探索、驗證、轉換三階段 CTA 引導使用者。這樣可以令互動更深入，同時守住手機速度、可達性與物業資訊可信度。
