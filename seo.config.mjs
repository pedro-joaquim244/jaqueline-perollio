// The optional canonical URL never determines asset paths.
export function normalizeSiteUrl(value) {
  if (!value) return '';
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('A URL do site deve ser uma origem HTTP(S), sem caminho, credenciais, parametros ou fragmento.');
  }
  return url.origin + '/';
}

export function resolveSiteUrl(env) {
  const vercelHost = env.VERCEL_ENV === 'production'
    ? env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL
    : env.VERCEL_URL;
  return normalizeSiteUrl(env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : ''));
}
