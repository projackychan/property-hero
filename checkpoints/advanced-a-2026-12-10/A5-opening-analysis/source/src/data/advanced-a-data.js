// Verified, source-backed content for the Advanced A project modules.
// Public-facing numeric property prices, price-per-area values, discounts and payment amounts are intentionally excluded.
const srpeSearch = 'https://www.srpe.gov.hk/opip/searchpath?lang=zh_TW';
const nationalSupplySources = [
  { label: '房屋局一手市場供應統計', url: 'https://www.hb.gov.hk/tc/publications/housing/private/pshpm/stat202609.pdf' },
  { label: '房屋局統計索引', url: 'https://www.hb.gov.hk/tc/publications/housing/private/pshpm/index.html' }
];

export const advancedProjectData = {
  '/la-mirabelle': {
    sale: {
      statusEvidence: '官方銷售安排仍在列明期間，未有全盤售罄公告。',
      validFrom: '2026-06-08', validThrough: '2026-12-30', ongoingWithoutEnd: false, soldOutDate: null,
      verifiedState: 'selling',
      events: [
        { date: '2026-03-16', title: '首份銷售安排發布', status: '已發出' },
        { date: '2026-03-20', title: '首份價單公佈', status: '已公佈' },
        { date: '2026-03-30T16:00', title: '首輪意向登記截止', status: '已截止' },
        { date: '2026-03-31', title: '首輪價單單位出售', status: '已舉行；不代表全盤售罄' },
        { date: '2026-11-16', title: '最近已核實價單版本（第5C號）', status: '已公佈' },
        { date: '2026-06-08/2026-12-30', title: '現行招標安排（每週一、三、五）', status: '截至資料截點仍在安排期內' },
        { date: '2027-06-30', title: '預計關鍵日期', status: '預計；受合約條款規限' }
      ],
      sources: [
        { label: '官方銷售安排第5A號', url: 'https://salescms2.sino.com/Content/Uploads/20260925%20LA%20MIRABELLE%20I%20Sales%20Arrangements%20No.%205A_Final.pdf' },
        { label: '中原項目資料', url: 'https://hk.centanet.com/info/en/new-property/TSEUNG-KWAN-O/LA-MIRABELLE-I/2457' }
      ]
    },
    documents: {
      official: 'https://www.lamirabelle.hk/LM1/',
      srpe: null, srpeSearch,
      brochure: 'https://salescms2.sino.com/Content/Uploads/LA%20MIRABELLE%20I_sales%20brochure..pdf',
      brochureIndex: 'https://www.lamirabelle.hk/LM1/sales-info/sales-brochure/',
      priceList: 'https://salescms2.sino.com/Content/Uploads/LM1%20Price%20List%20No%205C_20261116_real.pdf',
      priceIndex: 'https://salescms2.sino.com/pages/field?projectID=143&fieldID=1&lang=tc',
      update: '價單第5C號（2026-11-16）；售樓書檢視記錄（2026-10-09）',
      sources: [
        { label: '發展商官方項目及銷售資料', url: 'https://www.lamirabelle.hk/LM1/' },
        { label: '中原項目資料', url: 'https://hk.centanet.com/info/en/new-property/TSEUNG-KWAN-O/LA-MIRABELLE-I/2457' }
      ]
    },
    analysis: {
      chartTitle: '全港未來三至四年一手私人住宅潛在供應', chartUnit: '伙（約數）', chartNote: '房屋局各季公布的潛在供應估算快照，並非落成實績；不是將軍澳單區或本項目餘貨。季度口徑一致。',
      chart: [
        { label: '2025 Q1', value: 105000 }, { label: '2025 Q2', value: 101000 }, { label: '2025 Q3', value: 102000 },
        { label: '2025 Q4', value: 104000 }, { label: '2026 Q1', value: 101000 }, { label: '2026 Q2', value: 96000 }, { label: '2026 Q3', value: 100000 }
      ], chartSources: nationalSupplySources,
      supplyText: '房屋局截至2026年9月底估算，全港未來三至四年一手私人住宅潛在供應約十萬伙；差估署另估西貢區2026年私人住宅落成量約2,578伙，屬不同指標與地理範圍。',
      secondhandText: '日出康城2026年首11個月註冊宗數高於2025全年；期間長度不同，不能當作同月同比，也不反映樓價或呎價。',
      transportText: '港鐵系統圖確認康城站接駁將軍澳綫；公開官方路線圖沒有列固定目的地車程分鐘數。',
      schoolText: '教育局2026/27小一名冊把日出康城列於95校網；個別派位資格按申請年度及地址核實。',
      amenitiesText: 'THE LOHAS 官方資料列出零售、餐飲、戲院及溜冰場；店舖及營業安排以營運方最新公布為準。',
      evidence: [
        { label: '西貢區住宅落成資料', url: 'https://www.rvd.gov.hk/doc/tc/HKPR2026_Preliminary_Findings_TC.pdf' },
        { label: '東方日報日出康城交投報道', url: 'https://orientaldaily.on.cc/content/%E7%94%A2%E7%B6%93/odn-20261204-1204_00204_070/%E6%97%A5%E5%87%BA%E5%BA%B7%E5%9F%8E%E4%BA%A4%E6%8A%95%E6%9A%AB%E5%A2%9E37-%E8%B6%85%E5%8E%BB%E5%B9%B4' },
        { label: '港鐵系統路線圖', url: 'https://www.mtr.com.hk/archive/ch/services/routemap.pdf' },
        { label: '教育局小一校網95', url: 'https://www.edb.gov.hk/attachment/tc/edu-system/primary-secondary/spa-systems/primary-1-admission/school-lists/Net95.pdf' },
        { label: 'THE LOHAS 官方介紹', url: 'https://www.thelohasmall.com/tch/about-the-lohas' },
        { label: '日出康城二手註冊報道', url: 'https://ps.hket.com/article/4235227/%E7%BE%8E%E8%81%AF%EF%BC%9A%E6%97%A5%E5%87%BA%E5%BA%B7%E5%9F%8E%E4%BB%8A%E5%B9%B4%E4%BA%8C%E6%89%8B%E7%AA%81%E7%A0%B4900%E5%AE%97%E5%89%B5%E7%B4%80%E6%96%B0%E9%AB%98' }
      ]
    }
  },
  '/mount-grand': {
    sale: {
      statusEvidence: '官方第1號招標安排及成交紀錄冊支持銷售中；官方頁另保留「即將推出」字樣，標籤有衝突。',
      validFrom: '2026-11-27', validThrough: '2026-12-31', ongoingWithoutEnd: false, soldOutDate: null, verifiedState: 'selling',
      events: [
        { date: '2026-11-18', title: '最新已核實售樓書版本', status: '已上載' },
        { date: null, title: '價單公佈', status: '官方頁沒有列明價單 PDF 或日期；待確認' },
        { date: '2026-11-23', title: '銷售安排第1號發出', status: '已發出' },
        { date: '2026-11-27', title: '首輪招標／開售', status: '已開始；不代表全盤售罄' },
        { date: '2026-11-27/2026-12-31', title: '現行招標期：每日截標時段另列', status: '每日16:00–18:00招標；以最新安排為準' },
        { date: '2027-06-30', title: '預計關鍵日期', status: '預計；受合約條款規限' }
      ],
      sources: [
        { label: '官方銷售安排第1號', url: 'https://www.mountgrand.com.hk/gm_cms/uploads/MountGrandSA1FINAL20261123.pdf' },
        { label: '明報首輪招標報道', url: 'https://finance.mingpao.com/fin/instantp/20261127/1795777142615/%E6%98%8E%E7%BF%B9%E5%B3%AF%E9%A6%96%E8%BC%AA%E6%8B%9B%E6%A8%99%E5%94%AE%E5%85%A9%E5%B1%A4%E5%85%B14%E4%BC%99-%E5%90%B8%E9%87%913531%E8%90%AC' }
      ]
    },
    documents: {
      official: 'https://www.mountgrand.com.hk/zh-hk/salesinfo', srpe: null, srpeSearch,
      brochure: 'https://www.mountgrand.com.hk/gm_cms/uploads/66FortStreet20261118Whole.pdf', brochureIndex: 'https://www.mountgrand.com.hk/zh-hk/salesinfo',
      priceList: null, priceIndex: 'https://www.mountgrand.com.hk/zh-hk/salesinfo',
      update: '售樓書（2026-11-18）；官方銷售頁未列價單 PDF',
      sources: [
        { label: '發展商官方銷售資料', url: 'https://www.mountgrand.com.hk/zh-hk/salesinfo' },
        { label: '中原項目資料', url: 'https://hk.centanet.com/info/new-property/%E5%8C%97%E8%A7%92/%E6%98%8E%E7%BF%B9%E5%B3%AF/2534' }
      ]
    },
    analysis: {
      chartTitle: '東區私人住宅落成量（實際及預測）', chartUnit: '伙', chartNote: '統計範圍為東區，並非北角單區；2026及2027為差估署預測。',
      chart: [{ label: '2025 實際', value: 843 }, { label: '2026 預測', value: 348 }, { label: '2027 預測', value: 520 }],
      chartSources: [{ label: '差估署香港物業報告2026', url: 'https://www.rvd.gov.hk/doc/tc/hkpr26/HKPR2026_Fullbook_TC.pdf' }, { label: '房屋局一手供應統計', url: 'https://www.hb.gov.hk/tc/publications/housing/private/pshpm/stat202609.pdf' }],
      supplyText: '差估署列東區2025年實際落成843伙，並預測2026年348伙、2027年520伙；本項目本身共46伙。',
      secondhandText: '中原地產列北角2026年11月成交宗數較10月減少12.29%；House730另有11月底至12月初成交紀錄。平台範圍及更新口徑不同，不比較樓價或呎價。',
      transportText: '港鐵資料確認北角站有港島綫及將軍澳綫；項目入口至車站步行時間未經官方量度。',
      schoolText: '項目資料列小學校網14及中學東區；教育局校網表涵蓋北角一帶，實際派位按年度及地址核實。',
      amenitiesText: '北角匯及北角街市屬區內配套，並非項目自有設施；店舖及營業時間以營運方資料為準。',
      evidence: [
        { label: '中原北角成交資料', url: 'https://hk.centanet.com/findproperty/district/%E5%8C%97%E8%A7%92/19-HMA041' },
        { label: 'House730北角成交紀錄', url: 'https://www.house730.com/deal/hma041/' },
        { label: '港鐵鐵路網絡', url: 'https://www.mtr.com.hk/ch/corporate/operations/detail_network.html' },
        { label: '教育局校網14', url: 'https://www.edb.gov.hk/attachment/tc/edu-system/primary-secondary/spa-systems/primary-1-admission/school-lists/Net14.pdf' },
        { label: '北角匯官方商戶頁', url: 'https://www.harbournorth.com.hk/zh/shopping-tc/' },
        { label: '食環署北角街市', url: 'https://www.fehd.gov.hk/tc_chi/map/market/market_pt.html?mapID=530&type=market' }
      ]
    }
  },
  '/the-atlas': {
    sale: {
      statusEvidence: '官方銷售安排仍在列明期間；首輪及次輪批次售罄報道不代表全期售罄。',
      validFrom: '2026-12-05', validThrough: null, ongoingWithoutEnd: true, soldOutDate: null, verifiedState: 'selling',
      events: [
        { date: '2026-11-16', title: '售樓書首版', status: '已發布；其後由新版本取代' },
        { date: '2026-11-19', title: '價單第1號公佈', status: '已發布' },
        { date: '2026-11-26T12:00', title: '首輪網上入票截止', status: '已截止；文件另列補交文件時限' },
        { date: '2026-11-28', title: '首輪價單銷售', status: '已舉行；只涉該批次' },
        { date: '2026-11-29/2026-12-31', title: 'B批招標安排', status: '安排期內；每日招標時段按官方文件' },
        { date: '2026-11-29', title: '價單第2號及銷售安排第2號', status: '已發布' },
        { date: '2026-12-03T12:00', title: '第二輪網上入票截止', status: '已截止；文件另列補交文件時限' },
        { date: '2026-12-05', title: '第二輪銷售開始', status: '已開始；後續安排未列終止日' },
        { date: '2028-12-30', title: '預計關鍵日期', status: '預計；受合約條款規限' }
      ],
      sources: [
        { label: '官方銷售安排第1及第2號', url: 'https://www.theatlas.hk/phase2/sales-info' },
        { label: '香港01批次銷售報道', url: 'https://www.hk01.com/%E5%9C%B0%E7%94%A2%E6%A8%93%E5%B8%82/60418464/%E6%B2%B9%E5%A1%98%E6%93%8E%E6%B5%B7ii%E4%BB%8A%E6%AC%A1%E8%BC%AA%E5%86%8D%E8%B3%A3138%E4%BC%99-%E5%8D%B3%E6%97%A5%E5%85%A8%E6%95%B8%E6%B2%BD%E6%B8%85' }
      ]
    },
    documents: {
      official: 'https://www.theatlas.hk/phase2', srpe: null, srpeSearch: 'https://www.srpe.gov.hk/opip/dev_bldg_search',
      brochure: 'https://www.theatlas.hk/api/media/file/TheAtlasP2_1stExam_final.pdf', brochureIndex: 'https://www.theatlas.hk/phase2/sales-info',
      priceList: 'https://www.theatlas.hk/api/media/file/The%20Atlas%20II%20PL2.pdf', priceIndex: 'https://www.theatlas.hk/phase2/sales-info',
      update: '售樓書及成交紀錄冊（2026-12-09）；價單第2號（2026-11-29）',
      sources: [
        { label: '發展商第2期官方頁', url: 'https://www.theatlas.hk/phase2' },
        { label: '官方銷售資料頁', url: 'https://www.theatlas.hk/phase2/sales-info' }
      ]
    },
    analysis: {
      chartTitle: '觀塘區私人住宅落成量（實際及預測）', chartUnit: '伙', chartNote: '統計範圍為觀塘區，並非油塘單一街段；2026及2027為預測。',
      chart: [{ label: '2025 實際', value: 1292 }, { label: '2026 預測', value: 748 }, { label: '2027 預測', value: 302 }],
      chartSources: [{ label: '差估署香港物業報告2026', url: 'https://www.rvd.gov.hk/doc/tc/hkpr26/HKPR2026_Fullbook_TC.pdf' }, { label: '差估署落成量交叉核對', url: 'https://seehse.hk/forecast/' }],
      supplyText: '擎海第2期本身共617伙；差估署列觀塘區2025年實際落成1,292伙，並預測2026年748伙、2027年302伙。',
      secondhandText: '油塘二手成交公開頁未形成同區、同期間且口徑一致的序列，因此不作二手趨勢判讀，也不刊樓價或呎價。',
      transportText: '港鐵確認油塘站接觀塘綫及將軍澳綫。發展商稱由崇耀街入口至A1出口步行約6分鐘，為2026年8月員工實測；House730另列約10至15分鐘但未交代量度口徑。兩者起點及測法不同，應按現場路線核對。',
      schoolText: '教育局列油塘於小一校網48範圍；實際派位按教育局當年度規則及住址核實。',
      amenitiesText: '房委會資料列油塘大本型有商舖、餐飲及空中花園等配套；店舖營運情況以商場最新公告為準。',
      evidence: [
        { label: '中原油塘成交查詢', url: 'https://hk.centanet.com/findproperty/list/transaction/%E6%B2%B9%E5%A1%98%E4%B8%AD%E5%BF%83_2-EWYYPPPAPY' },
        { label: '852.house油塘成交資料', url: 'https://852.house/zh/transactions/264?id=3450852' },
        { label: '港鐵官方系統圖', url: 'https://www.mtr.com.hk/en/customer/services/system_map.html' },
        { label: '擎海官方位置頁（步行時間為發展商實測說法）', url: 'https://www.theatlas.hk/phase2' },
        { label: 'House730擎海介紹（步程口徑不同）', url: 'https://www.house730.com/news/1020800/%E6%B2%B9%E5%A1%98%E6%96%B0%E7%9B%A4%EF%BD%9C%E6%93%8E%E6%B5%B7%E6%96%B0%E7%9B%A4%E6%94%BB%E7%95%A5%E6%87%B6%E4%BA%BA%E5%8C%85%E4%B8%8D%E6%96%B7%E6%9B%B4%E6%96%B0/' },
        { label: '教育局小一校網48', url: 'https://www.edb.gov.hk/attachment/tc/edu-system/primary-secondary/spa-systems/primary-1-admission/school-lists/Net48.pdf' },
        { label: '房委會大本型介紹', url: 'https://www.housingauthority.gov.hk/tc/commercial-properties/shopping-centres/list-of-shopping-centres/details/domain/index.html' },
        { label: '大本型官方網站', url: 'https://www.domain-mall.hk/index.php/TC/' }
      ]
    }
  },
  '/sierra-sea': {
    sale: {
      statusEvidence: '官方第3號銷售安排自列明日期開始出售，至查詢日未列終止日期；沒有全期售罄公告。',
      validFrom: '2026-10-25', validThrough: null, ongoingWithoutEnd: true, soldOutDate: null, verifiedState: 'selling',
      events: [
        { date: '2026-10-05', title: '售樓書現行 PDF 版本日期', status: '首次上載日期未核實' },
        { date: '2026-10-06', title: '首張價單（第1號）', status: '已發布' },
        { date: '2026-10-15T16:00', title: '首輪登記截止', status: '已截止' },
        { date: '2026-10-17', title: '首輪公開出售', status: '已舉行；不代表本期售罄' },
        { date: '2026-10-21', title: '現行銷售安排第3號及價單第5號', status: '已發布' },
        { date: '2026-10-23T18:00', title: '第3號安排登記截止', status: '已截止；只適用指定登記' },
        { date: '2026-10-25', title: '現行安排開始出售', status: '未列終止日期；須以最新公告為準' },
        { date: '2028-03-28', title: '預計關鍵日期', status: '預計；受合約條款規限' }
      ],
      sources: [
        { label: '官方銷售安排第3號', url: 'https://www.sierrasea2c.com.hk/documents.sample/Sierra%20Sea%202C%282%29%20-%20SA3_20261021_final.pdf' },
        { label: '中原第2C(2)期項目頁', url: 'https://hk.centanet.com/info/new-property/%E5%8D%81%E5%9B%9B%E9%84%89/Sierra-Sea-Phase-2C-2/2491' }
      ]
    },
    documents: {
      official: 'https://www.sierrasea2c.com.hk/tc/', srpe: null, srpeSearch,
      brochure: 'https://www.sierrasea2c.com.hk/documents.sample/SS2C%20SalesBrochure_20261005_1stExam.pdf', brochureIndex: 'https://www.sierrasea2c.com.hk/tc/sales-brochure/',
      priceList: 'https://www.sierrasea2c.com.hk/documents.sample/PL_2498_5_20261021.pdf', priceIndex: 'https://www.sierrasea2c.com.hk/tc/price-list/',
      update: '銷售安排及成交紀錄冊（2026-12-07）；價單第5號（2026-10-21）',
      sources: [
        { label: '發展商第2C(2)期官方頁', url: 'https://www.sierrasea2c.com.hk/tc/' },
        { label: '中原第2C(2)期項目頁', url: 'https://hk.centanet.com/info/new-property/%E5%8D%81%E5%9B%9B%E9%84%89/Sierra-Sea-Phase-2C-2/2491' }
      ]
    },
    analysis: {
      chartTitle: '西貢區私人住宅落成量（實際及預測）', chartUnit: '伙', chartNote: '統計範圍為整個西貢區，並非西沙單區；2026數字為預測。',
      chart: [{ label: '2025 實際', value: 2036 }, { label: '2026 預測', value: 2578 }],
      chartSources: [{ label: '差估署分區落成原始 CSV', url: 'https://www.rvd.gov.hk/datagovhk/Dom_Completions_and_Forecast_Completions_by_District_Eng.csv' }, { label: 'data.gov.hk資料集說明', url: 'https://data.gov.hk/en-data/dataset/hk-rvd-tsinfo_rvd-property-market-statistics/resource/7a9ff91a-d1d3-4f3a-8cd2-955ebe22ec63' }],
      supplyText: '第2C(2)期共522伙；差估署西貢區統計列2025年實際落成2,036伙及2026年預測2,578伙。',
      secondhandText: '代理行報道稱2026年11月屋苑交投較10月活躍，但兩個公開平台沒有同口徑月度序列；不量化、不製趨勢圖，亦不刊樓價或呎價。',
      transportText: 'GO PARK官方交通頁列出往烏溪沙站、大學站及沙田等巴士路線；頁面沒有固定車程分鐘數。',
      schoolText: '項目資料列小學89校網；教育局對照表確認89屬沙田網別之一，實際派位按當年度規則及地址核實。',
      amenitiesText: 'GO PARK官方名錄列餐飲、零售及運動設施；店舖與開放時間以營運方最新名錄為準。',
      evidence: [
        { label: 'HKET屋苑交投報道', url: 'https://ps.hket.com/article/4233324/%E8%A5%BF%E6%B2%99Sierra%20Sea11%E6%9C%8839%E5%AE%97%E6%88%90%E4%BA%A4%E6%8C%89%E6%9C%88%E5%A2%9E6%E6%88%90%C2%A02%E6%88%BF638%E8%90%AC%E5%85%83%E6%B2%BD%C2%A09%E5%80%8B%E6%9C%88%E5%8D%87%E5%80%BC135%E8%90%AC' },
        { label: '中原屋苑成交頁', url: 'https://hk.centanet.com/estate/Sierra-Sea/3-DKPPWPPAPS' },
        { label: 'GO PARK官方交通頁', url: 'https://www.goparksaisha.hk/tc/visit-go-park/transportation/' },
        { label: '政府運輸答覆', url: 'https://www.info.gov.hk/gia/general/202611/18/P2026111800258.htm' },
        { label: '教育局校網對照表', url: 'https://www.edb.gov.hk/attachment/tc/edu-system/primary-secondary/spa-systems/primary-1-admission/school-lists/District_Net_LookUpTable.pdf' },
        { label: 'GO PARK商戶列表', url: 'https://www.goparksaisha.hk/tc/dine-shop/shop-list/' },
        { label: 'GO PARK運動設施', url: 'https://www.goparksaisha.hk/tc/sports/' }
      ]
    }
  },
  '/chester-ii': {
    sale: {
      statusEvidence: '官方招標安排有效至2027-04-13；成交紀錄冊不是全盤售罄公告。',
      validFrom: '2026-12-04', validThrough: '2027-04-13', ongoingWithoutEnd: false, soldOutDate: null, verifiedState: 'selling',
      events: [
        { date: '2026-09-01', title: '售樓書首發', status: '已發出；後續分冊有修訂' },
        { date: '2026-09-03', title: '首份價單（No.1）', status: '已公佈' },
        { date: '2026-09-11T20:00', title: '首輪意向登記截止', status: '已截止' },
        { date: '2026-09-12', title: '首輪公開銷售', status: '已舉行；不代表全盤售罄' },
        { date: '2026-11-10', title: '最近已核實價單（No.7）', status: '已公佈' },
        { date: '2026-11-30', title: '現行招標安排發出', status: '已發出' },
        { date: '2026-12-04/2027-04-13', title: '現行招標期', status: '合資格工作日10:00–17:00；安排期至2027-04-13' },
        { date: '2026-09-30', title: '預計關鍵日期', status: '日期已過；實際完工／交樓狀態待確認' }
      ],
      sources: [
        { label: '官方招標安排（2026-11-30）', url: 'https://salesfile.hld.com.hk/SalesArrangement/www.chestertwo.com.hk/SA_PC0047_05_20261130_T3.pdf' },
        { label: '中原項目資料', url: 'https://hk.centanet.com/info/new-property/HUNG-HOM/CHESTER-II/2492' }
      ]
    },
    documents: {
      official: 'https://www.chestertwo.com.hk/tc/', srpe: null, srpeSearch,
      brochure: 'https://salesfile.hld.com.hk/SalesBrochure/www.chestertwo.com.hk/PC0047_20260930_30_00.pdf', brochureIndex: 'https://www.chestertwo.com.hk/tc/sales-info/sales-information.html?p=salesbrochure',
      priceList: 'https://salesfile.hld.com.hk/PriceList/www.chestertwo.com.hk/PL_PC0047_07_20261110.pdf', priceIndex: 'https://www.chestertwo.com.hk/tc/sales-info/sales-information.html?p=pricelist',
      update: '價單No.7（2026-11-10）；銷售安排（2026-11-30）；售樓書分冊修訂至2026-09-30',
      sources: [
        { label: '發展商官方項目網站', url: 'https://www.chestertwo.com.hk/tc/' },
        { label: '中原項目資料', url: 'https://hk.centanet.com/info/new-property/HUNG-HOM/CHESTER-II/2492' }
      ]
    },
    analysis: {
      chartTitle: '全港未來三至四年一手私人住宅潛在供應', chartUnit: '伙（約數）', chartNote: '房屋局各季公布的潛在供應估算快照，並非紅磡或九龍落成實績；季度口徑一致。',
      chart: [
        { label: '2025 Q1', value: 105000 }, { label: '2025 Q2', value: 101000 }, { label: '2025 Q3', value: 102000 },
        { label: '2025 Q4', value: 104000 }, { label: '2026 Q1', value: 101000 }, { label: '2026 Q2', value: 96000 }, { label: '2026 Q3', value: 100000 }
      ], chartSources: nationalSupplySources,
      supplyText: '映匯共263伙。中原研究部預測九龍2026年落成3,047伙、2027年4,815伙；研究另列2024至2025年年均約10,000伙，因期間口徑不同，不與年值混作單一圖表。',
      secondhandText: '本次同區資料未形成可重現的連續二手序列；黃埔花園成交頁與紅磡片區資料作為檢索參考，不作方向判讀，也不刊樓價或呎價。',
      transportText: '紅磡站接東鐵綫及屯馬綫；發展商列往會展一站、金鐘兩站，項目至車站步行時間未核實。',
      schoolText: '教育局資料把紅磡及黃埔一帶列入小一校網35；個別地址的派位資格按教育局當年資料核實。',
      amenitiesText: '黃埔天地提供購物、餐飲及娛樂配套；營業及設施資訊以商場公告為準。',
      evidence: [
        { label: '中原黃埔花園成交頁', url: 'https://hk.centanet.com/findproperty/list/transaction/%E9%BB%83%E5%9F%94%E8%8A%B1%E5%9C%92_3-MZDIIHHAHN' },
        { label: '中原紅磡片區資料', url: 'https://hk.centanet.com/district/%E7%B4%85%E7%A3%A1/19-HMA090' },
        { label: '港鐵系統路線圖', url: 'https://www.mtr.com.hk/ch/customer/services/system_map.html' },
        { label: '教育局小一校網', url: 'https://www.edb.gov.hk/tc/edu-system/primary-secondary/spa-systems/primary-1-admission/school-lists/index.html' },
        { label: '黃埔天地官方網站', url: 'https://www.whampoaworld.com/' },
        { label: '香港旅遊發展局黃埔天地資料', url: 'https://www.discoverhongkong.com/eng/place-to-go/travel.guide-the-whampoa.html' }
      ]
    }
  },
  '/park-silicon': {
    sale: {
      statusEvidence: '官方銷售安排頁沒有查詢日可核實的現行公告；第三方「出售中」不作官方狀態依據。',
      validFrom: null, validThrough: null, ongoingWithoutEnd: false, soldOutDate: null, verifiedState: 'unknown',
      events: [
        { date: '2026-08-07', title: '首張價單日期（媒體交叉核對）', status: '日期已過；官方原始 PDF 未核實' },
        { date: '2026-08-16', title: '首輪開售（媒體／第三方資料）', status: '歷史日期；目前狀態待確認' },
        { date: '2026-11-05', title: '第3號價單日期（兩個媒體來源）', status: '歷史日期；官方版本及之後更新待確認' },
        { date: '2026-11-16', title: '媒體提及銷售安排', status: '官方原件及銷售結果未核實' },
        { date: null, title: '入票截止及現行銷售安排', status: '官方資料未能確認；待確認' },
        { date: '2027-12-30', title: '預計關鍵日期', status: '預計；受合約條款規限' }
      ],
      sources: [
        { label: '官方銷售安排索引', url: 'https://www.palosprings.hk/sales-info/sales-arrangements/' },
        { label: '香港經濟日報及The Standard報道索引', url: 'https://ps.hket.com/article/4172918/%E6%96%B0%E7%9B%A4%E5%83%B9%E5%96%AE%EF%BD%9C%E5%8F%A4%E6%B4%9EPARK%20SILICON%E5%8E%9F%E5%83%B9%E5%8A%A0%E6%8E%A833%E4%BC%99%20%20%E6%8A%98%E5%AF%A6%E5%83%B9548%E8%90%AC%E5%85%83%E8%B5%B7%20%20%E5%91%A8%E6%97%A5%E9%A6%96%E6%8E%A8100%E4%BC%99' }
      ]
    },
    documents: {
      official: 'https://www.palosprings.hk/home', srpe: null, srpeSearch,
      brochure: null, brochureIndex: 'https://www.palosprings.hk/sales-info/sales-brochure/',
      priceList: null, priceIndex: 'https://www.palosprings.hk/sales-info/price-list/',
      update: '售樓書及價單官方索引顯示更新日2026-11-25；可直接開啟的 PDF 直鏈未核實',
      sources: [
        { label: 'PALO SPRINGS官方項目頁', url: 'https://www.palosprings.hk/home' },
        { label: '中原第2期項目資料', url: 'https://hk.centanet.com/info/en/new-property/Kwu-Tung-North/Park-Silicon-Palo-Springs/2503' }
      ]
    },
    analysis: {
      chartTitle: '古洞北2026–2027年預測落成入伙量（合計）', chartUnit: '伙（約數）', chartNote: '政府及媒體公布的未來兩年合計估算，不能拆分成年值；條狀圖只呈現單一指標，不作時間趨勢比較。',
      chart: [{ label: '2026–27 合計', value: 12000 }],
      chartSources: [
        { label: '香港政府新聞網古洞北發展資料', url: 'https://www.news.gov.hk/chi/2026/09/20260910/20260910_194229_121.html' },
        { label: '文匯報古洞北落成資料', url: 'https://www.wenweipo.com/a/202609/11/AP6aa34996e4b01d54a282b031.html' }
      ],
      supplyText: '古洞北住宅用地整體承載約50,000伙；政府及媒體報道提及2026至2027年合計約12,000伙落成入伙。前者是規劃承載量，後者是兩年合計，兩項不作同一序列比較。',
      secondhandText: '公開屋苑頁近期月度欄位不足，未有可比的同區二手成交序列；不作方向判讀，也不刊樓價或呎價。',
      transportText: '九巴76A循環線連接上水站與古洞北鄉梓路，運輸署列平日每30分鐘一班；古洞站為規劃中的未來車站，未當作現有服務。',
      schoolText: '項目資料列小學校網80及北區中學網；校網表不代表個別地址最終派位資格。',
      amenitiesText: '政府規劃資料提到古洞北政府聯用大樓商店／餐廳空間及北側商住項目非住宅樓面；這些是規劃資訊，不表示商場已營業。',
      evidence: [
        { label: 'House730古洞屋苑資料', url: 'https://www.house730.com/estate-25499/%E5%8F%A4%E6%B4%9E-Goodwood-Park/' },
        { label: '中原PALO SPRINGS屋苑資料', url: 'https://hk.centanet.com/estate/Park-Silicon-2%E6%9C%9F-Palo-Springs/2-BKPPWPPEED' },
        { label: '九巴76A官方路線', url: 'https://search.kmb.hk/KMBWebSite/?action=routesearch&route=76A' },
        { label: '運輸署76A交通通告', url: 'https://www.td.gov.hk/filemanager/tc/content_13/TNN3/Traffic%20Advice%20-%20Introduction%20of%20KMB%20Route%20No.%2076A_Chi.pdf' },
        { label: '港鐵北環線項目', url: 'https://www.mtr.com.hk/ch/corporate/projects/northern_link.html' },
        { label: '教育局小一校網80', url: 'https://www.edb.gov.hk/attachment/en/edu-system/primary-secondary/spa-systems/primary-1-admission/school-lists/Net80.pdf' },
        { label: '政府古洞北商業樓面答覆', url: 'https://www.info.gov.hk/gia/general/202606/24/P2026062400527.htm' }
      ]
    }
  },
  '/33-clear-water-bay': {
    sale: {
      statusEvidence: '官方招標安排期限尚未屆滿；價單單位另有每日售賣安排，沒有全盤售罄公告。',
      validFrom: '2026-10-25', validThrough: null, ongoingWithoutEnd: true, soldOutDate: null, verifiedState: 'selling',
      events: [
        { date: '2026-10-07', title: '預售／售樓書前置公告', status: '已公布' },
        { date: '2026-10-10', title: '第1號招標安排發出', status: '已發出' },
        { date: '2026-10-15/2026-12-31', title: '招標出售期', status: '每日招標；當日17:00截止；最後日2026-12-31' },
        { date: '2026-10-21', title: '價單第1號文件日期', status: '已發布' },
        { date: '2026-10-25', title: '價單單位公開銷售開始', status: '每日11:00–19:00先到先得；沒有統一入票截止' },
        { date: '2026-11-25', title: '價單第1A號修訂日期', status: '已修訂；索引未提供文件列表' },
        { date: '2027-09-30', title: '預計落成日期', status: '認可人士提供的日期；並非預計關鍵日期' },
        { date: '2027-12-11', title: '預計關鍵日期', status: '預計；受合約條款規限' }
      ],
      sources: [
        { label: '官方銷售安排第1及第2號', url: 'https://33clearwaterbay.com.hk/?page_id=17&cat=sales_arrangements' },
        { label: '中原第1期項目資料', url: 'https://hk.centanet.com/info/en/new-property/NGAU-CHI-WAN/33-Clear-Water-Bay-Phase-1/2506' }
      ]
    },
    documents: {
      official: 'https://33clearwaterbay.com.hk/', srpe: null, srpeSearch,
      brochure: 'https://33clearwaterbay.com.hk/assets/pdf/sales_brochure/01-33cwb-sales-brochure-20261110-1.pdf', brochureIndex: 'https://33clearwaterbay.com.hk/?page_id=17&cat=sales_brochure',
      priceList: 'https://33clearwaterbay.com.hk/assets/pdf/price_list/02-33cwb-price-list-1a.pdf', priceIndex: 'https://33clearwaterbay.com.hk/?page_id=17&cat=price_list',
      update: '售樓書（2026-11-10）；價單第1A號修訂（2026-11-25）；價單索引未列文件',
      sources: [
        { label: '33清水灣官方銷售網站', url: 'https://33clearwaterbay.com.hk/' },
        { label: '中原第1期項目資料', url: 'https://hk.centanet.com/info/en/new-property/NGAU-CHI-WAN/33-Clear-Water-Bay-Phase-1/2506' }
      ]
    },
    analysis: {
      chartTitle: '牛池灣村公營房屋規劃單位量', chartUnit: '伙', chartNote: '兩筆數字分別為政府規劃基線及房協申請方案；代表不同規劃版本，不是落成年度趨勢。',
      chart: [{ label: '政府規劃基線', value: 2700 }, { label: '房協申請方案', value: 2725 }],
      chartSources: [
        { label: '土拓署牛池灣村工程資料', url: 'https://www.cedd.gov.hk/tc/our-projects/major-projects/index-id-135.html' },
        { label: '城規會規劃文件', url: 'https://www.tpb.gov.hk/uploads/page/meetings/MPC/A_K12_45/A_K12_45_MainPaper.pdf' }
      ],
      supplyText: '33清水灣第1期共361伙。牛池灣村公營房屋規劃基線約2,700伙；城規會文件列房協申請方案2,725伙。土拓署所列2028年是工地平整及基建工程竣工期。',
      secondhandText: '曉暉花園兩個平台均列2026年11月二手成交2宗，屬單一屋苑、單月觀察，不代表整個牛池灣或彩虹區。此處不刊住宅樓價或呎價。',
      transportText: '港鐵路線顯示彩虹至鑽石山為觀塘綫一站；港鐵行程指南未回傳可核實分鐘數，項目至車站步行時間亦未核實。售樓書標示的行人隧道屬未來連接，與清水灣道35號工程是否相連及開通日未核實。',
      schoolText: '項目資料列小學校網45及黃大仙中學網；教育局Net45表涵蓋彩虹一帶，個別住址派位仍按當年規則核實。',
      amenitiesText: '荷里活廣場位於鑽石山站上蓋，商店及餐飲資訊以商場營運方最新公告為準。',
      evidence: [
        { label: 'House730曉暉花園成交頁', url: 'https://www.house730.com/estate-22733/%E5%BD%A9%E8%99%B9-%E6%9B%89%E6%9A%89%E8%8A%B1%E5%9C%92/' },
        { label: '中原曉暉花園成交頁', url: 'https://hk.centanet.com/estate/%E6%9B%89%E6%9A%89%E8%8A%B1%E5%9C%92/2-EYKSPPSOPY' },
        { label: '港鐵行程建議', url: 'https://www.mtr.com.hk/ch/customer/jp/index.php' },
        { label: '政府彩虹站連接工程公告', url: 'https://www.info.gov.hk/gia/general/202605/14/P2026051400576.htm' },
        { label: '教育局校網45', url: 'https://www.edb.gov.hk/attachment/en/edu-system/primary-secondary/spa-systems/primary-1-admission/school-lists/Net45.pdf' },
        { label: '荷里活廣場官方位置頁', url: 'https://www.plazahollywood.com.hk/tc/location-tc/' }
      ]
    }
  }
};

export const trustFields = Object.fromEntries(Object.keys(advancedProjectData).map((path) => [path, {
  licenceNumber: '', spobNumber: '', companyName: '', advertisementDate: '',
  sourceLabel: '發展商官方頁及逐盤研究所列公開來源', updatedDate: '2026-12-10',
  srpeProjectUrl: null, srpeSearchUrl: srpeSearch
}]));
