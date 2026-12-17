import React, { useEffect } from 'react';

export interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export const SITE_URL = 'https://www.konteingenieria.com';

const toAbsoluteUrl = (pathOrUrl: string): string => {
  if (!pathOrUrl) return `${SITE_URL}/`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const clean = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${clean}`;
};

const upsertMeta = (attrName: 'name' | 'property', attrValue: string, content: string) => {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  image,
  url,
  noindex = false,
  jsonLd,
}) => {
  useEffect(() => {
    if (typeof document === 'undefined') return;

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }

    if (image) {
      const absoluteImage = toAbsoluteUrl(image);
      upsertMeta('property', 'og:image', absoluteImage);
      upsertMeta('name', 'twitter:image', absoluteImage);
    }

    const currentPath =
      typeof window !== 'undefined'
        ? window.location.pathname === '/'
          ? '/'
          : window.location.pathname.replace(/\/+$/, '') || '/'
        : '/';

    const canonicalUrl = url ? toAbsoluteUrl(url) : `${SITE_URL}${currentPath}`;
    upsertMeta('property', 'og:url', canonicalUrl);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', canonicalUrl);

    const existingRouteLd = document.querySelector('script[data-seo-route="true"]');
    if (jsonLd) {
      const ldEl = existingRouteLd || document.createElement('script');
      ldEl.setAttribute('type', 'application/ld+json');
      ldEl.setAttribute('data-seo-route', 'true');
      ldEl.textContent = JSON.stringify(jsonLd);
      if (!existingRouteLd) {
        document.head.appendChild(ldEl);
      }
    } else if (existingRouteLd) {
      existingRouteLd.remove();
    }
  }, [title, description, keywords, image, url, noindex, jsonLd]);

  return null;
};

export default SEO;
