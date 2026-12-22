import assert from 'node:assert/strict';
import { preview } from 'vite';

// Use real HTTP requests so a 200 response containing the SPA fallback fails.
const server = await preview({ preview: { host: '127.0.0.1' } });
const base = server.resolvedUrls.local[0];
const path = '/custom-software-development';
const canonical = 'https://www.asthasoftindia.com' + path;

async function get(url) {
  const response = await fetch(new URL(url, base), { redirect: 'manual' });
  assert.equal(response.status, 200, url);
  return response.text();
}

try {
  const sitemap = await get('/sitemap.xml');
  assert.ok(sitemap.includes('<loc>' + canonical + '</loc>'));
  assert.match(await get('/robots.txt'), /Allow: \//);
  for (const [, location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const route = new URL(location).pathname;
    const html = await get(route);
    assert.ok(html.includes('<link rel="canonical" href="' + location + '"'), route);
    assert.ok(html.includes('data-route="' + route + '"'), route);
    if (['/', '/our-work', '/mobile-app-development-company'].includes(route)) {
      assert.ok(html.includes('href="' + path + '"'), route);
    }
  }

  const html = await get(path);
  const body = html.split('<body')[1];
  const title = 'Custom Software Development Company in India';
  assert.equal(html.match(/<title>(.*?)<\/title>/)?.[1], title + ' | Asthasoft');
  assert.equal(body.match(/<h1\b/g)?.length, 1);
  assert.equal(body.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1], title);
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.match(description, /custom software in India/);
  assert.ok(html.includes(`property="og:url" content="${canonical}"`));
  for (const tag of ['og:description', 'twitter:description']) {
    assert.ok(html.includes(`"${tag}" content="${description}"`), tag);
  }
  assert.equal(html.match(/rel="canonical"/g)?.length, 1);
  assert.doesNotMatch(html, /noindex/i);
  const graphs = Array.from(html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs),
    ([, data]) => JSON.parse(data)).flatMap(data => data['@graph'] ?? data);
  const faq = graphs.filter(item => item['@type'] === 'FAQPage');
  assert.equal(faq.length, 1);
  assert.equal(graphs.find(item => item['@type'] === 'Service')?.url, canonical);
  assert.equal(graphs.find(item => item['@type'] === 'BreadcrumbList')?.itemListElement.at(-1).item, canonical);
  const details = body.match(/<main\b[^>]*>(.*?)<\/main>/s)?.[1];
  assert.ok(details);
  assert.equal(faq[0].mainEntity.length, details.match(/<details\b/g)?.length);
  for (const question of faq[0].mainEntity) {
    const text = details.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
    assert.ok(text.includes(question.name) && text.includes(question.acceptedAnswer.text), question.name);
  }
  for (const [, id] of body.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(body.includes('id="' + id + '"'), id);
  }
  assert.match(await get('/custom-software-project-brief.txt'), /Custom software project brief/);
  console.log('All sitemap routes and the custom software SEO checks passed.');
} finally {
  await server.close();
}
