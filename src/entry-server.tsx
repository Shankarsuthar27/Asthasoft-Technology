import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { getSeoConfig } from './utils/seo';

export { PRERENDER_ROUTES, SITE_URL } from './utils/seo';

export function renderRoute(path: string) {
  const seo = getSeoConfig(path);
  const html = renderToString(
    <React.StrictMode>
      <App initialPath={path} />
    </React.StrictMode>
  );

  return { html, seo };
}
