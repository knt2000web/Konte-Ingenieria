import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';
import { getAllSeoRoutes, getSeoMetaForPath } from './seoRegistry';

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}

export { getAllSeoRoutes, getSeoMetaForPath };
