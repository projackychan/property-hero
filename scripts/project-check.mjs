import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, relative, resolve, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { imageVariants } from '../src/image-variant-manifest.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = resolve(root, 'public');
const assetsDir = resolve(publicDir, 'assets');
const manifestFile = resolve(publicDir, 'manus-routes.json');
const sitemapFile = resolve(publicDir, 'sitemap.xml');
const registerFile = resolve(root, 'ASSET-RIGHTS-REGISTER.json');
const rightsOverridesFile = resolve(root, 'ASSET-RIGHTS-OVERRIDES.json');
const publicOrigin = 'https://property-showflat.com';

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}
function walkFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    return entry.isDirectory() ? walkFiles(path) : [path];
  });
}
function routeEntry(path) {
  return path === '/' ? 'index.html' : `${path.slice(1)}/index.html`;
}
function routeFromUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.origin !== publicOrigin) return null;
    return parsed.pathname.replace(/\/$/, '') || '/';
  } catch {
    return null;
  }
}
function escapeXml(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
export function renderSitemapXml(manifest) {
  const lastmod = manifest.lastmod;
  const urls = manifest.routes.map(({ path }) => {
    const escapedPath = escapeXml(path);
    return `  <url><loc>${publicOrigin}${escapedPath}</loc><lastmod>${lastmod}</lastmod></url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}
function extractLocalAssetRefs(text) {
  const refs = [];
  const pattern = /\/assets\/[A-Za-z0-9_./%+-]+/g;
  for (const match of text.matchAll(pattern)) {
    const prefix = text.slice(Math.max(0, match.index - 200), match.index);
    const hostMatch = prefix.match(/https?:\/\/([^\/'"\s<>]+)\/?$/i);
    if (hostMatch && hostMatch[1].split(':')[0].toLowerCase() !== 'property-showflat.com') continue;
    const assetPath = match[0].replace(/[?#].*$/, '');
    if (assetPath === '/assets/optimized/' || assetPath.endsWith('/optimized/')) continue;
    refs.push(assetPath);
  }
  return refs;
}
function textSourcePaths(routes) {
  return [
    'src/main.js', 'src/data/project-data.js', 'src/styles.css',
    ...routes.map(({ path }) => routeEntry(path))
  ].filter((path, index, all) => all.indexOf(path) === index && existsSync(resolve(root, path)));
}
function readSitemapEntries(xml) {
  return [...xml.matchAll(/<url>(.*?)<\/url>/gs)].map(([, body]) => ({
    loc: body.match(/<loc>(.*?)<\/loc>/)?.[1] || '',
    lastmod: body.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] || ''
  }));
}
function listAssets() {
  return walkFiles(assetsDir).map((path) => `/assets/${relative(assetsDir, path).split(sep).join('/')}`).sort();
}
function addResponsiveChildren(parentPath, children) {
  const variants = imageVariants[parentPath];
  if (!variants) return;
  const relativeBase = parentPath.slice('/assets/'.length).replace(/\.[^.]+$/, '');
  for (const format of ['avif', 'webp']) {
    for (const width of variants[format] || []) children.add(`/assets/optimized/${relativeBase}/${width}.${format}`);
  }
}

export function validateProject(mode = 'preview') {
  const errors = [];
  const notes = [];
  const summary = { mode, routes: 0, assets: 0, referencedAssets: 0, pendingRights: 0, releaseEligibleAssets: 0 };
  const fail = (message) => errors.push(message);

  for (const required of [manifestFile, sitemapFile, registerFile, rightsOverridesFile]) {
    if (!existsSync(required)) fail(`Required validation file is missing: ${relative(root, required)}`);
  }
  if (errors.length) return { ok: false, errors, notes, summary };

  const manifest = readJson(manifestFile);
  const overrides = readJson(rightsOverridesFile);
  const register = readJson(registerFile);
  const routes = manifest.routes;
  summary.routes = Array.isArray(routes) ? routes.length : 0;
  if (!Array.isArray(routes) || routes.length !== 9) fail('Route manifest must contain exactly the approved 9 routes.');
  if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(manifest.lastmod || '')) fail('Route manifest must include lastmod as YYYY-MM-DD.');
  const routePaths = (routes || []).map((route) => route.path);
  if (routePaths.some((path) => typeof path !== 'string' || !path.startsWith('/') || path.includes('?') || path.includes('#'))) fail('Every route must be an absolute pathname without query or hash.');
  if (new Set(routePaths).size !== routePaths.length) fail('The route manifest contains duplicate paths.');

  for (const path of routePaths) {
    const entry = resolve(root, routeEntry(path));
    if (!existsSync(entry)) fail(`Missing HTML entry for ${path}: ${relative(root, entry)}`);
  }
  const staticSitemap = readFileSync(sitemapFile, 'utf8');
  const sitemapEntries = readSitemapEntries(staticSitemap);
  const sitemapPaths = sitemapEntries.map((entry) => routeFromUrl(entry.loc));
  if (sitemapEntries.length !== routePaths.length || routePaths.some((path) => !sitemapPaths.includes(path)) || sitemapPaths.some((path) => !routePaths.includes(path))) {
    fail('public/sitemap.xml paths do not match public/manus-routes.json exactly.');
  }
  if (sitemapEntries.some((entry) => !entry.lastmod || entry.lastmod !== manifest.lastmod)) fail('Every static sitemap lastmod must equal manus-routes.json lastmod.');
  if (staticSitemap !== renderSitemapXml(manifest)) fail('Static sitemap differs from the generated sitemap XML (including route order or lastmod).');

  const mainJs = readFileSync(resolve(root, 'src/main.js'), 'utf8');
  const projectData = readFileSync(resolve(root, 'src/data/project-data.js'), 'utf8');
  if (!/const\s+whatsappNumber\s*=\s*['"]85253241737['"]/.test(mainJs)) fail('WhatsApp CTA number must remain 85253241737.');
  if (!/A[、／]B[、／]D戶型映射待核/.test(projectData)) fail('33 Clear Water Bay showflat mapping must remain explicitly marked pending.');

  const rows = register.rows;
  if (!Array.isArray(rows)) fail('Asset-rights register is missing its rows array.');
  const actualAssetPaths = listAssets();
  const rowByPath = new Map((rows || []).map((row) => [row.asset_path, row]));
  summary.assets = actualAssetPaths.length;
  if (register.assetCount !== actualAssetPaths.length) fail(`Asset register count ${register.assetCount} does not match public/assets count ${actualAssetPaths.length}.`);
  if (rowByPath.size !== actualAssetPaths.length || actualAssetPaths.some((path) => !rowByPath.has(path)) || [...rowByPath.keys()].some((path) => !actualAssetPaths.includes(path))) {
    fail('Asset-rights register paths do not match every file under public/assets. Regenerate the register.');
  }

  const sourcePaths = textSourcePaths(routes);
  const directRefs = new Map();
  for (const sourcePath of sourcePaths) {
    const text = readFileSync(resolve(root, sourcePath), 'utf8');
    for (const assetPath of extractLocalAssetRefs(text)) {
      if (!directRefs.has(assetPath)) directRefs.set(assetPath, new Set());
      directRefs.get(assetPath).add(sourcePath);
    }
  }
  const expectedReferenced = new Set(directRefs.keys());
  for (const assetPath of directRefs.keys()) {
    const absolutePath = resolve(publicDir, `.${assetPath}`);
    if (!existsSync(absolutePath)) fail(`Live source references missing local asset: ${assetPath}`);
    addResponsiveChildren(assetPath, expectedReferenced);
  }
  for (const assetPath of expectedReferenced) {
    if (!rowByPath.has(assetPath)) fail(`Referenced asset is absent from the rights register: ${assetPath}`);
  }

  for (const assetPath of actualAssetPaths) {
    const row = rowByPath.get(assetPath);
    if (!row) continue;
    const absolutePath = resolve(publicDir, `.${assetPath}`);
    const expectedReference = expectedReferenced.has(assetPath);
    const listedReference = row.reference_status === 'referenced';
    if (expectedReference !== listedReference) fail(`Asset usage status is stale for ${assetPath}; regenerate the register.`);
    const hash = createHash('sha256').update(readFileSync(absolutePath)).digest('hex');
    if (row.sha256 !== hash) fail(`Asset hash mismatch for ${assetPath}; regenerate the register.`);
    if (!['cc0', 'licensed', 'pending', 'restricted'].includes(row.rights_status)) fail(`Invalid rights status for ${assetPath}.`);
    if (['cc0', 'licensed'].includes(row.rights_status) && (!row.rights_evidence || !row.license)) fail(`Approved asset needs a license and evidence: ${assetPath}`);
    const overridePath = row.derived_from || assetPath;
    const declaredRights = overrides.assets?.[overridePath]?.rights_status || 'pending';
    if (row.rights_status !== declaredRights) fail(`Rights state in register does not match the authoritative overrides file for ${assetPath}.`);
    if (row.rights_status === 'pending' || row.rights_status === 'restricted') summary.pendingRights += 1;
    else summary.releaseEligibleAssets += 1;
    if (expectedReference) summary.referencedAssets += 1;
  }

  if (mode === 'release' || mode === 'release-output') {
    if (summary.pendingRights > 0) fail(`Release blocked: ${summary.pendingRights} of ${summary.assets} public assets are pending/restricted. Only assets explicitly licensed in ASSET-RIGHTS-OVERRIDES.json may enter a release bundle.`);
  }

  if (mode === 'build-output' || mode === 'release-output') {
    const outDir = mode === 'release-output' ? 'dist-release' : 'dist-preview';
    const outputPath = resolve(root, outDir);
    if (!existsSync(outputPath)) fail(`Expected Vite build output directory is missing: ${outDir}`);
    for (const path of routePaths) {
      if (!existsSync(resolve(outputPath, routeEntry(path)))) fail(`Build output is missing route entry: ${routeEntry(path)}`);
    }
    const generatedSitemapFile = resolve(outputPath, 'sitemap.xml');
    if (!existsSync(generatedSitemapFile)) fail(`Build output is missing ${outDir}/sitemap.xml.`);
    else if (readFileSync(generatedSitemapFile, 'utf8') !== renderSitemapXml(manifest)) fail(`Generated ${outDir}/sitemap.xml differs from route manifest.`);
    const previewMarker = resolve(outputPath, 'PREVIEW-ONLY.txt');
    if (mode === 'build-output' && !existsSync(previewMarker)) fail('Preview build is missing its PREVIEW-ONLY marker.');
    if (mode === 'release-output' && existsSync(previewMarker)) fail('Release output must not contain the PREVIEW-ONLY marker.');
  }

  return { ok: errors.length === 0, errors, notes, summary };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const mode = process.argv[2] || 'preview';
  if (!['preview', 'release', 'build-output', 'release-output'].includes(mode)) {
    console.error('Usage: node scripts/project-check.mjs [preview|release|build-output|release-output]');
    process.exit(2);
  }
  const result = await validateProject(mode);
  console.log(`Project checks (${mode}): ${result.ok ? 'PASS' : 'FAIL'}`);
  console.log(JSON.stringify(result.summary, null, 2));
  for (const note of result.notes) console.log(`NOTE: ${note}`);
  for (const error of result.errors) console.error(`ERROR: ${error}`);
  process.exit(result.ok ? 0 : 1);
}
