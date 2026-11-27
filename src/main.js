import './styles.css';

const realAssets = {
  exterior: '/assets/la-mirabelle-exterior.jpg',
  interior: '/assets/la-mirabelle-interior.jpg',
  pool: '/assets/la-mirabelle-pool.jpg',
  showflat: '/assets/la-mirabelle-showflat.jpeg'
};
const whatsappNumber = '85253241737';
const whatsappDefault = '你好! 我想查詢海瑅灣 I LA MIRABELLE，並預約參觀示範單位。';

const app = document.querySelector('#app');

function renderDetail() {
  document.title = '海瑅灣 I LA MIRABELLE｜Property Hero';
  document.querySelector('meta[name="description"]')?.setAttribute('content', '海瑅灣 I LA MIRABELLE｜Property Hero 新盤項目頁。康城站上蓋臨海住宅，一房至四房，實用約323–1,716呎。');
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', '海瑅灣 I LA MIRABELLE｜Property Hero');
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://property-showflat.com/la-mirabelle');
app.innerHTML = `
  <header class="site-header" data-header>
    <div class="nav-wrap">
      <a class="brand" href="#top" aria-label="返回海瑅灣 I 首頁">
        <span class="brand-mark">H</span>
        <span class="brand-copy"><strong>PROPERTY HERO</strong><small>NEW LAUNCHES</small></span>
      </a>
      <nav class="main-nav" aria-label="主要導航">
        <a href="/projects">項目索引</a>
        <a href="#story" data-nav="story">項目</a>
        <a href="#advantages" data-nav="advantages">地段</a>
        <a href="#club" data-nav="club">會所</a>
        <a href="#reserve" data-nav="reserve">預約</a>
      </nav>
      <a class="nav-cta" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappDefault)}" target="_blank" rel="noreferrer">WhatsApp 查詢 <span>↗</span></a>
    </div>
  </header>

  <main id="top">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">康城站上蓋 · 臨海住宅</p>
          <h1 id="hero-title">海瑅灣 I<span>LA MIRABELLE</span></h1>
          <p class="hero-description">傲踞康城站上蓋臨海地段，集鐵路、商場與海岸生活於一身。從一房至四房，讓每一種生活想像，都有一個靠近海的答案。</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#reserve">預約參觀 <span class="button-arrow">↗</span></a>
            <a class="button button-ghost" href="#story">探索項目 <span class="button-arrow">↓</span></a>
          </div>
          <div class="hero-facts" aria-label="項目重點資料">
            <div class="hero-fact"><strong>1–4 房</strong><span>多元戶型</span></div>
            <div class="hero-fact"><strong>323–1,716 呎</strong><span>實用面積</span></div>
            <div class="hero-fact"><strong>康城站上蓋</strong><span>港鐵直達</span></div>
          </div>
          <p class="project-code">物業編號：P000001226 · 首圖：公開圖片／僅供參考</p>
        </div>
      </div>
      <div class="hero-scroll" aria-hidden="true">向下探索</div>
    </section>

    <section class="section story-section" id="story" aria-labelledby="story-title">
      <div class="section-inner story-layout">
        <div class="story-index">01 <span>THE SETTING</span></div>
        <div class="story-heading reveal">
          <p class="section-kicker">A place to arrive</p>
          <h2 class="section-title" id="story-title">將生活，放在<br><em>海與城市之間。</em></h2>
          <p class="section-lead">有些地址，不只是方便。它把每日出發與回家的節奏重新整理：落樓即到車站，轉身就是商場，沿海岸線行一段，城市的喧囂便慢下來。</p>
          <div class="story-side-note"><strong>海瑅灣 I LA MIRABELLE</strong>位處將軍澳康城站上蓋最後臨海地段，無縫連接鐵路及 THE LOHAS 大型商場。</div>
        </div>
      </div>
    </section>

    <section class="section triple-section" id="advantages" aria-labelledby="advantages-title">
      <div class="section-inner">
        <p class="section-kicker reveal">Three ways to live</p>
        <h2 class="section-title reveal" id="advantages-title">鐵路 · 商場 · 臨海<br><em>三重優勢，構成一個完整日常。</em></h2>
        <div class="triple-grid">
          <article class="triple-card reveal"><span class="triple-number">01 / CONNECT</span><h3>鐵路</h3><p>康城站上蓋，接通港鐵網絡，讓出發變成生活裡最自然的一步。</p><span class="card-arrow">↗</span></article>
          <article class="triple-card reveal"><span class="triple-number">02 / CURATE</span><h3>商場</h3><p>THE LOHAS 就在身旁，日常餐飲、購物與消閒，落樓已經足夠。</p><span class="card-arrow">↗</span></article>
          <article class="triple-card reveal"><span class="triple-number">03 / BREATHE</span><h3>臨海</h3><p>前臨將軍澳跨灣大橋與港島東方向海景，為每一個回家時刻留一點空氣。</p><span class="card-arrow">↗</span></article>
        </div>
      </div>
    </section>

    <section class="section metric-section" aria-labelledby="metric-title">
      <div class="section-inner metric-layout">
        <div class="metric-intro reveal">
          <div class="metric-orbit"><span>NEAR<br>EVERYTHING</span></div>
          <p class="section-kicker">At the centre of your rhythm</p>
          <h2 class="section-title" id="metric-title">把每一條<br>路，變近。</h2>
        </div>
        <div class="reveal">
          <div class="metric-grid" aria-label="項目資料摘要">
            <div class="metric"><strong>三站</strong><span>將軍澳 · 康城 · 其他生活節點</span></div>
            <div class="metric"><strong>八綫</strong><span>港鐵網絡連繫九龍與港島東</span></div>
            <div class="metric"><strong>50M</strong><span>臨海無邊際泳池</span></div>
            <div class="metric"><strong>83,000+</strong><span>平方呎室內外主題會所</span></div>
          </div>
          <p class="metric-note">經將軍澳—藍田隧道及東區海底隧道，連繫九龍東、九龍西與港島東；把城市的不同面貌，收進一個更從容的生活半徑。</p>
        </div>
      </div>
    </section>

    <section class="section image-story" aria-labelledby="life-title">
      <div class="section-inner image-story-layout">
        <div class="image-frame reveal">
          <img src="${realAssets.interior}" alt="海瑅灣 I 公開室內圖片，僅供參考" loading="lazy" />
          <div class="image-caption"><strong>公開圖片 · 僅供參考</strong><span>PRIVATE LIVING</span></div>
        </div>
        <div class="image-story-copy reveal">
          <p class="section-kicker">A quieter horizon</p>
          <h2 class="section-title" id="life-title">每次回家，<br><em>都多一點餘裕。</em></h2>
          <p>離開車站後，沿著海岸線走回家。風、光和水面反射的城市輪廓，令繁忙的日子多了一個可以呼吸的段落。</p>
          <a class="link-arrow" href="#club">了解會所生活 <span>↗</span></a>
        </div>
      </div>
    </section>

    <section class="section club-section" id="club" aria-labelledby="club-title">
      <div class="section-inner">
        <div class="club-head reveal">
          <div><p class="section-kicker">Club Mirabelle</p><h2 class="section-title" id="club-title">把休息，<br><em>設計成一種享受。</em></h2></div>
          <p class="section-lead">五大主題會所，由 CCD 及 BLINK DESIGN GROUP 打造。從水面、光線到運動節奏，讓日常擁有一個真正屬於自己的場景。</p>
        </div>
        <div class="gallery-grid">
          <button class="gallery-card reveal" type="button" data-lightbox="${realAssets.pool}" data-caption="公開圖片 · 會所及泳池視覺，僅供參考"><img src="${realAssets.pool}" alt="海瑅灣 I 公開泳池圖片，僅供參考" loading="lazy" /><span class="gallery-card-copy"><strong>Club / 參考圖</strong><span>↗</span></span></button>
          <button class="gallery-card reveal" type="button" data-lightbox="${realAssets.showflat}" data-caption="公開圖片 · 示範單位室內，僅供參考"><img src="${realAssets.showflat}" alt="海瑅灣 I 示範單位公開圖片，僅供參考" loading="lazy" /><span class="gallery-card-copy"><strong>Showflat / 參考圖</strong><span>↗</span></span></button>
          <button class="gallery-card reveal" type="button" data-lightbox="${realAssets.exterior}" data-caption="公開圖片 · 外觀／工程現況，僅供參考"><img src="${realAssets.exterior}" alt="海瑅灣 I 外觀公開圖片，僅供參考" loading="lazy" /><span class="gallery-card-copy"><strong>Exterior / 參考圖</strong><span>↗</span></span></button>
        </div>
        <p class="gallery-hint">點擊圖片，放大瀏覽生活場景</p>
      </div>
    </section>

    <section class="section reserve-section" id="reserve" aria-labelledby="reserve-title">
      <div class="section-inner reserve-layout">
        <div class="reserve-copy reveal">
          <p class="section-kicker">Your next step</p>
          <h2 class="section-title" id="reserve-title">親身感受，<br><em>才知道適不適合。</em></h2>
          <p>歡迎留下資料，我們會透過 WhatsApp 跟進最新銷售安排，亦可直接為你安排示範單位參觀。</p>
          <div class="reserve-contact"><small>WHATSAPP 查詢</small><a href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappDefault)}" target="_blank" rel="noreferrer">+852 5324 1737 ↗</a></div>
        </div>
        <form class="reserve-form reveal" id="reserve-form">
          <div class="reserve-form-header"><h3>預約參觀／查詢</h3><span>01 / 02</span></div>
          <div class="form-grid">
            <div class="form-field"><label for="name">稱呼 *</label><input id="name" name="name" type="text" autocomplete="name" placeholder="例如：陳先生" required /></div>
            <div class="form-field"><label for="phone">聯絡電話 *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="例如：5324 1737" required /></div>
            <div class="form-field"><label for="unit">有興趣戶型</label><select id="unit" name="unit"><option value="未決定">尚未決定</option><option value="一房">一房</option><option value="兩房">兩房</option><option value="三房">三房</option><option value="四房">四房</option></select></div>
            <div class="form-field"><label for="visit">期望參觀時間</label><select id="visit" name="visit"><option value="未決定">尚未決定</option><option value="平日白天">平日白天</option><option value="平日晚上">平日晚上</option><option value="週末">週末</option></select></div>
            <div class="form-field full"><label for="message">想了解的內容</label><input id="message" name="message" type="text" placeholder="例如：想先了解兩房戶型及最新安排" /></div>
          </div>
          <div class="form-actions"><button class="button button-dark" type="submit">透過 WhatsApp 送出 <span class="button-arrow">↗</span></button><span class="form-note">提交後會開啟 WhatsApp，資料只用於本項目查詢跟進。</span></div>
          <div class="form-message" id="form-message" role="status"></div>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="section-inner">
      <div class="footer-top">
        <div class="brand footer-brand"><span class="brand-mark">H</span><span class="brand-copy"><strong>PROPERTY HERO</strong><small>NEW LAUNCHES</small></span></div>
        <p class="footer-note">本頁並非任何發展項目的官方網站。圖片及資料僅供參考，一切詳情以發展商最新公布及售樓說明書為準。準買家應自行核實資料，並在作出決定前尋求專業意見。</p>
      </div>
      <div class="footer-bottom"><span>© 2026 LA MIRABELLE ENQUIRY PAGE</span><nav><a href="/projects">全港新盤索引</a><a href="#top">返回頂部 ↑</a><a href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappDefault)}" target="_blank" rel="noreferrer">WhatsApp ↗</a></nav></div>
    </div>
  </footer>

  <a class="whatsapp-float" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappDefault)}" target="_blank" rel="noreferrer" aria-label="透過 WhatsApp 查詢">WhatsApp 查詢 <span>↗</span></a>
  <a class="mobile-cta" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappDefault)}" target="_blank" rel="noreferrer">立即 WhatsApp 預約 <span>↗</span></a>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="圖片放大檢視">
    <div class="lightbox-content"><button class="lightbox-close" id="lightbox-close" type="button" aria-label="關閉圖片">×</button><img id="lightbox-image" src="" alt="" /><div class="lightbox-caption"><span id="lightbox-caption"></span><span>LA MIRABELLE</span></div></div>
  </div>
`;

const header = document.querySelector('[data-header]');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      document.querySelectorAll('[data-nav]').forEach((nav) => nav.classList.toggle('is-active', nav.dataset.nav === entry.target.id));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
['story', 'advantages', 'club', 'reserve'].forEach((id) => { const section = document.getElementById(id); if (section) navObserver.observe(section); });

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeLightbox = () => { lightbox.classList.remove('is-open'); document.body.style.overflow = ''; };
document.querySelectorAll('[data-lightbox]').forEach((card) => {
  card.addEventListener('click', () => {
    lightboxImage.src = card.dataset.lightbox;
    lightboxImage.alt = card.dataset.caption;
    lightboxCaption.textContent = card.dataset.caption;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  });
});
document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
window.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLightbox(); });

const reserveForm = document.getElementById('reserve-form');
const formMessage = document.getElementById('form-message');
reserveForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(reserveForm);
  const message = [
    '你好! 我想查詢海瑅灣 I LA MIRABELLE，並預約參觀示範單位。',
    `稱呼：${data.get('name')}`,
    `聯絡電話：${data.get('phone')}`,
    `有興趣戶型：${data.get('unit')}`,
    `期望參觀時間：${data.get('visit')}`,
    `想了解的內容：${data.get('message') || '未有特別備註'}`
  ].join('\n');
  formMessage.textContent = '資料已整理好，正在開啟 WhatsApp。';
  formMessage.classList.add('is-visible');
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
}


function renderMountGrand() {
  const image = '/assets/mount-grand-reference.jpg';
  const waText = '你好! 我想查詢明翹峯 MOUNT GRAND，並了解最新銷售安排及預約參觀。';
  document.title = '明翹峯 MOUNT GRAND｜Property Hero';
  document.querySelector('meta[name="description"]')?.setAttribute('content', '明翹峯 MOUNT GRAND｜Property Hero 北角一手新盤項目頁。佳明集團發展，提供 46 伙，主力兩房戶型。');
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', '明翹峯 MOUNT GRAND｜Property Hero');
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', '北角明翹峯 MOUNT GRAND 項目資料、戶型重點及最新查詢安排。');
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://property-showflat.com/mount-grand');
  app.innerHTML = `
    <header class="site-header" data-header><div class="nav-wrap"><a class="brand" href="/" aria-label="返回 Property Hero 主頁"><span class="brand-mark">H</span><span class="brand-copy"><strong>PROPERTY HERO</strong><small>NEW LAUNCHES</small></span></a><nav class="main-nav" aria-label="主要導航"><a href="/projects">項目索引</a><a href="#story">項目</a><a href="#facts">資料</a><a href="#reserve">預約</a></nav><a class="nav-cta" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}" target="_blank" rel="noreferrer">WhatsApp 查詢 <span>↗</span></a></div></header>
    <main id="top">
      <section class="hero" aria-labelledby="hero-title" style="background-image:url('${image}')"><div class="hero-inner"><div class="hero-copy"><p class="eyebrow">港島 · 北角 · 一手新盤</p><h1 id="hero-title">明翹峯<span>MOUNT GRAND</span></h1><p class="hero-description">以北角為生活座標，明翹峯提供約 46 伙住宅，標準戶型以兩房為主，讓你由熟悉的城市節奏出發，探索一個更貼近日常的居所。</p><div class="hero-actions"><a class="button button-primary" href="#reserve">預約參觀／查詢 <span class="button-arrow">↗</span></a><a class="button button-ghost" href="#story">了解項目 <span class="button-arrow">↓</span></a></div><div class="hero-facts" aria-label="明翹峯項目重點資料"><div class="hero-fact"><strong>46 伙</strong><span>項目單位</span></div><div class="hero-fact"><strong>兩房為主</strong><span>戶型重點</span></div><div class="hero-fact"><strong>383–388 呎</strong><span>實用面積約</span></div></div><p class="project-code">物業編號：E000019788 · 首圖：公開圖片／僅供參考</p></div></div><div class="hero-scroll" aria-hidden="true">向下探索</div></section>
      <section class="section story-section" id="story" aria-labelledby="story-title"><div class="section-inner story-layout"><div class="story-index">01 <span>THE ADDRESS</span></div><div class="story-heading reveal"><p class="section-kicker">North Point, Hong Kong Island</p><h2 class="section-title" id="story-title">城市熟悉感，<br><em>由北角重新定義。</em></h2><p class="section-lead">明翹峯位於香港北角堡壘街 66 號與建華街 57 號，接近北角成熟社區配套。由地址、戶型到最新安排，Property Hero 為你整理已核實的公開資料，方便你先了解，再決定下一步。</p><div class="story-side-note"><strong>明翹峯 MOUNT GRAND</strong>由佳明集團發展；一切樓書、售樓說明書及官方資料，以發展商最新公布為準。</div></div></div></section>
      <section class="section triple-section" id="facts" aria-labelledby="facts-title"><div class="section-inner"><p class="section-kicker reveal">Verified highlights</p><h2 class="section-title reveal" id="facts-title">先看清楚資料，<br><em>再安排你的下一步。</em></h2><div class="triple-grid"><article class="triple-card reveal"><span class="triple-number">01 / SCALE</span><h3>46 伙</h3><p>項目設 1 座，合共 46 伙；包括 44 伙兩房單位及 2 伙天台特色戶。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">02 / LAYOUT</span><h3>兩房</h3><p>標準戶型以兩房為主，公開資料顯示實用面積約 383–388 平方呎。</p><span class="card-arrow">↗</span></article><article class="triple-card reveal"><span class="triple-number">03 / ADDRESS</span><h3>北角</h3><p>地址為堡壘街 66 號與建華街 57 號；門牌屬臨時街號，完成時以官方資料為準。</p><span class="card-arrow">↗</span></article></div></div></section>
      <section class="section metric-section" aria-labelledby="metric-title"><div class="section-inner metric-layout"><div class="metric-intro reveal"><div class="metric-orbit"><span>MOUNT<br>GRAND</span></div><p class="section-kicker">Key facts</p><h2 class="section-title" id="metric-title">把已知的，<br>整理得更清楚。</h2></div><div class="reveal"><div class="metric-grid" aria-label="明翹峯資料摘要"><div class="metric"><strong>1 座</strong><span>項目座數</span></div><div class="metric"><strong>約 3.5 米</strong><span>最高層高公開資料</span></div><div class="metric"><strong>2027.06.30</strong><span>預計關鍵日期，以最新官方資料為準</span></div><div class="metric"><strong>E000019788</strong><span>廣告物業編號</span></div></div><p class="metric-note">資料來源包括發展商指定網站及公開物業資料頁；日期、設計、規格及銷售安排可能變更，準買家應參閱最新售樓說明書。</p></div></div></section>
      <section class="section image-story" aria-labelledby="image-title"><div class="section-inner image-story-layout"><div class="image-frame reveal"><img src="${image}" alt="明翹峯 MOUNT GRAND 公開項目圖片，僅供參考" loading="lazy" /><div class="image-caption"><strong>公開圖片 · 僅供參考</strong><span>MOUNT GRAND / REFERENCE</span></div></div><div class="image-story-copy reveal"><p class="section-kicker">A closer look</p><h2 class="section-title" id="image-title">實景資料未齊，<br><em>先保留查詢空間。</em></h2><p>目前頁面採用公開圖片作視覺參考，並不代表最終外觀、景觀或交樓標準。如你想看官方效果圖、示範單位或最新現場相片，歡迎直接 WhatsApp 查詢。</p><a class="link-arrow" href="#reserve">索取最新資料 <span>↗</span></a></div></div></section>
      <section class="section reserve-section" id="reserve" aria-labelledby="reserve-title"><div class="section-inner reserve-layout"><div class="reserve-copy reveal"><p class="section-kicker">Your next step</p><h2 class="section-title" id="reserve-title">想了解明翹峯，<br><em>由一次查詢開始。</em></h2><p>留下基本資料，我們會透過 WhatsApp 跟進最新銷售安排，亦可協助你了解兩房戶型及參觀安排。</p><div class="reserve-contact"><small>WHATSAPP 查詢</small><a href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}" target="_blank" rel="noreferrer">+852 5324 1737 ↗</a></div></div><form class="reserve-form reveal" id="reserve-form"><div class="reserve-form-header"><h3>預約參觀／查詢</h3><span>01 / 02</span></div><div class="form-grid"><div class="form-field"><label for="name">稱呼 *</label><input id="name" name="name" type="text" autocomplete="name" placeholder="例如：陳先生" required /></div><div class="form-field"><label for="phone">聯絡電話 *</label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="例如：9XXX XXXX" required /></div><div class="form-field"><label for="unit">有興趣戶型</label><select id="unit" name="unit"><option value="兩房">兩房</option><option value="天台特色戶">天台特色戶</option><option value="未決定">尚未決定</option></select></div><div class="form-field"><label for="visit">期望安排</label><select id="visit" name="visit"><option value="了解最新資料">先了解最新資料</option><option value="預約參觀">預約參觀</option><option value="未決定">尚未決定</option></select></div><div class="form-field full"><label for="message">想了解的內容</label><input id="message" name="message" type="text" placeholder="例如：想了解兩房戶型及最新安排" /></div></div><div class="form-actions"><button class="button button-dark" type="submit">透過 WhatsApp 送出 <span class="button-arrow">↗</span></button><span class="form-note">提交後會開啟 WhatsApp，資料只用於本項目查詢跟進。</span></div><div class="form-message" id="form-message" role="status"></div></form></div></section>
    </main><footer class="site-footer"><div class="section-inner"><div class="footer-top"><div class="brand footer-brand"><span class="brand-mark">H</span><span class="brand-copy"><strong>PROPERTY HERO</strong><small>NEW LAUNCHES</small></span></div><p class="footer-note">本頁並非發展商官方網站。圖片及資料僅供參考，一切詳情以發展商最新公布及售樓說明書為準。物業編號：E000019788。</p></div><div class="footer-bottom"><span>© 2026 PROPERTY HERO</span><nav><a href="/projects">全港新盤索引</a><a href="#top">返回頂部 ↑</a><a href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}" target="_blank" rel="noreferrer">+852 5324 1737 ↗</a></nav></div></div></footer><a class="whatsapp-float" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}" target="_blank" rel="noreferrer" aria-label="透過 WhatsApp 查詢">WhatsApp 查詢 <span>↗</span></a><a class="mobile-cta" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waText)}" target="_blank" rel="noreferrer">立即 WhatsApp 預約 <span>↗</span></a>
  `;
  const header=document.querySelector('[data-header]'); const onScroll=()=>header.classList.toggle('is-scrolled',window.scrollY>40); window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  document.querySelectorAll('a[href^="#"]').forEach((link)=>link.addEventListener('click',(event)=>{const target=document.querySelector(link.getAttribute('href'));if(!target)return;event.preventDefault();window.scrollTo({top:target.getBoundingClientRect().top+window.scrollY-72,behavior:'smooth'});}));
  const revealObserver=new IntersectionObserver((entries)=>entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}}),{threshold:.12}); document.querySelectorAll('.reveal').forEach((element)=>revealObserver.observe(element));
  const form=document.getElementById('reserve-form'); const messageBox=document.getElementById('form-message'); form.addEventListener('submit',(event)=>{event.preventDefault();const data=new FormData(form);const message=[waText,`稱呼：${data.get('name')}`,`聯絡電話：${data.get('phone')}`,`有興趣戶型：${data.get('unit')}`,`期望安排：${data.get('visit')}`,`想了解的內容：${data.get('message')||'未有特別備註'}`].join('\n');messageBox.textContent='資料已整理好，正在開啟 WhatsApp。';messageBox.classList.add('is-visible');window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');});
}

function renderHub() {
  document.title = '香港一手新盤一覽｜Property Hero';
  document.querySelector('meta[name="description"]')?.setAttribute('content', '瀏覽港島、九龍及新界一手新盤，按地區了解項目資料、物業編號及預約參觀安排。');
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', '香港一手新盤一覽｜Property Hero');
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', '按地區瀏覽香港一手新盤，了解項目資料、物業編號及預約參觀安排。');
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://property-showflat.com/projects');
  app.innerHTML = `
    <header class="site-header is-scrolled" data-header>
      <div class="nav-wrap">
        <a class="brand" href="/" aria-label="返回 Property Hero 主頁"><span class="brand-mark">H</span><span class="brand-copy"><strong>PROPERTY HERO</strong><small>NEW LAUNCH DIRECTORY</small></span></a>
        <nav class="main-nav" aria-label="主要導航"><a class="is-active" href="/projects">全港新盤</a><a href="#districts">按地區瀏覽</a><a href="#contact">聯絡</a></nav>
        <a class="nav-cta" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想了解香港一手新盤，請提供最新項目及預約安排。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 <span>↗</span></a>
      </div>
    </header>
    <main class="hub-main">
      <section class="hub-hero"><div class="section-inner hub-hero-inner"><div class="hub-copy"><p class="section-kicker">Hong Kong New Launch Directory</p><h1>搵到適合你嘅<br><em>下一個家。</em></h1><p>由港島、九龍到新界，按地區瀏覽一手新盤，了解項目資料、戶型重點及預約參觀安排。</p><div class="hub-actions"><a class="button button-dark" href="#districts">開始瀏覽項目 <span class="button-arrow">↓</span></a><a class="link-arrow" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想按地區了解香港一手新盤，請協助推薦項目。')}" target="_blank" rel="noreferrer">直接向我們查詢 <span>↗</span></a></div></div><div class="hub-orbit" aria-hidden="true"><span>HK<br>NEW<br>LAUNCHES</span></div></div></section>
      <section class="trust-strip"><div class="section-inner trust-inner"><span>Property Hero</span><span>一手新盤資料及參觀安排</span><span>非發展商官方網站 · 資料以最新公布為準</span><span>WhatsApp +852 5324 1737</span></div></section>
      <section class="section directory-section" id="districts" aria-labelledby="directory-title"><div class="section-inner"><div class="directory-heading"><div><p class="section-kicker">Browse by district</p><h2 class="section-title" id="directory-title">全港新盤<br><em>按地區瀏覽。</em></h2></div><p class="section-lead">先由地段開始，再深入了解每個項目。每張卡片都保留物業編號欄位，方便日後接入你的項目資料庫。</p></div>
        <div class="district-map"><div class="map-label map-label-hk">港島</div><div class="map-label map-label-kln">九龍</div><div class="map-label map-label-nt">新界</div><div class="map-line line-one"></div><div class="map-line line-two"></div><div class="map-line line-three"></div><div class="map-pin pin-hk"></div><div class="map-pin pin-kln"></div><div class="map-pin pin-nt"></div><span class="map-caption">DISTRICT GUIDE / HONG KONG</span></div>
        <div class="hub-filters" role="tablist" aria-label="地區篩選"><button class="hub-filter is-active" type="button" data-filter="all">全部項目</button><button class="hub-filter" type="button" data-filter="港島">港島</button><button class="hub-filter" type="button" data-filter="九龍">九龍</button><button class="hub-filter" type="button" data-filter="新界">新界</button><button class="hub-filter" type="button" data-filter="資料待更新">資料待更新</button></div>
        <div class="project-grid" id="project-grid">
          <a class="project-card project-card-featured" href="/la-mirabelle" data-district="新界"><div class="project-card-image"><img src="${realAssets.exterior}" alt="海瑅灣 I 外觀公開圖片，僅供參考" loading="lazy" /><span class="project-card-index">01</span></div><div class="project-card-body"><div class="project-card-meta"><span>新界 · 將軍澳</span><small>物業編號：P000001226</small></div><h3>海瑅灣 I <em>LA MIRABELLE</em></h3><p>康城站上蓋 · 圖片僅供參考</p><span class="card-link">查看項目 ↗</span></div></a>
          <a class="project-card" href="/mount-grand" data-district="港島"><div class="project-card-image"><img src="/assets/mount-grand-reference.jpg" alt="明翹峯 MOUNT GRAND 公開圖片，僅供參考" loading="lazy" /><span class="project-card-index">02</span></div><div class="project-card-body"><div class="project-card-meta"><span>港島 · 北角</span><small>物業編號：E000019788</small></div><h3>明翹峯 <em>MOUNT GRAND</em></h3><p>46 伙 · 兩房為主 · 圖片僅供參考</p><span class="card-link">查看項目 ↗</span></div></a>
          <article class="project-card" data-district="九龍"><div class="project-card-image"><div class="image-placeholder">THE ATLAS</div><span class="project-card-index">03</span></div><div class="project-card-body"><div class="project-card-meta"><span>九龍 · 油塘</span><small>物業編號：待核實</small></div><h3>擎海 <em>THE ATLAS</em></h3><p>項目詳情即將更新</p><a class="card-link" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想查詢擎海 THE ATLAS，請提供項目資料及預約安排。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 ↗</a></div></article>
          <article class="project-card" data-district="新界"><div class="project-card-image"><div class="image-placeholder">SIERRA SEA</div><span class="project-card-index">04</span></div><div class="project-card-body"><div class="project-card-meta"><span>新界 · 西沙</span><small>物業編號：待核實</small></div><h3>西沙 <em>SIERRA SEA</em></h3><p>項目詳情即將更新</p><a class="card-link" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想查詢西沙 SIERRA SEA，請提供項目資料及預約安排。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 ↗</a></div></article>
          <article class="project-card" data-district="資料待更新"><div class="project-card-image"><div class="image-placeholder">CHESTER II</div><span class="project-card-index">05</span></div><div class="project-card-body"><div class="project-card-meta"><span>地區待更新</span><small>物業編號：待核實</small></div><h3>映匯 <em>CHESTER II</em></h3><p>項目詳情即將更新</p><a class="card-link" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想查詢映匯 CHESTER II，請提供項目資料及預約安排。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 ↗</a></div></article>
          <article class="project-card" data-district="資料待更新"><div class="project-card-image"><div class="image-placeholder">PARK SILICON</div><span class="project-card-index">06</span></div><div class="project-card-body"><div class="project-card-meta"><span>地區待更新</span><small>物業編號：待核實</small></div><h3>PARK <em>SILICON</em></h3><p>項目詳情即將更新</p><a class="card-link" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想查詢 PARK SILICON，請提供項目資料及預約安排。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 ↗</a></div></article>
          <article class="project-card" data-district="資料待更新"><div class="project-card-image"><div class="image-placeholder">CLEAR WATER BAY</div><span class="project-card-index">07</span></div><div class="project-card-body"><div class="project-card-meta"><span>地區待更新</span><small>物業編號：待核實</small></div><h3>33 <em>清水灣</em></h3><p>項目詳情即將更新</p><a class="card-link" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想查詢 33 清水灣，請提供項目資料及預約安排。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 ↗</a></div></article>
        </div>
      </div></section>
      <section class="section hub-contact" id="contact"><div class="section-inner hub-contact-inner"><div><p class="section-kicker">Need a shortlist?</p><h2 class="section-title">講你想住邊區，<br><em>我哋幫你由地段開始篩。</em></h2></div><a class="button button-primary" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想按地區了解香港一手新盤，請協助推薦。')}" target="_blank" rel="noreferrer">WhatsApp 查詢 <span class="button-arrow">↗</span></a></div></section>
    </main>
    <footer class="site-footer"><div class="section-inner"><div class="footer-top"><div class="brand footer-brand"><span class="brand-mark">H</span><span class="brand-copy"><strong>PROPERTY HERO</strong><small>NEW LAUNCH DIRECTORY</small></span></div><p class="footer-note">本網站並非任何發展項目的官方網站。各項目資料、物業編號及銷售安排以發展商最新公布為準；部分項目資料仍待更新，歡迎透過 WhatsApp 查詢。</p></div><div class="footer-bottom"><span>© 2026 PROPERTY HERO</span><nav><a href="#top">返回頂部 ↑</a><a href="https://wa.me/${whatsappNumber}" target="_blank" rel="noreferrer">+852 5324 1737 ↗</a></nav></div></div></footer>
    <a class="whatsapp-float" href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent('你好! 我想了解香港一手新盤，請按地區推薦項目。')}" target="_blank" rel="noreferrer" aria-label="透過 WhatsApp 查詢">WhatsApp 查詢 <span>↗</span></a>
  `;
  const filters = document.querySelectorAll('.hub-filter');
  const cards = document.querySelectorAll('.project-card');
  filters.forEach((filter) => filter.addEventListener('click', () => { filters.forEach((item) => item.classList.remove('is-active')); filter.classList.add('is-active'); const value = filter.dataset.filter; cards.forEach((card) => { card.hidden = value !== 'all' && card.dataset.district !== value; }); }));
}

if (window.location.pathname === '/' || window.location.pathname.startsWith('/projects')) renderHub(); else if (window.location.pathname === '/mount-grand') renderMountGrand(); else if (window.location.pathname === '/la-mirabelle') renderDetail(); else renderHub();
