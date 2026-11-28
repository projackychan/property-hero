import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const routeEntries = {
  '/projects': 'projects/index.html',
  '/la-mirabelle': 'la-mirabelle/index.html',
  '/mount-grand': 'mount-grand/index.html',
  '/the-atlas': 'projects/index.html',
  '/sierra-sea': 'projects/index.html',
  '/chester-ii': 'projects/index.html',
  '/park-silicon': 'projects/index.html',
  '/33-clear-water-bay': 'projects/index.html'
};

function routeHtmlPlugin() {
  const rewrite = (server) => {
    server.middlewares.use((request, response, next) => {
      const pathname = request.url?.split('?')[0];
      const entry = routeEntries[pathname];
      if (entry) request.url = `/${entry}`;
      next();
    });
  };

  return {
    name: 'route-html-entrypoints',
    configureServer: rewrite,
    configurePreviewServer: rewrite
  };
}

export default defineConfig({
  plugins: [routeHtmlPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projects: resolve(__dirname, 'projects/index.html'),
        laMirabelle: resolve(__dirname, 'la-mirabelle/index.html'),
        mountGrand: resolve(__dirname, 'mount-grand/index.html')
      }
    }
  }
});
