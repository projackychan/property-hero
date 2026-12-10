import { imageVariants } from './image-variant-manifest.js';
import { assets, assetMeta, relatedProjectPaths, laMirabelleFaqs, mountGrandFaqs, hubProjects, projectMedia, projectFaqs, task4PageContent } from './data/project-data.js';
import { advancedProjectSectionsMarkup, realEstateAgentSchema, salesEventSchema, setupAdvancedProjectTools } from './advanced-a-ui.js';

function escapeImageAttribute(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function responsiveSrcset(src, format) {
  const entry = imageVariants[src];
  const widths = entry?.[format] ?? [];
  if (!widths.length) return '';
  const imagePath = src.slice('/assets/'.length).replace(/\.[^.]+$/, '');
  return widths.map((width) => `/assets/optimized/${imagePath}/${width}.${format} ${width}w`).join(', ');
}

function responsiveImageMarkup(src, alt, options = {}) {
  const entry = imageVariants[src];
  const safeSrc = escapeImageAttribute(src);
  const safeAlt = escapeImageAttribute(alt);
  const loading = options.loading ?? (options.fetchpriority === 'high' ? 'eager' : 'lazy');
  const sizes = options.sizes ?? '100vw';
  const imageClass = options.imageClass ? ` class="${escapeImageAttribute(options.imageClass)}"` : '';
  const style = options.style ? ` style="${escapeImageAttribute(options.style)}"` : '';
  const fetchpriority = options.fetchpriority ? ` fetchpriority="${escapeImageAttribute(options.fetchpriority)}"` : '';
  const dimensions = entry ? ` width="${entry.width}" height="${entry.height}"` : '';
  const imageTag = `<img src="${safeSrc}" alt="${safeAlt}"${dimensions} loading="${escapeImageAttribute(loading)}" decoding="async"${fetchpriority}${imageClass}${style} />`;
  if (!entry) return imageTag;

  const avifSrcset = responsiveSrcset(src, 'avif');
  const webpSrcset = responsiveSrcset(src, 'webp');
  if (!avifSrcset && !webpSrcset) return imageTag;
  const safeSizes = escapeImageAttribute(sizes);
  const sources = `${avifSrcset ? `<source type="image/avif" srcset="${avifSrcset}" sizes="${safeSizes}" />` : ''}${webpSrcset ? `<source type="image/webp" srcset="${webpSrcset}" sizes="${safeSizes}" />` : ''}`;
  const pictureClass = options.pictureClass ? ` ${escapeImageAttribute(options.pictureClass)}` : '';
  return `<picture class="responsive-picture${pictureClass}">${sources}${imageTag}</picture>`;
}

import './styles.css';

const SITE_ORIGIN = 'https://property-showflat.com';
const whatsappNumber = '85253241737';
const whatsappDefault = '【來源：Property Hero｜項目：海瑅灣 I】我想查詢呢個項目嘅資料。';
const generalInquiryText = '【來源：Property Hero｜項目：一般新盤查詢】我想了解目前有咩合適嘅新盤項目，麻煩你幫我介紹一下，謝謝。';
const servicePromise = '24 小時都有專人跟進，通常 30 分鐘內回覆。';
const lastUpdated = '2026年12月8日';

// ============================================================
// Analytics 設定（留俾 AGY／Boss 之後填）
// 將 GA_MEASUREMENT_ID 改成 GA4 衡量編號（例如 'G-XXXXXXXXXX'）先會載入 gtag.js。
// 預設留空 '' = 唔載入任何外部追蹤 script，網站行為完全不變。
// trackEvent() 只會將事件推入 window.dataLayer，方便之後接 GA4／GTM。
// ============================================================
const GA_MEASUREMENT_ID = '';
window.dataLayer = window.dataLayer || [];
function trackEvent(event, params = {}) {
  window.dataLayer = window.dataLayer || [];
  const payload = { event, project: params.project || window.location.pathname, location: params.location || '', path: params.path || window.location.pathname };
  window.dataLayer.push(payload);
  if (typeof window.gtag === 'function') { window.gtag('event', event, { project: payload.project, location: payload.location, page_path: payload.path }); }
}
if (GA_MEASUREMENT_ID) {
  const gtagScript = document.createElement('script');
  gtagScript.async = true;
  gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.append(gtagScript);
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
}
document.addEventListener('click', (event) => {
  const link = event.target && event.target.closest ? event.target.closest('a[href*="wa.me"], a[href^="tel:"]') : null;
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const section = link.closest('section, header, footer, dialog');
  const locationHint = (section && (section.id || (typeof section.className === 'string' ? section.className.split(' ')[0] : ''))) || link.className || '';
  trackEvent(href.includes('wa.me') ? 'whatsapp_click' : 'phone_click', { project: window.location.pathname, location: String(locationHint), path: window.location.pathname });
});



const app = document.querySelector('#app');

const brandMark = '<img class="brand-icon" src="/assets/property-hero-brand/mark.svg" alt="" />';

function brandMarkup(subtitle = 'NEW LAUNCHES', href = '/') {
  return `<a class="brand" href="${href}">${brandMark}<span class="brand-copy"><strong>PROPERTY HERO</strong><small>${subtitle}</small></span></a>`;
}

function attributedWhatsAppText(text) {
  const message = String(text ?? '').trim();
  const projectLabel = (name) => {
    const project = hubProjects.find((item) => item.name === name || item.english === name || `${item.name} ${item.english}` === name);
    return project ? `${project.name} ${project.english}`.trim() : name;
  };
  const existingTag = message.match(/^【來源：Property Hero｜項目：([^】]+)】([\s\S]*)$/u);
  if (existingTag) return `【來源：Property Hero｜項目：${projectLabel(existingTag[1])}】${existingTag[2]}`;
  const embeddedProject = message.match(/【([^】]+)】/u)?.[1];
  const routeProject = hubProjects.find((project) => project.slug === window.location.pathname)?.name;
  const projectName = projectLabel(embeddedProject || routeProject || '一般新盤查詢');
  return `【來源：Property Hero｜項目：${projectName}】${message || '我想查詢呢個項目嘅資料。'}`;
}

function whatsappLink(text) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(attributedWhatsAppText(text))}`;
}

function whatsappIconMarkup() {
  return '<svg class="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.2a9.7 9.7 0 0 0-8.3 14.7L2.4 22l5.3-1.4A9.8 9.8 0 1 0 12 2.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.1 7.6c-.2-.5-.5-.5-.8-.5h-.7c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6s1.1 3 1.2 3.2c.2.2 2.1 3.3 5.1 4.5 2.5 1 3 .8 3.6.7.5-.1 1.8-.7 2-1.4.2-.7.2-1.3.1-1.4-.1-.1-.3-.2-.7-.4l-2-.9c-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.6-.9-2.1Z" fill="currentColor" transform="translate(3.2 0) scale(.82)"/></svg>';
}

function setTag(selector, content, attribute = 'content') {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, content);
}

function setMeta({ title, description, keywords, canonical = null, image = assets.exterior, type = 'website', robots = 'index,follow' }) {
  document.title = title;
  setTag('meta[name="description"]', description);
  setTag('meta[name="keywords"]', keywords);
  setTag('meta[name="robots"]', robots);
  setTag('meta[property="og:title"]', title);
  setTag('meta[property="og:description"]', description);
  if (canonical) {
    setTag('meta[property="og:url"]', `${SITE_ORIGIN}${canonical}`);
    let twitterUrl = document.querySelector('meta[name="twitter:url"]');
    if (!twitterUrl) {
      twitterUrl = document.createElement('meta');
      twitterUrl.name = 'twitter:url';
      document.head.appendChild(twitterUrl);
    }
    twitterUrl.setAttribute('content', `${SITE_ORIGIN}${canonical}`);
  } else {
    document.querySelector('meta[property="og:url"]')?.remove();
    document.querySelector('meta[name="twitter:url"]')?.remove();
  }
  setTag('meta[property="og:type"]', type);
  setTag('meta[property="og:image"]', `${SITE_ORIGIN}${image}`);
  setTag('meta[name="twitter:title"]', title);
  setTag('meta[name="twitter:description"]', description);
  setTag('meta[name="twitter:image"]', `${SITE_ORIGIN}${image}`);
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonical && canonicalLink) canonicalLink.setAttribute('href', `${SITE_ORIGIN}${canonical}`);
  else canonicalLink?.remove();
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

function faqCtaMarkup(waText) {
  return `<aside class="faq-whatsapp-cta" aria-label="WhatsApp 樓盤查詢">
    <div><h3>想了解可售單位或最新銷售安排？</h3><p>直接 WhatsApp 聯絡專人，按你的樓盤查詢跟進最新資料。</p></div>
    <a class="button button-dark whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢最新安排</span><span aria-hidden="true">↗</span></a>
  </aside>`;
}


function breadcrumbMarkup(projectName) {
  return `<nav class="detail-breadcrumbs" aria-label="麵包屑導航"><ol><li><a href="/">首頁</a></li><li><a href="/projects">項目索引</a></li><li aria-current="page">${projectName}</li></ol></nav>`;
}

function relatedProjectsMarkup(currentPath) {
  const related = (relatedProjectPaths[currentPath] || []).map((path) => hubProjects.find((project) => project.slug === path)).filter((project) => project && project.status === 'available');
  if (!related.length) return '';
  const cards = related.map((project) => `<a class="related-project-card" href="${project.slug}"><span>${project.district} · ${project.location}</span><strong>${project.name} <small>${project.english}</small></strong><span class="related-project-link">查看項目資料 <span aria-hidden="true">↗</span></span></a>`).join('');
  return `<section class="section related-projects-section" aria-labelledby="related-projects-title"><div class="section-inner"><p class="section-kicker">KEEP EXPLORING</p><h2 class="section-title" id="related-projects-title">延伸瀏覽其他項目</h2><p class="related-projects-intro">如你正比較戶型與生活圈，可繼續瀏覽以下項目資料。</p><div class="related-project-grid">${cards}</div></div></section>`;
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



function commonPageGraph({ name, description, url, image, breadcrumb, extra = [] }) {
  return [
    commonOrganization,
    { '@type': 'WebSite', '@id': `${SITE_ORIGIN}/#website`, name: 'Property Hero｜香港一手新盤', url: SITE_ORIGIN, publisher: { '@id': `${SITE_ORIGIN}/#organization` }, inLanguage: 'zh-Hant' },
    { '@type': 'WebPage', '@id': `${url}#webpage`, name, description, url, image: `${SITE_ORIGIN}${image}`, isPartOf: { '@id': `${SITE_ORIGIN}/#website` }, inLanguage: 'zh-Hant', dateModified: '2026-12-10' },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumb.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: `${SITE_ORIGIN}${item.path}` }))
    },
    ...extra.filter(Boolean)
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
    ? `<a class="whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span><span aria-hidden="true">↗</span></a>`
    : `<a class="whatsapp-cta" href="${whatsappLink(generalInquiryText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢合適項目</span><span aria-hidden="true">↗</span></a>`;
  const desktopCta = detail
    ? `<a class="whatsapp-float whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span><span aria-hidden="true">↗</span></a>`
    : `<button class="whatsapp-float whatsapp-cta" type="button" data-open-project-picker aria-haspopup="dialog" aria-controls="project-picker">${whatsappIconMarkup()}<span>WhatsApp 選擇項目查詢</span><span aria-hidden="true">↗</span></button>`;
  const mobileCta = detail
    ? `<a class="mobile-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer"><span class="mobile-cta-main">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span></span><small>24 小時專人跟進｜通常 30 分鐘內回覆</small></a>`
    : `<button class="mobile-cta" type="button" data-open-project-picker aria-haspopup="dialog" aria-controls="project-picker"><span class="mobile-cta-main">${whatsappIconMarkup()}<span>WhatsApp 選擇項目查詢</span></span><small>24 小時專人跟進｜通常 30 分鐘內回覆</small></button>`;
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
  setMeta({ title: '海瑅灣 I LA MIRABELLE｜康城站上蓋新盤資料', description, keywords: '海瑅灣 I,海瑅灣 I 價單,海瑅灣 I 入票,海瑅灣 I 平面圖,海瑅灣 I 開售,LA MIRABELLE', canonical: '/la-mirabelle', image: assets.officialHorizontal });
  setJsonLd(commonPageGraph({
    name: '海瑅灣 I LA MIRABELLE｜康城站上蓋新盤資料', description, url: `${SITE_ORIGIN}/la-mirabelle`, image: assets.officialHorizontal,
    breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }, { name: '海瑅灣 I', path: '/la-mirabelle' }],
    extra: [
      { '@type': 'Residence', '@id': `${SITE_ORIGIN}/la-mirabelle#residence`, name: '海瑅灣 I LA MIRABELLE', description, url: `${SITE_ORIGIN}/la-mirabelle`, image: `${SITE_ORIGIN}${assets.officialHorizontal}`, address: { '@type': 'PostalAddress', addressLocality: '將軍澳', streetAddress: '康城路 1 號', addressCountry: 'HK' } },
      realEstateAgentSchema(), salesEventSchema('/la-mirabelle', hubProjects.find((item) => item.slug === '/la-mirabelle')),
      faqSchema(laMirabelleFaqs)
    ]
  }));

  app.innerHTML = `
    <header class="site-header" data-header><div class="scroll-progress" aria-hidden="true"></div>
      <div class="nav-wrap">${brandMarkup('NEW LAUNCHES', '#top')}${navigationMarkup({ detail: true })}<a class="nav-cta whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢</span><span aria-hidden="true">↗</span></a></div>
    </header>
    <main id="top">
      ${breadcrumbMarkup('海瑅灣 I')}
      <section class="hero hero-detail" aria-labelledby="hero-title" style="--hero-shift:0px">
        <picture class="hero-media"><source media="(max-width: 800px)" type="image/avif" srcset="${responsiveSrcset(assets.officialVertical, 'avif')}" sizes="100vw" /><source media="(max-width: 800px)" type="image/webp" srcset="${responsiveSrcset(assets.officialVertical, 'webp')}" sizes="100vw" /><source media="(min-width: 801px)" type="image/avif" srcset="${responsiveSrcset(assets.officialHorizontal, 'avif')}" sizes="100vw" /><source media="(min-width: 801px)" type="image/webp" srcset="${responsiveSrcset(assets.officialHorizontal, 'webp')}" sizes="100vw" /><source media="(max-width: 800px)" srcset="${assets.officialVertical}" /><source media="(min-width: 801px)" srcset="${assets.officialHorizontal}" /><img src="${assets.officialHorizontal}" alt="海瑅灣 I 官方網站宣傳視覺，畫家想像，非實景" width="1920" height="801" fetchpriority="high" decoding="async" /></picture><div class="hero-inner"><div class="hero-copy"><p class="eyebrow">康城站上蓋 <span aria-hidden="true">·</span> 臨海住宅</p><h1 id="hero-title">海瑅灣 I<span>LA MIRABELLE</span></h1><p class="hero-description">位於將軍澳康城路 1 號，集鐵路、商場與海岸生活於一身。由一房至四房，先由已核實的公開資料了解項目，再決定是否安排參觀。</p><div class="hero-actions"><a class="button button-primary whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span><span class="button-arrow" aria-hidden="true">↗</span></a><a class="button button-ghost" href="#story">探索項目 <span class="button-arrow">↓</span></a></div><div class="hero-facts" aria-label="海瑅灣 I 項目重點資料"><div class="hero-fact"><strong>1–4 房</strong><span>公開戶型範圍</span></div><div class="hero-fact"><strong>323–1,716 呎</strong><span>實用面積約</span></div><div class="hero-fact"><strong>2 座 · 1,266 伙</strong><span>公開屋苑資料</span></div></div></div></div>${provenanceMarkup({ label: 'OFFICIAL PROMO', source: 'LA MIRABELLE I 官方網站', href: 'https://www.lamirabelle.hk/en/LM1/', note: '此 hero 為官方網站宣傳視覺／畫家想像，並非落成實景；桌面及手機版本均屬同一官方素材系統。' })}<div class="hero-scroll" aria-hidden="true">向下探索 <span>↓</span></div>
      </section>
      <section class="section trust-section" aria-label="資料提示"><div class="section-inner trust-line"><span>PROPERTY HERO / PROJECT NOTE</span><span>公開資料整理，非發展商官方網站</span><span>最新詳情以售樓說明書為準</span></div></section><p class="section-inner detail-global-image-note">圖片展示權說明：除另有明確授權標示外，頁內公開圖片展示權未確認，只限 Preview；不得視為已獲正式發布授權。</p>
      <aside class="fact-rail" aria-label="海瑅灣 I 快速資料"><div class="fact-rail-inner"><span class="fact-rail-label">QUICK FACTS</span><a href="#story">康城路 1 號</a><a href="#advantages">1–4 房</a><a href="#club">影像圖庫</a><a class="fact-rail-cta whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢</span><span aria-hidden="true">↗</span></a></div></aside>
      <section class="section story-section" id="story" aria-labelledby="story-title"><div class="section-inner story-layout"><div class="story-index">01 <span>THE SETTING</span></div><div class="story-heading reveal"><p class="section-kicker">A place to arrive</p><h2 class="section-title" id="story-title">將生活，放在<br><em>海與城市之間。</em></h2><p class="section-lead">有些地址，不只是方便。海瑅灣 I 位於將軍澳康城路 1 號，頁面以交通、生活配套及公開項目資料為主軸，讓你先讀懂地段，再安排下一步。</p><div class="story-side-note"><strong>先看清楚，再親身感受</strong>本頁不把公開參考圖當成最終實景；想了解最新示範單位及銷售安排，歡迎直接 WhatsApp 查詢。</div><a class="button button-dark" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('海瑅灣 I 康城路1號 將軍澳')}" target="_blank" rel="noreferrer">在地圖中查看位置 ↗</a><h2 class="detail-evidence-heading">交通與生活配套<br><em>逐項附上可查來源。</em></h2>${detailEvidenceMarkup(task4PageContent['/la-mirabelle'])}</div></div></section>
      <section class="section triple-section" id="advantages" aria-labelledby="advantages-title"><div class="section-inner"><p class="section-kicker reveal">Three ways to live</p><h2 class="section-title reveal" id="advantages-title">鐵路 · 商場 · 臨海<br><em>三重生活半徑，先由地段看起。</em></h2><div class="triple-grid"><article class="triple-card reveal"><span class="triple-number">01 / CONNECT</span><h3>鐵路</h3><p>項目位於康城路 1 號，公開資料及項目語境均以康城站及日出康城生活圈為核心；實際步行路線應親身核實。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">02 / CURATE</span><h3>商場</h3><p>THE LOHAS 及日出康城配套構成日常生活背景；店舖、營業時間及服務以相關營運方最新公布為準。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">03 / BREATHE</span><h3>臨海</h3><p>頁面採用將軍澳周邊公開圖片作氣氛參考，不代表海瑅灣 I 個別單位的景觀、朝向或最終交樓標準。</p><span class="card-arrow">↗</span></article></div></div></section>
      <section class="section metric-section" aria-labelledby="metric-title"><div class="section-inner metric-layout"><div class="metric-intro reveal"><div class="metric-orbit"><span>NEAR<br>EVERYTHING</span></div><p class="section-kicker">At the centre of your rhythm</p><h2 class="section-title" id="metric-title">把已知的，<br><em>整理得更清楚。</em></h2></div><div class="reveal"><div class="metric-grid" aria-label="海瑅灣 I 公開資料摘要"><div class="metric"><strong>2 座</strong><span>項目樓宇數量</span></div><div class="metric"><strong>1,266 伙</strong><span>公開單位數量</span></div><div class="metric"><strong>2027.06.30</strong><span>估計關鍵日期，以官方最新資料為準</span></div><div class="metric"><strong>康城站上蓋</strong><span>地點重點</span></div></div><p class="metric-note">資料由發展商指定網站及公開物業資料頁整理。銷售狀態及可售單位會變動，請以發展商最新公告及售樓說明書為準。</p></div></div></section>
      <section class="section image-story" aria-labelledby="life-title"><div class="section-inner image-story-layout"><div class="image-frame reveal">${responsiveImageMarkup(assets.interior, "海瑅灣 I 公開示範單位室內圖片，僅供參考", {loading: "lazy", sizes: "(max-width: 800px) 100vw, 50vw"})}<div class="image-caption"><strong>起居空間</strong><span>PRIVATE LIVING</span></div>${imageLabel('公開示範單位圖片／僅供參考')}${provenanceMarkup({ label: 'PUBLIC SHOWFLAT', source: '香港經濟日報報道', href: 'https://ps.hket.com/article/4096758/%E5%BA%B7%E5%9F%8E%E7%AB%99%E4%B8%8A%E8%93%8B%E5%A3%93%E8%BB%B8%E7%8E%8B%E8%80%85%E7%99%BB%E5%A0%B4%20%E6%B5%B7%E7%91%85%E7%81%A3%20LA%20MIRABELLE%20%E8%87%A8%E6%B5%B7%E5%9C%B0%E6%A8%99%E7%9B%B4%E6%93%8A%E6%AE%BF%E5%A0%82%E7%B4%9A%E6%9C%83%E6%89%80%E5%8F%8A%E7%A4%BA%E7%AF%84%E5%96%AE%E4%BD%8D', note: '公開報道中的示範單位影像，只作空間氣氛參考，不代表最終交樓標準。' })}</div><div class="image-story-copy reveal"><p class="section-kicker">A quieter horizon</p><h2 class="section-title" id="life-title">每次回家，<br><em>都多一點餘裕。</em></h2><p>室內圖片只用來傳達空間氣氛，不代表海瑅灣 I 最終交樓標準。想比較戶型、面積或官方示範單位，歡迎留下你的要求。</p><a class="link-arrow" href="#reserve">索取最新資料 <span>↗</span></a></div></div></section>
      <section class="section neighbourhood-section" aria-labelledby="neighbourhood-title"><div class="section-inner"><div class="section-heading-row"><div><p class="section-kicker">Neighbourhood references</p><h2 class="section-title" id="neighbourhood-title">周邊景觀，<br><em>用參考圖先建立想像。</em></h2></div><p class="section-lead">以下為將軍澳及臨海住宅語境的公開圖片，只作地段氛圍參考，並非海瑅灣 I 的官方效果圖或保證景觀。</p></div><div class="reference-grid"><figure class="reference-card reference-card-wide reveal">${responsiveImageMarkup(assets.tkoNight, "將軍澳海濱住宅夜景公開圖片，僅供參考，並非海瑅灣 I 實景", {loading: "lazy", sizes: "(max-width: 440px) 100vw, (max-width: 800px) 50vw, 33vw"})}<figcaption><span>TSEUNG KWAN O / 01</span><strong>海濱與城市燈火</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: 'Canon Asia 公開圖片', href: 'https://snapshot.canon-asia.com/article/eng/hong-kong-at-night', note: '將軍澳／香港臨海城市氛圍參考圖，不代表海瑅灣 I 實景、景觀或朝向。' })}</figure><figure class="reference-card reveal">${responsiveImageMarkup(assets.tkoDay, "將軍澳住宅區日間公開圖片，僅供參考，並非海瑅灣 I 實景", {loading: "lazy", sizes: "(max-width: 440px) 100vw, (max-width: 800px) 50vw, 33vw"})}<figcaption><span>TSEUNG KWAN O / 02</span><strong>日常生活半徑</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: 'Substack 公開文章', href: 'https://hongkongphotography.substack.com/', note: '將軍澳／日出康城生活圈的公開參考圖，不代表海瑅灣 I 實景或步行路線。' })}</figure><figure class="reference-card reveal">${responsiveImageMarkup(assets.lohasAerial, "日出康城住宅及海岸鳥瞰公開圖片，僅供參考，並非海瑅灣 I 實景", {loading: "lazy", sizes: "(max-width: 440px) 100vw, (max-width: 800px) 50vw, 33vw"})}<figcaption><span>TSEUNG KWAN O / 03</span><strong>住宅與海岸線</strong>${imageLabel('公開圖片／地段氛圍參考圖')}</figcaption>${provenanceMarkup({ label: 'LOCATION REFERENCE', source: '美聯物業公開項目頁', href: 'https://www.midland.com.hk/zh-hk/new-property/', note: '日出康城／將軍澳住宅與海岸語境參考圖，不代表海瑅灣 I 實景或保證景觀。' })}</figure></div></div></section>
      <section class="section detail-gallery-section club-section" id="club" aria-labelledby="club-title"><div class="section-inner"><p class="section-kicker">PROJECT IMAGE LIBRARY</p><h2 class="section-title" id="club-title">海瑅灣 I 現場、示範單位<br><em>與會所設施圖庫。</em></h2><p class="detail-gallery-note">除明確標示 CC0 1.0 的工地照片外，其餘素材展示權未確認，只供 Preview 並標示待授權。官方宣傳視覺、示範單位與施工畫面不等同交樓外觀或標準。</p>${detailGalleryMarkup('海瑅灣 I', task4PageContent['/la-mirabelle'].gallery)}</div></section>
      <section class="section detail-plan-section" id="plans"><div class="section-inner"><p class="section-kicker">FLOOR PLAN</p><h2 class="section-title">海瑅灣 I<br><em>官方戶型圖則。</em></h2><figure class="detail-plan-preview"><a class="detail-image-open" href="/assets/projects/floorplans/la-mirabelle-2b-38a.webp" data-lightbox="/assets/projects/floorplans/la-mirabelle-2b-38a.webp" data-caption="海瑅灣 I 官方樓書物理第47頁／印刷頁44：第2座（2A）及第2座（2B）標準層圖，適用樓層含38樓">${responsiveImageMarkup("/assets/projects/floorplans/la-mirabelle-2b-38a.webp", "海瑅灣 I 官方售樓說明書第11節印刷頁44：第2座（2A）及第2座（2B）7樓至12樓、15樓至22樓、25樓至33樓、35樓至43樓及45樓至51樓平面圖，涵蓋38樓", {loading: "lazy", sizes: "(max-width: 760px) 100vw, min(100vw, 960px)"})}<span>檢視高清平面圖 ↗</span></a><figcaption>海瑅灣 I 售樓說明書第11節印刷頁44 · 第2座（2A）及第2座（2B）標準層平面圖（涵蓋38樓；38樓A室為示範單位藍本）</figcaption></figure><div class="plan-link"><p>圖則圖片為售樓書原頁；完整售樓資料請參閱發展商官方頁面。</p><a class="button button-primary" href="https://www.lamirabelle.hk/LM1/sales-info/sales-brochure/" target="_blank" rel="noreferrer">發展商官方售樓說明書 ↗</a></div></div></section>
      <section class="section detail-facility-section" id="club-info" aria-labelledby="club-info-title"><div class="section-inner"><p class="section-kicker">CLUB MIRABELLE</p><h2 class="section-title" id="club-info-title">住客會所<br><em>公布規劃約 83,000 平方呎。</em></h2><div class="detail-facility-grid"><div class="detail-facility-copy"><p>CLUB MIRABELLE 為發展項目規劃中的會所及配套空間，官方資料列出泳池、健身、休閒及親子活動等設施。項目預計關鍵日期為 2027 年 6 月 30 日；目前並非已落成會所，實際配置、開放時間及住戶使用安排以正式公布為準。</p><span>頁面會所圖片屬公開宣傳／效果視覺或模型參考，不代表現時已開放的實景。</span></div></div></div></section>
      <section class="section faq-section" aria-labelledby="faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">Clear answers first</p><h2 class="section-title" id="faq-title">關於海瑅灣 I，<br><em>先回答你最想知道的。</em></h2></div><div class="faq-content"><div class="faq-list">${faqMarkup(laMirabelleFaqs)}</div>${faqCtaMarkup(waText)}</div></div></section>
      ${advancedProjectSectionsMarkup('/la-mirabelle', hubProjects.find((item) => item.slug === '/la-mirabelle'), whatsappLink, whatsappIconMarkup, hubProjects.filter((item) => item.district === '新界' && item.slug !== '/la-mirabelle' && item.status === 'available'))}
      ${relatedProjectsMarkup('/la-mirabelle')}
      <section class="section reserve-section" id="reserve" aria-labelledby="reserve-title"><div class="section-inner reserve-layout"><div class="reserve-copy reveal"><p class="section-kicker">Your next step</p><h2 class="section-title" id="reserve-title">想親身了解海瑅灣 I？<br><em>由一次查詢開始。</em></h2><p>歡迎直接查詢參觀安排，24 小時都有專人跟進，通常 30 分鐘內回覆。</p><a class="button button-dark reserve-primary-cta whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span><span class="button-arrow" aria-hidden="true">↗</span></a><div class="reserve-contact"><small>所有項目查詢均透過 WhatsApp 跟進</small><a class="whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢最新安排</span><span aria-hidden="true">↗</span></a></div></div><form class="reserve-form reveal" id="reserve-form" data-wa-text="${waText}"><div class="reserve-form-header"><h3>補充你的查詢</h3><span>可選路徑</span></div><p class="form-intro">以下表格只作輔助查詢；如不想填寫資料，可直接使用左側的「查詢及預約參觀」。</p><div class="form-grid"><div class="form-field"><label for="name">稱呼 *</label><input id="name" name="name" type="text" autocomplete="name" placeholder="例如：陳先生" required /></div><div class="form-field"><label for="phone">聯絡電話 *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="例如：5324 1737" required /></div><div class="form-field"><label for="unit">有興趣戶型</label><select id="unit" name="unit"><option value="未決定">尚未決定</option><option value="一房">一房</option><option value="兩房">兩房</option><option value="三房">三房</option><option value="四房">四房</option></select></div><div class="form-field"><label for="visit">期望參觀時間</label><select id="visit" name="visit"><option value="未決定">尚未決定</option><option value="平日白天">平日白天</option><option value="平日晚上">平日晚上</option><option value="週末">週末</option></select></div><div class="form-field full"><label for="message">想了解的內容</label><input id="message" name="message" type="text" placeholder="例如：想先了解兩房戶型及最新安排" /></div></div><div class="form-actions"><button class="button button-dark whatsapp-cta" type="submit">${whatsappIconMarkup()}<span>用 WhatsApp 傳送補充資料</span><span class="button-arrow" aria-hidden="true">↗</span></button><span class="form-note">只在你選擇使用此輔助表格時，才需要填寫稱呼及電話。</span></div><div class="form-message" id="form-message" role="status" aria-live="polite"></div></form></div></section>
    </main>
    ${footerMarkup({ detail: true, waText })}
    ${detailLightboxMarkup('LA MIRABELLE')}
  `;
  setupPage();
}

function renderMountGrand() {
  const waText = '【來源：Property Hero｜項目：明翹峯】我想查詢呢個項目嘅資料。';
  const description = '明翹峯 MOUNT GRAND 位於北角堡壘街及建華街，公開資料顯示約 46 伙，標準戶型以兩房為主；了解項目資料及最新查詢安排。';
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('明翹峯 北角 堡壘街66號 建華街57號')}`;
  setMeta({ title: '明翹峯 MOUNT GRAND｜北角一手新盤資料', description, keywords: '明翹峯,明翹峯價單,明翹峯入票,明翹峯平面圖,明翹峯開售,MOUNT GRAND', canonical: '/mount-grand', image: assets.mountGrand });
  setJsonLd(commonPageGraph({ name: '明翹峯 MOUNT GRAND｜北角一手新盤資料', description, url: `${SITE_ORIGIN}/mount-grand`, image: assets.mountGrand, breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }, { name: '明翹峯', path: '/mount-grand' }], extra: [{ '@type': 'Residence', '@id': `${SITE_ORIGIN}/mount-grand#residence`, name: '明翹峯 MOUNT GRAND', description, url: `${SITE_ORIGIN}/mount-grand`, image: `${SITE_ORIGIN}${assets.mountGrand}`, address: { '@type': 'PostalAddress', addressLocality: '北角', streetAddress: '堡壘街 66 號與建華街 57 號', addressCountry: 'HK' } }, realEstateAgentSchema(), salesEventSchema('/mount-grand', hubProjects.find((item) => item.slug === '/mount-grand')), faqSchema(mountGrandFaqs)] }));
  app.innerHTML = `
    <header class="site-header" data-header><div class="nav-wrap">${brandMarkup('NEW LAUNCHES', '/')}<nav class="main-nav" aria-label="主要導航"><a href="/projects">項目索引</a><a href="#story">項目</a><a href="#facts">資料</a><a href="#reserve">預約</a></nav><a class="nav-cta whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢</span><span aria-hidden="true">↗</span></a></div></header>
    <main id="top">${breadcrumbMarkup('明翹峯')}<section class="hero hero-detail" aria-labelledby="hero-title" style="--hero-shift:0px">${responsiveImageMarkup(assets.mountGrand, "明翹峯 MOUNT GRAND 公開項目圖片，僅供參考", {loading: 'eager', fetchpriority: 'high', sizes: '100vw', pictureClass: 'hero-media'})}<span class="detail-hero-license">圖片展示權未確認 · 僅供 Preview</span><div class="hero-inner"><div class="hero-copy"><p class="eyebrow">港島 · 北角 · 一手新盤</p><h1 id="hero-title">明翹峯<span>MOUNT GRAND</span></h1><p class="hero-description">以北角為生活座標，明翹峯提供約 46 伙住宅，標準戶型以兩房為主；本頁先整理已核實公開資料，再協助你索取最新安排。</p><div class="hero-actions"><a class="button button-primary whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span><span class="button-arrow" aria-hidden="true">↗</span></a><a class="button button-ghost" href="#story">了解項目 <span class="button-arrow">↓</span></a></div><div class="hero-facts"><div class="hero-fact"><strong>46 伙</strong><span>公開單位資料</span></div><div class="hero-fact"><strong>兩房為主</strong><span>戶型重點</span></div><div class="hero-fact"><strong>383–388 呎</strong><span>實用面積約</span></div></div></div></div><div class="hero-scroll" aria-hidden="true">向下探索 <span>↓</span></div></section>
      <section class="section story-section" id="story" aria-labelledby="story-title"><div class="section-inner story-layout"><div class="story-index">01 <span>THE ADDRESS</span></div><div class="story-heading reveal"><p class="section-kicker">North Point, Hong Kong Island</p><h2 class="section-title" id="story-title">城市熟悉感，<br><em>由北角重新定義。</em></h2><p class="section-lead">明翹峯位於北角堡壘街 66 號與建華街 57 號，屬臨時門牌；正式門牌以落成資料為準。由地址、戶型到最新安排，Property Hero 為你整理已核實的公開資料，方便你先了解，再決定下一步。</p><a class="button button-dark" href="${mapUrl}" target="_blank" rel="noreferrer">在地圖中查看位置 ↗</a><h2 class="detail-evidence-heading">交通與生活配套<br><em>逐項附上可查來源。</em></h2>${detailEvidenceMarkup(task4PageContent['/mount-grand'])}<div class="story-side-note"><strong>住客會所：不設</strong>官方售樓書將住客會所及相關住戶康樂設施列為不適用。</div></div></div></section>
      <section class="section triple-section" id="facts" aria-labelledby="facts-title"><div class="section-inner"><p class="section-kicker reveal">Verified highlights</p><h2 class="section-title reveal" id="facts-title">先看清楚資料，<br><em>再安排你的下一步。</em></h2><div class="triple-grid"><article class="triple-card reveal"><span class="triple-number">01 / SCALE</span><h3>46 伙</h3><p>公開資料顯示項目設 1 座，合共 46 伙；包括 44 伙兩房單位及 2 伙天台特色戶。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">02 / LAYOUT</span><h3>兩房</h3><p>標準戶型以兩房為主，公開資料顯示實用面積約 383–388 平方呎。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">03 / ADDRESS</span><h3>北角</h3><p>地址為堡壘街 66 號與建華街 57 號；門牌屬臨時街號，完成時以官方資料為準。</p><span class="card-arrow">↗</span></article></div></div></section>
      <section class="section metric-section" aria-labelledby="metric-title"><div class="section-inner metric-layout"><div class="metric-intro reveal"><div class="metric-orbit"><span>MOUNT<br>GRAND</span></div><p class="section-kicker">Key facts</p><h2 class="section-title" id="metric-title">把已知的，<br><em>整理得更清楚。</em></h2></div><div class="reveal"><div class="metric-grid"><div class="metric"><strong>1 座</strong><span>項目座數</span></div><div class="metric"><strong>約 3.5 米</strong><span>最高層高公開資料</span></div><div class="metric"><strong>2027.06.30</strong><span>預計關鍵日期，以最新官方資料為準</span></div><div class="metric"><strong>一梯兩伙</strong><span>標準樓層配置</span></div></div><p class="metric-note">本頁資料來自發展商指定資料及公開物業資料頁；日期、設計、規格及銷售安排可能變更。</p></div></div></section>
      <section class="section image-story" aria-labelledby="image-title"><div class="section-inner image-story-layout"><div class="image-frame reveal">${responsiveImageMarkup(assets.mountGrand, "明翹峯 MOUNT GRAND 公開項目圖片，僅供參考", {loading: "lazy", sizes: "100vw"})}<span class="detail-image-rights-overlay">圖片展示權未確認 · 僅供 Preview</span><div class="image-caption"><strong>公開圖片 · 僅供參考</strong><span>MOUNT GRAND / REFERENCE</span></div>${imageLabel()}</div><div class="image-story-copy reveal"><p class="section-kicker">A closer look</p><h2 class="section-title" id="image-title">實景資料未齊，<br><em>先保留查詢空間。</em></h2><p>目前頁面採用公開圖片作視覺參考，並不代表最終外觀、景觀或交樓標準。如你想看官方效果圖、示範單位或最新現場相片，歡迎直接 WhatsApp 查詢。</p><a class="link-arrow" href="#reserve">索取最新資料 <span>↗</span></a></div></div></section>
      <section class="section detail-gallery-section" id="gallery"><div class="section-inner"><p class="section-kicker">PROJECT IMAGE LIBRARY</p><h2 class="section-title">明翹峯現場、示範單位<br><em>與會所設施圖庫。</em></h2><p class="detail-gallery-note">目前各圖片均未核實 Property Hero 網站展示權，只限 Preview 並標示待授權；保留原有水印。售樓模型、效果圖與示範單位不等同落成實景或交樓標準。</p>${detailGalleryMarkup('明翹峯 MOUNT GRAND', task4PageContent['/mount-grand'].gallery)}</div></section>
      <section class="section detail-plan-section" id="plans"><div class="section-inner"><p class="section-kicker">OFFICIAL FLOOR PLAN</p><h2 class="section-title">明翹峯<br><em>標準住宅樓層圖。</em></h2><div class="detail-plan">${detailPlanMarkup({ phase: '明翹峯單一項目', plans: [{ src: '/assets/projects/floorplans/mount-grand-standard-floor-p22.webp', caption: '明翹峯官方售樓書 PDF 物理第22頁／印刷頁20 · 單幢住宅標準層（A、B室），適用2–3、5–12、15–23及25–28樓' }] }, '明翹峯 MOUNT GRAND')}</div><div class="detail-documents-card"><div><p class="section-kicker">OFFICIAL DOCUMENT</p><h3>明翹峯官方售樓說明書</h3><p>標準樓層圖及特色戶資料以發展商最新文件為準。</p></div><a class="button button-dark" href="https://www.mountgrand.com.hk/gm_cms/uploads/66FortStreet20261118Whole.pdf" target="_blank" rel="noreferrer">開啟官方售樓說明書 ↗</a></div></div></section>
      <section class="section detail-facility-section" id="facilities"><div class="section-inner"><p class="section-kicker">CLUB & AMENITIES</p><h2 class="section-title">住客會所<br><em>官方資料列為不設。</em></h2><div class="detail-facility-grid"><div class="detail-facility-copy"><p>官方售樓說明書將住客會所、住戶康樂設施及住戶公用花園／遊樂地方列作不適用。本頁不以區內配套或其他項目圖片代替本盤設施。</p><span>北角街市、Harbour North 等屬北角區內配套，來源及說明見位置卡；並非項目自有設施。</span></div></div></div></section>
      <section class="section faq-section" aria-labelledby="faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">Clear answers first</p><h2 class="section-title" id="faq-title">關於明翹峯，<br><em>先回答你最想知道的。</em></h2></div><div class="faq-content"><div class="faq-list">${faqMarkup(mountGrandFaqs)}</div>${faqCtaMarkup(waText)}</div></div></section>
      ${advancedProjectSectionsMarkup('/mount-grand', hubProjects.find((item) => item.slug === '/mount-grand'), whatsappLink, whatsappIconMarkup, hubProjects.filter((item) => item.district === '港島' && item.slug !== '/mount-grand' && item.status === 'available'))}
      ${relatedProjectsMarkup('/mount-grand')}
      <section class="section reserve-section" id="reserve" aria-labelledby="reserve-title"><div class="section-inner reserve-layout"><div class="reserve-copy reveal"><p class="section-kicker">Your next step</p><h2 class="section-title" id="reserve-title">想親身了解明翹峯？<br><em>由一次查詢開始。</em></h2><p>歡迎直接查詢參觀安排，24 小時都有專人跟進，通常 30 分鐘內回覆。</p><a class="button button-dark reserve-primary-cta whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span><span class="button-arrow" aria-hidden="true">↗</span></a><div class="reserve-contact"><small>所有項目查詢均透過 WhatsApp 跟進</small><a class="whatsapp-cta" href="${whatsappLink(waText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢最新安排</span><span aria-hidden="true">↗</span></a></div></div><form class="reserve-form reveal" id="reserve-form" data-wa-text="${waText}"><div class="reserve-form-header"><h3>補充你的查詢</h3><span>可選路徑</span></div><p class="form-intro">以下表格只作輔助查詢；如不想填寫資料，可直接使用左側的「查詢及預約參觀」。</p><div class="form-grid"><div class="form-field"><label for="name">稱呼 *</label><input id="name" name="name" type="text" autocomplete="name" placeholder="例如：陳先生" required /></div><div class="form-field"><label for="phone">聯絡電話 *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="例如：9XXX XXXX" required /></div><div class="form-field"><label for="unit">有興趣戶型</label><select id="unit" name="unit"><option value="兩房">兩房</option><option value="天台特色戶">天台特色戶</option><option value="未決定">尚未決定</option></select></div><div class="form-field"><label for="visit">期望安排</label><select id="visit" name="visit"><option value="了解最新資料">先了解最新資料</option><option value="預約參觀">預約參觀</option><option value="未決定">尚未決定</option></select></div><div class="form-field full"><label for="message">想了解的內容</label><input id="message" name="message" type="text" placeholder="例如：想了解兩房戶型及最新安排" /></div></div><div class="form-actions"><button class="button button-dark whatsapp-cta" type="submit">${whatsappIconMarkup()}<span>用 WhatsApp 傳送補充資料</span><span class="button-arrow" aria-hidden="true">↗</span></button><span class="form-note">只在你選擇使用此輔助表格時，才需要填寫稱呼及電話。</span></div><div class="form-message" id="form-message" role="status" aria-live="polite"></div></form></div></section>
    </main>${footerMarkup({ detail: true, waText })}${detailLightboxMarkup('MOUNT GRAND')}`;
  setupPage();
}





function sourceLinksMarkup(sources = []) {
  return sources.map((source) => `<a href="${source.url}" target="_blank" rel="noreferrer">${source.label} ↗</a>`).join('');
}

function detailEvidenceMarkup(content) {
  return `<div class="detail-evidence-grid">${[...(content.transport || []), ...(content.amenities || [])].map((item) => `<article class="detail-evidence-card"><h3>${item.title}</h3><p>${item.text}</p><div class="detail-evidence-links" aria-label="${item.title}來源">${sourceLinksMarkup(item.sources)}</div></article>`).join('')}</div>`;
}

function detailGalleryMarkup(title, gallery = []) {
  const categories = ['建築／現場', '示範單位', '會所／設施'];
  return `<div class="detail-gallery-categories">${categories.map((category) => {
    const item = gallery.find((entry) => entry.category === category);
    if (!item || !item.src) return `<section class="detail-gallery-category"><h3>${category}</h3><div class="detail-gallery-placeholder"><strong>相片待補</strong><p>${item?.caption || '目前沒有已核實可展示的相關圖片。'}</p></div></section>`;
    const pending = item.license !== 'CC0 1.0';
    const rights = pending ? '展示權待授權 · 僅供 Preview' : 'Wikimedia Commons CC0 1.0 · 公共領域';
    return `<section class="detail-gallery-category"><h3>${category}</h3><figure class="detail-gallery-card"><a class="detail-image-open" href="${item.src}" data-lightbox="${item.src}" data-caption="${item.caption}">${responsiveImageMarkup(item.src, item.alt, { loading: 'lazy', sizes: '(max-width: 760px) 100vw, 33vw' })}<span>按此放大 ↗</span></a><figcaption>${item.caption}</figcaption><p class="detail-image-rights">${rights}</p></figure></section>`;
  }).join('')}</div>`;
}

function detailPlanMarkup(media, title) {
  const planList = (media.plans && media.plans.length) ? media.plans : (media.plan ? [{ src: media.plan, caption: media.planCaption }] : null);
  if (!planList) return `<div class="plan-link"><p>官方樓書內含本期住宅圖則；為避免把其他期數圖則混入，請開啟官方文件核對座數及戶型。</p><a class="button button-dark" href="${media.planLink}" target="_blank" rel="noreferrer">${media.planText || '開啟官方住宅圖則 PDF'} ↗</a></div>`;
  return planList.map((item) => `<figure class="detail-plan-preview"><a class="detail-image-open" href="${item.src}" data-lightbox="${item.src}" data-caption="${item.caption || title + '住宅平面圖'}">${responsiveImageMarkup(item.src, item.caption || title + '住宅平面圖', { loading: 'lazy', sizes: '(max-width: 760px) 100vw, min(100vw, 960px)' })}<span>按此放大平面圖 ↗</span></a><figcaption>${item.caption || media.phase + '住宅平面圖'}</figcaption><p class="detail-image-rights">圖則展示權仍須另行確認；本頁只供 Preview。</p></figure>`).join('');
}

function detailLightboxMarkup(title) {
  return `<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="${title}圖片及平面圖放大檢視" aria-hidden="true"><div class="lightbox-content"><button class="lightbox-close" id="lightbox-close" type="button" aria-label="關閉圖片">×</button><div class="lightbox-toolbar" role="group" aria-label="圖片縮放及平移控制"><div class="lightbox-zoom-controls" role="group" aria-label="縮放"><button id="lightbox-zoom-out" type="button" aria-label="縮小圖片" title="縮小圖片">−</button><output id="lightbox-zoom-level" aria-live="polite" aria-atomic="true">100%</output><button id="lightbox-zoom-in" type="button" aria-label="放大圖片" title="放大圖片">＋</button><button id="lightbox-zoom-reset" type="button" aria-label="重設縮放至適合視窗" title="重設縮放">重設</button></div><div class="lightbox-pan-controls" role="group" aria-label="平移圖片"><button type="button" data-pan="0,-1" aria-label="向上移動圖片" title="向上移動">↑</button><button type="button" data-pan="-1,0" aria-label="向左移動圖片" title="向左移動">←</button><button type="button" data-pan="0,1" aria-label="向下移動圖片" title="向下移動">↓</button><button type="button" data-pan="1,0" aria-label="向右移動圖片" title="向右移動">→</button></div></div><button class="lightbox-prev" id="lightbox-prev" type="button" aria-label="上一張圖片">‹</button><button class="lightbox-next" id="lightbox-next" type="button" aria-label="下一張圖片">›</button><div class="lightbox-viewport" id="lightbox-viewport" role="region" tabindex="0" aria-label="圖片檢視區；放大後可用方向鍵平移，按加號或減號縮放，按 0 重設"><img id="lightbox-image" alt="正在檢視的項目圖片或平面圖" draggable="false" /></div><div class="lightbox-caption" id="lightbox-caption-region"><span id="lightbox-caption"></span><span>${title}</span></div></div></div>`;
}

function renderProjectDetail(path) {
  const project = hubProjects.find((item) => item.slug === path);
  const media = projectMedia[path];
  const content = task4PageContent[path];
  if (!project || !media || !content) { renderNotFound(); return; }
  const wa = projectMessage(project);
  const title = `${media.title}｜香港一手新盤資料`;
  const description = `${media.title}位於${media.address}；了解已核實項目位置、交通、生活配套、現場相片、示範單位及平面圖。`;
  const seoProjectName = `${project.name} ${project.english}`.trim();
  const keywords = `${seoProjectName},${seoProjectName}價單,${seoProjectName}入票,${seoProjectName}平面圖,${seoProjectName}開售`;
  setMeta({ title, description, keywords, canonical: path, image: media.building });
  setJsonLd(commonPageGraph({ name: title, description, url: `${SITE_ORIGIN}${path}`, image: media.building, breadcrumb: [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }, { name: media.title, path }], extra: [{ '@type': 'Residence', name: media.title, description, url: `${SITE_ORIGIN}${path}`, image: `${SITE_ORIGIN}${media.building}`, address: { '@type': 'PostalAddress', addressLocality: project.location, streetAddress: media.address, addressCountry: 'HK' } }, realEstateAgentSchema(), salesEventSchema(path, project), faqSchema(projectFaqs[path])] }));
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(media.mapQuery)}`;
  app.innerHTML = `<header class="site-header hub-header" data-header><div class="nav-wrap">${brandMarkup('NEW LAUNCHES', '/')}<nav class="main-nav" aria-label="主要導航"><a href="/projects">項目索引</a><a href="#location">項目位置</a><a href="#gallery">圖庫</a><a href="#plans">平面圖</a><a href="#facilities">會所及設施</a><a href="#answers">常見問題</a></nav><a class="nav-cta whatsapp-cta" href="${whatsappLink(wa)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢</span><span aria-hidden="true">↗</span></a></div></header><main class="hub-main project-detail-main" id="top">${breadcrumbMarkup(media.title)}<section class="detail-project-hero">${responsiveImageMarkup(media.building, `${project.alt}；公開圖片僅供參考`, { loading: 'eager', fetchpriority: 'high', sizes: '100vw' })}<span class="detail-hero-license">圖片展示權未確認 · 僅供 Preview</span><div class="detail-hero-stamp" aria-hidden="true"><span>LOCATION</span><strong>${project.location}</strong><small>${project.district}</small></div><div class="detail-project-copy"><p class="section-kicker">${project.district} · ${project.location} · ${media.phase}</p><h1>${media.title}</h1><p>${media.facts}</p><a class="button button-primary whatsapp-cta" href="${whatsappLink(wa)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span><span aria-hidden="true">↗</span></a></div></section><section class="section detail-location-section" id="location"><div class="section-inner"><div class="detail-location-card"><div><p class="section-kicker">PROJECT LOCATION</p><h2 class="section-title">位置<br><em>${project.location}</em></h2></div><div class="detail-location-copy"><strong>${media.address}</strong><p>以上地址／門牌按現有官方項目資料整理；如屬臨時門牌，落成時以正式公布為準。</p><a class="button button-dark" href="${mapUrl}" target="_blank" rel="noreferrer">在地圖中查看位置 ↗</a></div></div><h2 class="detail-evidence-heading">交通與生活配套<br><em>逐項附上可查來源。</em></h2>${detailEvidenceMarkup(content)}</div></section><section class="section detail-gallery-section" id="gallery"><div class="section-inner"><p class="section-kicker">PROJECT IMAGE LIBRARY</p><h2 class="section-title">現場、示範單位<br><em>與設施圖庫。</em></h2><p class="detail-gallery-note">相片按類別及已知影像性質標示；未確認展示權的圖片僅限 Preview，保留原有水印。效果圖、施工照及示範單位均不代表落成外觀或交樓標準。</p>${detailGalleryMarkup(media.title, content.gallery)}</div></section><section class="section detail-plan-section" id="plans"><div class="section-inner"><p class="section-kicker">FLOOR PLAN</p><h2 class="section-title">平面圖<br><em>按期數、座數及樓層核對。</em></h2><div class="detail-plan">${detailPlanMarkup(media, media.title)}</div></div></section><section class="section detail-facility-section" id="facilities"><div class="section-inner"><p class="section-kicker">CLUB & AMENITIES</p><h2 class="section-title">${media.facilityTitle}<br><em>以售樓書及正式公布為準。</em></h2><div class="detail-facility-grid"><div class="detail-facility-copy"><p>${media.facilityText}</p><span>實際配置、完成日期及使用安排，以發展商及管理方最新公布為準；以上交通及設施來源見位置資料卡。</span></div></div></div></section><section class="section detail-documents-section" id="documents"><div class="section-inner detail-documents-card"><div><p class="section-kicker">OFFICIAL DOCUMENTS</p><h2 class="section-title">售樓資料<br><em>${media.phase}</em></h2><p>售樓說明書及圖則以發展商官方資料為準；請按本頁所列期數核對內容。</p></div><a class="button button-dark" href="${media.brochureUrl}" target="_blank" rel="noreferrer">開啟官方售樓說明書 ↗</a></div></section><section class="section faq-section" id="answers" aria-labelledby="answers-title"><div class="section-inner faq-layout"><div><p class="section-kicker">Clear answers first</p><h2 class="section-title" id="answers-title">關於${media.title}，<br><em>先回答你最想知道的。</em></h2></div><div class="faq-content"><div class="faq-list">${faqMarkup(projectFaqs[path])}</div>${faqCtaMarkup(wa)}</div></div></section><section class="section detail-booking-section" id="reserve"><div class="section-inner detail-booking-card"><div><p class="section-kicker">YOUR NEXT STEP</p><h2 class="section-title">想親身了解${media.title}？<br><em>預約參觀，由一次查詢開始。</em></h2><p>透過 WhatsApp 查詢參觀、聯絡及最新安排。</p></div><div class="detail-booking-actions"><a class="button button-primary whatsapp-cta" href="${whatsappLink(wa)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約</span><span aria-hidden="true">↗</span></a><a class="button button-dark whatsapp-cta" href="${whatsappLink(wa)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢最新安排</span></a></div></div></section>${advancedProjectSectionsMarkup(path, project, whatsappLink, whatsappIconMarkup, hubProjects.filter((item) => item.district === project.district && item.slug !== path && item.status === 'available'))}${relatedProjectsMarkup(path)}</main>${footerMarkup({ detail: true, waText: wa })}${detailLightboxMarkup(media.title)}`;
  setupPage();
}
function projectMessage(project) {
  const fullProjectName = `${project.name} ${project.english}`.trim();
  const projectName = project.status === 'available'
    ? `【${fullProjectName}】`
    : fullProjectName;
  return `你好，我想了解${projectName}，並查詢及預約參觀安排，謝謝。`;
}

function projectPickerMarkup() {
  const options = hubProjects.map((project) => {
    const status = project.status === 'available' ? '可瀏覽項目頁' : '項目摘要已整理';
    return `<label class="project-picker-option ${project.status === 'pending' ? 'is-pending' : ''}"><input type="radio" name="project-picker-choice" value="${project.number}" /><span class="project-picker-option-name">${project.name}<small>${project.english}</small></span><span class="project-picker-option-status">${status}</span></label>`;
  }).join('');
  return `<dialog class="project-picker" id="project-picker" aria-labelledby="project-picker-title" aria-describedby="project-picker-description"><div class="project-picker-panel"><div class="project-picker-heading"><div><p class="section-kicker">安排下一步</p><h2 id="project-picker-title">揀選你想了解的項目</h2></div><button class="project-picker-close" type="button" data-close-project-picker aria-label="關閉項目選擇器">×</button></div><p class="project-picker-description" id="project-picker-description">選擇樓盤後，直接查詢參觀安排。</p><fieldset class="project-picker-options"><legend class="visually-hidden">選擇一個項目</legend>${options}</fieldset><p class="project-picker-promise">${servicePromise}</p><div class="project-picker-preview" id="project-picker-preview" aria-live="polite" hidden><span>WhatsApp 訊息預覽</span><p id="project-picker-message"></p></div><div class="project-picker-actions"><button class="button button-ghost project-picker-cancel" type="button" data-close-project-picker>取消</button><a class="button button-dark project-picker-confirm whatsapp-cta" id="project-picker-confirm" aria-disabled="true" tabindex="-1" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 開啟查詢</span></a></div></div></dialog>`;
}

function projectCardMarkup(project, index) {
  const imageContent = project.image
    ? `${responsiveImageMarkup(project.image, project.alt, {loading: 'lazy', sizes: '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw', style: project.imagePosition ? `object-position:${project.imagePosition}` : ''})}`
    : `<div class="project-card-image-placeholder-content"><span>PHOTOGRAPH NEEDED</span><strong>${project.imagePlaceholderTitle}</strong><p>${project.imagePlaceholderNote}</p></div>`;
  const imageMarkup = `<div class="project-card-image ${project.image ? '' : 'project-card-image-empty'}">${imageContent}<span class="project-card-index">${project.number}</span></div>`;
  const imageLinkMarkup = project.status === 'available'
    ? `<a class="project-card-image-link" href="${project.slug}" aria-label="查看${project.name}項目詳情">${imageMarkup}</a>`
    : imageMarkup;
  const actions = project.status === 'available'
    ? `<a class="card-link" href="${project.slug}">了解項目 <span aria-hidden="true">↗</span></a><a class="card-link card-link-primary whatsapp-cta" href="${whatsappLink(projectMessage(project))}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢</span><span aria-hidden="true">↗</span></a>`
    : `<a class="card-link card-link-primary whatsapp-cta" href="${whatsappLink(projectMessage(project))}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢</span><span aria-hidden="true">↗</span></a>`;
  const body = `<div class="project-card-body"><div class="project-card-meta"><span>${project.district} · ${project.location}</span><small>${project.phase}</small></div><h3>${project.name} <em>${project.english}</em></h3><p>${project.summary}</p><div class="project-card-actions">${actions}</div></div>`;
  const searchText = `${project.name} ${project.english} ${project.location} ${project.district} ${project.phase} ${project.summary}`.toLowerCase();
  return `<article class="project-card reveal" style="--card-delay:${Math.min(index * 45, 270)}ms" data-district="${project.district}" data-status="${project.status}" data-search="${searchText}">${imageLinkMarkup}${body}</article>`;
}

function renderHub() {
  const isProjectsRoute = window.location.pathname === '/projects';
  const hubTitle = isProjectsRoute ? '香港一手新盤項目索引｜Property Hero' : '香港一手新盤一覽｜Property Hero';
  const hubPath = isProjectsRoute ? '/projects' : '/';
  const hubUrl = `${SITE_ORIGIN}${hubPath}`;
  const hubGeneralText = generalInquiryText;
  const hubMainCopy = isProjectsRoute ? '已經有心儀項目？選擇樓盤，查詢及預約參觀。' : '想親身了解邊個項目？揀選樓盤，查詢及預約參觀安排。';
  const hubGeneralLabel = isProjectsRoute ? 'WhatsApp 查詢合適項目' : 'WhatsApp 查詢項目';
  const description = isProjectsRoute
    ? '香港一手新盤項目索引，按港島、九龍及新界瀏覽項目位置、樓盤資料、分期資訊及參觀安排。'
    : 'Property Hero 整理香港一手新盤，從港島、九龍到新界按地區瀏覽項目位置、樓盤資料及參觀安排。';
  const indexImage = isProjectsRoute ? assets.officialKv : assets.exterior;
  const hubBreadcrumb = isProjectsRoute ? [{ name: '首頁', path: '/' }, { name: '項目索引', path: '/projects' }] : [{ name: '首頁', path: '/' }];
  setMeta({ title: hubTitle, description, keywords: '香港一手新盤, 新盤列表, 港島新盤, 九龍新盤, 新界新盤, 預約睇樓', canonical: hubPath, image: indexImage });
  setJsonLd(commonPageGraph({ name: hubTitle, description, url: hubUrl, image: indexImage, breadcrumb: hubBreadcrumb, extra: [{ '@type': 'CollectionPage', '@id': `${hubUrl}#collection`, name: hubTitle, description, url: hubUrl, hasPart: hubProjects.filter((project) => project.status === 'available').map((project) => ({ '@type': 'WebPage', name: `${project.name} ${project.english}`, url: `${SITE_ORIGIN}${project.slug}` })) }] }));
  app.innerHTML = `
    <header class="site-header hub-header" data-header><div class="nav-wrap">${brandMarkup('NEW LAUNCH DIRECTORY', '/')}<nav class="main-nav" aria-label="主要導航"><a class="is-active" aria-current="page" href="/projects">全港新盤</a><a href="#districts">按地區瀏覽</a><a href="#contact">聯絡</a></nav><button class="nav-cta whatsapp-cta" type="button" data-open-project-picker aria-haspopup="dialog" aria-controls="project-picker">${whatsappIconMarkup()}<span>WhatsApp 查詢</span><span aria-hidden="true">↗</span></button></div></header>
    <main class="hub-main" id="top">
      <section class="hub-hero" aria-labelledby="hub-title"><div class="section-inner hub-hero-inner"><div class="hub-copy"><p class="section-kicker">HONG KONG · NEW LAUNCH DIRECTORY</p><h1 id="hub-title">香港新盤，<br><em>由一眼看清開始。</em></h1><p>由港島、九龍到新界，按地區瀏覽一手新盤。先看項目位置、圖則與屋苑配套，再決定下一步。</p><div class="hub-actions"><button class="button button-primary whatsapp-cta" type="button" data-open-project-picker aria-haspopup="dialog" aria-controls="project-picker">${whatsappIconMarkup()}<span>WhatsApp 查詢及預約參觀</span><span class="button-arrow" aria-hidden="true">↗</span></button><a class="button button-ghost" href="#districts">瀏覽全港項目 <span class="button-arrow">↓</span></a></div><div class="hub-cta-support"><p>${hubMainCopy}</p><p>${servicePromise}</p><a class="hub-general-cta whatsapp-cta" href="${whatsappLink(hubGeneralText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>${hubGeneralLabel}</span><span aria-hidden="true">↗</span></a></div><div class="hub-proof"><span><strong>07</strong> 個項目位置</span><span><strong>07</strong> 個可直接閱讀項目頁</span><span><strong>24</strong> 小時專人跟進</span></div></div><div class="hub-orbit" aria-hidden="true"><span>PROPERTY<br>HERO<br><img src="/assets/property-hero-brand/mark.svg" alt="" /></span></div></div></section>
      <section class="trust-strip" aria-label="網站資訊"><div class="section-inner trust-inner"><span>Property Hero</span><span>一手新盤資料及參觀安排</span><span>非發展商官方網站 · 資料以最新公布為準</span><span>WhatsApp +852 5324 1737</span></div></section>
      <section class="section directory-section" id="districts" aria-labelledby="directory-title"><div class="section-inner"><div class="directory-heading"><div><p class="section-kicker">THE PROJECT INDEX</p><h2 class="section-title" id="directory-title">全港新盤<br><em>按地區瀏覽。</em></h2></div><p class="section-lead">每張卡列出所在區域、項目期數及已核實資料。多期發展合併為同一屋苑；全盤數字只在統計口徑可核實時顯示。</p></div><div class="hub-search" role="search"><label class="hub-search-label" for="project-search">搜尋項目</label><input id="project-search" class="hub-search-input" type="search" placeholder="輸入項目名稱、地區或英文名，例如：北角、油塘、ATLAS" autocomplete="off" /></div><div class="hub-filters" role="tablist" aria-label="地區篩選"><button class="hub-filter is-active" type="button" role="tab" aria-selected="true" data-filter="all">全部項目</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="港島">港島</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="九龍">九龍</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="新界">新界</button><button class="hub-filter" type="button" role="tab" aria-selected="false" data-filter="pending">詳情頁待補</button></div><div class="project-grid" id="project-grid">${hubProjects.map(projectCardMarkup).join('')}</div><p class="filter-empty" id="filter-empty" hidden>暫時沒有符合條件的項目，歡迎直接 WhatsApp 查詢。</p></div></section>
      <section class="section hub-faq" aria-labelledby="hub-faq-title"><div class="section-inner faq-layout"><div><p class="section-kicker">A CLEARER SHORTLIST</p><h2 class="section-title" id="hub-faq-title">先看清楚項目，<br><em>再安排下一步。</em></h2></div><div class="faq-content"><div class="faq-list">${faqMarkup([{ question: '多期發展如何呈現？', answer: '同一屋苑只保留一張卡。只有在官方及可靠資料口徑一致時，才會顯示合併後的全盤戶數或面積。' }, { question: '可以直接查詢最新安排嗎？', answer: '可以。選擇想了解的項目，即可透過 WhatsApp 查詢資料及預約參觀安排。' }])}</div>${faqCtaMarkup(hubGeneralText)}</div></div></section>
      <section class="section hub-contact" id="contact"><div class="section-inner hub-contact-inner"><div><p class="section-kicker">NEED A SHORTLIST?</p><h2 class="section-title">講你想住邊區，<br><em>我哋幫你由地段開始篩。</em></h2></div><a class="button button-primary whatsapp-cta" href="${whatsappLink(hubGeneralText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>${hubGeneralLabel}</span><span class="button-arrow" aria-hidden="true">↗</span></a></div></section>
    </main>${footerMarkup()}${projectPickerMarkup()}`;
  setupPage();
}
function renderNotFound() {
  setMeta({ title: '頁面未找到｜Property Hero', description: '你所尋找的頁面不存在，請返回 Property Hero 項目索引。', keywords: 'Property Hero, 香港一手新盤', canonical: null, robots: 'noindex,follow' });
  document.querySelector('#page-jsonld')?.remove();
  app.innerHTML = `<main class="not-found"><div class="not-found-mark">${brandMark}</div><p class="section-kicker">404 / PAGE NOT FOUND</p><h1>呢個頁面暫時<br><em>搵唔到。</em></h1><p>返回項目索引，重新按地區瀏覽香港一手新盤。</p><nav class="not-found-links" aria-label="404 有用連結"><a class="button button-dark" href="/projects">返回項目索引 <span class="button-arrow">↗</span></a><a class="button button-ghost" href="/">返回首頁</a><a class="button button-ghost whatsapp-cta" href="${whatsappLink(generalInquiryText)}" target="_blank" rel="noreferrer">${whatsappIconMarkup()}<span>WhatsApp 專人查詢</span><span aria-hidden="true">↗</span></a></nav></main>`;
}

function setupLightbox() {
  const lightbox = document.querySelector('#lightbox');
  const image = document.querySelector('#lightbox-image');
  const caption = document.querySelector('#lightbox-caption');
  const viewport = document.querySelector('#lightbox-viewport');
  const close = document.querySelector('#lightbox-close');
  const prev = document.querySelector('#lightbox-prev');
  const next = document.querySelector('#lightbox-next');
  const zoomOut = document.querySelector('#lightbox-zoom-out');
  const zoomIn = document.querySelector('#lightbox-zoom-in');
  const zoomReset = document.querySelector('#lightbox-zoom-reset');
  const zoomLevel = document.querySelector('#lightbox-zoom-level');
  if (!lightbox || !image || !caption || !viewport || !close || !prev || !next || !zoomOut || !zoomIn || !zoomReset || !zoomLevel) return;
  const cards = [...document.querySelectorAll('[data-lightbox]')];
  let activeIndex = 0;
  let lastTrigger = null;
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 4;
  const ZOOM_STEP = 0.25;
  const PAN_STEP = 56;
  let zoom = MIN_ZOOM;
  let offsetX = 0;
  let offsetY = 0;
  const pointers = new Map();
  let dragStart = null;
  let pinchStart = null;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const bounds = (scale = zoom) => ({
    x: Math.max(0, (image.offsetWidth * scale - viewport.clientWidth) / 2),
    y: Math.max(0, (image.offsetHeight * scale - viewport.clientHeight) / 2)
  });
  const renderZoom = () => {
    zoom = Number(zoom.toFixed(2));
    const limit = bounds();
    offsetX = clamp(offsetX, -limit.x, limit.x);
    offsetY = clamp(offsetY, -limit.y, limit.y);
    image.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${zoom})`;
    zoomLevel.value = `${Math.round(zoom * 100)}%`;
    zoomIn.disabled = zoom >= MAX_ZOOM;
    zoomOut.disabled = zoom <= MIN_ZOOM;
    viewport.classList.toggle('is-zoomed', zoom > MIN_ZOOM);
    lightbox.querySelectorAll('[data-pan]').forEach((button) => { button.disabled = zoom <= MIN_ZOOM; });
  };
  const resetZoom = () => { zoom = MIN_ZOOM; offsetX = 0; offsetY = 0; dragStart = null; pinchStart = null; renderZoom(); };
  const applyZoom = (requestedZoom, clientX, clientY) => {
    const nextZoom = clamp(requestedZoom, MIN_ZOOM, MAX_ZOOM);
    if (nextZoom === zoom) return;
    const rect = viewport.getBoundingClientRect();
    const anchorX = (clientX ?? rect.left + rect.width / 2) - rect.left - viewport.clientWidth / 2;
    const anchorY = (clientY ?? rect.top + rect.height / 2) - rect.top - viewport.clientHeight / 2;
    const imageX = (anchorX - offsetX) / zoom;
    const imageY = (anchorY - offsetY) / zoom;
    zoom = nextZoom;
    offsetX = anchorX - imageX * zoom;
    offsetY = anchorY - imageY * zoom;
    renderZoom();
  };
  const panBy = (x, y) => { offsetX += x * PAN_STEP; offsetY += y * PAN_STEP; renderZoom(); };
  const closeLightbox = () => { lightbox.classList.remove('is-open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; pointers.clear(); resetZoom(); lastTrigger?.focus(); };
  const showCard = (index) => { activeIndex = (index + cards.length) % cards.length; const card = cards[activeIndex]; lastTrigger = card; image.classList.remove('is-changing'); pointers.clear(); resetZoom(); requestAnimationFrame(() => { image.src = card.dataset.lightbox; image.alt = card.dataset.caption; caption.textContent = card.dataset.caption; image.classList.add('is-changing'); }); };
  const move = (delta) => showCard(activeIndex + delta);
  image.addEventListener('load', renderZoom);
  cards.forEach((card, index) => { const open = () => { showCard(index); lightbox.classList.add('is-open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; close.focus(); }; card.addEventListener('click', (event) => { if (event.target.closest('.provenance')) return; if (card.matches('a')) event.preventDefault(); open(); }); card.addEventListener('keydown', (event) => { if ((event.key === 'Enter' || event.key === ' ') && !event.target.closest('.provenance')) { event.preventDefault(); open(); } }); });
  close.addEventListener('click', closeLightbox);
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  zoomIn.addEventListener('click', () => applyZoom(zoom + ZOOM_STEP));
  zoomOut.addEventListener('click', () => applyZoom(zoom - ZOOM_STEP));
  zoomReset.addEventListener('click', resetZoom);
  lightbox.querySelectorAll('[data-pan]').forEach((button) => button.addEventListener('click', () => { const [x, y] = button.dataset.pan.split(',').map(Number); panBy(x, y); }));
  viewport.addEventListener('wheel', (event) => { event.preventDefault(); applyZoom(zoom * (event.deltaY < 0 ? 1.12 : 1 / 1.12), event.clientX, event.clientY); }, { passive: false });
  viewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    viewport.setPointerCapture(event.pointerId);
    if (pointers.size === 1 && zoom > MIN_ZOOM) dragStart = { id: event.pointerId, x: event.clientX, y: event.clientY, offsetX, offsetY };
    if (pointers.size === 2) {
      const [first, second] = [...pointers.values()];
      const rect = viewport.getBoundingClientRect();
      const midX = (first.x + second.x) / 2 - rect.left - viewport.clientWidth / 2;
      const midY = (first.y + second.y) / 2 - rect.top - viewport.clientHeight / 2;
      pinchStart = { distance: Math.hypot(second.x - first.x, second.y - first.y), zoom, sourceX: (midX - offsetX) / zoom, sourceY: (midY - offsetY) / zoom };
      dragStart = null;
    }
  });
  viewport.addEventListener('pointermove', (event) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.size >= 2 && pinchStart) {
      const [first, second] = [...pointers.values()];
      const rect = viewport.getBoundingClientRect();
      const midX = (first.x + second.x) / 2 - rect.left - viewport.clientWidth / 2;
      const midY = (first.y + second.y) / 2 - rect.top - viewport.clientHeight / 2;
      zoom = clamp(pinchStart.zoom * Math.hypot(second.x - first.x, second.y - first.y) / pinchStart.distance, MIN_ZOOM, MAX_ZOOM);
      offsetX = midX - pinchStart.sourceX * zoom;
      offsetY = midY - pinchStart.sourceY * zoom;
      renderZoom();
    } else if (dragStart?.id === event.pointerId) {
      offsetX = dragStart.offsetX + event.clientX - dragStart.x;
      offsetY = dragStart.offsetY + event.clientY - dragStart.y;
      renderZoom();
    }
  });
  const finishPointer = (event) => {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 1 && zoom > MIN_ZOOM) {
      const [remainingId, point] = [...pointers.entries()][0];
      dragStart = { id: remainingId, x: point.x, y: point.y, offsetX, offsetY };
    } else if (!pointers.size) dragStart = null;
  };
  viewport.addEventListener('pointerup', finishPointer);
  viewport.addEventListener('pointercancel', finishPointer);
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
  window.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') { closeLightbox(); return; }
    if (document.activeElement === viewport) {
      if (event.key === 'ArrowUp') { event.preventDefault(); panBy(0, -1); return; }
      if (event.key === 'ArrowDown') { event.preventDefault(); panBy(0, 1); return; }
      if (event.key === 'ArrowLeft') { event.preventDefault(); panBy(-1, 0); return; }
      if (event.key === 'ArrowRight') { event.preventDefault(); panBy(1, 0); return; }
      if (event.key === '+' || event.key === '=') { event.preventDefault(); applyZoom(zoom + ZOOM_STEP); return; }
      if (event.key === '-') { event.preventDefault(); applyZoom(zoom - ZOOM_STEP); return; }
      if (event.key === '0') { event.preventDefault(); resetZoom(); return; }
    }
    if (event.key === 'ArrowRight') move(1);
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'Tab') {
      const focusable = [...lightbox.querySelectorAll('button:not(:disabled), [tabindex="0"]')].filter((element) => element.getClientRects().length);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  renderZoom();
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
  const phoneInput = form.querySelector('#phone');
  let phoneError = form.querySelector('#phone-error');
  if (phoneInput && !phoneError) {
    phoneError = document.createElement('p');
    phoneError.id = 'phone-error';
    phoneError.className = 'form-error';
    phoneError.setAttribute('role', 'alert');
    phoneError.hidden = true;
    phoneInput.closest('.form-field')?.append(phoneError);
  }
  const showPhoneError = (message) => {
    if (phoneError) { phoneError.textContent = message; phoneError.hidden = false; }
    if (phoneInput) { phoneInput.setAttribute('aria-invalid', 'true'); phoneInput.focus(); }
    formMessage.textContent = message;
    formMessage.classList.add('is-visible', 'is-error');
  };
  const clearPhoneError = () => {
    if (phoneError) { phoneError.textContent = ''; phoneError.hidden = true; }
    if (phoneInput) phoneInput.removeAttribute('aria-invalid');
    formMessage.classList.remove('is-error');
  };
  phoneInput?.addEventListener('input', clearPhoneError);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    // 香港電話驗證：容許空格／連字號／+852 或 852 前綴，核心號碼必須為 8 位數字
    const rawPhone = String(data.get('phone') || '');
    const digits = rawPhone.replace(/[\s\-()]/g, '').replace(/^\+852/, '').replace(/^852(?=\d{8}$)/, '');
    if (!/^\d{8}$/.test(digits)) {
      showPhoneError('請輸入有效的 8 位香港電話號碼（可加 +852）。');
      return;
    }
    clearPhoneError();
    // Lead 安全網：提交時同時喺本機 localStorage 留底（key: ph_enquiries）。
    // 注意：呢個只係訪客自己部裝置嘅留底，並非後台；AGY 之後應接駁真正後台／Google Sheet。
    try {
      const key = 'ph_enquiries';
      const previous = JSON.parse(window.localStorage.getItem(key) || '[]');
      previous.push({
        timestamp: new Date().toISOString(),
        page: window.location.pathname,
        project: window.location.pathname,
        name: String(data.get('name') || ''),
        phone: digits,
        unit: String(data.get('unit') || ''),
        visit: String(data.get('visit') || ''),
        message: String(data.get('message') || '')
      });
      window.localStorage.setItem(key, JSON.stringify(previous));
    } catch (storageError) {
      // localStorage 唔可用（例如私隱模式）時唔好阻住 WhatsApp 流程
    }
    const message = [form.dataset.waText, `稱呼：${data.get('name')}`, `聯絡電話：${data.get('phone')}`, `有興趣戶型：${data.get('unit')}`, `期望安排：${data.get('visit')}`, `想了解的內容：${data.get('message') || '未有特別備註'}`].join('\n');
    formMessage.textContent = '資料已整理好，正在開啟 WhatsApp。';
    formMessage.classList.add('is-visible');
    form.classList.add('is-submitted');
    const popup = window.open(whatsappLink(message), '_blank', 'noopener,noreferrer');
    if (!popup || popup.closed) { formMessage.textContent = '瀏覽器阻擋了新視窗，請直接按此連結開啟 WhatsApp。'; const fallback = document.createElement('a'); fallback.href = whatsappLink(message); fallback.target = '_blank'; fallback.rel = 'noreferrer'; fallback.innerHTML = `${whatsappIconMarkup()}<span>WhatsApp 開啟查詢</span><span aria-hidden="true">↗</span>`; fallback.className = 'form-fallback-link whatsapp-cta'; formMessage.append(' ', fallback); }
  });
}

function setupFilters() {
  const filters = document.querySelectorAll('.hub-filter');
  const cards = document.querySelectorAll('.project-card');
  const empty = document.querySelector('#filter-empty');
  const searchInput = document.querySelector('#project-search');
  let activeFilter = 'all';
  let searchQuery = '';
  const applyFilters = () => {
    let visible = 0;
    cards.forEach((card) => {
      const matchesFilter = activeFilter === 'all' || (activeFilter === 'pending' ? card.dataset.status === 'pending' : card.dataset.district === activeFilter);
      const haystack = (card.dataset.search || card.textContent || '').toLowerCase();
      const matchesSearch = !searchQuery || haystack.includes(searchQuery);
      const show = matchesFilter && matchesSearch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (empty) empty.hidden = visible !== 0;
  };
  filters.forEach((filter) => filter.addEventListener('click', () => {
    filters.forEach((item) => { item.classList.remove('is-active'); item.setAttribute('aria-selected', 'false'); });
    filter.classList.add('is-active');
    filter.setAttribute('aria-selected', 'true');
    activeFilter = filter.dataset.filter;
    applyFilters();
  }));
  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value.trim().toLowerCase();
    applyFilters();
  });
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
  setupAdvancedProjectTools();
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
