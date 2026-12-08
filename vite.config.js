import { defineConfig } from 'vite';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderSitemapXml, validateProject } from './scripts/project-check.mjs';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const routesFile = resolve(rootDir, 'public/manus-routes.json');
const buildMode = process.env.PROPERTY_HERO_BUILD_MODE === 'release' ? 'release' : 'preview';
const outputDir = buildMode === 'release' ? 'dist-release' : 'dist-preview';

function loadManifest() {
  const manifest = JSON.parse(readFileSync(routesFile, 'utf8'));
  if (!Array.isArray(manifest.routes) || manifest.routes.length !== 9) {
    throw new Error('public/manus-routes.json must contain the approved 9 routes');
  }
  const paths = manifest.routes.map(({ path }) => path);
  if (paths.some((path) => typeof path !== 'string' || !path.startsWith('/') || path.includes('?') || path.includes('#'))) {
    throw new Error('Every route path must be an absolute path without query or hash');
  }
  if (new Set(paths).size !== paths.length) throw new Error('public/manus-routes.json contains duplicate route paths');
  return manifest;
}
function entryForRoute(path) {
  return path === '/' ? 'index.html' : `${path.slice(1)}/index.html`;
}
function routeName(path) {
  return path === '/' ? 'home' : path.slice(1).replace(/[^a-zA-Z0-9_-]+/g, '-');
}
function routeHtmlPlugin() {
  const routeEntries = Object.fromEntries(loadManifest().routes.map(({ path }) => [path, entryForRoute(path)]));
  const rewrite = (server, preview = false) => {
    server.middlewares.use((request, response, next) => {
      const rawUrl = request.url || '/';
      const [pathnameRaw, query = ''] = rawUrl.split('?');
      const pathname = pathnameRaw.length > 1 ? pathnameRaw.replace(/\/$/, '') : pathnameRaw;
      if (pathname === '/sitemap.xml') {
        response.statusCode = 200;
        response.setHeader('Content-Type', 'application/xml; charset=utf-8');
        response.end(renderSitemapXml(loadManifest()));
        return;
      }
      const entry = routeEntries[pathname];
      if (entry) {
        request.url = `/${entry}${query ? `?${query}` : ''}`;
        next();
        return;
      }
      if (!pathname.startsWith('/assets/') && !/\.[^/]+$/.test(pathname) && pathname !== '/') {
        response.statusCode = 404;
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        const indexFile = resolve(rootDir, preview ? `${outputDir}/index.html` : 'index.html');
        response.end(readFileSync(indexFile));
        return;
      }
      next();
    });
  };

  return {
    name: 'route-manifest-seo-preview-gate',
    buildStart() {
      if (buildMode === 'release') {
        const result = validateProject('release');
        if (!result.ok) this.error(`Release build blocked by project checks:\n${result.errors.join('\n')}`);
      }
    },
    configureServer: (server) => rewrite(server, false),
    configurePreviewServer: (server) => rewrite(server, true),
    closeBundle() {
      const outputPath = resolve(rootDir, outputDir);
      if (!existsSync(outputPath)) throw new Error(`Vite ${buildMode} output directory was not created`);
      writeFileSync(resolve(outputPath, 'sitemap.xml'), renderSitemapXml(loadManifest()), 'utf8');
      if (buildMode === 'preview') {
        writeFileSync(resolve(outputPath, 'PREVIEW-ONLY.txt'), 'Preview-only build. Asset display rights are not cleared for public release.\n', 'utf8');
      }
    }
  };
}

const manifest = loadManifest();
const buildInputs = Object.fromEntries(manifest.routes.map(({ path }) => {
  const entry = entryForRoute(path);
  const entryPath = resolve(rootDir, entry);
  if (!existsSync(entryPath)) throw new Error(`Missing HTML entry for route ${path}: ${entry}`);
  return [routeName(path), entryPath];
}));

export default defineConfig({
  plugins: [routeHtmlPlugin()],
  server: { allowedHosts: ['3100-ijn2u6d7hi67klt7yj9fk-61f70944.sg1.manus.computer'] },
  preview: { allowedHosts: ['3100-ijn2u6d7hi67klt7yj9fk-61f70944.sg1.manus.computer'] },
  build: {
    outDir: outputDir,
    rollupOptions: { input: buildInputs }
  }
});
