import './styles.css';

const SITE_ORIGIN = 'https://property-showflat.com';
const whatsappNumber = '85253241737';
const whatsappDefault = '你好! 我想查詢海瑅灣 I LA MIRABELLE，並預約參觀示範單位。';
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
  tkoNight: '/assets/references/tko-waterfront-night.jpg',
  tkoDay: '/assets/references/tko-daylight.jpg',
  lohasAerial: '/assets/references/lohas-park-aerial.jpg',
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

const brandMark = `
  <svg class="brand-icon" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M17 16v32M47 16v32M17 32h30" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="square"/>
    <path d="M10 49c8-4 15-4 22 0s14 4 22 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`;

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

function imageLabel(label = '公開圖片／僅供參考', modifier = '') {
  return `<span class="image-label ${modifier}">${label}</span>`;
}

function provenanceMarkup({ label, source, href, note = '影像不代表最終實景、比例或交樓標準。' }) {
  return `<div class="provenance"><span class="provenance-label">${label}</span><button class="provenance-toggle" type="button" aria-expanded="false">來源與用途 <span aria-hidden="true">＋</span></button><div class="provenance-detail" hidden><p>${note}</p><a href="${href}" target="_blank" rel="noreferrer">${source} ↗</a></div></div>`;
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
  { question: '海瑅灣 I 位於哪裡？', answer: '海瑅灣 I LA MIRABELLE 位於將軍澳康城路 1 號，頁面整理的公開資料顯示項目鄰近港鐵康城站及日出康城生活配套。' },
  { question: '海瑅灣 I 有甚麼戶型？', answer: '公開物業資料顯示，海瑅灣 I 戶型涵蓋一房至四房，實用面積約 323 至 1,716 平方呎；實際供應及銷售安排以最新官方資料及售樓說明書為準。' },
  { question: '海瑅灣 I 的物業編號是甚麼？', answer: '本頁記錄的廣告物業編號為 P000001226，並以公開物業資料頁交叉核對；如需最新價單、銷售安排或可售單位，請直接查詢。' },
  { question: '圖片是否代表海瑅灣 I 的最終實景？', answer: '不一定。本頁每張圖片都會標示用途；公開圖片及氛圍參考圖只供參考，不代表最終外觀、景觀、示範單位或交樓標準。' }
];

const mountGrandFaqs = [
  { question: '明翹峯位於哪裡？', answer: '明翹峯 MOUNT GRAND 位於香港北角堡壘街 66 號與建華街 57 號，門牌及項目資料以最新官方公布為準。' },
  { question: '明翹峯有多少個單位？', answer: '本頁整理的公開資料顯示項目約有 46 伙，標準戶型以兩房為主，實用面積約 383 至 388 平方呎。' },
  { question: '如何索取明翹峯最新資料？', answer: '可透過本頁 WhatsApp 查詢，索取最新售樓說明書、官方效果圖、戶型及參觀安排；資料只作項目查詢跟進。' }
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

function footerMarkup({ detail = false, waText = whatsappDefault } = {}) {
  return `<footer class="site-footer">
    <div class="section-inner">
      <div class="footer-top">
        <div>${brandMarkup(detail ? 'LA MIRABELLE / INFO' : 'NEW LAUNCH DIRECTORY', '/')}</div>
        <div class="footer-note-wrap"><p class="footer-note">本網站並非任何發展項目的官方網站。圖片及資料僅供參考，一切詳情以發展商最新公布及售樓說明書為準。準買家應自行核實資料，並在作出決定前尋求專業意見。</p><span class="footer-updated">資料整理／更新：${lastUpdated}</span></div>
      </div>
      <div class="footer-bottom"><span>© 2026 PROPERTY HERO</span><nav aria-label="頁尾導航"><a href="/projects">全港新盤索引</a><a href="#top">返回頂部 ↑</a><a href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">WhatsApp ↗</a></nav></div>
    </div>
  </footer>
  <a class="whatsapp-float" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer" aria-label="透過 WhatsApp 查詢">WhatsApp 查詢 <span>↗</span></a>
  <a class="mobile-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">立即 WhatsApp 預約 <span>↗</span></a>`;
}

function renderDetail() {
  const description = '海瑅灣 I LA MIRABELLE 位於將軍澳康城路 1 號，公開資料涵蓋一房至四房及約 323–1,716 平方呎實用面積；了解項目資料、圖片用途及參觀安排。';
  setMeta({ title: '海瑅灣 I LA MIRABELLE｜康城站上蓋新盤資料', description, keywords: '海瑅灣 I, LA MIRABELLE, 康城站上蓋, 將軍澳新盤, 日出康城, 一手新盤', canonical: '/la-mirabelle', image: assets.officialHorizontal });
  setJsonLd(commonPageGraph({
    name: '海瑅灣 I LA MIRABELLE｜康城站上蓋新盤資料', description, url: `${SITE_ORIGIN}/la-mirabelle`, image: assets.officialHorizontal,
    breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }, { name: '海瑅灣 I', path: '/la-mirabelle' }],
    extra: [
      { '@type': 'Residence', '@id': `${SITE_ORIGIN}/la-mirabelle#residence`, name: '海瑅灣 I LA MIRABELLE', description, url: `${SITE_ORIGIN}/la-mirabelle`, image: `${SITE_ORIGIN}${assets.officialHorizontal}`, identifier: { '@type': 'PropertyValue', name: '物業編號', value: 'P000001226' }, address: { '@type': 'PostalAddress', addressLocality: '將軍澳', streetAddress: '康城路 1 號', addressCountry: 'HK' }, numberOfRooms: '1–4 房', floorSize: { '@type': 'QuantitativeValue', minValue: 323, maxValue: 1716, unitCode: 'FTK' } },
      faqSchema(laMirabelleFaqs)
    ]
  }));

  app.innerHTML = `
    <header class="site-header" data-header><div class="scroll-progress" aria-hidden="true"></div>
      <div class="nav-wrap">${brandMarkup('NEW LAUNCHES', '#top')}${navigationMarkup({ detail: true })}<a class="nav-cta" href="${whatsappLink(whatsappDefault)}" target="_blank" rel="noreferrer">WhatsApp 查詢 <span>↗</span></a></div>
    </header>
    <main id="top">
      <section class="hero hero-detail" aria-labelledby="hero-title" style="--hero-image:url('${assets.officialKv}')">
        <picture class="hero-media"><source media="(max-width: 800px)" srcset="${assets.officialVertical}" /><source media="(min-width: 801px)" srcset="${assets.officialHorizontal}" /><img src="${assets.officialHorizontal}" alt="海瑅灣 I 官方網站宣傳視覺，畫家想像，非實景" width="1920" height="801" fetchpriority="high" /></picture><div class="hero-inner"><div class="hero-copy"><p class="eyebrow">康城站上蓋 <span aria-hidden="true">·</span> 臨海住宅</p><h1 id="hero-title">海瑅灣 I<span>LA MIRABELLE</span></h1><p class="hero-description">位於將軍澳康城路 1 號，集鐵路、商場與海岸生活於一身。由一房至四房，先由已核實的公開資料了解項目，再決定是否安排參觀。</p><div class="hero-actions"><a class="button button-primary" href="#reserve">預約參觀 <span class="button-arrow">↗</span></a><a class="button button-ghost" href="#story">探索項目 <span class="button-arrow">↓</span></a></div><div class="hero-facts" aria-label="海瑅灣 I 項目重點資料"><div class="hero-fact"><strong>1–4 房</strong><span>公開戶型範圍</span></div><div class="hero-fact"><strong>323–1,716 呎</strong><span>實用面積約</span></div><div class="hero-fact"><strong>2 座 · 1,266 伙</strong><span>公開屋苑資料</span></div></div><p class="project-code">物業編號：P000001226 <span>·</span> 首圖：官方網站宣傳視覺／非實景</p></div></div><div class="hero-media-note">官方網站宣傳視覺／畫家想像 · 非實景</div>${provenanceMarkup({ label: 'OFFICIAL PROMO', source: 'LA MIRABELLE I 官方網站', href: 'https://www.lamirabelle.hk/en/LM1/', note: '此 hero 為官方網站宣傳視覺／畫家想像，並非落成實景；桌面及手機版本均屬同一官方素材系統。' })}<div class="hero-scroll" aria-hidden="true">向下探索 <span>↓</span></div>
      </section>
      <section class="section trust-section" aria-label="資料提示"><div class="section-inner trust-line"><span>PROPERTY HERO / PROJECT NOTE</span><span>公開資料整理，非發展商官方網站</span><span>最新詳情以售樓說明書為準</span></div></section>
      <aside class="fact-rail" aria-label="海瑅灣 I 快速資料"><div class="fact-rail-inner"><span class="fact-rail-label">QUICK FACTS</span><a href="#story">康城路 1 號</a><a href="#advantages">1–4 房</a><a href="#club">影像圖庫</a><a class="fact-rail-cta" href="#reserve">預約查詢 ↗</a></div></aside>
      <section class="section story-section" id="story" aria-labelledby="story-title"><div class="section-inner story-layout"><div class="story-index">01 <span>THE SETTING</span></div><div class="story-heading reveal"><p class="section-kicker">A place to arrive</p><h2 class="section-title" id="story-title">將生活，放在<br><em>海與城市之間。</em></h2><p class="section-lead">有些地址，不只是方便。海瑅灣 I 位於將軍澳康城路 1 號，頁面以交通、生活配套及公開項目資料為主軸，讓你先讀懂地段，再安排下一步。</p><div class="story-side-note"><strong>先看清楚，再親身感受</strong>本頁不把公開參考圖當成最終實景；想了解最新示範單位、價單或銷售安排，歡迎直接 WhatsApp 查詢。</div></div></div></section>
      <section class="section triple-section" id="advantages" aria-labelledby="advantages-title"><div class="section-inner"><p class="section-kicker reveal">Three ways to live</p><h2 class="section-title reveal" id="advantages-title">鐵路 · 商場 · 臨海<br><em>三重生活半徑，先由地段看起。</em></h2><div class="triple-grid"><article class="triple-card reveal"><span class="triple-number">01 / CONNECT</span><h3>鐵路</h3><p>項目位於康城路 1 號，公開資料及項目語境均以康城站及日出康城生活圈為核心；實際步行路線應親身核實。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">02 / CURATE</span><h3>商場</h3><p>THE LOHAS 及日出康城配套構成日常生活背景；店舖、營業時間及服務以相關營運方最新公布為準。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">03 / BREATHE</span><h3>臨海</h3><p>頁面採用將軍澳周邊公開圖片作氣氛參考，不代表海瑅灣 I 個別單位的景觀、朝向或最終交樓標準。</p><span class="card-arrow">↗</span></article></div></div></section>
      <section class="section metric-section" aria-labelledby="metric-title"><div class="section-inner metric-layout"><div class="metric-intro reveal"><div class="metric-orbit"><span>NEAR<br>EVERYTHING</span></div><p class="section-kicker">At the centre of your rhythm</p><h2 class="section-title" id="metric-title">把已知的，<br><em>整理得更清楚。</em></h2></div><div class="reveal"><div class="metric-grid" aria-label="海瑅灣 I 公開資料摘要"><div class="metric"><strong>2 座</strong><span>項目樓宇數量</span></div><div class="metric"><strong>1,266 伙</strong><span>公開單位數量</span></div><div class="metric"><strong>2027.06.30</strong><span>估計關鍵日期，以官方最新資料為準</span></div><div class="metric"><strong>P000001226</strong><span>廣告物業編號</span></div></div><p class="metric-note">資料由發展商指定網站及公開物業資料頁整理。價格、銷售狀態、付款計劃及可售單位會變動，請以最新價單、售樓說明書及銷售安排為準。</p></div></div></section>
      <section class="section image-story" aria-labelledby="life-title"><div class="section-inner image-story-layout"><div class="image-frame reveal"><img src="${assets.interior}" alt="海瑅灣 I 公開示範單位室內圖片，僅供參考" loading="lazy" width="1200" height="900" /><div class="image-caption"><strong>示範單位 · 僅供參考</strong><span>PRIVATE LIVING</span></div>${imageLabel('公開示範單位圖片／僅供參考')}${provenanceMarkup({ label: 'PUBLIC SHOWFLAT', source: '香港經濟日報報道', href: 'https://ps.hket.com/article/4096758/%E5%BA%B7%E5%9F%8E%E7%AB%99%E4%B8%8A%E8%93%8B%E5%A3%93%E8%BB%B8%E7%8E%8B%E8%80%85%E7%99%BB%E5%A0%B4%20%E6%B5%B7%E7%91%85%E7%81%A3%20LA%20MIRABELLE%20%E8%87%A8%E6%B5%B7%E5%9C%B0%E6%A8%99%E7%9B%B4%E6%93%8A%E6%AE%BF%E5%A0%82%E7%B4%9A%E6%9C%83%E6%89%80%E5%8F%8A%E7%A4%BA%E7%AF%84%E5%96%AE%E4%BD%8D', note: '公開報道中的示範單位影像，只作空間氣氛參考，不代表最終交樓標準。' })}</div><div class="image-story-copy reveal"><p class="section-kicker">A quieter horizon</p><h2 class="section-title" id="life-title">每次回家，<br><em>都多一點餘裕。</em></h2><p>室內圖片只用來傳達空間氣氛，不代表海瑅灣 I 最終交樓標準。想比較戶型、面積或官方示範單位，歡迎留下你的要求。</p><a class="link-arrow" href="#reserve">索取最新資料 <span>↗</span></a></div></div></section>
      <section class="section neighbourhood-section" aria-labelledby="neighbourhood-title"><div class="section-inner"><div class="section-heading-row"><div><p class="section-kicker">Neighbourhood references</p><h2 class="section-title" id="neighbourhood-title">周邊景觀，<br><em>用參考圖先建立想像。</em></h2></div><p class="section-lead">以下為將軍澳及臨海住宅語境的公開圖片，只作地段氛圍參考，並非海瑅灣 I 的官方效果圖或保證景觀。</p></div><div class="reference-grid"><figure class="reference-card reference-card-wide reveal"><img src="${assets.tkoNight}" alt="將軍澳海濱住宅夜景公開圖片，僅供參考，並非海瑅灣 I 實景" loading="lazy" width="825" height="575" /><figcaption><span>PUBLIC REFERENCE / 01</span><strong>海濱與城市燈火</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: 'Canon Asia 公開圖片', href: 'https://snapshot.canon-asia.com/article/eng/hong-kong-at-night', note: '將軍澳／香港臨海城市氛圍參考圖，不代表海瑅灣 I 實景、景觀或朝向。' })}</figure><figure class="reference-card reveal"><img src="${assets.tkoDay}" alt="將軍澳住宅區日間公開圖片，僅供參考，並非海瑅灣 I 實景" loading="lazy" width="1600" height="1200" /><figcaption><span>PUBLIC REFERENCE / 02</span><strong>日常生活半徑</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: 'Substack 公開文章', href: 'https://hongkongphotography.substack.com/', note: '將軍澳／日出康城生活圈的公開參考圖，不代表海瑅灣 I 實景或步行路線。' })}</figure><figure class="reference-card reveal"><img src="${assets.lohasAerial}" alt="日出康城住宅及海岸鳥瞰公開圖片，僅供參考，並非海瑅灣 I 實景" loading="lazy" width="1600" height="843" /><figcaption><span>PUBLIC REFERENCE / 03</span><strong>住宅與海岸線</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: '美聯物業公開項目頁', href: 'https://www.midland.com.hk/zh-hk/new-property/', note: '日出康城／將軍澳住宅與海岸語境參考圖，不代表海瑅灣 I 實景或保證景觀。' })}</figure></div></div></section>
      <section class="section club-section" id="club" aria-labelledby="club-title"><div class="section-inner"><div class="club-head reveal"><div><p class="section-kicker">Club Mirabelle</p><h2 class="section-title" id="club-title">把休息，<br><em>留一個真正屬於自己的場景。</em></h2></div><p class="section-lead">會所及生活設施資料只作公開資訊整理。圖像標籤會清楚區分公開項目圖片、效果視覺及施工現況，讓你先形成方向，再向專人索取最新版本。</p></div><div class="gallery-grid"><article class="gallery-card reveal" tabindex="0" data-lightbox="${assets.pool}" data-caption="泳池宣傳／效果視覺 · 非實景" data-gallery="mirabelle"><img src="${assets.pool}" alt="海瑅灣 I 泳池宣傳及效果視覺，非實景，僅供參考" loading="lazy" width="1200" height="800" /><span class="gallery-card-copy"><strong>Club / 效果視覺</strong><span>↗</span></span>${imageLabel('官方／公開宣傳視覺／非實景')}${provenanceMarkup({ label: 'ARTIST IMPRESSION', source: '海瑅灣 I 官方網站', href: 'https://www.lamirabelle.hk/en/LM1/', note: '宣傳／效果視覺只用於傳達設計方向，不能視為落成實景或合約承諾。' })}</article><article class="gallery-card reveal" tabindex="0" data-lightbox="${assets.showflat}" data-caption="公開示範單位圖片 · 僅供參考" data-gallery="mirabelle"><img src="${assets.showflat}" alt="海瑅灣 I 示範單位公開圖片，僅供參考" loading="lazy" width="1200" height="800" /><span class="gallery-card-copy"><strong>Showflat / 示範單位</strong><span>↗</span></span>${imageLabel('公開示範單位圖片／僅供參考')}${provenanceMarkup({ label: 'PUBLIC SHOWFLAT', source: '28Hse 海瑅灣 I 項目頁', href: 'https://www.28hse.com/new-properties/%E6%B5%B7%E7%91%85%E7%81%A3-i', note: '公開示範單位圖片只作參考，實際裝修、配置及交樓標準以正式文件為準。' })}</article><article class="gallery-card reveal" tabindex="0" data-lightbox="${assets.exterior}" data-caption="公開現場相片 · 施工中 · 僅供參考" data-gallery="mirabelle"><img src="${assets.exterior}" alt="海瑅灣 I T1、T2 公開施工中現場相片，僅供參考" loading="lazy" width="1200" height="800" /><span class="gallery-card-copy"><strong>Exterior / 施工中</strong><span>↗</span></span>${imageLabel('公開現場相片／施工中')}${provenanceMarkup({ label: 'SITE PHOTO', source: '28Hse 海瑅灣 I 項目頁', href: 'https://www.28hse.com/new-properties/%E6%B5%B7%E7%91%85%E7%81%A3-i', note: '公開施工中相片可協助辨認 T1、T2 及現場語境，不代表落成後外觀。' })}</article></div><p class="gallery-hint">點擊圖片放大瀏覽；左右方向鍵可切換同一圖庫。</p></div></section>
      <section class="section faq-section" aria-labelledby="faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">Clear answers first</p><h2 class="section-title" id="faq-title">關於海瑅灣 I，<br><em>先回答你最想知道的。</em></h2></div><div class="faq-list">${faqMarkup(laMirabelleFaqs)}</div></div></section>
      <section class="section source-section" aria-labelledby="source-title"><div class="section-inner source-layout"><div><p class="section-kicker">Sources &amp; note</p><h2 class="section-title" id="source-title">資料有來源，<br><em>才值得你下一步核實。</em></h2></div><div class="source-copy"><p>本頁項目基本資料參考發展商指定網站及兩個公開物業資料頁；圖片則按用途分為公開圖片及地段氛圍參考圖。資料會隨官方公布更新，請不要單憑本頁作出購置決定。</p><ul class="source-list"><li><a href="https://www.lamirabelle.hk/en/LM1/sales-info/price-list/" target="_blank" rel="noreferrer">發展商指定網站／售樓資料 ↗</a></li><li><a href="https://www.midland.com.hk/zh-hk/new-property/%E4%B9%9D%E9%BE%8D-%E5%BA%B7%E5%9F%8E-%E6%97%A5%E5%87%BA%E5%BA%BA%E5%9F%8E-%E6%B5%B7%E7%91%85%E7%81%A3I-P000001226" target="_blank" rel="noreferrer">美聯物業公開項目頁 ↗</a></li><li><a href="https://www.hkp.com.hk/zh-hk/new-property/%E4%B9%9D%E9%BE%8D-%E6%B5%B7%E7%91%85%E7%81%A3-I-P000001226" target="_blank" rel="noreferrer">香港置業公開項目頁 ↗</a></li></ul></div></div></section>
      <section class="section reserve-section" id="reserve" aria-labelledby="reserve-title"><div class="section-inner reserve-layout"><div class="reserve-copy reveal"><p class="section-kicker">Your next step</p><h2 class="section-title" id="reserve-title">親身感受，<br><em>才知道適不適合。</em></h2><p>留下基本資料，我們會透過 WhatsApp 跟進最新銷售安排，亦可直接為你安排示範單位參觀。</p><div class="reserve-contact"><small>WHATSAPP 查詢</small><a href="${whatsappLink(whatsappDefault)}" target="_blank" rel="noreferrer">+852 5324 1737 ↗</a></div></div><form class="reserve-form reveal" id="reserve-form" data-wa-text="${whatsappDefault}"><div class="reserve-form-header"><h3>預約參觀／查詢</h3><span>01 / 02</span></div><div class="form-grid"><div class="form-field"><label for="name">稱呼 *</label><input id="name" name="name" type="text" autocomplete="name" placeholder="例如：陳先生" required /></div><div class="form-field"><label for="phone">聯絡電話 *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="例如：5324 1737" required /></div><div class="form-field"><label for="unit">有興趣戶型</label><select id="unit" name="unit"><option value="未決定">尚未決定</option><option value="一房">一房</option><option value="兩房">兩房</option><option value="三房">三房</option><option value="四房">四房</option></select></div><div class="form-field"><label for="visit">期望參觀時間</label><select id="visit" name="visit"><option value="未決定">尚未決定</option><option value="平日白天">平日白天</option><option value="平日晚上">平日晚上</option><option value="週末">週末</option></select></div><div class="form-field full"><label for="message">想了解的內容</label><input id="message" name="message" type="text" placeholder="例如：想先了解兩房戶型及最新安排" /></div></div><div class="form-actions"><button class="button button-dark" type="submit">透過 WhatsApp 送出 <span class="button-arrow">↗</span></button><span class="form-note">提交後會開啟 WhatsApp，資料只用於本項目查詢跟進。</span></div><div class="form-message" id="form-message" role="status" aria-live="polite"></div></form></div></section>
    </main>
    ${footerMarkup({ detail: true, waText: whatsappDefault })}
    <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="圖片放大檢視" aria-hidden="true"><div class="lightbox-content"><button class="lightbox-close" id="lightbox-close" type="button" aria-label="關閉圖片">×</button><button class="lightbox-prev" id="lightbox-prev" type="button" aria-label="上一張圖片">‹</button><button class="lightbox-next" id="lightbox-next" type="button" aria-label="下一張圖片">›</button><img id="lightbox-image" src="" alt="正在檢視的公開參考圖片" /><div class="lightbox-caption" aria-live="polite"><span id="lightbox-caption"></span><span>LA MIRABELLE</span></div></div></div>
  `;
  setupPage();
}

function renderMountGrand() {
  const waText = '你好! 我想查詢明翹峯 MOUNT GRAND，並了解最新銷售安排及預約參觀。';
  const description = '明翹峯 MOUNT GRAND 位於北角堡壘街及建華街，公開資料顯示約 46 伙，標準戶型以兩房為主；了解項目資料及最新查詢安排。';
  setMeta({ title: '明翹峯 MOUNT GRAND｜北角一手新盤資料', description, keywords: '明翹峯, MOUNT GRAND, 北角新盤, 北角一手新盤, 兩房新盤', canonical: '/mount-grand', image: assets.mountGrand });
  setJsonLd(commonPageGraph({ name: '明翹峯 MOUNT GRAND｜北角一手新盤資料', description, url: `${SITE_ORIGIN}/mount-grand`, image: assets.mountGrand, breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }, { name: '明翹峯', path: '/mount-grand' }], extra: [{ '@type': 'Residence', '@id': `${SITE_ORIGIN}/mount-grand#residence`, name: '明翹峯 MOUNT GRAND', description, url: `${SITE_ORIGIN}/mount-grand`, image: `${SITE_ORIGIN}${assets.mountGrand}`, identifier: { '@type': 'PropertyValue', name: '物業編號', value: 'E000019788' }, address: { '@type': 'PostalAddress', addressLocality: '北角', streetAddress: '堡壘街 66 號與建華街 57 號', addressCountry: 'HK' }, numberOfRooms: '兩房為主' }, faqSchema(mountGrandFaqs)] }));
  app.innerHTML = `
    <header class="site-header" data-header><div class="nav-wrap">${brandMarkup('NEW LAUNCHES', '/')}<nav class="main-nav" aria-label="主要導航"><a href="/projects">項目索引</a><a href="#story">項目</a><a href="#facts">資料</a><a href="#reserve">預約</a></nav><a class="nav-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">WhatsApp 查詢 <span>↗</span></a></div></header>
    <main id="top"><section class="hero hero-detail" aria-labelledby="hero-title" style="--hero-image:url('${assets.mountGrand}')"><div class="hero-inner"><div class="hero-copy"><p class="eyebrow">港島 · 北角 · 一手新盤</p><h1 id="hero-title">明翹峯<span>MOUNT GRAND</span></h1><p class="hero-description">以北角為生活座標，明翹峯提供約 46 伙住宅，標準戶型以兩房為主；本頁先整理已核實公開資料，再協助你索取最新安排。</p><div class="hero-actions"><a class="button button-primary" href="#reserve">預約參觀／查詢 <span class="button-arrow">↗</span></a><a class="button button-ghost" href="#story">了解項目 <span class="button-arrow">↓</span></a></div><div class="hero-facts"><div class="hero-fact"><strong>46 伙</strong><span>公開單位資料</span></div><div class="hero-fact"><strong>兩房為主</strong><span>戶型重點</span></div><div class="hero-fact"><strong>383–388 呎</strong><span>實用面積約</span></div></div><p class="project-code">物業編號：E000019788 <span>·</span> 首圖：公開圖片／僅供參考</p></div></div><div class="hero-scroll" aria-hidden="true">向下探索 <span>↓</span></div></section>
      <section class="section story-section" id="story" aria-labelledby="story-title"><div class="section-inner story-layout"><div class="story-index">01 <span>THE ADDRESS</span></div><div class="story-heading reveal"><p class="section-kicker">North Point, Hong Kong Island</p><h2 class="section-title" id="story-title">城市熟悉感，<br><em>由北角重新定義。</em></h2><p class="section-lead">明翹峯位於北角堡壘街 66 號與建華街 57 號，接近北角成熟社區配套。由地址、戶型到最新安排，Property Hero 為你整理已核實的公開資料，方便你先了解，再決定下一步。</p><div class="story-side-note"><strong>資料清楚，查詢才有效率</strong>門牌、日期、設計及銷售安排可能變更，準買家應參閱最新售樓說明書及官方資料。</div></div></div></section>
      <section class="section triple-section" id="facts" aria-labelledby="facts-title"><div class="section-inner"><p class="section-kicker reveal">Verified highlights</p><h2 class="section-title reveal" id="facts-title">先看清楚資料，<br><em>再安排你的下一步。</em></h2><div class="triple-grid"><article class="triple-card reveal"><span class="triple-number">01 / SCALE</span><h3>46 伙</h3><p>公開資料顯示項目設 1 座，合共 46 伙；包括 44 伙兩房單位及 2 伙天台特色戶。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">02 / LAYOUT</span><h3>兩房</h3><p>標準戶型以兩房為主，公開資料顯示實用面積約 383–388 平方呎。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">03 / ADDRESS</span><h3>北角</h3><p>地址為堡壘街 66 號與建華街 57 號；門牌屬臨時街號，完成時以官方資料為準。</p><span class="card-arrow">↗</span></article></div></div></section>
      <section class="section metric-section" aria-labelledby="metric-title"><div class="section-inner metric-layout"><div class="metric-intro reveal"><div class="metric-orbit"><span>MOUNT<br>GRAND</span></div><p class="section-kicker">Key facts</p><h2 class="section-title" id="metric-title">把已知的，<br><em>整理得更清楚。</em></h2></div><div class="reveal"><div class="metric-grid"><div class="metric"><strong>1 座</strong><span>項目座數</span></div><div class="metric"><strong>約 3.5 米</strong><span>最高層高公開資料</span></div><div class="metric"><strong>2027.06.30</strong><span>預計關鍵日期，以最新官方資料為準</span></div><div class="metric"><strong>E000019788</strong><span>廣告物業編號</span></div></div><p class="metric-note">本頁資料來自發展商指定資料及公開物業資料頁；日期、設計、規格及銷售安排可能變更。</p></div></div></section>
      <section class="section image-story" aria-labelledby="image-title"><div class="section-inner image-story-layout"><div class="image-frame reveal"><img src="${assets.mountGrand}" alt="明翹峯 MOUNT GRAND 公開項目圖片，僅供參考" loading="lazy" width="1200" height="800" /><div class="image-caption"><strong>公開圖片 · 僅供參考</strong><span>MOUNT GRAND / REFERENCE</span></div>${imageLabel()}</div><div class="image-story-copy reveal"><p class="section-kicker">A closer look</p><h2 class="section-title" id="image-title">實景資料未齊，<br><em>先保留查詢空間。</em></h2><p>目前頁面採用公開圖片作視覺參考，並不代表最終外觀、景觀或交樓標準。如你想看官方效果圖、示範單位或最新現場相片，歡迎直接 WhatsApp 查詢。</p><a class="link-arrow" href="#reserve">索取最新資料 <span>↗</span></a></div></div></section>
      <section class="section faq-section" aria-labelledby="faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">Clear answers first</p><h2 class="section-title" id="faq-title">關於明翹峯，<br><em>先回答你最想知道的。</em></h2></div><div class="faq-list">${faqMarkup(mountGrandFaqs)}</div></div></section>
      <section class="section reserve-section" id="reserve" aria-labelledby="reserve-title"><div class="section-inner reserve-layout"><div class="reserve-copy reveal"><p class="section-kicker">Your next step</p><h2 class="section-title" id="reserve-title">想了解明翹峯，<br><em>由一次查詢開始。</em></h2><p>留下基本資料，我們會透過 WhatsApp 跟進最新銷售安排，亦可協助你了解兩房戶型及參觀安排。</p><div class="reserve-contact"><small>WHATSAPP 查詢</small><a href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">+852 5324 1737 ↗</a></div></div><form class="reserve-form reveal" id="reserve-form" data-wa-text="${waText}"><div class="reserve-form-header"><h3>預約參觀／查詢</h3><span>01 / 02</span></div><div class="form-grid"><div class="form-field"><label for="name">稱呼 *</label><input id="name" name="name" type="text" autocomplete="name" placeholder="例如：陳先生" required /></div><div class="form-field"><label for="phone">聯絡電話 *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="例如：9XXX XXXX" required /></div><div class="form-field"><label for="unit">有興趣戶型</label><select id="unit" name="unit"><option value="兩房">兩房</option><option value="天台特色戶">天台特色戶</option><option value="未決定">尚未決定</option></select></div><div class="form-field"><label for="visit">期望安排</label><select id="visit" name="visit"><option value="了解最新資料">先了解最新資料</option><option value="預約參觀">預約參觀</option><option value="未決定">尚未決定</option></select></div><div class="form-field full"><label for="message">想了解的內容</label><input id="message" name="message" type="text" placeholder="例如：想了解兩房戶型及最新安排" /></div></div><div class="form-actions"><button class="button button-dark" type="submit">透過 WhatsApp 送出 <span class="button-arrow">↗</span></button><span class="form-note">提交後會開啟 WhatsApp，資料只用於本項目查詢跟進。</span></div><div class="form-message" id="form-message" role="status" aria-live="polite"></div></form></div></section>
    </main>${footerMarkup({ waText })}`;
  setupPage();
}

const hubProjects = [
  { number: '01', slug: '/la-mirabelle', district: '新界', location: '將軍澳', propertyId: 'P000001226', name: '海瑅灣 I', english: 'LA MIRABELLE', summary: '康城站上蓋 · 1–4 房 · 圖片僅供參考', image: assets.exterior, alt: '海瑅灣 I 外觀公開圖片，僅供參考', status: 'available' },
  { number: '02', slug: '/mount-grand', district: '港島', location: '北角', propertyId: 'E000019788', name: '明翹峯', english: 'MOUNT GRAND', summary: '46 伙 · 兩房為主 · 圖片僅供參考', image: assets.mountGrand, alt: '明翹峯 MOUNT GRAND 公開圖片，僅供參考', status: 'available' },
  { number: '03', district: '九龍', location: '油塘', propertyId: '待核實', name: '擎海', english: 'THE ATLAS', summary: '項目詳情即將更新 · 地區氛圍參考圖', image: assets.tkoNight, alt: '香港臨海住宅夜景公開圖片，僅供參考，並非擎海實景', status: 'pending', reference: true, query: '你好! 我想查詢擎海 THE ATLAS，請提供項目資料及預約安排。' },
  { number: '04', district: '新界', location: '西沙', propertyId: '待核實', name: '西沙', english: 'SIERRA SEA', summary: '項目詳情即將更新 · 地區氛圍參考圖', image: assets.lohasAerial, alt: '香港臨海住宅鳥瞰公開圖片，僅供參考，並非西沙實景', status: 'pending', reference: true, query: '你好! 我想查詢西沙 SIERRA SEA，請提供項目資料及預約安排。' },
  { number: '05', district: '資料待更新', location: '地區待更新', propertyId: '待核實', name: '映匯', english: 'CHESTER II', summary: '項目詳情即將更新 · 建築氛圍參考圖', image: assets.editorialCoastal, alt: '建築與海岸線抽象氛圍參考圖，並非映匯 CHESTER II 實景', status: 'pending', reference: true, query: '你好! 我想查詢映匯 CHESTER II，請提供項目資料及預約安排。' },
  { number: '06', district: '資料待更新', location: '地區待更新', propertyId: '待核實', name: 'PARK', english: 'SILICON', summary: '項目詳情即將更新 · 城市邊緣參考圖', image: assets.cityEdge, alt: '香港住宅區及城市邊緣公開圖片，僅供參考，並非 PARK SILICON 實景', status: 'pending', reference: true, query: '你好! 我想查詢 PARK SILICON，請提供項目資料及預約安排。' },
  { number: '07', district: '資料待更新', location: '地區待更新', propertyId: '待核實', name: '33', english: '清水灣', summary: '項目詳情即將更新 · 社區氛圍參考圖', image: assets.tkoDay, alt: '香港住宅社區公開圖片，僅供參考，並非 33 清水灣實景', status: 'pending', reference: true, query: '你好! 我想查詢 33 清水灣，請提供項目資料及預約安排。' }
];

function projectCardMarkup(project) {
  const imageMarkup = `<div class="project-card-image"><img src="${project.image}" alt="${project.alt}" loading="lazy" width="1200" height="800" />${project.reference ? imageLabel('氛圍參考圖', 'image-label-card') : ''}<span class="project-card-index">${project.number}</span></div>`;
  const body = `<div class="project-card-body"><div class="project-card-meta"><span>${project.district} · ${project.location}</span><small>物業編號：${project.propertyId}</small></div><h3>${project.name} <em>${project.english}</em></h3><p>${project.summary}</p>${project.status === 'available' ? '<span class="card-link">查看項目 ↗</span>' : `<a class="card-link" href="${whatsappLink(project.query)}" target="_blank" rel="noreferrer">WhatsApp 查詢 ↗</a>`}</div>`;
  return project.status === 'available' ? `<a class="project-card ${project.number === '01' ? 'project-card-featured' : ''}" href="${project.slug}" data-district="${project.district}">${imageMarkup}${body}</a>` : `<article class="project-card" data-district="${project.district}">${imageMarkup}${body}</article>`;
}

function renderHub() {
  const isProjectsRoute = window.location.pathname === '/projects';
  const hubTitle = isProjectsRoute ? '香港一手新盤項目索引｜Property Hero' : '香港一手新盤一覽｜Property Hero';
  const hubPath = isProjectsRoute ? '/projects' : '/';
  const hubUrl = `${SITE_ORIGIN}${hubPath}`;
  const description = 'Property Hero 整理香港港島、九龍及新界一手新盤，按地區瀏覽項目資料、物業編號、圖片用途及預約參觀安排。';
  setMeta({ title: hubTitle, description, keywords: '香港一手新盤, 新盤列表, 港島新盤, 九龍新盤, 新界新盤, 預約睇樓', canonical: hubPath, image: assets.exterior });
  setJsonLd(commonPageGraph({ name: hubTitle, description, url: hubUrl, image: assets.exterior, breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }], extra: [{ '@type': 'CollectionPage', name: '香港一手新盤項目索引', description, url: `${SITE_ORIGIN}/projects`, hasPart: hubProjects.filter((project) => project.status === 'available').map((project) => ({ '@type': 'WebPage', name: `${project.name} ${project.english}`, url: `${SITE_ORIGIN}${project.slug}` })) }] }));
  app.innerHTML = `
    <header class="site-header hub-header" data-header><div class="nav-wrap">${brandMarkup('NEW LAUNCH DIRECTORY', '/')}<nav class="main-nav" aria-label="主要導航"><a class="is-active" aria-current="page" href="/projects">全港新盤</a><a href="#districts">按地區瀏覽</a><a href="#contact">聯絡</a></nav><a class="nav-cta" href="${whatsappLink('你好! 我想了解香港一手新盤，請提供最新項目及預約安排。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 <span>↗</span></a></div></header>
    <main class="hub-main" id="top"><section class="hub-hero"><div class="section-inner hub-hero-inner"><div class="hub-copy"><p class="section-kicker">Hong Kong New Launch Directory</p><h1>搵到適合你嘅<br><em>下一個家。</em></h1><p>由港島、九龍到新界，按地區瀏覽一手新盤。先睇清楚項目資料、圖片用途及物業編號，再決定下一步。</p><div class="hub-actions"><a class="button button-dark" href="#districts">開始瀏覽項目 <span class="button-arrow">↓</span></a><a class="link-arrow" href="${whatsappLink('你好! 我想按地區了解香港一手新盤，請協助推薦項目。')}" target="_blank" rel="noreferrer">直接向我們查詢 <span>↗</span></a></div><div class="hub-proof"><span><strong>07</strong> 個項目位置</span><span><strong>02</strong> 個可直接閱讀項目頁</span><span><strong>01</strong> 個 WhatsApp 入口</span></div></div><div class="hub-orbit" aria-hidden="true"><span>HK<br>NEW<br>LAUNCHES</span></div></div></section><section class="trust-strip"><div class="section-inner trust-inner"><span>Property Hero</span><span>一手新盤資料及參觀安排</span><span>非發展商官方網站 · 資料以最新公布為準</span><span>WhatsApp +852 5324 1737</span></div></section><section class="section directory-section" id="districts" aria-labelledby="directory-title"><div class="section-inner"><div class="directory-heading"><div><p class="section-kicker">Browse by district</p><h2 class="section-title" id="directory-title">全港新盤<br><em>按地區瀏覽。</em></h2></div><p class="section-lead">每張卡片都保留地區、物業編號及圖片用途。未完成核實的項目會直接標示待更新，不用 generic 圖片冒充實景。</p></div><div class="district-map" aria-label="香港地區導覽示意圖"><div class="map-label map-label-hk">港島</div><div class="map-label map-label-kln">九龍</div><div class="map-label map-label-nt">新界</div><div class="map-line line-one"></div><div class="map-line line-two"></div><div class="map-line line-three"></div><div class="map-pin pin-hk"></div><div class="map-pin pin-kln"></div><div class="map-pin pin-nt"></div><span class="map-caption">DISTRICT GUIDE / HONG KONG</span></div><div class="hub-filters" role="tablist" aria-label="地區篩選"><button class="hub-filter is-active" type="button" role="tab" aria-selected="true" data-filter="all">全部項目</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="港島">港島</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="九龍">九龍</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="新界">新界</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="資料待更新">資料待更新</button></div><div class="project-grid" id="project-grid">${hubProjects.map(projectCardMarkup).join('')}</div><p class="filter-empty" id="filter-empty" hidden>暫時沒有符合條件的項目，歡迎直接 WhatsApp 查詢。</p></div></section><section class="section hub-faq" aria-labelledby="hub-faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">How to use this directory</p><h2 class="section-title" id="hub-faq-title">睇新盤之前，<br><em>先知道點樣篩。</em></h2></div><div class="faq-list">${faqMarkup([{ question: 'Property Hero 的項目資料是官方資料嗎？', answer: 'Property Hero 是非發展商官方的整理頁，會把公開項目資料、物業編號及圖片用途分開標示；正式決定前請參閱最新售樓說明書及官方公布。' }, { question: '為甚麼有些卡片使用參考圖？', answer: '當未有足夠可核實的項目實景或官方圖片時，卡片會使用公開圖片或氛圍參考圖，並在 alt text 及畫面標示，避免把 generic 圖片誤當成項目實景。' }, { question: '可以按地區查詢嗎？', answer: '可以。先用地區篩選，再開啟已完成的項目頁；如果項目仍待更新，亦可直接 WhatsApp 提供你想查詢的項目名稱。' }])}</div></div></section><section class="section hub-contact" id="contact"><div class="section-inner hub-contact-inner"><div><p class="section-kicker">Need a shortlist?</p><h2 class="section-title">講你想住邊區，<br><em>我哋幫你由地段開始篩。</em></h2></div><a class="button button-primary" href="${whatsappLink('你好! 我想按地區了解香港一手新盤，請協助推薦。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 <span class="button-arrow">↗</span></a></div></section></main>${footerMarkup()}`;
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
    cards.forEach((card) => { const show = value === 'all' || card.dataset.district === value; card.hidden = !show; if (show) visible += 1; });
    if (empty) empty.hidden = visible !== 0;
  }));
}

function setupPage() {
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
  setupReserveForm();
  setupFilters();
}

const pathname = window.location.pathname.replace(/\/$/, '') || '/';
if (pathname === '/la-mirabelle') renderDetail();
else if (pathname === '/mount-grand') renderMountGrand();
else if (pathname === '/' || pathname === '/projects') renderHub();
else renderNotFound();
