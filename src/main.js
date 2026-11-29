import './styles.css';

const SITE_ORIGIN = 'https://property-showflat.com';
const whatsappNumber = '85253241737';
const whatsappDefault = '你好，我想了解【海瑅灣 I】，並查詢及預約參觀安排，謝謝。';
const generalInquiryText = '你好，我想了解目前有咩合適嘅新盤項目，麻煩你幫我介紹一下，謝謝。';
const servicePromise = '24 小時都有專人跟進，通常 30 分鐘內回覆。';
const lastUpdated = '2026年11月28日';

const assets = {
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

const assetMeta = {
  officialHorizontal: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'official-promo', sourceStatus: 'official', location: 'LA MIRABELLE I official website', captureDate: '2026-11-28' },
  officialVertical: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'official-promo-mobile', sourceStatus: 'official', location: 'LA MIRABELLE I official website', captureDate: '2026-11-28' },
  tkoNight: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'neighbourhood-reference', sourceStatus: 'public-reference', location: '將軍澳／日出康城語境', captureDate: '2026-11-28' },
  tkoDay: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'neighbourhood-reference', sourceStatus: 'public-reference', location: '將軍澳／日出康城語境', captureDate: '2026-11-28' },
  lohasAerial: { projectId: 'la-mirabelle', phaseId: 'I', assetType: 'neighbourhood-reference', sourceStatus: 'public-reference', location: '日出康城／將軍澳語境', captureDate: '2026-11-28' }
};

const app = document.querySelector('#app');

const brandMark = '<img class="brand-icon" src="/assets/property-hero-brand/mark.svg" alt="" />';

function brandMarkup(subtitle = 'NEW LAUNCHES', href = '/') {
  return `<a class="brand" href="${href}" aria-label="返回 Property Hero 主頁">${brandMark}<span class="brand-copy"><strong>PROPERTY HERO</strong><small>${subtitle}</small></span></a>`;
}

function whatsappLink(text) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function setTag(selector, content, attribute = 'content') {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, content);
}

function setMeta({ title, description, keywords, canonical, image = assets.exterior, type = 'website', robots = 'index,follow' }) {
  document.title = title;
  setTag('meta[name="description"]', description);
  setTag('meta[name="keywords"]', keywords);
  setTag('meta[name="robots"]', robots);
  setTag('meta[property="og:title"]', title);
  setTag('meta[property="og:description"]', description);
  setTag('meta[property="og:url"]', `${SITE_ORIGIN}${canonical}`);
  setTag('meta[property="og:type"]', type);
  setTag('meta[property="og:image"]', `${SITE_ORIGIN}${image}`);
  setTag('meta[name="twitter:title"]', title);
  setTag('meta[name="twitter:description"]', description);
  setTag('meta[name="twitter:image"]', `${SITE_ORIGIN}${image}`);
  setTag('meta[name="twitter:url"]', `${SITE_ORIGIN}${canonical}`);
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) canonicalLink.setAttribute('href', `${SITE_ORIGIN}${canonical}`);
}

function setJsonLd(graph) {
  let script = document.querySelector('#page-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'page-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

function imageLabel() {
  return '';
}

function provenanceMarkup() {
  return '';
}

function faqMarkup(faqs) {
  return faqs.map(({ question, answer }) => `<details class="faq-item"><summary>${question}<span aria-hidden="true">＋</span></summary><p>${answer}</p></details>`).join('');
}

function faqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer }
    }))
  };
}

const commonOrganization = {
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'Property Hero',
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/favicon.svg`,
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+852 5324 1737',
    contactType: 'customer service',
    contactOption: 'TollFree'
  }
};

const laMirabelleFaqs = [
  { question: '海瑅灣 I 現時價錢、折扣和付款方法要看哪份文件？', answer: '以發展商最新價單及銷售安排核實每個單位的售價、折扣、訂金與付款期限。本頁不保留可能過期的報價；查詢時請對照文件日期及單位可售狀態。' },
  { question: '兩房、三房應該點樣比較實用面積？', answer: '公開戶型由一房至四房，實用面積約 323 至 1,716 平方呎。海瑅灣 I 2B 座 38 樓 A 室、775 平方呎三房曾作示範單位藍本；示範裝修不等於交樓標準，實際單位要按樓書圖則及價單比較。' },
  { question: '預計幾時收樓？', answer: '官方資料列出的預計關鍵日期為 2027 年 6 月 30 日。這不是保證交樓日，實際安排和合約容許延期須按買賣合約及發展商通知確認。' },
  { question: '管理費已經公布嗎？示範單位裝修會否跟足交樓？', answer: '本頁未核實最終每月管理費金額，應向發展商索取最新管理費資料。示範單位的家具、裝修和設備只供展示；交樓內容須以售樓說明書、價單註釋及買賣合約為準。' }
];

const mountGrandFaqs = [
  { question: '明翹峯而家有價單嗎？', answer: '發展商目前銷售資料頁未列出正式價單，頁面顯示即將推出；不要把網上估價當作開售價。正式推出後應按最新價單和銷售安排核對折扣、付款期及可售單位。' },
  { question: '明翹峯有幾多伙，實際提供甚麼戶型？', answer: '官方資料顯示項目約 46 伙，包括 44 伙兩房和 2 伙天台特色戶；標準兩房實用面積約 383 至 388 平方呎。個別樓層配置以售樓書圖則為準。' },
  { question: '項目有住客會所嗎？每月管理費幾多？', answer: '官方售樓書列明不設住客會所及相關住戶康樂設施。管理人為佳明物業管理有限公司；本頁未核實每月管理費金額，應向發展商索取書面收費資料。' },
  { question: '預計交樓日期係幾時？', answer: '官方售樓書列出的預計關鍵日期為 2027 年 6 月 30 日。實際交樓時間及任何合約容許延期以買賣合約和發展商通知為準。' }
];

function commonPageGraph({ name, description, url, image, breadcrumb, extra = [] }) {
  return [
    commonOrganization,
    { '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, name: 'Property Hero｜香港一手新盤', url: SITE_ORIGIN, publisher: { '@id': `${SITE_ORIGIN}/#organization` }, inLanguage: 'zh-Hant' },
    { '@type': 'WebPage', '@id': `${url}#webpage`, name, description, url, image: `${SITE_ORIGIN}${image}`, isPartOf: { '@id': `${SITE_ORIGIN}/#website` }, inLanguage: 'zh-Hant', dateModified: '2026-11-28' },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumb.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${SITE_ORIGIN}${item.path}` }))
    },
    ...extra
  ];
}

function navigationMarkup({ active = '', detail = false } = {}) {
  return `<nav class="main-nav" aria-label="主要導航">
    <a class="${active === 'projects' ? 'is-active' : ''}" href="/projects" ${active === 'projects' ? 'aria-current="page"' : ''}>項目索引</a>
    ${detail ? '<a class="" href="#story" data-nav="story">項目</a><a href="#advantages" data-nav="advantages">地段</a><a href="#club" data-nav="club">會所</a><a href="#reserve" data-nav="reserve">預約</a>' : '<a href="#districts">按地區瀏覽</a><a href="#contact">聯絡</a>'}
  </nav>`;
}

function footerMarkup({ detail = false, waText = generalInquiryText } = {}) {
  const footerInquiry = detail
    ? `<a href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢及預約參觀 ↗</a>`
    : `<a href="${whatsappLink(generalInquiryText)}" target="_blank" rel="noreferrer">未決定樓盤？向專人查詢 ↗</a>`;
  const desktopCta = detail
    ? `<a class="whatsapp-float" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢及預約參觀 <span>↗</span></a>`
    : `<button class="whatsapp-float" type="button" data-open-project-picker aria-haspopup="dialog" aria-controls="project-picker">查詢及預約參觀 <span>↗</span></button>`;
  const mobileCta = detail
    ? `<a class="mobile-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer"><span>查詢及預約參觀</span><small>24 小時專人跟進｜通常 30 分鐘內回覆</small></a>`
    : `<button class="mobile-cta" type="button" data-open-project-picker aria-haspopup="dialog" aria-controls="project-picker"><span>查詢及預約參觀</span><small>24 小時專人跟進｜通常 30 分鐘內回覆</small></button>`;
  return `<footer class="site-footer">
    <div class="section-inner">
      <div class="footer-top">
        <div>${brandMarkup(detail ? 'LA MIRABELLE / INFO' : 'NEW LAUNCH DIRECTORY', '/')}</div>
        <div class="footer-note-wrap"><p class="footer-note">本網站並非任何發展項目的官方網站。圖片及資料僅供參考，一切詳情以發展商最新公布及售樓說明書為準。準買家應自行核實資料，並在作出決定前尋求專業意見。</p><span class="footer-updated">資料整理／更新：${lastUpdated}</span></div>
      </div>
      <div class="footer-bottom"><span>© 2026 PROPERTY HERO · 24 小時專人跟進</span><nav aria-label="頁尾導航"><a href="/projects">全港新盤索引</a><a href="#top">返回頂部 ↑</a>${footerInquiry}</nav></div>
    </div>
  </footer>
  ${desktopCta}
  ${mobileCta}`;
}

function renderDetail() {
  const waText = whatsappDefault;
  const description = '海瑅灣 I LA MIRABELLE 位於將軍澳康城路 1 號，公開資料涵蓋一房至四房及約 323–1,716 平方呎實用面積；了解項目資料、圖片用途及參觀安排。';
  setMeta({ title: '海瑅灣 I LA MIRABELLE｜康城站上蓋新盤資料', description, keywords: '海瑅灣 I, LA MIRABELLE, 康城站上蓋, 將軍澳新盤, 日出康城, 一手新盤', canonical: '/la-mirabelle', image: assets.officialHorizontal });
  setJsonLd(commonPageGraph({
    name: '海瑅灣 I LA MIRABELLE｜康城站上蓋新盤資料', description, url: `${SITE_ORIGIN}/la-mirabelle`, image: assets.officialHorizontal,
    breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }, { name: '海瑅灣 I', path: '/la-mirabelle' }],
    extra: [
      { '@type': 'Residence', '@id': `${SITE_ORIGIN}/la-mirabelle#residence`, name: '海瑅灣 I LA MIRABELLE', description, url: `${SITE_ORIGIN}/la-mirabelle`, image: `${SITE_ORIGIN}${assets.officialHorizontal}`, address: { '@type': 'PostalAddress', addressLocality: '將軍澳', streetAddress: '康城路 1 號', addressCountry: 'HK' }, numberOfRooms: '1–4 房', floorSize: { '@type': 'QuantitativeValue', minValue: 323, maxValue: 1716, unitCode: 'FTK' } },
      faqSchema(laMirabelleFaqs)
    ]
  }));

  app.innerHTML = `
    <header class="site-header" data-header><div class="scroll-progress" aria-hidden="true"></div>
      <div class="nav-wrap">${brandMarkup('NEW LAUNCHES', '#top')}${navigationMarkup({ detail: true })}<a class="nav-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢參觀 <span>↗</span></a></div>
    </header>
    <main id="top">
      <section class="hero hero-detail" aria-labelledby="hero-title" style="--hero-image:url('${assets.officialKv}')">
        <picture class="hero-media"><source media="(max-width: 800px)" srcset="${assets.officialVertical}" /><source media="(min-width: 801px)" srcset="${assets.officialHorizontal}" /><img src="${assets.officialHorizontal}" alt="海瑅灣 I 官方網站宣傳視覺，畫家想像，非實景" width="1920" height="801" fetchpriority="high" /></picture><div class="hero-inner"><div class="hero-copy"><p class="eyebrow">康城站上蓋 <span aria-hidden="true">·</span> 臨海住宅</p><h1 id="hero-title">海瑅灣 I<span>LA MIRABELLE</span></h1><p class="hero-description">位於將軍澳康城路 1 號，集鐵路、商場與海岸生活於一身。由一房至四房，先由已核實的公開資料了解項目，再決定是否安排參觀。</p><div class="hero-actions"><a class="button button-primary" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢及預約參觀 <span class="button-arrow">↗</span></a><a class="button button-ghost" href="#story">探索項目 <span class="button-arrow">↓</span></a></div><div class="hero-facts" aria-label="海瑅灣 I 項目重點資料"><div class="hero-fact"><strong>1–4 房</strong><span>公開戶型範圍</span></div><div class="hero-fact"><strong>323–1,716 呎</strong><span>實用面積約</span></div><div class="hero-fact"><strong>2 座 · 1,266 伙</strong><span>公開屋苑資料</span></div></div></div></div>${provenanceMarkup({ label: 'OFFICIAL PROMO', source: 'LA MIRABELLE I 官方網站', href: 'https://www.lamirabelle.hk/en/LM1/', note: '此 hero 為官方網站宣傳視覺／畫家想像，並非落成實景；桌面及手機版本均屬同一官方素材系統。' })}<div class="hero-scroll" aria-hidden="true">向下探索 <span>↓</span></div>
      </section>
      <section class="section trust-section" aria-label="資料提示"><div class="section-inner trust-line"><span>PROPERTY HERO / PROJECT NOTE</span><span>公開資料整理，非發展商官方網站</span><span>最新詳情以售樓說明書為準</span></div></section>
      <aside class="fact-rail" aria-label="海瑅灣 I 快速資料"><div class="fact-rail-inner"><span class="fact-rail-label">QUICK FACTS</span><a href="#story">康城路 1 號</a><a href="#advantages">1–4 房</a><a href="#club">影像圖庫</a><a class="fact-rail-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢及預約參觀 ↗</a></div></aside>
      <section class="section story-section" id="story" aria-labelledby="story-title"><div class="section-inner story-layout"><div class="story-index">01 <span>THE SETTING</span></div><div class="story-heading reveal"><p class="section-kicker">A place to arrive</p><h2 class="section-title" id="story-title">將生活，放在<br><em>海與城市之間。</em></h2><p class="section-lead">有些地址，不只是方便。海瑅灣 I 位於將軍澳康城路 1 號，頁面以交通、生活配套及公開項目資料為主軸，讓你先讀懂地段，再安排下一步。</p><div class="story-side-note"><strong>先看清楚，再親身感受</strong>本頁不把公開參考圖當成最終實景；想了解最新示範單位、價單或銷售安排，歡迎直接 WhatsApp 查詢。</div><a class="button button-dark" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('海瑅灣 I 康城路1號 將軍澳')}" target="_blank" rel="noreferrer">在地圖中查看位置 ↗</a></div></div></section>
      <section class="section triple-section" id="advantages" aria-labelledby="advantages-title"><div class="section-inner"><p class="section-kicker reveal">Three ways to live</p><h2 class="section-title reveal" id="advantages-title">鐵路 · 商場 · 臨海<br><em>三重生活半徑，先由地段看起。</em></h2><div class="triple-grid"><article class="triple-card reveal"><span class="triple-number">01 / CONNECT</span><h3>鐵路</h3><p>項目位於康城路 1 號，公開資料及項目語境均以康城站及日出康城生活圈為核心；實際步行路線應親身核實。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">02 / CURATE</span><h3>商場</h3><p>THE LOHAS 及日出康城配套構成日常生活背景；店舖、營業時間及服務以相關營運方最新公布為準。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">03 / BREATHE</span><h3>臨海</h3><p>頁面採用將軍澳周邊公開圖片作氣氛參考，不代表海瑅灣 I 個別單位的景觀、朝向或最終交樓標準。</p><span class="card-arrow">↗</span></article></div></div></section>
      <section class="section metric-section" aria-labelledby="metric-title"><div class="section-inner metric-layout"><div class="metric-intro reveal"><div class="metric-orbit"><span>NEAR<br>EVERYTHING</span></div><p class="section-kicker">At the centre of your rhythm</p><h2 class="section-title" id="metric-title">把已知的，<br><em>整理得更清楚。</em></h2></div><div class="reveal"><div class="metric-grid" aria-label="海瑅灣 I 公開資料摘要"><div class="metric"><strong>2 座</strong><span>項目樓宇數量</span></div><div class="metric"><strong>1,266 伙</strong><span>公開單位數量</span></div><div class="metric"><strong>2027.06.30</strong><span>估計關鍵日期，以官方最新資料為準</span></div><div class="metric"><strong>康城站上蓋</strong><span>地點重點</span></div></div><p class="metric-note">資料由發展商指定網站及公開物業資料頁整理。價格、銷售狀態、付款計劃及可售單位會變動，請以最新價單、售樓說明書及銷售安排為準。</p></div></div></section>
      <section class="section image-story" aria-labelledby="life-title"><div class="section-inner image-story-layout"><div class="image-frame reveal"><img src="${assets.interior}" alt="海瑅灣 I 公開示範單位室內圖片，僅供參考" loading="lazy" width="1200" height="900" /><div class="image-caption"><strong>起居空間</strong><span>PRIVATE LIVING</span></div>${imageLabel('公開示範單位圖片／僅供參考')}${provenanceMarkup({ label: 'PUBLIC SHOWFLAT', source: '香港經濟日報報道', href: 'https://ps.hket.com/article/4096758/%E5%BA%B7%E5%9F%8E%E7%AB%99%E4%B8%8A%E8%93%8B%E5%A3%93%E8%BB%B8%E7%8E%8B%E8%80%85%E7%99%BB%E5%A0%B4%20%E6%B5%B7%E7%91%85%E7%81%A3%20LA%20MIRABELLE%20%E8%87%A8%E6%B5%B7%E5%9C%B0%E6%A8%99%E7%9B%B4%E6%93%8A%E6%AE%BF%E5%A0%82%E7%B4%9A%E6%9C%83%E6%89%80%E5%8F%8A%E7%A4%BA%E7%AF%84%E5%96%AE%E4%BD%8D', note: '公開報道中的示範單位影像，只作空間氣氛參考，不代表最終交樓標準。' })}</div><div class="image-story-copy reveal"><p class="section-kicker">A quieter horizon</p><h2 class="section-title" id="life-title">每次回家，<br><em>都多一點餘裕。</em></h2><p>室內圖片只用來傳達空間氣氛，不代表海瑅灣 I 最終交樓標準。想比較戶型、面積或官方示範單位，歡迎留下你的要求。</p><a class="link-arrow" href="#reserve">索取最新資料 <span>↗</span></a></div></div></section>
      <section class="section neighbourhood-section" aria-labelledby="neighbourhood-title"><div class="section-inner"><div class="section-heading-row"><div><p class="section-kicker">Neighbourhood references</p><h2 class="section-title" id="neighbourhood-title">周邊景觀，<br><em>用參考圖先建立想像。</em></h2></div><p class="section-lead">以下為將軍澳及臨海住宅語境的公開圖片，只作地段氛圍參考，並非海瑅灣 I 的官方效果圖或保證景觀。</p></div><div class="reference-grid"><figure class="reference-card reference-card-wide reveal"><img src="${assets.tkoNight}" alt="將軍澳海濱住宅夜景公開圖片，僅供參考，並非海瑅灣 I 實景" loading="lazy" width="825" height="575" /><figcaption><span>TSEUNG KWAN O / 01</span><strong>海濱與城市燈火</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: 'Canon Asia 公開圖片', href: 'https://snapshot.canon-asia.com/article/eng/hong-kong-at-night', note: '將軍澳／香港臨海城市氛圍參考圖，不代表海瑅灣 I 實景、景觀或朝向。' })}</figure><figure class="reference-card reveal"><img src="${assets.tkoDay}" alt="將軍澳住宅區日間公開圖片，僅供參考，並非海瑅灣 I 實景" loading="lazy" width="1600" height="1200" /><figcaption><span>TSEUNG KWAN O / 02</span><strong>日常生活半徑</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: 'Substack 公開文章', href: 'https://hongkongphotography.substack.com/', note: '將軍澳／日出康城生活圈的公開參考圖，不代表海瑅灣 I 實景或步行路線。' })}</figure><figure class="reference-card reveal"><img src="${assets.lohasAerial}" alt="日出康城住宅及海岸鳥瞰公開圖片，僅供參考，並非海瑅灣 I 實景" loading="lazy" width="1600" height="843" /><figcaption><span>TSEUNG KWAN O / 03</span><strong>住宅與海岸線</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: '美聯物業公開項目頁', href: 'https://www.midland.com.hk/zh-hk/new-property/', note: '日出康城／將軍澳住宅與海岸語境參考圖，不代表海瑅灣 I 實景或保證景觀。' })}</figure></div></div></section>
      <section class="section club-section" id="club" aria-labelledby="club-title"><div class="section-inner"><div class="club-head reveal"><div><p class="section-kicker">Club Mirabelle</p><h2 class="section-title" id="club-title">把休息，<br><em>留一個真正屬於自己的場景。</em></h2></div><p class="section-lead">會所及生活設施資料只作公開資訊整理。圖像標籤會清楚區分公開項目圖片、效果視覺及施工現況，讓你先形成方向，再向專人索取最新版本。</p></div><div class="gallery-grid"><article class="gallery-card reveal" tabindex="0" data-lightbox="${assets.pool}" data-caption="海瑅灣 I 泳池空間" data-gallery="mirabelle"><img src="${assets.pool}" alt="海瑅灣 I 泳池宣傳及效果視覺，非實景，僅供參考" loading="lazy" width="1200" height="800" /><span class="gallery-card-copy"><strong>泳池</strong><span>↗</span></span>${imageLabel('官方／公開宣傳視覺／非實景')}${provenanceMarkup({ label: 'ARTIST IMPRESSION', source: '海瑅灣 I 官方網站', href: 'https://www.lamirabelle.hk/en/LM1/', note: '宣傳／效果視覺只用於傳達設計方向，不能視為落成實景或合約承諾。' })}</article><article class="gallery-card reveal" tabindex="0" data-lightbox="${assets.showflat}" data-caption="海瑅灣 I 室內空間" data-gallery="mirabelle"><img src="${assets.showflat}" alt="海瑅灣 I 示範單位公開圖片，僅供參考" loading="lazy" width="1200" height="800" /><span class="gallery-card-copy"><strong>室內空間</strong><span>↗</span></span>${imageLabel('公開示範單位圖片／僅供參考')}${provenanceMarkup({ label: 'PUBLIC SHOWFLAT', source: '28Hse 海瑅灣 I 項目頁', href: 'https://www.28hse.com/new-properties/%E6%B5%B7%E7%91%85%E7%81%A3-i', note: '公開示範單位圖片只作參考，實際裝修、配置及交樓標準以正式文件為準。' })}</article><article class="gallery-card reveal" tabindex="0" data-lightbox="${assets.exterior}" data-caption="海瑅灣 I 項目現場" data-gallery="mirabelle"><img src="${assets.exterior}" alt="海瑅灣 I T1、T2 公開施工中現場相片，僅供參考" loading="lazy" width="1200" height="800" /><span class="gallery-card-copy"><strong>項目外觀</strong><span>↗</span></span>${imageLabel('公開現場相片／施工中')}${provenanceMarkup({ label: 'SITE PHOTO', source: '28Hse 海瑅灣 I 項目頁', href: 'https://www.28hse.com/new-properties/%E6%B5%B7%E7%91%85%E7%81%A3-i', note: '公開施工中相片可協助辨認 T1、T2 及現場語境，不代表落成後外觀。' })}</article></div><p class="gallery-hint">點擊圖片放大瀏覽；左右方向鍵可切換同一圖庫。</p></div></section>
      <section class="section detail-plan-section" id="plans"><div class="section-inner"><p class="section-kicker">FLOOR PLAN</p><h2 class="section-title">海瑅灣 I<br><em>官方戶型圖則。</em></h2><figure class="detail-plan-preview"><a class="detail-image-open" href="/assets/projects/floorplans/la-mirabelle-2b-38a-p30.png" target="_blank" rel="noreferrer" aria-label="在新分頁檢視海瑅灣 I 2B座38樓A室官方平面圖"><img src="/assets/projects/floorplans/la-mirabelle-2b-38a-p30.png" alt="海瑅灣 I 官方售樓說明書印刷頁30：第2B座38樓A室及38樓平面圖" loading="lazy"/><span>檢視高清平面圖 ↗</span></a><figcaption>海瑅灣 I 售樓說明書印刷頁30 · 2B座38樓（含A室）</figcaption></figure><div class="plan-link"><p>此為售樓書原頁圖像，樓書連結只作延伸閱讀。</p><a class="button button-dark" href="http://file.century21.hk/332448_1/%E6%B5%B7%E7%91%85%E7%81%A3I%20%E5%94%AE%E6%A8%93%E8%AA%AA%E6%98%8E%E6%9B%B8%2020261009.pdf" target="_blank" rel="noreferrer">開啟海瑅灣 I 圖則 PDF ↗</a><a class="button button-primary" href="https://www.lamirabelle.hk/LM1/sales-info/sales-brochure/" target="_blank" rel="noreferrer">發展商官方售樓說明書 ↗</a></div></div></section>
      <section class="section detail-facility-section" id="club-info" aria-labelledby="club-info-title"><div class="section-inner"><p class="section-kicker">CLUB MIRABELLE</p><h2 class="section-title" id="club-info-title">住客會所<br><em>公布規劃約 83,000 平方呎。</em></h2><div class="detail-facility-grid"><div class="detail-facility-copy"><p>CLUB MIRABELLE 為發展項目規劃中的會所及配套空間，官方資料列出泳池、健身、休閒及親子活動等設施。項目預計關鍵日期為 2027 年 6 月 30 日；目前並非已落成會所，實際配置、開放時間及住戶使用安排以正式公布為準。</p><span>頁面會所圖片屬公開宣傳／效果視覺或模型參考，不代表現時已開放的實景。</span></div></div></div></section>
      <section class="section faq-section" aria-labelledby="faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">Clear answers first</p><h2 class="section-title" id="faq-title">關於海瑅灣 I，<br><em>先回答你最想知道的。</em></h2></div><div class="faq-list">${faqMarkup(laMirabelleFaqs)}</div></div></section>
      <section class="section reserve-section" id="reserve" aria-labelledby="reserve-title"><div class="section-inner reserve-layout"><div class="reserve-copy reveal"><p class="section-kicker">Your next step</p><h2 class="section-title" id="reserve-title">想親身了解海瑅灣 I？<br><em>由一次查詢開始。</em></h2><p>歡迎直接查詢參觀安排，24 小時都有專人跟進，通常 30 分鐘內回覆。</p><a class="button button-dark reserve-primary-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢及預約參觀 <span class="button-arrow">↗</span></a><div class="reserve-contact"><small>或致電／WhatsApp +852 5324 1737</small><a href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">直接 WhatsApp 查詢 ↗</a></div></div><form class="reserve-form reveal" id="reserve-form" data-wa-text="${waText}"><div class="reserve-form-header"><h3>補充你的查詢</h3><span>可選路徑</span></div><p class="form-intro">以下表格只作輔助查詢；如不想填寫資料，可直接使用左側的「查詢及預約參觀」。</p><div class="form-grid"><div class="form-field"><label for="name">稱呼 *</label><input id="name" name="name" type="text" autocomplete="name" placeholder="例如：陳先生" required /></div><div class="form-field"><label for="phone">聯絡電話 *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="例如：5324 1737" required /></div><div class="form-field"><label for="unit">有興趣戶型</label><select id="unit" name="unit"><option value="未決定">尚未決定</option><option value="一房">一房</option><option value="兩房">兩房</option><option value="三房">三房</option><option value="四房">四房</option></select></div><div class="form-field"><label for="visit">期望參觀時間</label><select id="visit" name="visit"><option value="未決定">尚未決定</option><option value="平日白天">平日白天</option><option value="平日晚上">平日晚上</option><option value="週末">週末</option></select></div><div class="form-field full"><label for="message">想了解的內容</label><input id="message" name="message" type="text" placeholder="例如：想先了解兩房戶型及最新安排" /></div></div><div class="form-actions"><button class="button button-dark" type="submit">用 WhatsApp 傳送補充資料 <span class="button-arrow">↗</span></button><span class="form-note">只在你選擇使用此輔助表格時，才需要填寫稱呼及電話。</span></div><div class="form-message" id="form-message" role="status" aria-live="polite"></div></form></div></section>
    </main>
    ${footerMarkup({ detail: true, waText })}
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="圖片放大檢視" aria-hidden="true"><div class="lightbox-content"><button class="lightbox-close" id="lightbox-close" type="button" aria-label="關閉圖片">×</button><button class="lightbox-prev" id="lightbox-prev" type="button" aria-label="上一張圖片">‹</button><button class="lightbox-next" id="lightbox-next" type="button" aria-label="下一張圖片">›</button><img id="lightbox-image" src="" alt="正在檢視的公開參考圖片" /><div class="lightbox-caption" aria-live="polite"><span id="lightbox-caption"></span><span>LA MIRABELLE</span></div></div></div>
  `;
  setupPage();
}

function renderMountGrand() {
  const waText = '你好，我想了解【明翹峯】，並查詢及預約參觀安排，謝謝。';
  const description = '明翹峯 MOUNT GRAND 位於北角堡壘街及建華街，公開資料顯示約 46 伙，標準戶型以兩房為主；了解項目資料及最新查詢安排。';
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('明翹峯 北角 堡壘街66號 建華街57號')}`;
  setMeta({ title: '明翹峯 MOUNT GRAND｜北角一手新盤資料', description, keywords: '明翹峯, MOUNT GRAND, 北角新盤, 北角一手新盤, 兩房新盤', canonical: '/mount-grand', image: assets.mountGrand });
  setJsonLd(commonPageGraph({ name: '明翹峯 MOUNT GRAND｜北角一手新盤資料', description, url: `${SITE_ORIGIN}/mount-grand`, image: assets.mountGrand, breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }, { name: '明翹峯', path: '/mount-grand' }], extra: [{ '@type': 'Residence', '@id': `${SITE_ORIGIN}/mount-grand#residence`, name: '明翹峯 MOUNT GRAND', description, url: `${SITE_ORIGIN}/mount-grand`, image: `${SITE_ORIGIN}${assets.mountGrand}`, address: { '@type': 'PostalAddress', addressLocality: '北角', streetAddress: '堡壘街 66 號與建華街 57 號', addressCountry: 'HK' }, numberOfRooms: '兩房為主' }, faqSchema(mountGrandFaqs)] }));
  app.innerHTML = `
    <header class="site-header" data-header><div class="nav-wrap">${brandMarkup('NEW LAUNCHES', '/')}<nav class="main-nav" aria-label="主要導航"><a href="/projects">項目索引</a><a href="#story">項目</a><a href="#facts">資料</a><a href="#reserve">預約</a></nav><a class="nav-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢參觀 <span>↗</span></a></div></header>
    <main id="top"><section class="hero hero-detail" aria-labelledby="hero-title" style="--hero-image:url('${assets.mountGrand}')"><div class="hero-inner"><div class="hero-copy"><p class="eyebrow">港島 · 北角 · 一手新盤</p><h1 id="hero-title">明翹峯<span>MOUNT GRAND</span></h1><p class="hero-description">以北角為生活座標，明翹峯提供約 46 伙住宅，標準戶型以兩房為主；本頁先整理已核實公開資料，再協助你索取最新安排。</p><div class="hero-actions"><a class="button button-primary" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢及預約參觀 <span class="button-arrow">↗</span></a><a class="button button-ghost" href="#story">了解項目 <span class="button-arrow">↓</span></a></div><div class="hero-facts"><div class="hero-fact"><strong>46 伙</strong><span>公開單位資料</span></div><div class="hero-fact"><strong>兩房為主</strong><span>戶型重點</span></div><div class="hero-fact"><strong>383–388 呎</strong><span>實用面積約</span></div></div></div></div><div class="hero-scroll" aria-hidden="true">向下探索 <span>↓</span></div></section>
      <section class="section story-section" id="story" aria-labelledby="story-title"><div class="section-inner story-layout"><div class="story-index">01 <span>THE ADDRESS</span></div><div class="story-heading reveal"><p class="section-kicker">North Point, Hong Kong Island</p><h2 class="section-title" id="story-title">城市熟悉感，<br><em>由北角重新定義。</em></h2><p class="section-lead">明翹峯位於北角堡壘街 66 號與建華街 57 號，屬臨時門牌；正式門牌以落成資料為準。由地址、戶型到最新安排，Property Hero 為你整理已核實的公開資料，方便你先了解，再決定下一步。</p><a class="button button-dark" href="${mapUrl}" target="_blank" rel="noreferrer">在地圖中查看位置 ↗</a><div class="story-side-note"><strong>住客會所：不設</strong>官方售樓書將住客會所及相關住戶康樂設施列為不適用。</div></div></div></section>
      <section class="section triple-section" id="facts" aria-labelledby="facts-title"><div class="section-inner"><p class="section-kicker reveal">Verified highlights</p><h2 class="section-title reveal" id="facts-title">先看清楚資料，<br><em>再安排你的下一步。</em></h2><div class="triple-grid"><article class="triple-card reveal"><span class="triple-number">01 / SCALE</span><h3>46 伙</h3><p>公開資料顯示項目設 1 座，合共 46 伙；包括 44 伙兩房單位及 2 伙天台特色戶。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">02 / LAYOUT</span><h3>兩房</h3><p>標準戶型以兩房為主，公開資料顯示實用面積約 383–388 平方呎。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">03 / ADDRESS</span><h3>北角</h3><p>地址為堡壘街 66 號與建華街 57 號；門牌屬臨時街號，完成時以官方資料為準。</p><span class="card-arrow">↗</span></article></div></div></section>
      <section class="section metric-section" aria-labelledby="metric-title"><div class="section-inner metric-layout"><div class="metric-intro reveal"><div class="metric-orbit"><span>MOUNT<br>GRAND</span></div><p class="section-kicker">Key facts</p><h2 class="section-title" id="metric-title">把已知的，<br><em>整理得更清楚。</em></h2></div><div class="reveal"><div class="metric-grid"><div class="metric"><strong>1 座</strong><span>項目座數</span></div><div class="metric"><strong>約 3.5 米</strong><span>最高層高公開資料</span></div><div class="metric"><strong>2027.06.30</strong><span>預計關鍵日期，以最新官方資料為準</span></div><div class="metric"><strong>一梯兩伙</strong><span>標準樓層配置</span></div></div><p class="metric-note">本頁資料來自發展商指定資料及公開物業資料頁；日期、設計、規格及銷售安排可能變更。</p></div></div></section>
      <section class="section image-story" aria-labelledby="image-title"><div class="section-inner image-story-layout"><div class="image-frame reveal"><img src="${assets.mountGrand}" alt="明翹峯 MOUNT GRAND 公開項目圖片，僅供參考" loading="lazy" width="1200" height="800" /><div class="image-caption"><strong>公開圖片 · 僅供參考</strong><span>MOUNT GRAND / REFERENCE</span></div>${imageLabel()}</div><div class="image-story-copy reveal"><p class="section-kicker">A closer look</p><h2 class="section-title" id="image-title">實景資料未齊，<br><em>先保留查詢空間。</em></h2><p>目前頁面採用公開圖片作視覺參考，並不代表最終外觀、景觀或交樓標準。如你想看官方效果圖、示範單位或最新現場相片，歡迎直接 WhatsApp 查詢。</p><a class="link-arrow" href="#reserve">索取最新資料 <span>↗</span></a></div></div></section>
      <section class="section detail-plan-section" id="plans"><div class="section-inner"><p class="section-kicker">SHOWFLAT & FLOOR PLAN</p><h2 class="section-title">明翹峯<br><em>示範單位及圖則。</em></h2><div class="detail-media-grid"><figure class="detail-photo-card detail-photo-card-interior"><a class="detail-image-open" href="/assets/projects/showflats/mount-grand-showflat-clean.jpg" target="_blank" rel="noreferrer" aria-label="在新分頁檢視明翹峯18樓B室示範單位高清圖片"><img src="/assets/projects/showflats/mount-grand-showflat-clean.jpg" alt="明翹峯18樓B室藍本實體示範單位，利嘉閣公開相片" loading="lazy"/><span>檢視高清圖片 ↗</span></a><figcaption>公開圖片／僅供參考 · 明翹峯18樓B室藍本實體示範單位</figcaption></figure><figure class="detail-plan-preview"><a class="detail-image-open" href="/assets/projects/floorplans/mount-grand-standard-floor-p22.png" target="_blank" rel="noreferrer" aria-label="在新分頁檢視明翹峯官方售樓書標準樓層平面圖"><img src="/assets/projects/floorplans/mount-grand-standard-floor-p22.png" alt="明翹峯官方售樓書第20頁標準樓層平面圖，涵蓋2至3樓、5至12樓、15至23樓及25至28樓" loading="lazy"/><span>檢視高清平面圖 ↗</span></a><figcaption>明翹峯官方售樓書電子第22頁（印刷頁20）· 標準樓層平面圖 · 2–3、5–12、15–23、25–28樓</figcaption></figure></div><div class="detail-reference-grid"><figure><a class="detail-image-open" href="/assets/projects/mount-grand-reference/tower-1200w.webp" target="_blank" rel="noreferrer" aria-label="檢視明翹峯建築構思圖高清原圖"><img src="/assets/projects/mount-grand-reference/tower-1200w.webp" alt="明翹峯沿北角山坡而建的建築構思圖，並非落成實景" loading="lazy"/><span>檢視高清圖片 ↗</span></a><figcaption>公開圖片／僅供參考 · 建築構思圖 · 非落成實景</figcaption></figure><figure><a class="detail-image-open" href="/assets/projects/mount-grand-reference/shops-1200w.webp" target="_blank" rel="noreferrer" aria-label="檢視明翹峯基座商舖構思圖高清原圖"><img src="/assets/projects/mount-grand-reference/shops-1200w.webp" alt="明翹峯基座商舖與平台綠化建築構思圖" loading="lazy"/><span>檢視高清圖片 ↗</span></a><figcaption>公開圖片／僅供參考 · 基座商舖構思圖</figcaption></figure><figure><a class="detail-image-open" href="/assets/projects/mount-grand-reference/plan18b-1200w.webp" target="_blank" rel="noreferrer" aria-label="檢視明翹峯18樓B室高清平面圖"><img src="/assets/projects/mount-grand-reference/plan18b-1200w.webp" alt="明翹峯18樓B室兩房戶型平面圖，實用面積383平方呎" loading="lazy"/><span>檢視高清平面圖 ↗</span></a><figcaption>公開圖片／僅供參考 · 18樓B室平面圖 · 383平方呎</figcaption></figure><figure><a class="detail-image-open" href="/assets/projects/mount-grand-reference/living-1200w.webp" target="_blank" rel="noreferrer" aria-label="檢視明翹峯18樓A室客廳設計概念圖"><img src="/assets/projects/mount-grand-reference/living-1200w.webp" alt="明翹峯18樓A室客廳及開放式廚房設計概念圖，非實景" loading="lazy"/><span>檢視高清圖片 ↗</span></a><figcaption>公開圖片／僅供參考 · 18樓A室客廳概念圖 · 非實景</figcaption></figure><figure><a class="detail-image-open" href="/assets/projects/mount-grand-reference/kitchen-1000w.webp" target="_blank" rel="noreferrer" aria-label="檢視明翹峯開放式廚房設計概念圖"><img src="/assets/projects/mount-grand-reference/kitchen-1000w.webp" alt="明翹峯18樓A室開放式廚房設計概念圖，非實景" loading="lazy"/><span>檢視高清圖片 ↗</span></a><figcaption>公開圖片／僅供參考 · 開放式廚房概念圖 · 非實景</figcaption></figure><figure><a class="detail-image-open" href="/assets/projects/mount-grand-reference/bath-1000w.webp" target="_blank" rel="noreferrer" aria-label="檢視明翹峯浴室設計概念圖"><img src="/assets/projects/mount-grand-reference/bath-1000w.webp" alt="明翹峯18樓A室浴室設計概念圖，非實景" loading="lazy"/><span>檢視高清圖片 ↗</span></a><figcaption>公開圖片／僅供參考 · 浴室概念圖 · 非實景</figcaption></figure><figure><a class="detail-image-open" href="/assets/projects/mount-grand-reference/loc-aerial-1200w.webp" target="_blank" rel="noreferrer" aria-label="檢視北角位置示意圖"><img src="/assets/projects/mount-grand-reference/loc-aerial-1200w.webp" alt="港島東北角一帶位置示意圖，非精確測量圖" loading="lazy"/><span>檢視高清圖片 ↗</span></a><figcaption>公開圖片／僅供參考 · 港島東位置示意 · 非精確測量圖</figcaption></figure></div><div class="detail-documents-card"><div><p class="section-kicker">OFFICIAL DOCUMENT</p><h3>明翹峯官方售樓說明書</h3><p>發展商官方文件；標準樓層與特色戶圖則均以最新版本為準。</p></div><a class="button button-dark" href="https://www.mountgrand.com.hk/gm_cms/uploads/MountGrandSBFINAL20261112.pdf" target="_blank" rel="noreferrer">開啟官方售樓說明書 ↗</a></div></div></section>
      <section class="section faq-section" aria-labelledby="faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">Clear answers first</p><h2 class="section-title" id="faq-title">關於明翹峯，<br><em>先回答你最想知道的。</em></h2></div><div class="faq-list">${faqMarkup(mountGrandFaqs)}</div></div></section>
      <section class="section reserve-section" id="reserve" aria-labelledby="reserve-title"><div class="section-inner reserve-layout"><div class="reserve-copy reveal"><p class="section-kicker">Your next step</p><h2 class="section-title" id="reserve-title">想親身了解明翹峯？<br><em>由一次查詢開始。</em></h2><p>歡迎直接查詢參觀安排，24 小時都有專人跟進，通常 30 分鐘內回覆。</p><a class="button button-dark reserve-primary-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">查詢及預約參觀 <span class="button-arrow">↗</span></a><div class="reserve-contact"><small>或致電／WhatsApp +852 5324 1737</small><a href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">直接 WhatsApp 查詢 ↗</a></div></div><form class="reserve-form reveal" id="reserve-form" data-wa-text="${waText}"><div class="reserve-form-header"><h3>補充你的查詢</h3><span>可選路徑</span></div><p class="form-intro">以下表格只作輔助查詢；如不想填寫資料，可直接使用左側的「查詢及預約參觀」。</p><div class="form-grid"><div class="form-field"><label for="name">稱呼 *</label><input id="name" name="name" type="text" autocomplete="name" placeholder="例如：陳先生" required /></div><div class="form-field"><label for="phone">聯絡電話 *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="例如：9XXX XXXX" required /></div><div class="form-field"><label for="unit">有興趣戶型</label><select id="unit" name="unit"><option value="兩房">兩房</option><option value="天台特色戶">天台特色戶</option><option value="未決定">尚未決定</option></select></div><div class="form-field"><label for="visit">期望安排</label><select id="visit" name="visit"><option value="了解最新資料">先了解最新資料</option><option value="預約參觀">預約參觀</option><option value="未決定">尚未決定</option></select></div><div class="form-field full"><label for="message">想了解的內容</label><input id="message" name="message" type="text" placeholder="例如：想了解兩房戶型及最新安排" /></div></div><div class="form-actions"><button class="button button-dark" type="submit">用 WhatsApp 傳送補充資料 <span class="button-arrow">↗</span></button><span class="form-note">只在你選擇使用此輔助表格時，才需要填寫稱呼及電話。</span></div><div class="form-message" id="form-message" role="status" aria-live="polite"></div></form></div></section>
    </main>${footerMarkup({ waText })}`;
  setupPage();
}

const hubProjects = [
  { number: '01', slug: '/la-mirabelle', district: '新界', location: '將軍澳', phase: '海瑅灣 I', name: '海瑅灣 I', english: 'LA MIRABELLE', summary: '康城站上蓋 · 1–4 房', image: assets.laMirabelleConstruction, alt: '海瑅灣 I 將軍澳項目施工現場', imagePosition: 'center 30%', status: 'available' },
  { number: '02', slug: '/mount-grand', district: '港島', location: '北角', phase: '明翹峯', name: '明翹峯', english: 'MOUNT GRAND', summary: '46 伙 · 兩房為主 · 北角', image: '/assets/projects/mount-grand-sales-gallery-model.jpg', alt: '明翹峯 MOUNT GRAND 樓宇模型，拍攝於售樓展示場', status: 'available' },
  { number: '03', slug: '/the-atlas', district: '九龍', location: '油塘', phase: '第2期', name: '擎海', english: 'THE ATLAS', summary: '三期合計 1,339 伙 · 第三期面積未公布', image: '/assets/projects/the-atlas-construction-site.jpg', alt: '擎海 THE ATLAS 油塘施工現場及項目圍板', status: 'available', query: '你好，我想了解擎海 THE ATLAS，並查詢及預約參觀安排，謝謝。' },
  { number: '04', slug: '/sierra-sea', district: '新界', location: '西沙', phase: '第2C(2)期', name: '西沙', english: 'SIERRA SEA', summary: '已核實多期資料 · 全盤伙數口徑待統一', image: '/assets/projects/sierra-sea-building.jpeg', alt: '西沙 SIERRA SEA 項目及周邊施工航拍，畫面帶媒體水印', status: 'available', query: '你好，我想了解西沙 SIERRA SEA，並查詢及預約參觀安排，謝謝。' },
  { number: '05', slug: '/chester-ii', district: '九龍', location: '紅磡', phase: '單一項目', name: '映匯', english: 'CHESTER II', summary: '263 伙 · 226–630 平方呎', image: '/assets/projects/chester-ii-building.jpg', alt: '映匯 CHESTER II 紅磡項目施工現場', status: 'available', query: '你好，我想了解映匯 CHESTER II，並查詢及預約參觀安排，謝謝。' },
  { number: '06', slug: '/park-silicon', district: '新界', location: '古洞北', phase: '第2期 PALO SPRINGS', name: 'PARK', english: 'SILICON', summary: '兩期合計 781 伙 · 275–604 呎（兩期合併）', image: '/assets/projects/park-silicon-building.jpg', alt: 'PARK SILICON第一期與PALO SPRINGS第二期施工航拍', status: 'available', query: '你好，我想了解 PARK SILICON，並查詢及預約參觀安排，謝謝。' },
  { number: '07', slug: '/33-clear-water-bay', district: '九龍', location: '牛池灣', phase: '第1期（目前核實）', name: '33', english: '清水灣', summary: '全盤總樓面約 201,000 平方米 · 伙數待核實', image: '/assets/projects/33-clear-water-bay-building.jpg', alt: '33清水灣第一期在建樓宇現場', status: 'available', query: '你好，我想了解 33 清水灣，並查詢及預約參觀安排，謝謝。' }
];

const projectMedia = {
  '/the-atlas': { title: '擎海 THE ATLAS', phase: '第2期', type: '油塘施工現場相片', building: '/assets/projects/the-atlas-construction-site.jpg', flat: '/assets/projects/showflats/the-atlas-phase2-showflat-clean.jpg', flatCaption: '擎海第2期第2座28樓C室藍本，429平方呎兩房實體示範單位', plan: '/assets/projects/floorplans/the-atlas-phase2-t2-p36.png', planCaption: '擎海第2期官方樓書第36頁 · 第2座標準層平面圖（含28樓C室）', planLink: 'https://www.theatlas.hk/api/media/file/TheAtlasPhase2-1.pdf', brochureUrl: 'https://www.theatlas.hk/api/media/file/TheAtlasPhase2-1.pdf', planText: '開啟第2期住宅圖則 PDF', facts: '三期合計 1,339 伙；第三期資料以官方最新公布為準。', address: '東源街及崇耀街一帶；東源街 23 號為官方文件列出的臨時門牌，分期門牌待確認', mapQuery: '擎海 THE ATLAS 東源街 崇耀街 油塘', facilityTitle: 'CLUB ATLAS 會所及園林', facilityText: '官方公布整體會所及園林約 83,000 平方呎，設計包括泳池、健身、兒童及共享工作等空間。配套屬整體發展項目規劃，官方資料指供各期住戶共享；目前開放狀態、分期使用安排及最終設施以正式公布為準。', facilityImage: '/assets/projects/the-atlas-club-impression.webp', facilityAlt: '擎海 CLUB ATLAS 泳池及戶外空間效果圖，並非落成實景', facilityCaption: '泳池及戶外空間效果圖' },
  '/sierra-sea': { title: '西沙 SIERRA SEA', phase: '第2C(2)期', type: '項目及周邊航拍', building: '/assets/projects/sierra-sea-building.jpeg', flat: '/assets/projects/sierra-sea-showflat.jpg', flatCaption: '第2C(2)期實體示範單位，Emerald Avenue 第 2 座 20 樓 B 室藍本', plan: '/assets/projects/floorplans/sierra-sea-phase2c2-t1-p38.png', planCaption: 'SIERRA SEA 第2C(2)期官方樓書電子第38頁（圖頁AL009） · 第1座標準層平面圖（含20樓J室）', planLink: 'https://www.sierrasea2c.com.hk/documents.sample/SS2C%20SalesBrochure_20261005_1stExam.pdf', brochureUrl: 'https://www.sierrasea2c.com.hk/documents.sample/SS2C%20SalesBrochure_20261005_1stExam.pdf', planText: '開啟第2C(2)期住宅圖則 PDF', facts: '多期合併一張卡；全盤伙數統計口徑未統一，故不顯示合計。', address: '海映路 8 號（臨時門牌）', mapQuery: 'SIERRA SEA 海映路8號 西沙', facilityTitle: '會所及園林配套', facilityText: '整體 SIERRA SEA 公布會所及園林合計約 148 萬平方呎，並分階段提供設施；此為整體發展資料，並非第 2C(2) 期獨有。部分一期設施曾公布分批開放，但第 2C(2) 期住戶使用權及開放安排未核實。', facilityImage: '/assets/projects/sierra-sea-club-photo.jpg', facilityAlt: '西沙 SIERRA SEA 整體會所及園林實景參考，不代表第2C(2)期已開放或住戶可使用', facilityCaption: '整體項目會所及園林實景參考' },
  '/chester-ii': { title: '映匯 CHESTER II', phase: '單一正式項目', type: '施工現場', building: '/assets/projects/chester-ii-building.jpg', flat: '/assets/projects/showflats/chester-ii-showflat-clean.jpg', flatCaption: '映匯23樓D室藍本，357平方呎兩房連儲物室實體示範單位', plan: '/assets/projects/floorplans/chester-ii-pdf-page14.png', planCaption: 'CHESTER II 官方樓書第10節PDF第14頁（印刷頁34）· 23樓平面圖，對應23樓D室示範戶樓層', brochureUrl: 'https://salesfile.hld.com.hk/salesbrochure_listview2.asp?pid=www.chestertwo.com.hk', facts: '263 伙 · 實用面積 226–630 平方呎。', address: '黃埔街 28 號（臨時門牌）', mapQuery: 'CHESTER II 映匯 黃埔街28號 紅磡', facilityTitle: '住客會所及配套', facilityText: '官方資料列有約 4,512 平方呎住客會所，以及約 8,773 平方呎公用花園及遊樂空間。公布設施包括健身、瑜伽、兒童遊戲及園林休憩空間；目前開放狀態及最終配置以交樓和管理安排為準。' },
  '/park-silicon': { title: 'PARK SILICON', phase: '第2期 PALO SPRINGS', type: '兩期施工航拍', building: '/assets/projects/park-silicon-building.jpg', flat: '/assets/projects/showflats/park-silicon-phase2-showflat-clean.png', flatCaption: '第2期 PALO SPRINGS 第2A座18樓C室藍本，480平方呎兩房實體示範單位', plan: '/assets/projects/floorplans/palo-springs-phase2-p27.png', planCaption: 'PALO SPRINGS 第2期官方樓書電子第27頁（印刷頁15） · 第2A座18樓C室平面圖', brochureUrl: 'https://www.palosprings.hk/sales-info/sales-brochure/', facts: '兩期合計 781 伙 · 面積 275–604 平方呎（兩期合併）。', address: '鄉梓路 23 號（臨時門牌）', mapQuery: 'PALO SPRINGS 鄉梓路23號 古洞北', facilityTitle: 'PARK SILICON LAB 會所', facilityText: '官方公布會所連園林約 50,000 平方呎，規劃超過 50 項設施，包括室內及戶外泳池、健身、瑜伽、匹克球與共享工作空間。這些屬規劃配套；未核實目前開放日期及使用安排。', facilityImage: '/assets/projects/park-silicon-pool-impression.webp', facilityAlt: 'PARK SILICON 戶外泳池效果圖，並非落成實景', facilityCaption: '戶外泳池效果圖' },
  '/33-clear-water-bay': { title: '33 清水灣', phase: '第1期', type: '在建現場', building: '/assets/projects/33-clear-water-bay-building.jpg', flat: '/assets/projects/showflats/33-clear-water-bay-phase1-showflat-clean.jpg', flatCaption: '第1期第2座18樓B室藍本，492平方呎兩房連工作間實體示範單位', plan: '/assets/projects/floorplans/33-clear-water-bay-phase1-p30.png', planCaption: '33清水灣第1期官方樓書電子第30頁（印刷頁28）· 第2座標準層平面圖，涵蓋18樓', planLink: 'https://33clearwaterbay.com.hk/assets/pdf/sales_brochure/01-33cwb-sales-brochure-20261110-1.pdf', brochureUrl: 'https://33clearwaterbay.com.hk/assets/pdf/sales_brochure/01-33cwb-sales-brochure-20261110-1.pdf', planText: '開啟第1期住宅圖則 PDF', facts: '全盤總樓面約 201,000 平方米；全盤伙數未核實。', address: '清水灣道 33 號（臨時門牌；牛池灣／彩虹一帶）', mapQuery: '33 Clear Water Bay 清水灣道33號 牛池灣', facilityTitle: '住客會所及公用空間', facilityText: '第 1 期官方售樓書列明會所位於 5、6 樓；會所及公用花園／遊樂地方合計約 36,951 平方呎，屬整個發展項目各期共用。具體設施、開放時間及住戶使用安排仍以發展商及管理方正式公布為準。' }
};

const projectFaqs = {
  '/the-atlas': [
    { question: '擎海第 2 期而家售價同折扣點樣睇？', answer: '以發展商最新第 2 期價單及銷售安排為準；每個單位的售價、折扣和付款計劃會按文件條款不同。睇樓前應先核對價單日期、可售狀態及付款期限，銀行按揭批核亦不等於發展商付款折扣。' },
    { question: '第 2 期平面圖係邊一座？同示範單位一樣嗎？', answer: '本頁圖則採用第 2 期樓書第 2 座標準層原頁；第 2 座 28 樓 C 室 429 呎兩房曾作示範單位藍本。看圖時仍要對照所選單位的樓層、方向及價單，示範裝修不代表交樓標準。' },
    { question: '去油塘站係咪真係行 6 分鐘？', answer: '發展商資料以步行約 6 分鐘描述油塘站距離；實際時間會受出入口、步行路線、天氣及個人步速影響，建議按常走路線親身行一次。' },
    { question: '預計幾時收樓？', answer: '第 2 期官方資料列出的預計關鍵日期為 2028 年 12 月 30 日。這不是保證交樓日，實際交付安排及任何合約容許延期須以買賣合約和最新發展商通知為準。' }
  ],
  '/sierra-sea': [
    { question: '第 2C(2) 期最新價錢、折扣同付款方法係咩？', answer: '請以發展商最新第 2C(2) 期價單和銷售安排核對單位售價、折扣、訂金比例及付款限期；本頁不以過往價單代替現行售價。' },
    { question: '示範單位有邊幾款？同我買到的交樓裝修一樣嗎？', answer: '公開示範單位包括 Emerald Avenue 第 1 座 20 樓 J 室約 430 呎兩房，以及第 2 座 20 樓 B 室約 522 呎三房。示範間的傢俬、裝修與配置不應視為交樓標準，請按售樓書及示範單位備註逐項核對。' },
    { question: '第 2C(2) 期幾時入伙？', answer: '該期官方售樓說明書列出的預計關鍵日期為 2028 年 3 月 28 日。實際交樓時間以買賣合約及發展商通知為準，並須留意合約中的延期條款。' },
    { question: '管理費每月幾多？住戶可以用哪些會所？', answer: '本頁未有核實第 2C(2) 期每月管理費金額。SIERRA SEA 整體會所與園林分期提供，不能單憑整體設施資料推斷本期住戶的開放時間或使用權；簽約前應向發展商索取管理費及使用安排的書面資料。' }
  ],
  '/chester-ii': [
    { question: '映匯目前售價及付款計劃應點樣比較？', answer: '以發展商最新價單和銷售安排為準，逐個單位比較折實售價、付款期、折扣條件及尚餘供應。過往價單或網上報價不代表目前仍可選購。' },
    { question: '23 樓 D 室示範單位係幾大？', answer: '公開示範單位以 23 樓 D 室為藍本，實用面積約 357 平方呎，屬兩房連儲物室。示範室裝修與傢俬不等於交樓標準；實際間隔及尺寸應看對應樓層官方圖則。' },
    { question: '預計幾時交樓？', answer: '實際交樓日期要按發展商售樓說明書列明的預計關鍵日期及買賣合約核實；簽約前請確認目前有效版本，也要計入合約容許延期的情況。' },
    { question: '管理費和交通時間已經確定嗎？', answer: '本頁沒有核實映匯每月管理費的最終金額。到各港鐵站的實際時間會因路線及步速而異；建議沿日常路線實地試行，並向發展商確認最新管理費、管理人和公共交通安排。' }
  ],
  '/park-silicon': [
    { question: 'PALO SPRINGS 第 2 期現時售價同付款優惠係咩？', answer: '請查看發展商最新第 2 期價單及銷售安排，確認指定單位、折扣適用條件、付款方式和期限；不要把第 1 期舊價或未更新網上資料當成現行報價。' },
    { question: '480 呎示範單位係咩間隔？', answer: '第 2A 座 18 樓 C 室示範單位藍本實用面積約 480 平方呎，為兩房連梗廚。看圖則時要確認自己比較的座數和樓層；示範間配置及裝修並不代表交樓標準。' },
    { question: '預計幾時收樓？', answer: '第 2 期官方資料列出的預計關鍵日期為 2027 年 12 月 30 日。實際交樓時間及合約容許延期以有效買賣合約和發展商通知為準。' },
    { question: '會所設施是否已開放、管理費是多少？', answer: '會所連園林及設施數量屬官方規劃資料，不代表現時已開放。本頁未核實第 2 期最終月費及開放安排；購買前可向發展商索取管理費表和住戶使用條款。' }
  ],
  '/33-clear-water-bay': [
    { question: '33 清水灣第 1 期現時售價及付款方法如何？', answer: '請以發展商最新第 1 期價單及銷售安排核對售價、折扣、訂金和付款期限。網上流傳價錢可能已過期，預約前應確認所選單位仍可售。' },
    { question: '第 2 座 18 樓 A 室示範單位有幾大？', answer: '公開示範單位以第 1 期第 2 座 18 樓 A 室為藍本，實用面積約 1,039 平方呎，屬四房。示範間布置並非交樓承諾，圖則與交樓設備須以對應樓層售樓書為準。' },
    { question: '預計何時收樓？', answer: '第 1 期官方售樓書列出的預計關鍵日期為 2027 年 12 月 11 日；實際交樓安排以買賣合約及發展商通知為準，並應看清合約延期條款。' },
    { question: '步行隧道到彩虹站交樓時一定已經開通嗎？', answer: '官方資料提及連接彩虹站的行人隧道計劃，但本頁未能確認交樓時的實際開放日期。不要把規劃配套當成已啟用設施；簽約前應向發展商確認最新工程和開放安排。' }
  ]
};

function renderProjectDetail(path) {
 const project=hubProjects.find(p=>p.slug===path); const media=projectMedia[path];
 if(!project||!media){renderNotFound();return;}
 const wa=projectMessage(project); const title=`${media.title}｜香港一手新盤資料`; const description=`${media.title}位於${media.address}；了解已核實項目位置、設施、現場相片、示範單位及平面圖。`;
 setMeta({title,description,keywords:`${project.name},${project.english},${project.location}新盤`,canonical:path,image:media.building});
 setJsonLd(commonPageGraph({name:title,description,url:`${SITE_ORIGIN}${path}`,image:media.building,breadcrumb:[{name:'首頁',path:'/'},{name:'項目索引',path:'/projects'},{name:media.title,path}],extra:[{'@type':'Residence',name:media.title,description,url:`${SITE_ORIGIN}${path}`,address:{'@type':'PostalAddress',addressLocality:project.location,streetAddress:media.address,addressCountry:'HK'}},faqSchema(projectFaqs[path])]}));
 const plan=media.plan?`<figure class="detail-plan-preview"><a class="detail-image-open" href="${media.plan}" target="_blank" rel="noreferrer" aria-label="在新分頁檢視${media.title}高清平面圖"><img src="${media.plan}" alt="${media.planCaption||media.title+'住宅平面圖'}" loading="lazy"/><span>檢視高清平面圖 ↗</span></a><figcaption>${media.planCaption||media.phase+'住宅平面圖'}</figcaption></figure>`: `<div class="plan-link"><p>官方樓書內含本期住宅圖則。為避免把其他期數圖則混入，請開啟官方文件核對對應座數及戶型。</p><a class="button button-dark" href="${media.planLink}" target="_blank" rel="noreferrer">${media.planText} ↗</a></div>`;
 const mapUrl=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(media.mapQuery)}`;
 const facilityImage=media.facilityImage?`<figure class="facility-image"><a class="detail-image-open" href="${media.facilityImage}" target="_blank" rel="noreferrer" aria-label="在新分頁檢視${media.facilityCaption}高清圖片"><img src="${media.facilityImage}" alt="${media.facilityAlt}" loading="lazy"/><span>檢視高清圖片 ↗</span></a><figcaption>${media.facilityCaption} · 公開圖片／僅供參考</figcaption></figure>`:'';
 app.innerHTML=`<header class="site-header hub-header" data-header><div class="nav-wrap">${brandMarkup('NEW LAUNCHES','/')}<nav class="main-nav" aria-label="主要導航"><a href="/projects">項目索引</a><a href="#location">項目位置</a><a href="#facilities">會所及設施</a><a href="#plans">平面圖</a><a href="#documents">官方樓書</a></nav><a class="nav-cta" href="${whatsappLink(wa)}" target="_blank" rel="noreferrer">查詢參觀 ↗</a></div></header><main class="hub-main project-detail-main"><section class="detail-project-hero"><img src="${media.building}" alt="${project.alt}"/><div class="detail-hero-stamp" aria-hidden="true"><span>LOCATION</span><strong>${project.location}</strong><small>${project.district}</small></div><div class="detail-project-copy"><p class="section-kicker">${project.district} · ${project.location} · ${media.phase}</p><h1>${media.title}</h1><p>${media.facts}</p><a class="button button-primary" href="${whatsappLink(wa)}" target="_blank" rel="noreferrer">查詢及預約參觀 ↗</a></div></section><section class="section detail-location-section" id="location"><div class="section-inner detail-location-card"><div><p class="section-kicker">PROJECT LOCATION</p><h2 class="section-title">位置<br><em>${project.location}</em></h2></div><div class="detail-location-copy"><strong>${media.address}</strong><p>以上地址／門牌按現有官方項目資料整理；如屬臨時門牌，落成時以正式公布為準。</p><a class="button button-dark" href="${mapUrl}" target="_blank" rel="noreferrer">在地圖中查看位置 ↗</a></div></div></section><section class="section" id="gallery"><div class="section-inner"><p class="section-kicker">SITE & SHOWFLAT</p><h2 class="section-title reveal">項目現場與<br><em>實體示範單位。</em></h2><div class="detail-media-grid"><figure class="detail-photo-card detail-photo-card-site reveal"><a class="detail-image-open" href="${media.building}" target="_blank" rel="noreferrer" aria-label="在新分頁檢視${project.name}高清項目圖片"><img src="${media.building}" alt="${project.alt}"/><span>檢視高清圖片 ↗</span></a><span class="detail-photo-index" aria-hidden="true">01 <small>PROJECT</small></span><figcaption>${media.type} · 公開圖片／僅供參考</figcaption></figure><figure class="detail-photo-card detail-photo-card-interior reveal"><a class="detail-image-open" href="${media.flat}" target="_blank" rel="noreferrer" aria-label="在新分頁檢視${media.flatCaption}高清圖片"><img src="${media.flat}" alt="${media.flatCaption}"/><span>檢視高清圖片 ↗</span></a><span class="detail-photo-index" aria-hidden="true">02 <small>SHOWFLAT</small></span><figcaption>${media.flatCaption} · 公開圖片／僅供參考</figcaption></figure></div></div></section><section class="section detail-facility-section" id="facilities"><div class="section-inner"><p class="section-kicker">CLUB & AMENITIES</p><h2 class="section-title reveal">${media.facilityTitle}<br><em>按已公布資料了解配套。</em></h2><div class="detail-facility-grid">${facilityImage}<div class="detail-facility-copy"><p>${media.facilityText}</p><span>實際配置、完成日期及使用安排，以發展商及管理方最新公布為準。</span></div></div></div></section><section class="section detail-plan-section" id="plans"><div class="section-inner"><p class="section-kicker">FLOOR PLAN</p><h2 class="section-title">平面圖<br><em>按期數核對。</em></h2><div class="detail-plan reveal">${plan}</div></div></section><section class="section detail-documents-section" id="documents"><div class="section-inner detail-documents-card"><div><p class="section-kicker">OFFICIAL DOCUMENTS</p><h2 class="section-title">售樓資料<br><em>${media.phase}</em></h2><p>售樓說明書及圖則以發展商官方資料為準；請按本頁所列期數核對內容。</p></div><a class="button button-dark" href="${media.brochureUrl}" target="_blank" rel="noreferrer">開啟官方售樓說明書 ↗</a></div></section><section class="section faq-section" id="answers" aria-labelledby="answers-title"><div class="section-inner faq-layout"><div><p class="section-kicker">Clear answers first</p><h2 class="section-title" id="answers-title">關於${media.title}，<br><em>先回答你最想知道的。</em></h2></div><div class="faq-list">${faqMarkup(projectFaqs[path])}</div></div></section></main>${footerMarkup({detail:true,waText:wa})}`; setupPage();
}

function projectMessage(project) {
  const projectName = project.status === 'available'
    ? `【${project.name}】`
    : `${project.name} ${project.english}`;
  return `你好，我想了解${projectName}，並查詢及預約參觀安排，謝謝。`;
}

function projectPickerMarkup() {
  const options = hubProjects.map((project) => {
    const status = project.status === 'available' ? '可瀏覽項目頁' : '項目摘要已整理';
    return `<label class="project-picker-option ${project.status === 'pending' ? 'is-pending' : ''}"><input type="radio" name="project-picker-choice" value="${project.number}" /><span class="project-picker-option-name">${project.name}<small>${project.english}</small></span><span class="project-picker-option-status">${status}</span></label>`;
  }).join('');
  return `<dialog class="project-picker" id="project-picker" aria-labelledby="project-picker-title" aria-describedby="project-picker-description"><div class="project-picker-panel"><div class="project-picker-heading"><div><p class="section-kicker">安排下一步</p><h2 id="project-picker-title">揀選你想了解的項目</h2></div><button class="project-picker-close" type="button" data-close-project-picker aria-label="關閉項目選擇器">×</button></div><p class="project-picker-description" id="project-picker-description">選擇樓盤後，直接查詢參觀安排。</p><fieldset class="project-picker-options"><legend class="visually-hidden">選擇一個項目</legend>${options}</fieldset><p class="project-picker-promise">${servicePromise}</p><div class="project-picker-preview" id="project-picker-preview" aria-live="polite" hidden><span>WhatsApp 訊息預覽</span><p id="project-picker-message"></p></div><div class="project-picker-actions"><button class="button button-ghost project-picker-cancel" type="button" data-close-project-picker>取消</button><a class="button button-dark project-picker-confirm" id="project-picker-confirm" aria-disabled="true" tabindex="-1" target="_blank" rel="noreferrer">開啟 WhatsApp 查詢</a></div></div></dialog>`;
}

function projectCardMarkup(project, index) {
  const imageContent = project.image
    ? `<img src="${project.image}" alt="${project.alt}" loading="lazy" width="1200" height="800" ${project.imagePosition ? `style="object-position:${project.imagePosition}"` : ''} />`
    : `<div class="project-card-image-placeholder-content"><span>PHOTOGRAPH NEEDED</span><strong>${project.imagePlaceholderTitle}</strong><p>${project.imagePlaceholderNote}</p></div>`;
  const imageMarkup = `<div class="project-card-image ${project.image ? '' : 'project-card-image-empty'}">${imageContent}<span class="project-card-index">${project.number}</span></div>`;
  const imageLinkMarkup = project.status === 'available'
    ? `<a class="project-card-image-link" href="${project.slug}" aria-label="查看${project.name}項目詳情">${imageMarkup}</a>`
    : imageMarkup;
  const actions = project.status === 'available'
    ? `<a class="card-link" href="${project.slug}">了解項目 <span aria-hidden="true">↗</span></a><a class="card-link card-link-primary" href="${whatsappLink(projectMessage(project))}" target="_blank" rel="noreferrer">查詢及預約參觀 <span aria-hidden="true">↗</span></a>`
    : `<a class="card-link card-link-primary" href="${whatsappLink(projectMessage(project))}" target="_blank" rel="noreferrer">了解項目及查詢 <span aria-hidden="true">↗</span></a>`;
  const body = `<div class="project-card-body"><div class="project-card-meta"><span>${project.district} · ${project.location}</span><small>${project.phase}</small></div><h3>${project.name} <em>${project.english}</em></h3><p>${project.summary}</p><div class="project-card-actions">${actions}</div></div>`;
  return `<article class="project-card reveal" style="--card-delay:${Math.min(index * 45, 270)}ms" data-district="${project.district}" data-status="${project.status}">${imageLinkMarkup}${body}</article>`;
}

function renderHub() {
  const isProjectsRoute = window.location.pathname === '/projects';
  const hubTitle = isProjectsRoute ? '香港一手新盤項目索引｜Property Hero' : '香港一手新盤一覽｜Property Hero';
  const hubPath = isProjectsRoute ? '/projects' : '/';
  const hubUrl = `${SITE_ORIGIN}${hubPath}`;
  const hubGeneralText = generalInquiryText;
  const hubMainCopy = isProjectsRoute ? '已經有心儀項目？選擇樓盤，查詢及預約參觀。' : '想親身了解邊個項目？揀選樓盤，查詢及預約參觀安排。';
  const hubGeneralLabel = isProjectsRoute ? '仲未決定？向專人查詢合適項目' : '仲未決定睇邊個？先向專人查詢';
  const description = 'Property Hero 整理香港港島、九龍及新界一手新盤，按地區瀏覽項目位置、樓盤資料及參觀安排。';
  setMeta({ title: hubTitle, description, keywords: '香港一手新盤, 新盤列表, 港島新盤, 九龍新盤, 新界新盤, 預約睇樓', canonical: hubPath, image: assets.exterior });
  setJsonLd(commonPageGraph({ name: hubTitle, description, url: hubUrl, image: assets.exterior, breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }], extra: [{ '@type': 'CollectionPage', name: '香港一手新盤項目索引', description, url: `${SITE_ORIGIN}/projects`, hasPart: hubProjects.filter((project) => project.status === 'available').map((project) => ({ '@type': 'WebPage', name: `${project.name} ${project.english}`, url: `${SITE_ORIGIN}${project.slug}` })) }] }));
  app.innerHTML = `
    <header class="site-header hub-header" data-header><div class="nav-wrap">${brandMarkup('NEW LAUNCH DIRECTORY', '/')}<nav class="main-nav" aria-label="主要導航"><a class="is-active" aria-current="page" href="/projects">全港新盤</a><a href="#districts">按地區瀏覽</a><a href="#contact">聯絡</a></nav><button class="nav-cta" type="button" data-open-project-picker aria-haspopup="dialog" aria-controls="project-picker">查詢參觀 <span aria-hidden="true">↗</span></button></div></header>
    <main class="hub-main" id="top">
      <section class="hub-hero" aria-labelledby="hub-title"><div class="section-inner hub-hero-inner"><div class="hub-copy"><p class="section-kicker">HONG KONG · NEW LAUNCH DIRECTORY</p><h1 id="hub-title">香港新盤，<br><em>由一眼看清開始。</em></h1><p>由港島、九龍到新界，按地區瀏覽一手新盤。先看項目位置、圖則與屋苑配套，再決定下一步。</p><div class="hub-actions"><button class="button button-primary" type="button" data-open-project-picker aria-haspopup="dialog" aria-controls="project-picker">查詢及預約參觀 <span class="button-arrow">↗</span></button><a class="button button-ghost" href="#districts">瀏覽全港項目 <span class="button-arrow">↓</span></a></div><div class="hub-cta-support"><p>${hubMainCopy}</p><p>${servicePromise}</p><a class="hub-general-cta" href="${whatsappLink(hubGeneralText)}" target="_blank" rel="noreferrer">${hubGeneralLabel} <span aria-hidden="true">↗</span></a></div><div class="hub-proof"><span><strong>07</strong> 個項目位置</span><span><strong>07</strong> 個可直接閱讀項目頁</span><span><strong>24</strong> 小時專人跟進</span></div></div><div class="hub-orbit" aria-hidden="true"><span>PROPERTY<br>HERO<br><img src="/assets/property-hero-brand/mark.svg" alt="" /></span></div></div></section>
      <section class="trust-strip" aria-label="網站資訊"><div class="section-inner trust-inner"><span>Property Hero</span><span>一手新盤資料及參觀安排</span><span>非發展商官方網站 · 資料以最新公布為準</span><span>WhatsApp +852 5324 1737</span></div></section>
      <section class="section directory-section" id="districts" aria-labelledby="directory-title"><div class="section-inner"><div class="directory-heading"><div><p class="section-kicker">THE PROJECT INDEX</p><h2 class="section-title" id="directory-title">全港新盤<br><em>按地區瀏覽。</em></h2></div><p class="section-lead">每張卡列出所在區域、項目期數及已核實資料。多期發展合併為同一屋苑；全盤數字只在統計口徑可核實時顯示。</p></div><div class="hub-filters" role="tablist" aria-label="地區篩選"><button class="hub-filter is-active" type="button" role="tab" aria-selected="true" data-filter="all">全部項目</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="港島">港島</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="九龍">九龍</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="新界">新界</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="pending">詳情頁待補</button></div><div class="project-grid" id="project-grid">${hubProjects.map(projectCardMarkup).join('')}</div><p class="filter-empty" id="filter-empty" hidden>暫時沒有符合條件的項目，歡迎直接 WhatsApp 查詢。</p></div></section>
      <section class="section hub-faq" aria-labelledby="hub-faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">A CLEARER SHORTLIST</p><h2 class="section-title" id="hub-faq-title">先看清楚項目，<br><em>再安排下一步。</em></h2></div><div class="faq-list">${faqMarkup([{ question: '多期發展如何呈現？', answer: '同一屋苑只保留一張卡。只有在官方及可靠資料口徑一致時，才會顯示合併後的全盤戶數或面積。' }, { question: '可以直接查詢最新安排嗎？', answer: '可以。選擇想了解的項目，即可透過 WhatsApp 查詢資料及預約參觀安排。' }])}</div></div></section>
      <section class="section hub-contact" id="contact"><div class="section-inner hub-contact-inner"><div><p class="section-kicker">NEED A SHORTLIST?</p><h2 class="section-title">講你想住邊區，<br><em>我哋幫你由地段開始篩。</em></h2></div><a class="button button-primary" href="${whatsappLink(hubGeneralText)}" target="_blank" rel="noreferrer">${hubGeneralLabel} <span class="button-arrow">↗</span></a></div></section>
    </main>${footerMarkup()}${projectPickerMarkup()}`;
  setupPage();
}
function renderNotFound() {
  setMeta({ title: '頁面未找到｜Property Hero', description: '你所尋找的頁面不存在，請返回 Property Hero 項目索引。', keywords: 'Property Hero, 香港一手新盤', canonical: '/', robots: 'noindex,follow' });
  app.innerHTML = `<main class="not-found"><div class="not-found-mark">${brandMark}</div><p class="section-kicker">404 / PAGE NOT FOUND</p><h1>呢個頁面暫時<br><em>搵唔到。</em></h1><p>返回項目索引，重新按地區瀏覽香港一手新盤。</p><a class="button button-dark" href="/projects">返回項目索引 <span class="button-arrow">↗</span></a></main>`;
}

function setupLightbox() {
  const lightbox = document.querySelector('#lightbox');
  const image = document.querySelector('#lightbox-image');
  const caption = document.querySelector('#lightbox-caption');
  const close = document.querySelector('#lightbox-close');
  const prev = document.querySelector('#lightbox-prev');
  const next = document.querySelector('#lightbox-next');
  if (!lightbox || !image || !caption || !close || !prev || !next) return;
  const cards = [...document.querySelectorAll('[data-lightbox]')];
  let activeIndex = 0;
  let lastTrigger = null;
  const controls = [close, prev, next];
  const closeLightbox = () => { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; lastTrigger?.focus(); };
  const showCard = (index) => { activeIndex = (index + cards.length) % cards.length; const card = cards[activeIndex]; lastTrigger = card; image.classList.remove('is-changing'); requestAnimationFrame(() => { image.src = card.dataset.lightbox; image.alt = card.dataset.caption; caption.textContent = card.dataset.caption; image.classList.add('is-changing'); }); };
  const move = (delta) => showCard(activeIndex + delta);
  cards.forEach((card, index) => { const open = () => { showCard(index); lightbox.classList.add('is-open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; close.focus(); }; card.addEventListener('click', (event) => { if (event.target.closest('.provenance')) return; open(); }); card.addEventListener('keydown', (event) => { if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest('.provenance')) { event.preventDefault(); open(); } }); });
  close.addEventListener('click', closeLightbox);
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', (event) => { if (!lightbox.classList.contains('is-open')) return; if (event.key === 'Escape') closeLightbox(); if (event.key === 'ArrowRight') move(1); if (event.key === 'ArrowLeft') move(-1); if (event.key === 'Tab') { const first = controls[0]; const last = controls[controls.length - 1]; if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); } } });
}

function setupProvenance() {
  document.querySelectorAll('.provenance-toggle').forEach((toggle) => toggle.addEventListener('click', (event) => { event.stopPropagation(); const detail = toggle.nextElementSibling; const expanded = toggle.getAttribute('aria-expanded') === 'true'; toggle.setAttribute('aria-expanded', String(!expanded)); detail.hidden = expanded; toggle.querySelector('span').textContent = expanded ? '＋' : '－'; }));
}

function setupProjectPicker() {
  const dialog = document.querySelector('#project-picker');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const confirmLink = dialog.querySelector('#project-picker-confirm');
  const preview = dialog.querySelector('#project-picker-preview');
  const message = dialog.querySelector('#project-picker-message');
  let activeTrigger = null;

  const updateSelection = () => {
    const selected = dialog.querySelector('input[name="project-picker-choice"]:checked');
    const project = selected && hubProjects.find((item) => item.number === selected.value);
    if (!project) {
      preview.hidden = true;
      message.textContent = '';
      confirmLink.removeAttribute('href');
      confirmLink.setAttribute('aria-disabled', 'true');
      confirmLink.setAttribute('tabindex', '-1');
      return;
    }
    const text = projectMessage(project);
    preview.hidden = false;
    message.textContent = text;
    confirmLink.href = whatsappLink(text);
    confirmLink.removeAttribute('aria-disabled');
    confirmLink.removeAttribute('tabindex');
  };

  document.querySelectorAll('[data-open-project-picker]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      activeTrigger = trigger;
      dialog.showModal();
      const selected = dialog.querySelector('input[name="project-picker-choice"]:checked');
      (selected || dialog.querySelector('input[name="project-picker-choice"]'))?.focus();
    });
  });
  dialog.querySelectorAll('[data-close-project-picker]').forEach((button) => button.addEventListener('click', () => dialog.close()));
  dialog.querySelectorAll('input[name="project-picker-choice"]').forEach((option) => option.addEventListener('change', updateSelection));
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => activeTrigger?.focus());
  confirmLink.addEventListener('click', (event) => {
    if (confirmLink.getAttribute('aria-disabled') === 'true') {
      event.preventDefault();
      return;
    }
    dialog.close();
  });
  updateSelection();
}

function setupReserveForm() {
  const form = document.querySelector('#reserve-form');
  const formMessage = document.querySelector('#form-message');
  if (!form || !formMessage) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const message = [form.dataset.waText, `稱呼：${data.get('name')}`, `聯絡電話：${data.get('phone')}`, `有興趣戶型：${data.get('unit')}`, `期望安排：${data.get('visit')}`, `想了解的內容：${data.get('message') || '未有特別備註'}`].join('\n');
    formMessage.textContent = '資料已整理好，正在開啟 WhatsApp。';
    formMessage.classList.add('is-visible');
    form.classList.add('is-submitted');
    const popup = window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
    if (!popup || popup.closed) { formMessage.textContent = '瀏覽器阻擋了新視窗，請直接按此連結開啟 WhatsApp。'; const fallback = document.createElement('a'); fallback.href = whatsappLink(message); fallback.target = '_blank'; fallback.rel = 'noreferrer'; fallback.textContent = '開啟 WhatsApp ↗'; fallback.className = 'form-fallback-link'; formMessage.append(' ', fallback); }
  });
}

function setupFilters() {
  const filters = document.querySelectorAll('.hub-filter');
  const cards = document.querySelectorAll('.project-card');
  const empty = document.querySelector('#filter-empty');
  filters.forEach((filter) => filter.addEventListener('click', () => {
    filters.forEach((item) => { item.classList.remove('is-active'); item.setAttribute('aria-selected', 'false'); });
    filter.classList.add('is-active');
    filter.setAttribute('aria-selected', 'true');
    const value = filter.dataset.filter;
    let visible = 0;
    cards.forEach((card) => { const show = value === 'all' || (value === 'pending' ? card.dataset.status === 'pending' : card.dataset.district === value); card.hidden = !show; if (show) visible += 1; });
    if (empty) empty.hidden = visible !== 0;
  }));
}

function setupPage() {
  const propertyDetailRoot = document.querySelector('main#top');
  if (propertyDetailRoot?.querySelector('.hero-detail')) propertyDetailRoot.classList.add('property-detail-main');
  document.querySelectorAll('.hero-detail, .detail-project-hero').forEach((hero) => {
    if (hero.querySelector('.hero-shoreline')) return;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'hero-shoreline');
    svg.setAttribute('viewBox', '0 0 1440 160');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.innerHTML = '<path pathLength="1" d="M-20 112 C 170 30 315 150 500 82 S 835 42 1020 94 S 1260 130 1460 25" />';
    hero.prepend(svg);
  });
  const header = document.querySelector('[data-header]');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
  }));
  const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); } }), { threshold: .1 }) : null;
  document.querySelectorAll('.reveal').forEach((element) => revealObserver ? revealObserver.observe(element) : element.classList.add('is-visible'));
  const progress = document.querySelector('.scroll-progress');
  const hero = document.querySelector('.hero-detail');
  let ticking = false;
  const updateScrollMotion = () => { const max = document.documentElement.scrollHeight - window.innerHeight; const ratio = max > 0 ? window.scrollY / max : 0; progress?.style.setProperty('--progress', `${ratio * 100}%`); if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) hero.style.setProperty('--hero-shift', `${Math.min(window.scrollY * .08, 34)}px`); ticking = false; };
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateScrollMotion); ticking = true; } }, { passive: true });
  updateScrollMotion();
  const navObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) document.querySelectorAll('[data-nav]').forEach((nav) => nav.classList.toggle('is-active', nav.dataset.nav === entry.target.id)); }), { rootMargin: '-35% 0px -55% 0px', threshold: 0 }) : null;
  ['story', 'advantages', 'club', 'reserve'].forEach((id) => { const section = document.getElementById(id); if (section && navObserver) navObserver.observe(section); });
  setupLightbox();
  setupProvenance();
  setupProjectPicker();
  setupReserveForm();
  setupFilters();
}

const pathname = window.location.pathname.replace(/\/$/, '') || '/';
if (pathname === '/la-mirabelle') renderDetail();
else if (pathname === '/mount-grand') renderMountGrand();
else if (projectMedia[pathname]) renderProjectDetail(pathname);
else if (pathname === '/' || pathname === '/projects') renderHub();
else renderNotFound();
