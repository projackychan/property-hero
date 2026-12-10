import { advancedProjectData, trustFields } from './data/advanced-a-data.js';

const SITE_ORIGIN = 'https://property-showflat.com';
const IRD_AVD_URL = 'https://www.ird.gov.hk/chi/faq/avd.htm';
const GOVHK_AVD_URL = 'https://www.gov.hk/tc/residents/taxes/stamp/stamp_duty_rates.htm';
const HKMA_MORTGAGE_URL = 'https://www.hkma.gov.hk/chi/smart-consumers/mortgages/';

function escapeHtml(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function dateLabel(value) {
  if (!value) return '日期／時限：待確認';
  if (value.includes('/')) return value.replace('/', ' 至 ');
  const [date, time] = value.split('T');
  return `${date}${time ? ` ${time}` : ''}`;
}

function hkToday() {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Hong_Kong', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const part = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${part.year}-${part.month}-${part.day}`;
}

export function deriveSaleStatus(sale, today = hkToday()) {
  if (!sale) return { key: 'unknown', label: '待確認' };
  if (sale.soldOutDate && today >= sale.soldOutDate) return { key: 'sold-out', label: '已售罄（官方公告）' };
  if (sale.verifiedState === 'unknown' || !sale.validFrom) return { key: 'unknown', label: '銷售狀態待確認' };
  if (today < sale.validFrom) return { key: 'upcoming', label: '即將開售' };
  if (sale.validThrough && today > sale.validThrough) return { key: 'expired', label: '安排期已過・狀態待確認' };
  if (sale.verifiedState === 'selling' && (sale.ongoingWithoutEnd || (sale.validThrough && today <= sale.validThrough))) return { key: 'selling', label: '銷售中' };
  return { key: 'unknown', label: '銷售狀態待確認' };
}

function externalLink(source, extraClass = '') {
  if (!source?.url) return '';
  return `<a${extraClass ? ` class="${extraClass}"` : ''} href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)} <span aria-hidden="true">↗</span></a>`;
}

function sourceLinks(sources = []) {
  return sources.map((source) => externalLink(source)).join('');
}

function saleTimelineMarkup(project, sale, alternatives = [], waLink, whatsappIconMarkup) {
  const status = deriveSaleStatus(sale);
  const statusAction = status.key === 'expired' || status.key === 'unknown' || status.key === 'sold-out'
    ? '請先以 WhatsApp 查詢最新可供應情況。'
    : '銷售安排可能更新，參與前請核對發展商最新文件。';
  const rows = sale.events.map((item) => `<li class="sale-timeline-item"><time>${escapeHtml(dateLabel(item.date))}</time><div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.status)}</p></div></li>`).join('');
  const followup = ['expired', 'unknown', 'sold-out'].includes(status.key)
    ? `<aside class="sale-status-followup" aria-label="銷售安排查詢及其他項目"><div><strong>先核對最新安排</strong><p>${alternatives.length ? `亦可瀏覽${escapeHtml(project.district)}其他項目：${alternatives.map((item) => `<a href="${escapeHtml(item.slug)}">${escapeHtml(item.name)} ${escapeHtml(item.english)}</a>`).join('、')}` : `目前七盤清單內沒有可核實的${escapeHtml(project.district)}同區替代項目，可先瀏覽其他區域項目。`}</p></div><a class="button button-ghost whatsapp-cta" href="${waLink(`我想查詢${project.name}最新銷售狀態及${project.district}其他項目。`)}" target="_blank" rel="noopener noreferrer">${whatsappIconMarkup()}<span>WhatsApp 查詢最新安排</span></a><a class="text-link" href="/projects">瀏覽其他新盤</a></aside>`
    : '';
  return `<section class="section advanced-section sale-timeline-section" id="timeline" aria-labelledby="sale-timeline-title"><div class="section-inner"><p class="section-kicker">SALES TIMELINE · 2026-12-10 BASIS</p><div class="advanced-heading-row"><div><h2 class="section-title" id="sale-timeline-title">銷售時間軸<br><em>${escapeHtml(project.name)} ${escapeHtml(project.english)}</em></h2><p class="advanced-intro">${escapeHtml(sale.statusEvidence)} ${escapeHtml(statusAction)}</p></div><span class="sale-status-badge sale-status-${status.key}" data-sale-status="${status.key}">${escapeHtml(status.label)}</span></div><ol class="sale-timeline">${rows}</ol>${followup}<div class="advanced-sources"><strong>狀態核對來源</strong>${sourceLinks(sale.sources)}</div></div></section>`;
}

function documentCenterMarkup(project, docs) {
  const srpeUrl = docs.srpe || docs.srpeSearch;
  const srpeLabel = docs.srpe ? 'SRPE 個別項目頁' : 'SRPE 官方搜尋入口（個別項目頁未核實）';
  const brochureLink = docs.brochure
    ? externalLink({ label: '官方售樓說明書 PDF（外連）', url: docs.brochure })
    : `${externalLink({ label: '官方售樓書索引', url: docs.brochureIndex })}<span class="document-pending">官方 PDF 直鏈未能核實</span>`;
  const priceLink = docs.priceList
    ? externalLink({ label: '官方價單 PDF（外連）', url: docs.priceList })
    : `${externalLink({ label: '官方價單索引', url: docs.priceIndex })}<span class="document-pending">官方 PDF 直鏈未能核實</span>`;
  return `<section class="section advanced-section document-center-section" id="official-documents-center" aria-labelledby="document-center-title"><div class="section-inner"><p class="section-kicker">OFFICIAL DOCUMENT CENTRE</p><h2 class="section-title" id="document-center-title">官方文件中心<br><em>${escapeHtml(project.name)} ${escapeHtml(project.english)}</em></h2><p class="advanced-intro">文件只以外連方式開啟；Property Hero 不鏡像、不摘錄或嵌入官方價單內容。版本標記：${escapeHtml(docs.update)}</p><div class="document-center-grid"><article><h3>官方項目頁</h3>${externalLink({ label: '發展商官方頁', url: docs.official })}</article><article><h3>監管資訊</h3>${externalLink({ label: srpeLabel, url: srpeUrl })}${!docs.srpe ? '<p class="document-pending">目前未能確認此盤的 SRPE 個別項目頁；搜尋入口不代表項目專頁。</p>' : ''}</article><article><h3>售樓說明書</h3>${brochureLink}${docs.brochureIndex && docs.brochure ? externalLink({ label: '官方售樓書索引', url: docs.brochureIndex }) : ''}</article><article><h3>價單文件</h3>${priceLink}${docs.priceIndex && docs.priceList ? externalLink({ label: '官方價單索引', url: docs.priceIndex }) : ''}<p class="document-pending">只會開啟發展商官方外站；請以其最新公告為準。</p></article></div><div class="advanced-sources"><strong>項目資料交叉核對</strong>${sourceLinks(docs.sources)}</div></div></section>`;
}

function mortgageCalculatorMarkup(project) {
  return `<section class="section advanced-section calculator-section" id="mortgage-estimator" aria-labelledby="mortgage-title"><div class="section-inner"><p class="section-kicker">USER-ENTERED ASSUMPTIONS ONLY</p><h2 class="section-title" id="mortgage-title">假設式按揭試算<br><em>自行輸入假設，結果只供參考。</em></h2><p class="advanced-intro">以下欄位不會預填樓價、成數、年期或利率，也不會讀取任何樓盤售價。輸入只在本頁計算，不會保存或傳送。</p><form class="mortgage-form" data-mortgage-form="${escapeHtml(project.slug)}" novalidate><div class="mortgage-fields"><div class="form-field"><label for="assumption-property-value">假設樓價（港元）</label><input id="assumption-property-value" name="assumption-property-value" type="number" min="1" step="1" inputmode="numeric" autocomplete="off" aria-describedby="mortgage-input-note" required></div><div class="form-field"><label for="assumption-ltv">假設按揭成數（%）</label><input id="assumption-ltv" name="assumption-ltv" type="number" min="0" max="100" step="0.1" inputmode="decimal" autocomplete="off" aria-describedby="mortgage-input-note" required></div><div class="form-field"><label for="assumption-years">假設還款年期（年）</label><input id="assumption-years" name="assumption-years" type="number" min="1" step="1" inputmode="numeric" autocomplete="off" aria-describedby="mortgage-input-note" required></div><div class="form-field"><label for="assumption-rate">假設年利率（%）</label><input id="assumption-rate" name="assumption-rate" type="number" min="0" step="0.01" inputmode="decimal" autocomplete="off" aria-describedby="mortgage-input-note" required></div></div><p id="mortgage-input-note" class="form-note">請自行提供全部假設值；本工具沒有銀行批核上限或利率預設。</p><div class="mortgage-actions"><button class="button button-dark" type="submit">計算假設結果</button><button class="button button-ghost" type="reset">清除輸入</button></div><p class="mortgage-error" role="alert" aria-live="assertive" hidden></p><div class="mortgage-results" data-mortgage-results aria-live="polite" aria-atomic="true" hidden><h3>假設估算結果</h3><dl><div><dt>估算月供</dt><dd data-result="monthly"></dd></div><div><dt>估算首期</dt><dd data-result="downpayment"></dd></div><div><dt>一般住宅從價印花稅粗略估算</dt><dd data-result="stamp"></dd></div></dl><p>結果只按你輸入的假設值計算，不是銀行批核、貸款報價或最終應繳稅額。買家資格、交易類別及豁免可能改變適用稅率，請查閱官方資料並向銀行或專業人士確認。</p></div></form><div class="advanced-sources"><strong>計算方法與官方說明</strong>${externalLink({ label: '稅務局住宅從價印花稅問答', url: IRD_AVD_URL })}${externalLink({ label: 'GovHK住宅印花稅率', url: GOVHK_AVD_URL })}${externalLink({ label: '金管局按揭計算提示', url: HKMA_MORTGAGE_URL })}</div></div></section>`;
}

function supplyChartMarkup(analysis) {
  const values = analysis.chart || [];
  if (!values.length) return '<p class="chart-unavailable">沒有符合同一口徑的可比供應數列，故不作趨勢圖。</p>';
  const max = Math.max(...values.map((item) => item.value), 1);
  const rows = values.map((item) => {
    const percent = Math.max(3, Math.round(item.value / max * 100));
    return `<li aria-label="${escapeHtml(item.label)}：${item.value.toLocaleString('en-US')} ${escapeHtml(analysis.chartUnit)}"><span class="chart-period">${escapeHtml(item.label)}</span><span class="chart-track" aria-hidden="true"><span style="width:${percent}%"></span></span><strong class="chart-value">${item.value.toLocaleString('en-US')}</strong></li>`;
  }).join('');
  return `<figure class="supply-chart-figure"><figcaption>${escapeHtml(analysis.chartTitle)}</figcaption><ol class="supply-chart">${rows}</ol><p class="chart-unit">單位：${escapeHtml(analysis.chartUnit)}</p><p class="chart-note">${escapeHtml(analysis.chartNote)}</p><div class="chart-sources"><strong>圖表來源</strong>${sourceLinks(analysis.chartSources || [])}</div></figure>`;
}

function analysisMarkup(project, analysis) {
  const cards = [
    ['同區住宅供應', analysis.supplyText],
    ['同區二手成交觀察', analysis.secondhandText],
    ['交通', analysis.transportText],
    ['校網', analysis.schoolText],
    ['商場及生活配套', analysis.amenitiesText]
  ].map(([title, text]) => `<article class="analysis-evidence-card"><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></article>`).join('');
  return `<section class="section advanced-section analysis-section" id="opening-analysis" aria-labelledby="analysis-title"><div class="section-inner"><p class="section-kicker">OPENING CONTEXT · SOURCED DATA</p><h2 class="section-title" id="analysis-title">${escapeHtml(project.name)} 開售分析<br><em>供應、二手活動與生活配套。</em></h2><p class="advanced-intro">不刊樓價、呎價、折扣或付款金額。二手比較只記錄有來源支持的成交活動；沒有同口徑序列時，不作趨勢判讀。</p><div class="analysis-layout">${supplyChartMarkup(analysis)}<div class="analysis-evidence-grid">${cards}</div></div><div class="advanced-sources"><strong>分析資料來源</strong>${sourceLinks(analysis.evidence || [])}</div></div></section>`;
}

function leadMagnetsMarkup(project, waLink, whatsappIconMarkup) {
  const consentMessage = `我想選擇透過 WhatsApp 接收${project.name}開售安排人工提醒。請由專人跟進；我明白網站不會自動發送提醒或集中收集訂閱。`;
  return `<section class="section advanced-section lead-magnets-section" id="lead-magnets" aria-labelledby="lead-magnets-title"><div class="section-inner"><p class="section-kicker">OPTIONAL RESOURCES · YOUR CHOICE</p><h2 class="section-title" id="lead-magnets-title">開售提醒與實用清單<br><em>由你主動選擇是否查詢。</em></h2><p class="advanced-intro">Property Hero 沒有後端訂閱或自動提醒服務。按下 WhatsApp 按鈕後，由你自行送出查詢，再由專人人工跟進；未送出前不會收集聯絡資料。</p><div class="lead-magnet-grid"><article><span class="lead-magnet-number">01</span><h3>WhatsApp 開售提醒</h3><p>主動選擇聯絡專人，查詢${escapeHtml(project.name)}的銷售安排更新。</p><a class="button button-primary whatsapp-cta" href="${waLink(consentMessage)}" target="_blank" rel="noopener noreferrer">${whatsappIconMarkup()}<span>WhatsApp 選擇人工提醒</span><span aria-hidden="true">↗</span></a><small>不會自動訂閱或定時發送訊息。</small></article><article><span class="lead-magnet-number">02</span><h3>入票前核對清單</h3><p>下載一般文件與行程核對項目；清單不構成法律或財務建議。</p><a class="lead-download-link" href="/downloads/property-viewing-and-registration-checklist.pdf" download>下載 PDF 清單 <span aria-hidden="true">↓</span></a></article><article><span class="lead-magnet-number">03</span><h3>新盤比較工作表</h3><p>以同一份空白欄位自行比較官方文件、交通、校網、配套與銷售安排；不含價格資料。</p><a class="lead-download-link" href="/downloads/new-launch-comparison-worksheet.pdf" download>下載 PDF 工作表 <span aria-hidden="true">↓</span></a></article></div></div></section>`;
}

function trustMarkup(path, project, docs) {
  const fields = trustFields[path] || {};
  const srpe = docs.srpe || docs.srpeSearch;
  const emptyField = (label, key) => `<div class="trust-field"><dt>${label}</dt><dd data-config-field="${key}" aria-label="${label}待填"><span class="visually-hidden">待提供</span><span class="trust-empty-line" aria-hidden="true"></span></dd></div>`;
  return `<section class="section advanced-section trust-compliance-section" id="trust-compliance" aria-labelledby="trust-title"><div class="section-inner"><p class="section-kicker">TRANSPARENCY & COMPLIANCE</p><h2 class="section-title" id="trust-title">信任與資料說明<br><em>${escapeHtml(project.name)} ${escapeHtml(project.english)}</em></h2><div class="trust-panel"><dl class="trust-fields">${emptyField('牌照編號', 'licenceNumber')}${emptyField('SPOB 編號', 'spobNumber')}${emptyField('公司名稱', 'companyName')}${emptyField('廣告日期', 'advertisementDate')}<div class="trust-field"><dt>資料來源</dt><dd>${escapeHtml(fields.sourceLabel || '公開來源')}</dd></div><div class="trust-field"><dt>資料更新</dt><dd>${escapeHtml(fields.updatedDate || '待更新')}</dd></div></dl><p class="trust-disclaimer">價格與銷售安排以發展商公佈為準。</p><p class="trust-note">牌照、SPOB、公司及廣告日期尚待負責人提供；此處保留空欄，沒有自行填寫或推定。</p><div class="advanced-sources"><strong>官方核對入口</strong>${externalLink({ label: '發展商官方項目頁', url: docs.official })}${externalLink({ label: fields.srpeProjectUrl ? 'SRPE 個別項目頁' : 'SRPE 官方搜尋入口（個別項目頁未核實）', url: srpe })}</div></div></div></section>`;
}

export function advancedProjectSectionsMarkup(path, project, waLink, whatsappIconMarkup, alternatives = []) {
  const data = advancedProjectData[path];
  if (!data) return '';
  return `${saleTimelineMarkup(project, data.sale, alternatives, waLink, whatsappIconMarkup)}${documentCenterMarkup(project, data.documents)}${mortgageCalculatorMarkup(project)}${analysisMarkup(project, data.analysis)}${leadMagnetsMarkup(project, waLink, whatsappIconMarkup)}${trustMarkup(path, project, data.documents)}`;
}

export function realEstateAgentSchema() {
  return {
    '@type': 'RealEstateAgent',
    '@id': `${SITE_ORIGIN}/#real-estate-agent`,
    name: 'Property Hero',
    url: SITE_ORIGIN,
    telephone: '+852 5324 1737',
    areaServed: { '@type': 'Country', name: 'Hong Kong' },
    sameAs: []
  };
}

export function salesEventSchema(path, project) {
  const sale = advancedProjectData[path]?.sale;
  if (!sale) return null;
  const earliestLaunch = sale.events.find((item) => /首輪.*(出售|銷售|開售)|首輪招標／開售|首輪公開銷售/.test(item.title) && item.date)?.date;
  const rawDate = earliestLaunch || sale.validFrom;
  if (!rawDate) return null;
  const startDate = `${rawDate.slice(0, 10)}T00:00:00+08:00`;
  return {
    '@type': 'Event',
    '@id': `${SITE_ORIGIN}${path}#sales-event`,
    name: `${project.name} ${project.english} 首輪銷售／招標安排`,
    description: `首輪公開銷售日期見本頁銷售時間軸；最新銷售狀態及安排亦列於本頁。${sale.statusEvidence}`,
    startDate,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: `${project.location}，香港` },
    url: `${SITE_ORIGIN}${path}`
  };
}

function roundUpStampDuty(amount) {
  const tiers = [
    { max: 4000000, type: 'fixed', base: 100 },
    { max: 4323780, type: 'progressive', baseAmount: 4000000, baseDuty: 100, rate: 0.2 },
    { max: 4500000, type: 'rate', rate: 0.015 },
    { max: 4935480, type: 'progressive', baseAmount: 4500000, baseDuty: 67500, rate: 0.1 },
    { max: 6000000, type: 'rate', rate: 0.0225 },
    { max: 6642860, type: 'progressive', baseAmount: 6000000, baseDuty: 135000, rate: 0.1 },
    { max: 9000000, type: 'rate', rate: 0.03 },
    { max: 10080000, type: 'progressive', baseAmount: 9000000, baseDuty: 270000, rate: 0.1 },
    { max: 20000000, type: 'rate', rate: 0.0375 },
    { max: 21739120, type: 'progressive', baseAmount: 20000000, baseDuty: 750000, rate: 0.1 },
    { max: 100000000, type: 'rate', rate: 0.0425 },
    { max: 109574470, type: 'progressive', baseAmount: 100000000, baseDuty: 4250000, rate: 0.3 },
    { max: Infinity, type: 'rate', rate: 0.065 }
  ];
  const tier = tiers.find((item) => amount <= item.max);
  const duty = tier.type === 'fixed' ? tier.base : tier.type === 'rate' ? amount * tier.rate : tier.baseDuty + (amount - tier.baseAmount) * tier.rate;
  return Math.ceil(duty);
}

export function calculateMortgageAssumptions({ propertyValue, loanToValue, years, annualRate }) {
  const principal = propertyValue * loanToValue / 100;
  const monthlyRate = annualRate / 100 / 12;
  const months = years * 12;
  const monthlyPayment = monthlyRate === 0 ? principal / months : principal * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  return { monthlyPayment, downPayment: propertyValue - principal, stampDuty: roundUpStampDuty(propertyValue) };
}

function formatHkd(value) {
  return new Intl.NumberFormat('zh-HK', { maximumFractionDigits: 0 }).format(Math.ceil(value));
}

export function setupAdvancedProjectTools() {
  document.querySelectorAll('[data-mortgage-form]').forEach((form) => {
    const inputs = {
      price: form.elements.namedItem('assumption-property-value'),
      ltv: form.elements.namedItem('assumption-ltv'),
      years: form.elements.namedItem('assumption-years'),
      rate: form.elements.namedItem('assumption-rate')
    };
    const error = form.querySelector('.mortgage-error');
    const results = form.querySelector('[data-mortgage-results]');
    const clearOutput = () => { results.hidden = true; error.hidden = true; error.textContent = ''; };
    form.addEventListener('reset', () => window.setTimeout(clearOutput, 0));
    Object.values(inputs).forEach((input) => input.addEventListener('input', clearOutput));
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const price = Number(inputs.price.value);
      const ltv = Number(inputs.ltv.value);
      const years = Number(inputs.years.value);
      const annualRate = Number(inputs.rate.value);
      const allPresent = Object.values(inputs).every((input) => input.value.trim() !== '');
      const firstInvalid = Object.values(inputs).find((input) => !input.value || !input.checkValidity());
      if (!allPresent || !Number.isSafeInteger(price) || !Number.isFinite(ltv) || !Number.isFinite(years) || !Number.isFinite(annualRate) || price <= 0 || ltv < 0 || ltv > 100 || years <= 0 || annualRate < 0) {
        error.textContent = '請填妥四個假設欄位；樓價須大於零，按揭成數須介乎 0 至 100%，年期須大於零，利率不可為負數。';
        error.hidden = false;
        results.hidden = true;
        const target = firstInvalid || inputs.price;
        target.setAttribute('aria-invalid', 'true');
        target.focus();
        return;
      }
      Object.values(inputs).forEach((input) => input.removeAttribute('aria-invalid'));
      const estimate = calculateMortgageAssumptions({ propertyValue: price, loanToValue: ltv, years, annualRate });
      if (![estimate.monthlyPayment, estimate.downPayment, estimate.stampDuty].every(Number.isFinite)) {
        error.textContent = '輸入值超出計算範圍，請調整假設數值後再試。';
        error.hidden = false;
        results.hidden = true;
        inputs.price.focus();
        return;
      }
      results.querySelector('[data-result="monthly"]').textContent = `HK$ ${formatHkd(estimate.monthlyPayment)} / 月`;
      results.querySelector('[data-result="downpayment"]').textContent = `HK$ ${formatHkd(estimate.downPayment)}`;
      results.querySelector('[data-result="stamp"]').textContent = `HK$ ${formatHkd(estimate.stampDuty)}`;
      results.hidden = false;
      error.hidden = true;
    });
  });
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const status = deriveSaleStatus(advancedProjectData[path]?.sale);
  if (['expired', 'unknown', 'sold-out'].includes(status.key)) {
    document.querySelectorAll('a.whatsapp-cta').forEach((link) => {
      link.classList.add('is-status-unverified');
      const visibleLabel = [...link.querySelectorAll('span')].find((span) => !span.hasAttribute('aria-hidden'));
      if (visibleLabel) visibleLabel.textContent = 'WhatsApp 查詢最新安排';
      link.setAttribute('aria-label', 'WhatsApp 查詢最新銷售安排及其他項目');
    });
  }
}
