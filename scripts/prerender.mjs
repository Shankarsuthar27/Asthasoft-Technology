import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteHtml(template, routeHtml, seo, siteUrl) {
  const url = `${siteUrl}${seo.path}`;
  const safeTitle = escapeHtmlText(seo.title);
  const safeTitleAttr = escapeHtmlAttr(seo.title);
  const safeDescAttr = escapeHtmlAttr(seo.description);
  const safeUrlAttr = escapeHtmlAttr(url);

  let output = template;

  output = output.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  output = output.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${safeDescAttr}" />`
  );
  output = output.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${safeUrlAttr}" />`
  );
  output = output.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );
  output = output.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );
  output = output.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${safeUrlAttr}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );
  output = output.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  if (seo.schema) {
    const schemaScript = `    <script id="route-schema" type="application/ld+json">${JSON.stringify(seo.schema).replace(/</g, '\\u003c')}</script>\n  </head>`;
    output = output.replace(/<\/head>/i, schemaScript);
  }

  output = output.replace(
    '<div id="root"></div>',
    () => `<div id="root" data-route="${escapeHtmlAttr(seo.path)}">${routeHtml}</div>`
  );

  return output;
}

async function main() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');

  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  const { renderRoute, PRERENDER_ROUTES, SITE_URL } = await import(pathToFileURL(ssrEntryPath).href);

  for (const route of PRERENDER_ROUTES) {
    const { html, seo } = renderRoute(route);
    const fullHtml = applyRouteHtml(template, html, seo, SITE_URL);
    if (seo.path !== route || !fullHtml.includes(`data-route="${route}"`) ||
        !fullHtml.includes(`<link rel="canonical" href="${SITE_URL}${route}"`)) {
      throw new Error(`Missing prerendered content or canonical for ${route}`);
    }

    if (route === '/') {
      fs.writeFileSync(templatePath, fullHtml, 'utf8');
      console.log(`Prerendered / -> ${path.relative(ROOT_DIR, templatePath)}`);
    } else {
      const routeDir = path.join(DIST_DIR, route.slice(1));
      fs.mkdirSync(routeDir, { recursive: true });
      const outFile = path.join(routeDir, 'index.html');
      fs.writeFileSync(outFile, fullHtml, 'utf8');
      console.log(`Prerendered ${route} -> ${path.relative(ROOT_DIR, outFile)}`);
    }
  }

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
}

main().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
