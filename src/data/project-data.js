// Project content and media records. Renderers consume these records; keep copy/facts/source notes here.

export const assets = {
  exterior: '/assets/la-mirabelle-exterior.jpg',
  interior: '/assets/la-mirabelle-interior.jpg',
  pool: '/assets/la-mirabelle-pool.jpg',
  showflat: '/assets/la-mirabelle-showflat.jpeg',
  officialKv: '/assets/official/la-mirabelle-official-kv.webp',
  officialHorizontal: '/assets/official/la-mirabelle-official-horizontal.webp',
  officialVertical: '/assets/official/la-mirabelle-official-vertical.webp',
  mountGrand: '/assets/mount-grand-reference.jpg',
  laMirabelleConstruction: '/assets/references/la-mirabelle-site-construction-apr-2026.webp',
  mountGrandAerial: '/assets/references/mount-grand-north-point-aerial-2026-06.webp',
  atlasAerial: '/assets/references/the-atlas-yau-tong-aerial-2026-07.webp',
  sierraSeaOfficial: '/assets/references/sierra-sea-press-photo-2025-02.webp',
  chesterTwoOfficial: '/assets/references/chester-ii-official-composite.webp',
  tkoNight: '/assets/references/tko-waterfront-night.jpg',
  tkoDay: '/assets/references/tko-daylight.jpg',
  lohasAerial: '/assets/references/lohas-park-aerial.jpg',
  sierraSeaReference: '/assets/references/centanet-sierra-reference.jpg',
  cityEdge: '/assets/references/city-edge.jpg',
  editorialCoastal: '/assets/references/editorial-coastal.svg'
};

export const assetMeta = {
  officialHorizontal: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'official-promo', sourceStatus: 'official', location: 'LA MIRABELLE I official website', captureDate: '2026-11-28' },
  officialVertical: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'official-promo-mobile', sourceStatus: 'official', location: 'LA MIRABELLE I official website', captureDate: '2026-11-28' },
  tkoNight: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'neighbourhood-reference', sourceStatus: 'public-reference', location: '將軍澳／日出康城語境', captureDate: '2026-11-28' },
  tkoDay: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'neighbourhood-reference', sourceStatus: 'public-reference', location: '將軍澳／日出康城語境', captureDate: '2026-11-28' },
  lohasAerial: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'neighbourhood-reference', sourceStatus: 'public-reference', location: '日出康城／將軍澳語境', captureDate: '2026-11-28' }
};

export const relatedProjectPaths = {
  '/la-mirabelle': ['/the-atlas', '/sierra-sea', '/park-silicon'],
  '/mount-grand': ['/the-atlas', '/chester-ii', '/park-silicon'],
  '/the-atlas': ['/mount-grand', '/chester-ii', '/sierra-sea'],
  '/sierra-sea': ['/la-mirabelle', '/park-silicon', '/33-clear-water-bay'],
  '/chester-ii': ['/the-atlas', '/mount-grand', '/park-silicon'],
  '/park-silicon': ['/sierra-sea', '/chester-ii', '/mount-grand'],
  '/33-clear-water-bay': ['/sierra-sea', '/chester-ii', '/park-silicon']
};

export const laMirabelleFaqs = [
  { question: '康城站附近生活圈，睇樓前可以點樣實地核對？', answer: '可先由康城站、THE LOHAS 及日出康城配套了解周邊生活，再按自己常用出入口試行步行路線。出入口、路程時間、店舖營業情況及服務安排可能有變，應以營運方最新公布和親身體驗為準。' },
  { question: '比較兩房、三房時，點樣避免睇錯圖則？', answer: '公開戶型由一房至四房，實用面積約 323 至 1,716 平方呎。海瑅灣 I 2B 座 38 樓 A 室曾作示範單位藍本；比較時要先核對官方樓書上的座數、樓層及單位，示範間的裝修亦不等於交樓標準。' },
  { question: '預計幾時收樓，日期是否保證？', answer: '官方資料列出的預計關鍵日期為 2027 年 6 月 30 日，但預計日期不是保證交樓日。實際安排及合約容許延期須按有效買賣合約和發展商通知確認。' },
  { question: '示範單位裝修會跟交樓一樣嗎？', answer: '不一定。示範單位的家具、裝修和設備只供展示；比較心儀間隔時，請以對應單位的售樓說明書圖則及買賣合約核對交樓內容。' }
];

export const mountGrandFaqs = [
  { question: '明翹峯有特色戶嗎？點樣避免將天台戶同標準戶看錯？', answer: '官方資料顯示項目約 46 伙，包括 44 伙兩房和 2 伙天台特色戶。比較前請按心儀單位的樓層、配置及私人天台資料，核對官方售樓書內相應圖則。' },
  { question: '標準兩房戶型應該核對哪些細節？', answer: '官方資料列出的標準兩房實用面積約 383 至 388 平方呎。除面積外，亦應按對應單位圖則查看房間、廚房及收納位置；實際間隔與尺寸以官方售樓書為準。' },
  { question: '沒有住客會所，睇樓前可以點樣評估日常配套？', answer: '官方售樓書列明不設住客會所及相關住戶康樂設施。可先列出自己常用的運動、休憩及親子需要，再實地查看項目周邊已公布的公共配套；實際營運情況以相關營運方資料為準。' },
  { question: '預計交樓日期係幾時，會否因延期而改變？', answer: '官方售樓書列出的預計關鍵日期為 2027 年 6 月 30 日。實際交樓時間及任何合約容許延期，須按買賣合約和發展商通知確認。' }
];

export const hubProjects = [
  { number: '01', slug: '/la-mirabelle', district: '新界', location: '將軍澳', phase: '海瑅灣 I', name: '海瑅灣 I', english: 'LA MIRABELLE', summary: '康城站上蓋 · 1–4 房', image: assets.laMirabelleConstruction, alt: '海瑅灣 I 將軍澳項目施工現場', imagePosition: 'center 30%', status: 'available' },
  { number: '02', slug: '/mount-grand', district: '港島', location: '北角', phase: '明翹峯', name: '明翹峯', english: 'MOUNT GRAND', summary: '46 伙 · 兩房為主 · 北角', image: '/assets/projects/mount-grand-sales-gallery-model.jpg', alt: '明翹峯 MOUNT GRAND 樓宇模型，拍攝於售樓展示場', status: 'available' },
  { number: '03', slug: '/the-atlas', district: '九龍', location: '油塘', phase: '第2期', name: '擎海', english: 'THE ATLAS', summary: '第2期 · 第2座28樓C室示範戶藍本 · 429平方呎', image: '/assets/projects/the-atlas-construction-site.jpg', alt: '擎海 THE ATLAS 油塘施工現場及項目圍板', status: 'available', query: '你好，我想了解擎海 THE ATLAS，並查詢及預約參觀安排，謝謝。' },
  { number: '04', slug: '/sierra-sea', district: '新界', location: '西沙', phase: '第2C(2)期', name: '西沙', english: 'SIERRA SEA', summary: '已核實多期資料 · 全盤伙數口徑待統一', image: '/assets/projects/sierra-sea-building.jpeg', alt: '西沙 SIERRA SEA 項目及周邊施工航拍，畫面帶媒體水印', status: 'available', query: '你好，我想了解西沙 SIERRA SEA，並查詢及預約參觀安排，謝謝。' },
  { number: '05', slug: '/chester-ii', district: '九龍', location: '紅磡', phase: '單一項目', name: '映匯', english: 'CHESTER II', summary: '263 伙 · 226–630 平方呎', image: '/assets/projects/chester-ii-building.jpg', alt: '映匯 CHESTER II 紅磡項目施工現場', status: 'available', query: '你好，我想了解映匯 CHESTER II，並查詢及預約參觀安排，謝謝。' },
  { number: '06', slug: '/park-silicon', district: '新界', location: '古洞北', phase: '第2期 PALO SPRINGS', name: 'PARK', english: 'SILICON', summary: '兩期合計 781 伙 · 275–604 呎（兩期合併）', image: '/assets/projects/park-silicon-building.jpg', alt: 'PARK SILICON第一期與PALO SPRINGS第二期施工航拍', status: 'available', query: '你好，我想了解 PARK SILICON，並查詢及預約參觀安排，謝謝。' },
  { number: '07', slug: '/33-clear-water-bay', district: '九龍', location: '牛池灣', phase: '第1期（目前核實）', name: '33', english: '清水灣', summary: '全盤總樓面約 201,000 平方米 · 伙數待核實', image: '/assets/projects/33-clear-water-bay-building.jpg', alt: '33清水灣第一期在建樓宇現場', status: 'available', query: '你好，我想了解 33 清水灣，並查詢及預約參觀安排，謝謝。' }
];

export const projectMedia = {
  '/the-atlas': { title: '擎海 THE ATLAS', phase: '第2期', type: '油塘施工現場相片', building: '/assets/projects/the-atlas-construction-site.jpg', flat: '/assets/projects/showflats/the-atlas-phase2-showflat-clean.jpg', flatCaption: '擎海第2期第2座28樓C室藍本，429平方呎兩房實體示範單位', plan: '/assets/projects/floorplans/the-atlas-phase2-t2-p36.webp', planCaption: '擎海第2期官方樓書 PDF 物理第36頁／印刷頁34 · 第2座標準層平面圖（適用樓層含28樓；非單戶專圖）', planLink: 'https://www.theatlas.hk/api/media/file/TheAtlasPhase2-1.pdf', brochureUrl: 'https://www.theatlas.hk/api/media/file/TheAtlasPhase2-1.pdf', planText: '開啟第2期住宅圖則 PDF', facts: '第2期第2座標準層涵蓋25至32樓；示範戶藍本為28樓C室。', address: '東源街及崇耀街一帶；東源街 23 號為官方文件列出的臨時門牌，分期門牌待確認', mapQuery: '擎海 THE ATLAS 東源街 崇耀街 油塘', facilityTitle: 'CLUB ATLAS 會所及園林', facilityText: '官方介紹列有泳池、健身、兒童及共享工作等規劃空間；會所及園林屬整體發展項目資料，不是第2期專屬面積或已開放承諾。不同來源的面積口徑不一，本頁不列合計數字；第2期住戶使用安排及最終配置以發展商正式公布為準。', facilityImage: '/assets/projects/the-atlas-club-impression.webp', facilityAlt: '擎海 CLUB ATLAS 泳池及戶外空間效果圖，並非落成實景', facilityCaption: '泳池及戶外空間效果圖' },
  '/sierra-sea': { title: '西沙 SIERRA SEA', phase: '第2C(2)期', type: '項目及周邊航拍', building: '/assets/projects/sierra-sea-building.jpeg', flat: '/assets/projects/sierra-sea-showflat.jpg', flatCaption: '西沙第2C(2)期示範單位候選影像；本地照片的期數／單位映射待核，非交樓標準', plan: '/assets/projects/floorplans/sierra-sea-phase2c2-t1-p38.webp', planCaption: 'SIERRA SEA 第2C(2)期官方樓書電子第38頁（圖頁AL009） · 第1座標準層平面圖（含20樓J室）', plans: [{ src: '/assets/projects/floorplans/sierra-sea-phase2c2-t1-p38.webp', caption: 'SIERRA SEA 第2C(2)期官方樓書電子第38頁（圖頁AL009） · 第1座標準層平面圖（含20樓J室）' }, { src: '/assets/projects/floorplans/sierra-sea-phase2c2-t1-p36.webp', caption: 'SIERRA SEA 第2C(2)期官方樓書電子第36頁（圖頁AL007） · Emerald Avenue 第1座1樓平面圖' }], planLink: 'https://www.sierrasea2c.com.hk/documents.sample/SS2C%20SalesBrochure_20261005_1stExam.pdf', brochureUrl: 'https://www.sierrasea2c.com.hk/documents.sample/SS2C%20SalesBrochure_20261005_1stExam.pdf', planText: '開啟第2C(2)期住宅圖則 PDF', facts: '多期合併一張卡；全盤伙數統計口徑未統一，故不顯示合計。', address: '海映路 8 號（臨時門牌）', mapQuery: 'SIERRA SEA 海映路8號 西沙', facilityTitle: '會所及園林配套', facilityText: '第2C(2)期售樓書列有本期住客會所及公用花園／遊樂空間；整體 SIERRA SEA 的會所與園林分階段提供，不能據此推斷本期住戶可即時使用其他期數設施。開放及使用安排以發展商及管理方正式公布為準。', facilityImage: '/assets/projects/sierra-sea-club-photo.jpg', facilityAlt: '西沙 SIERRA SEA 整體會所及園林實景參考，不代表第2C(2)期已開放或住戶可使用', facilityCaption: '整體項目會所及園林實景參考' },
  '/chester-ii': { title: '映匯 CHESTER II', phase: '單一正式項目', type: '施工現場', building: '/assets/projects/chester-ii-building.jpg', flat: '/assets/projects/showflats/chester-ii-showflat-clean.jpg', flatCaption: '映匯示範單位室內影像；本地照片未逐張確認房號，非交樓標準', plan: '/assets/projects/floorplans/chester-ii-pdf-page14.webp', planCaption: 'CHESTER II 官方樓書第10節PDF第14頁（印刷頁36）· 23樓住宅平面圖，圖中包括D室', plans: [{ src: '/assets/projects/floorplans/chester-ii-pdf-page14.webp', caption: 'CHESTER II 官方樓書第10節PDF第14頁（印刷頁36）· 23樓住宅平面圖，圖中包括D室' }, { src: '/assets/projects/floorplans/chester-ii-pdf-page4.webp', caption: 'CHESTER II 官方樓書第10節PDF第4頁（印刷頁26）· 6樓、11樓及18樓平面圖' }], brochureUrl: 'https://salesfile.hld.com.hk/salesbrochure_listview2.asp?pid=www.chestertwo.com.hk', facts: '263 伙 · 實用面積 226–630 平方呎。', address: '黃埔街 28 號（臨時門牌）', mapQuery: 'CHESTER II 映匯 黃埔街28號 紅磡', facilityTitle: '住客會所及配套', facilityText: '官方資料列有約 4,512 平方呎住客會所，以及約 8,773 平方呎公用花園及遊樂空間。公布設施包括健身、瑜伽、兒童遊戲及園林休憩空間；目前開放狀態及最終配置以交樓和管理安排為準。' },
  '/park-silicon': { title: 'PARK SILICON', phase: '第2期 PALO SPRINGS', type: '兩期施工航拍', building: '/assets/projects/park-silicon-building.jpg', flat: '/assets/projects/showflats/park-silicon-phase2-showflat-clean.png', flatCaption: '第2期 PALO SPRINGS 示範單位候選影像；房號需以本地照片來源逐張確認，非交樓標準', plan: '/assets/projects/floorplans/palo-springs-phase2-p27.webp', planCaption: 'PALO SPRINGS 第2期官方樓書 PDF 第27頁（印刷頁25）· 第2A座標準層及18樓C室平面圖', brochureUrl: 'https://www.palosprings.hk/sales-info/sales-brochure/', facts: 'PALO SPRINGS 第2期第2A座標準層涵蓋5–12、15–23及25–33樓。', address: '鄉梓路 23 號（臨時門牌）', mapQuery: 'PALO SPRINGS 鄉梓路23號 古洞北', facilityTitle: 'PARK SILICON LAB 會所', facilityText: 'PALO SPRINGS 官方會所頁列有室內及戶外泳池、健身及瑜伽室、匹克球與共享工作空間等規劃設施。不同公開資料的面積及設施總數口徑不一，本頁不列合計；尚未核實落成、開放日期及住戶使用安排。', facilityImage: '/assets/projects/park-silicon-pool-impression.webp', facilityAlt: 'PARK SILICON 第2期 PALO SPRINGS 戶外泳池效果圖，並非落成實景', facilityCaption: '戶外泳池效果圖' },
  '/33-clear-water-bay': { title: '33 清水灣', phase: '第1期', type: '在建現場', building: '/assets/projects/33-clear-water-bay-building.jpg', flat: '/assets/projects/showflats/33-clear-water-bay-phase1-showflat-clean.jpg', flatCaption: '33清水灣第1期示範單位候選影像；A／B／D戶型逐張映射待核，非交樓標準', plan: '/assets/projects/floorplans/33-clear-water-bay-phase1-p30.webp', planCaption: '33清水灣第1期官方樓書電子第30頁（印刷頁28）· 第2座標準層平面圖，涵蓋18樓', planLink: 'https://33clearwaterbay.com.hk/assets/pdf/sales_brochure/01-33cwb-sales-brochure-20261110-1.pdf', brochureUrl: 'https://33clearwaterbay.com.hk/assets/pdf/sales_brochure/01-33cwb-sales-brochure-20261110-1.pdf', planText: '開啟第1期住宅圖則 PDF', facts: '全盤總樓面約 201,000 平方米；全盤伙數未核實。', address: '清水灣道 33 號（臨時門牌；牛池灣／彩虹一帶）', mapQuery: '33 Clear Water Bay 清水灣道33號 牛池灣', facilityTitle: '住客會所及公用空間', facilityText: '第 1 期官方售樓書列明會所位於 5、6 樓；會所及公用花園／遊樂地方合計約 36,951 平方呎，屬整個發展項目各期共用。具體設施、開放時間及住戶使用安排仍以發展商及管理方正式公布為準。' }
};

export const projectFaqs = {
  '/the-atlas': [
    { question: '會所和園林會在交樓時全部開放嗎？', answer: '官方公布的會所及園林設施屬整體發展項目的規劃資料，並不代表每項設施已落成或即時開放。各期實際完成、開放及使用安排應以發展商最新公布為準。' },
    { question: '第 2 期圖則如何核對座數、樓層和示範單位？', answer: '本頁展示第 2 期樓書第 2 座標準層圖則；第 2 座 28 樓 C 室曾作示範單位藍本。查看時請先核對樓書期數，再逐項比對座數、樓層及單位方向；示範裝修不代表交樓標準。' },
    { question: '如何自行核對前往油塘站的交通路線？', answer: '可先參考第 2 期官方位置資料及港鐵系統圖，再按實際出入口和日常路線親身核對。本頁不提供步行距離或時間估算；路線及車務資訊以港鐵最新公布為準。' },
    { question: '第 2 期預計幾時收樓，日期是否保證？', answer: '第 2 期官方資料列出的預計關鍵日期為 2028 年 12 月 30 日，並非保證交樓日。實際交付安排及任何合約容許延期，須以有效買賣合約和發展商通知為準。' }
  ],
  '/sierra-sea': [
    { question: '如何核對第 2C(2) 期圖則的座數及樓層？', answer: '本頁展示第 2C(2) 期第 1 座標準層圖頁（涵蓋 20 樓 J 室）及 Emerald Avenue 第 1 座 1 樓圖頁。查看前先確認樓書的期數，再按心儀座數、樓層及單位逐項比對，避免將不同期數或位置的圖則混在一起。' },
    { question: '示範單位的傢俬和裝修會跟交樓一樣嗎？', answer: '不應假設一樣。公開示範單位的傢俬、裝修與配置只供展示；請按心儀期數及單位核對正式售樓書、交樓標準和示範單位備註。' },
    { question: '第 2C(2) 期預計幾時入伙？', answer: '該期官方售樓說明書列出的預計關鍵日期為 2028 年 3 月 28 日。實際交樓時間以買賣合約及發展商通知為準，並須留意合約中的延期條款。' },
    { question: '整體會所資料是否代表第 2C(2) 期住戶可即時使用？', answer: '不一定。SIERRA SEA 整體會所與園林分期提供，不能單憑整體設施資料推斷本期住戶的開放時間或使用安排；應以發展商就本期公布的正式資料為準。' }
  ],
  '/chester-ii': [
    { question: '示範單位裝修和家具會跟實際交樓一樣嗎？', answer: '示範室的裝修與傢俬不等於交樓標準。查看心儀戶型時，應以對應樓層的官方圖則及售樓文件確認間隔、設備和交樓內容。' },
    { question: '23 樓 D 室示範單位可否代表其他樓層？', answer: '公開示範單位以 23 樓 D 室為藍本，實用面積約 357 平方呎，屬兩房連儲物室。其他樓層的間隔可能不同，應對照所選樓層官方圖則；示範室裝修與傢俬不等於交樓標準。' },
    { question: '預計幾時交樓，如何核對有效日期？', answer: '實際交樓日期要按發展商售樓說明書列明的預計關鍵日期及買賣合約核實；簽約前請確認目前有效版本，也要留意合約容許延期的情況。' },
    { question: '到港鐵站的步行時間是否固定？', answer: '實際步行時間會因出入口、路線、天氣及個人步速而異。建議按自己日常會使用的路線親身試行，並留意交通營運方最新資訊。' }
  ],
  '/park-silicon': [
    { question: '如何分辨 PARK SILICON 第 1 期與 PALO SPRINGS 第 2 期資料？', answer: '本頁以 PALO SPRINGS 第 2 期資料為主，示範單位及圖則均有標明期數、座數和樓層。開啟文件時先核對期數標題，再逐項比對座數及單位，避免把不同期數的資料混用。' },
    { question: '示範戶的廚房及間隔，其他單位是否相同？', answer: '本頁示範單位藍本為第 2A 座 18 樓 C 室，實用面積約 480 平方呎，為兩房連梗廚。其他單位須按各自座數和樓層圖則核對；示範間配置及裝修不代表交樓標準。' },
    { question: '第 2 期預計幾時收樓，延期安排怎樣核實？', answer: '第 2 期官方資料列出的預計關鍵日期為 2027 年 12 月 30 日。實際交樓時間及合約容許延期，須以有效買賣合約和發展商通知為準。' },
    { question: '會所設施是否已經開放？', answer: '官方會所頁展示的是規劃設施，不代表現時已開放；不同來源的面積及設施總數口徑亦不一致，本頁不列合計。PALO SPRINGS 第2期實際開放日期及住戶使用安排，以發展商及管理方最新公布為準。' }
  ],
  '/33-clear-water-bay': [
    { question: '施工現場照片可以代表交樓後外觀嗎？', answer: '不可以。本頁使用的是第 1 期在建現場相片，只反映拍攝時可見的施工情況，不代表落成後外觀、景觀或交樓標準；最新進度應以發展商公布為準。' },
    { question: '如何核對示範單位與樓書圖則是否對應？', answer: '先確認樓書期數，再核對座數、樓層與單位標示。本頁平面圖為第 1 期第 2 座標準層圖頁，涵蓋 18 樓；實際間隔和交樓設備須以相應單位的正式售樓書為準。' },
    { question: '售樓文件及項目資料上的兩個日期有何分別？', answer: '第 1 期售樓書列認可人士提供的預計落成日期為 2027 年 9 月 30 日；中原項目頁另列預計關鍵日期為 2027 年 12 月 11 日。兩者欄位不同，不應合併為同一個保證收樓日；實際安排請以最新官方銷售文件及買賣合約為準。' },
    { question: '步行隧道到彩虹站交樓時一定已經開通嗎？', answer: '官方資料提及連接彩虹站的行人隧道計劃，但本頁未能確認交樓時的實際開放日期。不要把規劃配套當成已啟用設施；簽約前應向發展商確認最新工程和開放安排。' }
  ]
};

export const task4PageContent = {
  '/la-mirabelle': {
    transport: [{ title: '交通｜康城站', text: '海瑅灣 I 位於日出康城康城站上蓋項目範圍；頁面不推算個別座數出入口的路程或時間。', sources: [{ label: '香港經濟日報項目資料', url: 'https://ps.hket.com/article/4097583' }, { label: '港鐵康城站街道圖', url: 'https://www.mtr.com.hk/archive/ch/services/maps/lhp.pdf' }] }],
    amenities: [{ title: '生活配套｜THE LOHAS', text: '港鐵商場介紹列有零售、餐飲、戲院及溜冰場等；店舖、營業時間及營運情況以商場最新公告為準。', sources: [{ label: 'THE LOHAS 官方介紹', url: 'https://www.thelohasmall.com/tch/about-the-lohas' }] }, { title: '發展項目會所｜CLUB MIRABELLE', text: '會所資料屬公布／規劃內容，未能據此確認現時已開放或住戶可使用。', sources: [{ label: 'am730 會所模型報道', url: 'https://www.am730.com.hk/article/1019420' }, { label: '官方售樓說明書', url: 'https://www.lamirabelle.hk/LM1/sales-info/sales-brochure/' }] }],
    gallery: [
      { category: '建築／現場', src: '/assets/references/la-mirabelle-site-construction-apr-2026.webp', alt: '海瑅灣 I 施工現場實拍，2026年4月9日，仍在施工，非落成外觀', caption: '海瑅灣 I 工地實拍 · 2026年4月9日 · 在建中', license: 'CC0 1.0' },
      { category: '示範單位', src: assets.showflat, alt: '海瑅灣 I 公開示範單位室內影像，戶別映射未核，非交樓標準', caption: '公開示範單位室內圖像；戶別來源映射未核，非交樓標準', license: 'pending' },
      { category: '會所／設施', src: assets.pool, alt: '海瑅灣 I 會所泳池宣傳效果視覺，非落成實景', caption: 'CLUB MIRABELLE 泳池效果視覺 · 非實景', license: 'pending' }
    ]
  },
  '/mount-grand': {
    transport: [{ title: '交通｜港鐵北角站', text: '北角站為區內鐵路選項，港島綫及將軍澳綫均可於北角站轉乘；不提供未經量度的距離或步程。', sources: [{ label: '港鐵官方鐵路網絡', url: 'https://www.mtr.com.hk/ch/corporate/operations/detail_network.html' }, { label: '港鐵官方路線圖', url: 'https://www.mtr.com.hk/archive/ch/services/routemap.pdf' }] }],
    amenities: [{ title: '民生配套｜北角街市及區內商業', text: '北角區內有北角街市及日常商舖；街市營業安排以食環署最新資料為準，其他區內設施不代表項目自有配套。', sources: [{ label: '食環署北角街市資料', url: 'https://www.fehd.gov.hk/tc_chi/map/market/market_pt.html?mapID=530&type=market' }, { label: '香港旅遊發展局 Harbour North 資料', url: 'https://www.discoverhongkong.com/eng/place-to-go/travel.guide-harbour-north.html' }] }, { title: '住客會所', text: '官方售樓書將住客會所及住戶公用花園／遊樂地方列作不適用；本項目不設住客會所。', sources: [{ label: '明翹峯官方售樓書', url: 'https://www.mountgrand.com.hk/gm_cms/uploads/66FortStreet20261118Whole.pdf' }] }],
    gallery: [
      { category: '建築／現場', src: '/assets/projects/mount-grand-reference/tower-1200w.webp', alt: '明翹峯建築效果圖，非落成實景', caption: '明翹峯建築效果圖 · 非落成實景', license: 'pending' },
      { category: '示範單位', src: '/assets/projects/showflats/mount-grand-showflat-clean.jpg', alt: '明翹峯示範單位室內影像，戶別及來源逐張映射待核，非交樓標準', caption: '示範單位室內候選圖 · 戶別逐張映射待核 · 非交樓標準', license: 'pending' },
      { category: '會所／設施', src: null, alt: '', caption: '明翹峯不設住客會所；沒有會所設施圖，避免以其他樓盤素材代替。' }
    ]
  },
  '/the-atlas': {
    transport: [{ title: '交通｜油塘站及區域路線', text: '油塘站為項目所在區域的鐵路選項；到站實際路線及出入口請按官方位置資訊和現場情況核對，本頁不估算步行時間或距離。', sources: [{ label: 'THE ATLAS 官方第2期位置資訊', url: 'https://www.theatlas.hk/en/phase2/location' }, { label: '港鐵官方系統圖', url: 'https://www.mtr.com.hk/en/customer/services/system_map.html' }] }],
    amenities: [{ title: '會所｜CLUB ATLAS', text: '會所及園林資料屬整體發展項目公布／規劃內容，不是第2期獨有面積或已開放承諾；第2期住戶的實際使用安排待正式公布。', sources: [{ label: 'CLUB ATLAS 官方介紹', url: 'https://www.theatlas.hk/phase1/the-atlas' }, { label: '第2期官方售樓說明書', url: 'https://www.theatlas.hk/api/media/file/TheAtlasPhase2-1.pdf' }] }],
    gallery: [
      { category: '建築／現場', src: '/assets/projects/the-atlas-construction-site.jpg', alt: '擎海油塘施工現場及項目圍板，非落成外觀', caption: '油塘施工現場及項目圍板 · 非落成外觀', license: 'pending' },
      { category: '示範單位', src: '/assets/projects/showflats/the-atlas-phase2-showflat-clean.jpg', alt: '擎海第2期第2座28樓C室藍本示範單位室內影像，非交樓標準', caption: '第2期第2座28樓C室藍本示範單位 · 非交樓標準', license: 'pending' },
      { category: '會所／設施', src: '/assets/projects/the-atlas-club-impression.webp', alt: 'CLUB ATLAS 泳池及戶外空間效果圖，非落成實景', caption: 'CLUB ATLAS 泳池及戶外空間效果圖 · 非落成實景', license: 'pending' }
    ]
  },
  '/sierra-sea': {
    transport: [{ title: '公共交通｜西沙 GO PARK 接駁', text: 'GO PARK 官方交通資訊列出由大學站轉乘九巴287／城巴582，或由烏溪沙站轉乘城巴581前往；路線及班次以營辦商最新資訊為準。這不是住宅大堂至車站的路程說明。', sources: [{ label: 'GO PARK 官方交通資訊', url: 'https://www.goparksaisha.hk/tc/visit-go-park/transportation/' }, { label: '九巴287官方路線頁', url: 'https://search.kmb.hk/KMBWebSite/?action=routesearch&route=287&lang=zh-hk' }] }],
    amenities: [{ title: '生活配套｜西沙 GO PARK', text: 'GO PARK 官方介紹有運動及親子休閒設施；各設施開放、預約及營運安排以營運方公告為準，並非住宅住客專屬會所。', sources: [{ label: 'GO PARK 官方運動設施', url: 'https://www.goparksaisha.hk/tc/sports/' }, { label: '第2C(2)期官方售樓說明書', url: 'https://www.sierrasea2c.com.hk/documents.sample/SS2C%20SalesBrochure_20261005_1stExam.pdf' }] }],
    gallery: [
      { category: '建築／現場', src: '/assets/projects/sierra-sea-building.jpeg', alt: '西沙項目及周邊施工航拍，帶媒體水印，期數和拍攝時間未核，非落成實景', caption: '項目及周邊施工航拍 · 期數及拍攝日期未核 · 保留原水印', license: 'pending' },
      { category: '示範單位', src: '/assets/projects/sierra-sea-showflat.jpg', alt: '西沙第2C(2)期示範單位媒體圖片，具體單位映射待核，非交樓標準，保留原水印', caption: '第2C(2)期示範單位媒體圖片 · 單位映射待核 · 保留原水印', license: 'pending' },
      { category: '會所／設施', src: '/assets/projects/sierra-sea-club-photo.jpg', alt: 'SIERRA SEA 整體項目既有會所及園林參考，期數及本期住戶使用權待核', caption: '整體項目既有會所／園林參考 · 期數及本期使用權待核', license: 'pending' }
    ]
  },
  '/chester-ii': {
    transport: [{ title: '交通｜紅磡、何文田及黃埔鐵路網絡', text: '可參考紅磡、何文田及黃埔的港鐵路線選項；本頁不把區域站名延伸為已量度的步行路程或門到門時間。', sources: [{ label: '港鐵官方系統圖', url: 'https://www.mtr.com.hk/en/customer/services/system_map.html' }, { label: 'CHESTER II 項目資料及交通整理', url: 'https://ps.hket.com/article/4186643' }] }],
    amenities: [{ title: '住客會所及公用空間', text: '官方資料列有住客會所及公用花園／遊樂空間；公布的設施可能調整，入住時是否開放及使用條款以發展商和管理方最新安排為準。', sources: [{ label: '官方會所設施公布', url: 'https://www.chestertwo.com.hk/tc/news/chester-ii-6119d7f6/' }, { label: '官方售樓書第20節', url: 'https://salesfile.hld.com.hk/SalesBrochure/www.chestertwo.com.hk/PC0047_20260901_20_00.pdf' }, { label: '黃埔天地商戶及生活配套', url: 'https://www.whampoaworld.com/' }] }],
    gallery: [
      { category: '建築／現場', src: '/assets/projects/chester-ii-building.jpg', alt: '映匯 CHESTER II 施工現場照片，帶28Hse水印，非落成外觀', caption: '施工中的項目現場 · 保留28Hse水印 · 非落成外觀', license: 'pending' },
      { category: '示範單位', src: '/assets/projects/showflats/chester-ii-showflat-clean.jpg', alt: '映匯 CHESTER II 示範單位室內照片，逐張戶別未確認，非交樓標準', caption: '示範單位室內照片 · 逐張戶別未確認 · 非交樓標準', license: 'pending' },
      { category: '會所／設施', src: null, alt: '', caption: '目前沒有已核實可用的映匯會所／設施照片；不以其他樓盤圖片代替。' }
    ]
  },
  '/park-silicon': {
    transport: [{ title: '鐵路｜未來古洞站', text: '古洞站是港鐵東鐵綫規劃中的車站，政府／港鐵資料列有目標年份；查核紀錄未證明現已通車，也不保證與住宅同步啟用。', sources: [{ label: '路政署北環線專頁', url: 'https://www.hyd.gov.hk/tc/our_projects/railway_projects/nol/index.html' }, { label: '港鐵北環線項目資料', url: 'https://www.mtr.com.hk/en/corporate/projects/northern_link.html' }] }],
    amenities: [{ title: '會所｜PARK SILICON LAB', text: 'PALO SPRINGS 官方公布多項規劃會所設施；不代表現已落成或開放，實際配置、日期及使用安排待發展商／管理方公布。', sources: [{ label: 'PALO SPRINGS 官方會所頁', url: 'https://www.palosprings.hk/club/' }] }, { title: '零售｜基座商場規劃', text: '官方售樓書總平面圖標示商場／商舖用途；商戶、營業時間及開業安排尚未由本次資料核實。', sources: [{ label: 'PALO SPRINGS 第2期官方售樓說明書', url: 'https://www.palosprings.hk/sales-info/sales-brochure/' }] }],
    gallery: [
      { category: '建築／現場', src: '/assets/projects/park-silicon-building.jpg', alt: 'PARK SILICON第一期與PALO SPRINGS第二期施工進度航拍，帶28Hse水印，非落成外觀', caption: '第1期及第2期施工進度航拍 · 保留原水印 · 非落成外觀', license: 'pending' },
      { category: '示範單位', src: '/assets/projects/showflats/park-silicon-phase2-showflat-clean.png', alt: 'PALO SPRINGS第2期第2A座18樓C室藍本示範單位，非交樓標準', caption: 'PALO SPRINGS第2期第2A座18樓C室示範單位藍本 · 非交樓標準', license: 'pending' },
      { category: '會所／設施', src: '/assets/projects/park-silicon-pool-impression.webp', alt: 'PARK SILICON LAB戶外泳池效果圖，非落成實景', caption: 'PARK SILICON LAB戶外泳池效果圖 · 非落成實景', license: 'pending' }
    ]
  },
  '/33-clear-water-bay': {
    transport: [{ title: '交通｜彩虹站行人隧道規劃', text: '官方售樓書將 B2/F 至港鐵站行人隧道標為「未來連接」，政府公布相關方案獲批；尚未核實建成或開放日期，不可視為現有通道。', sources: [{ label: '33清水灣第1期官方售樓說明書', url: 'https://33clearwaterbay.com.hk/assets/pdf/sales_brochure/01-33cwb-sales-brochure-20261110-1.pdf' }, { label: '政府批准行人連接方案新聞稿', url: 'https://www.info.gov.hk/gia/general/202605/14/P2026051400576.htm' }] }],
    amenities: [{ title: '會所及商業配套', text: '第1期售樓書列出會所及公用花園／遊樂空間；商場為規劃中的商業配套，未核實商戶或開業安排，設施是否開放以正式公布為準。', sources: [{ label: '33清水灣第1期官方售樓說明書', url: 'https://33clearwaterbay.com.hk/assets/pdf/sales_brochure/01-33cwb-sales-brochure-20261110-1.pdf' }, { label: '九龍建業項目資料', url: 'https://www.kdc.com.hk/eng/hong_kong_property/development_projects.html' }] }],
    gallery: [
      { category: '建築／現場', src: '/assets/projects/33-clear-water-bay-building.jpg', alt: '33清水灣第1期在建現場照片，帶28Hse水印，非落成外觀', caption: '第1期在建現場 · 保留28Hse水印 · 非落成外觀', license: 'pending' },
      { category: '示範單位', src: '/assets/projects/showflats/33-clear-water-bay-phase1-showflat-clean.jpg', alt: '33清水灣第1期示範單位室內候選照片，A、B、D戶型映射待核，非交樓標準', caption: '示範單位室內候選圖 · A／B／D戶型映射待核 · 非交樓標準', license: 'pending' },
      { category: '會所／設施', src: null, alt: '', caption: '目前沒有已核實可展示的第1期會所／設施圖片；不以施工照或其他樓盤素材替代。' }
    ]
  }
};
