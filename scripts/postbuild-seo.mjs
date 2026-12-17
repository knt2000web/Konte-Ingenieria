import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

const escapeHtmlAttr = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const escapeHtmlText = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const replaceTag = (html, pattern, replacement) =>
  html.replace(pattern, () => replacement);

const applySeoAndRootToTemplate = (template, routeMeta, appHtml) => {
  let html = template;

  html = replaceTag(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(routeMeta.title)}</title>`
  );

  html = replaceTag(
    html,
    /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="description" content="${escapeHtmlAttr(routeMeta.description)}">`
  );

  html = replaceTag(
    html,
    /<meta\s+name=["']keywords["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="keywords" content="${escapeHtmlAttr(routeMeta.keywords)}">`
  );

  html = replaceTag(
    html,
    /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtmlAttr(routeMeta.canonical)}">`
  );

  html = replaceTag(
    html,
    /<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtmlAttr(routeMeta.canonical)}">`
  );

  html = replaceTag(
    html,
    /<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(routeMeta.title)}">`
  );

  html = replaceTag(
    html,
    /<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(routeMeta.description)}">`
  );

  html = replaceTag(
    html,
    /<meta\s+property=["']og:image["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtmlAttr(routeMeta.image)}">`
  );

  html = replaceTag(
    html,
    /<meta\s+name=["']twitter:title["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(routeMeta.title)}">`
  );

  html = replaceTag(
    html,
    /<meta\s+name=["']twitter:description["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(routeMeta.description)}">`
  );

  html = replaceTag(
    html,
    /<meta\s+name=["']twitter:image["']\s+content=["'][^"']*["']\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtmlAttr(routeMeta.image)}">`
  );

  const robotsContent = routeMeta.noindex ? 'noindex, nofollow' : 'index, follow';
  const headExtras = [
    `    <meta name="robots" content="${robotsContent}">`,
    routeMeta.jsonLd
      ? `    <script type="application/ld+json" data-seo-route="true">${JSON.stringify(routeMeta.jsonLd)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  html = replaceTag(html, /<\/head>/i, `${headExtras}\n  </head>`);
  html = replaceTag(html, /<div id=["']root["']><\/div>/i, `<div id="root">${appHtml}</div>`);

  return html;
};

const buildSitemapXml = (routes, todayIso) => {
  const entries = routes
    .filter((r) => !r.noindex)
    .map(
      (r) => `  <url>
    <loc>${escapeHtmlText(r.canonical)}</loc>
    <lastmod>${todayIso}</lastmod>
    <changefreq>${r.changefreq || 'monthly'}</changefreq>
    <priority>${r.priority || '0.8'}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
};

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`No existe ${templatePath}. Ejecute primero vite build.`);
  }

  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`No existe ${ssrEntryPath}. Ejecute vite build --ssr.`);
  }

  const templateHtml = fs.readFileSync(templatePath, 'utf-8');
  const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
  const { render, getAllSeoRoutes } = ssrModule;

  const routes = getAllSeoRoutes();
  let renderedCount = 0;

  for (const routeMeta of routes) {
    const appHtml = render(routeMeta.path);
    const fullHtml = applySeoAndRootToTemplate(templateHtml, routeMeta, appHtml);

    if (routeMeta.path === '/') {
      fs.writeFileSync(templatePath, fullHtml, 'utf-8');
    } else {
      const relativeDir = routeMeta.path.replace(/^\/+/, '');
      const targetDir = path.join(DIST_DIR, relativeDir);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), fullHtml, 'utf-8');
    }
    renderedCount += 1;
  }

  const todayIso = new Date().toISOString().slice(0, 10);
  const sitemapXml = buildSitemapXml(routes, todayIso);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(
    `[postbuild-seo] Pre-renderizadas ${renderedCount} rutas con HTML estatico y canonicals unicos + sitemap.xml (${routes.length} URLs).`
  );
}

run().catch((err) => {
  console.error('[postbuild-seo] Error fatal:', err);
  process.exit(1);
});
