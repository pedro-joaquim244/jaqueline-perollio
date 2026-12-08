export const DEFAULT_SITE_URL = 'https://pedro-joaquim244.github.io/jaqueline-perollio/';

export function normalizeSiteUrl(value = DEFAULT_SITE_URL) {
  const url = new URL(value);
  url.search = '';
  url.hash = '';
  if (!url.pathname.endsWith('/')) url.pathname += '/';
  return url.href;
}

export function getBasePath(siteUrl) {
  return new URL(siteUrl).pathname || '/';
}
