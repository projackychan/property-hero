import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, extname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assets, assetMeta, hubProjects, projectMedia, projectFaqs, task4PageContent } from '../src/data/project-data.js';
import { imageVariants } from '../src/image-variant-manifest.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicAssets = resolve(root, 'public/assets');
const overrideFile = resolve(root, 'ASSET-RIGHTS-OVERRIDES.json');
const jsonFile = resolve(root, 'ASSET-RIGHTS-REGISTER.json');
const csvFile = resolve(root, 'ASSET-RIGHTS-REGISTER.csv');

function walkFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(dir, entry.name);
    return entry.isDirectory() ? walkFiles(path) : [path];
  });
}
function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex');
}
function normalizeAssetPath(value) {
  return value.replace(/[?#].*$/, '').replaceAll('\\', '/');
}
function extractLocalAssetRefs(text) {
  const refs = [];
  const pattern = /\/assets\/[A-Za-z0-9_./%+-]+/g;
  for (const match of text.matchAll(pattern)) {
    const prefix = text.slice(Math.max(0, match.index - 200), match.index);
    const hostMatch = prefix.match(/https?:\/\/([^\/'\"\s<>]+)\/?$/i);
    if (hostMatch && hostMatch[1].split(':')[0].toLowerCase() !== 'property-showflat.com') continue;
    const assetPath = normalizeAssetPath(match[0]);
    if (assetPath === '/assets/optimized/' || assetPath.endsWith('/optimized/')) continue;
    refs.push(assetPath);
  }
  return refs;
}
function collectAssetStrings(value, output = new Set()) {
  if (typeof value === 'string') {
    for (const assetPath of extractLocalAssetRefs(value)) output.add(assetPath);
  } else if (Array.isArray(value)) {
    for (const child of value) collectAssetStrings(child, output);
  } else if (value && typeof value === 'object') {
    for (const child of Object.values(value)) collectAssetStrings(child, output);
  }
  return output;
}
function addDataRoutes(value, route, routesByPath) {
  for (const assetPath of collectAssetStrings(value)) {
    if (!routesByPath.has(assetPath)) routesByPath.set(assetPath, new Set());
    routesByPath.get(assetPath).add(route);
  }
}
function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}

if (!existsSync(publicAssets)) throw new Error(`Missing assets directory: ${publicAssets}`);
if (!existsSync(overrideFile)) throw new Error(`Missing rights override file: ${overrideFile}`);
const overrides = JSON.parse(readFileSync(overrideFile, 'utf8'));
if (overrides.schemaVersion !== 1 || !overrides.assets || typeof overrides.assets !== 'object') {
  throw new Error('ASSET-RIGHTS-OVERRIDES.json has an unsupported schema');
}
const sourceFiles = [
  'src/main.js', 'src/data/project-data.js', 'src/styles.css',
  'index.html', 'projects/index.html', 'la-mirabelle/index.html', 'mount-grand/index.html',
  'the-atlas/index.html', 'sierra-sea/index.html', 'chester-ii/index.html',
  'park-silicon/index.html', '33-clear-water-bay/index.html'
].filter((relPath) => existsSync(resolve(root, relPath)));
const sourceTexts = new Map(sourceFiles.map((relPath) => [relPath, readFileSync(resolve(root, relPath), 'utf8')]));
const directReferences = new Map();
const routesByPath = new Map();
const metadataByPath = new Map();

// Associate structured records with their route. Source presence is tracked separately below.
for (const project of hubProjects) addDataRoutes(project, project.slug || 'shared', routesByPath);
for (const dataSet of [projectMedia, projectFaqs, task4PageContent]) {
  for (const [route, record] of Object.entries(dataSet)) addDataRoutes(record, route, routesByPath);
}
for (const [key, assetPath] of Object.entries(assets)) {
  const metadata = assetMeta[key];
  if (metadata) metadataByPath.set(assetPath, { key, ...metadata });
}

for (const [sourceFile, text] of sourceTexts) {
  for (const assetPath of extractLocalAssetRefs(text)) {
    if (!directReferences.has(assetPath)) directReferences.set(assetPath, new Set());
    directReferences.get(assetPath).add(sourceFile);
    if (/\/index\.html$/.test(sourceFile)) {
      const directory = relative(root, dirname(resolve(root, sourceFile))).split(sep).join('/');
      const route = directory === '.' ? '/' : `/${directory}`;
      if (!routesByPath.has(assetPath)) routesByPath.set(assetPath, new Set());
      routesByPath.get(assetPath).add(route);
    }
  }
}

// Track every responsive derivative back to its original image; the optimized manifest itself is not a use.
const derivedFrom = new Map();
for (const [sourcePath, variants] of Object.entries(imageVariants)) {
  const isUsed = directReferences.has(sourcePath) || routesByPath.has(sourcePath);
  if (!isUsed) continue;
  const sourceRelative = sourcePath.slice('/assets/'.length).replace(/\.[^.]+$/, '');
  for (const format of ['avif', 'webp']) {
    for (const width of variants[format] || []) {
      const childPath = `/assets/optimized/${sourceRelative}/${width}.${format}`;
      derivedFrom.set(childPath, sourcePath);
      if (!routesByPath.has(childPath)) routesByPath.set(childPath, new Set());
      for (const route of routesByPath.get(sourcePath) || []) routesByPath.get(childPath).add(route);
    }
  }
}

const files = walkFiles(publicAssets).sort((a, b) => a.localeCompare(b));
const allAssetPaths = new Set(files.map((path) => `/assets/${relative(publicAssets, path).split(sep).join('/')}`));
for (const [assetPath, override] of Object.entries(overrides.assets)) {
  if (!allAssetPaths.has(assetPath)) throw new Error(`Rights override points to an absent asset: ${assetPath}`);
  if (!['cc0', 'licensed', 'pending', 'restricted'].includes(override.rights_status)) {
    throw new Error(`Invalid rights_status for ${assetPath}`);
  }
  if (['cc0', 'licensed'].includes(override.rights_status) && !String(override.evidence || '').trim()) {
    throw new Error(`Approved rights status requires evidence: ${assetPath}`);
  }
}

const rows = files.map((absolutePath) => {
  const relPath = relative(publicAssets, absolutePath).split(sep).join('/');
  const assetPath = `/assets/${relPath}`;
  const parentPath = derivedFrom.get(assetPath) || assetPath;
  const directSources = [...(directReferences.get(assetPath) || [])].sort();
  const parentSources = parentPath !== assetPath ? [...(directReferences.get(parentPath) || [])].sort() : [];
  const referenced = directSources.length > 0 || parentSources.length > 0;
  const override = overrides.assets[parentPath] || overrides.assets[assetPath] || {};
  const metadata = metadataByPath.get(parentPath) || metadataByPath.get(assetPath) || {};
  const isDerived = parentPath !== assetPath;
  const fileType = extname(absolutePath).slice(1).toLowerCase() || 'unknown';
  const routes = [...(routesByPath.get(parentPath) || routesByPath.get(assetPath) || [])].sort();
  const referenceFiles = [...new Set([...directSources, ...parentSources])].sort();
  const rightsStatus = override.rights_status || 'pending';
  const rightsEvidence = override.evidence
    ? (isDerived ? `繼承自 ${parentPath}：${override.evidence}` : override.evidence)
    : '未找到此素材的網站展示權證據；來源可追溯或官方發布不等於已獲再用許可。';
  const rightsNotes = rightsStatus === 'pending'
    ? '僅限內部 Preview；release bundle 必須阻擋。保留原水印與性質標示。'
    : rightsStatus === 'restricted'
      ? '未取得明確許可前不可納入 Preview 以外用途。'
      : '請依權利證據、範圍及署名要求逐項複核。';
  return {
    asset_path: assetPath,
    sha256: sha256(absolutePath),
    file_type: fileType,
    reference_status: referenced ? 'referenced' : 'not-referenced-in-live-source',
    referenced_in: referenceFiles,
    routes,
    derived_from: isDerived ? parentPath : '',
    source_status: metadata.sourceStatus || (isDerived ? 'inherited-from-source-record' : 'not-recorded'),
    source_record: metadata.key || '',
    rights_status: rightsStatus,
    license: override.license || '',
    rights_evidence: rightsEvidence,
    rights_evidence_scope: override.evidence_scope || (isDerived ? 'inherits only when source rights expressly cover derivatives' : ''),
    notes: rightsNotes
  };
});

const untrackedRefs = [...directReferences.keys()].filter((assetPath) => !allAssetPaths.has(assetPath));
if (untrackedRefs.length) throw new Error(`Referenced local assets not present under public/assets:\n${untrackedRefs.join('\n')}`);
for (const [assetPath, variants] of Object.entries(imageVariants)) {
  const isUsed = directReferences.has(assetPath) || routesByPath.has(assetPath);
  if (!isUsed) continue;
  const sourceRelative = assetPath.slice('/assets/'.length).replace(/\.[^.]+$/, '');
  for (const format of ['avif', 'webp']) {
    for (const width of variants[format] || []) {
      const variantPath = `/assets/optimized/${sourceRelative}/${width}.${format}`;
      if (!allAssetPaths.has(variantPath)) throw new Error(`Missing responsive image derivative for ${assetPath}: ${variantPath}`);
    }
  }
}

const register = {
  schemaVersion: 1,
  authority: 'ASSET-RIGHTS-OVERRIDES.json; unknown or missing rights default to pending',
  scope: 'Every file physically present under public/assets, including responsive derivatives and unused/legacy files',
  assetCount: rows.length,
  rows
};
writeFileSync(jsonFile, `${JSON.stringify(register, null, 2)}\n`, 'utf8');
const columns = ['asset_path', 'sha256', 'file_type', 'reference_status', 'referenced_in', 'routes', 'derived_from', 'source_status', 'source_record', 'rights_status', 'license', 'rights_evidence', 'rights_evidence_scope', 'notes'];
const csv = [columns.map(csvCell).join(','), ...rows.map((row) => columns.map((column) => csvCell(Array.isArray(row[column]) ? row[column].join('; ') : row[column])).join(','))].join('\n') + '\n';
writeFileSync(csvFile, csv, 'utf8');
const summary = rows.reduce((acc, row) => {
  acc[row.rights_status] = (acc[row.rights_status] || 0) + 1;
  if (row.reference_status === 'referenced') acc.referenced += 1;
  else acc.notReferenced += 1;
  return acc;
}, { referenced: 0, notReferenced: 0 });
console.log(`Generated complete rights register for ${rows.length} assets.`);
console.log(JSON.stringify(summary, null, 2));
console.log(`JSON: ${relative(root, jsonFile)}\nCSV:  ${relative(root, csvFile)}`);
