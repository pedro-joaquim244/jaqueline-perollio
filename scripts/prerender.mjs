import { access, readdir, readFile, unlink, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import sharp from 'sharp';
import { createServer } from 'vite';
import { DEFAULT_SITE_URL, normalizeSiteUrl } from '../seo.config.mjs';

const root = process.cwd();
const dist = resolve(root, 'dist');
const defaultUrl = normalizeSiteUrl(process.env.VITE_SITE_URL || DEFAULT_SITE_URL);

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function setMeta(html, attribute, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<meta\\s+${attribute}="${escapedKey}"\\s+content="[^"]*"\\s*\\/?>`);
  if (!pattern.test(html)) throw new Error(`Meta tag ${attribute}="${key}" was not found in index.html`);
  return html.replace(pattern, `<meta ${attribute}="${key}" content="${escapeHtml(value)}" />`);
}

function buildStructuredData({ site, contact, seo }, canonical, description) {
  const personId = `${canonical}#professional`;
  const person = {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    url: canonical,
    image: `${canonical}${seo.image}`,
    jobTitle: 'Psicóloga e especialista em Neuropsicologia',
    knowsAbout: [
      'Neuropsicologia',
      'Avaliação neuropsicológica',
      'Intervenção neuropsicológica',
      'Terapia Cognitivo-Comportamental',
      'Análise do Comportamento',
      'Atendimento psicológico infantil',
      'Neurodivergência',
      'Transtorno do Espectro Autista',
      'Deficiência Intelectual',
      'Educação Especial',
    ],
  };

  if (contact.crp) person.identifier = { '@type': 'PropertyValue', propertyID: 'CRP', value: contact.crp };
  const sameAs = [contact.instagramUrl, contact.mapsUrl].filter(Boolean);
  if (sameAs.length) person.sameAs = sameAs;
  const contactPoint = {};
  if (contact.telephone || contact.whatsapp) contactPoint.telephone = contact.telephone || contact.whatsapp;
  if (contact.email) contactPoint.email = contact.email;
  if (Object.keys(contactPoint).length) {
    person.contactPoint = { '@type': 'ContactPoint', contactType: 'agendamentos e informações', ...contactPoint };
  }

  const servedPlace = contact.city && contact.state
    ? { '@type': 'Place', name: `${contact.city}, ${contact.state}` }
    : contact.location ? { '@type': 'Place', name: contact.location } : undefined;
  const psychologicalCare = {
    '@type': 'Service',
    '@id': `${canonical}#acompanhamento-psicologico`,
    name: 'Acompanhamento psicológico',
    serviceType: 'Atendimento psicológico',
    description: 'Atendimento psicológico em modalidade online e presencial, conforme apresentado no site.',
    provider: { '@id': personId },
    url: `${canonical}#atendimento`,
  };
  const neuropsychology = {
    '@type': 'Service',
    '@id': `${canonical}#neuropsicologia`,
    name: 'Avaliação e intervenção neuropsicológica',
    serviceType: 'Neuropsicologia',
    description: 'Avaliação e intervenção neuropsicológica, conforme apresentado no site.',
    provider: { '@id': personId },
    url: `${canonical}#atendimento`,
  };
  if (servedPlace) {
    psychologicalCare.areaServed = servedPlace;
    neuropsychology.areaServed = servedPlace;
  }

  const graph = [
    {
      '@type': 'WebSite',
      '@id': `${canonical}#website`,
      url: canonical,
      name: `${site.name} | Psicologia e Neuropsicologia`,
      inLanguage: 'pt-BR',
      publisher: { '@id': personId },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: seo.title,
      description,
      inLanguage: 'pt-BR',
      isPartOf: { '@id': `${canonical}#website` },
      about: { '@id': personId },
    },
    person,
    psychologicalCare,
    neuropsychology,
  ];

  // Dados locais só entram no schema LocalBusiness quando há endereço completo.
  if (contact.streetAddress && contact.city && contact.state) {
    const professionalService = {
      '@type': 'ProfessionalService',
      '@id': `${canonical}#consultorio`,
      name: site.name,
      url: canonical,
      image: `${canonical}${seo.image}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: contact.streetAddress,
        addressLocality: contact.city,
        addressRegion: contact.state,
        addressCountry: 'BR',
      },
      provider: { '@id': personId },
      hasMap: contact.mapsUrl || undefined,
    };
    if (contact.postalCode) professionalService.address.postalCode = contact.postalCode;
    if (contact.telephone || contact.whatsapp) professionalService.telephone = contact.telephone || contact.whatsapp;
    const latitude = Number(contact.latitude);
    const longitude = Number(contact.longitude);
    if (contact.latitude && contact.longitude && Number.isFinite(latitude) && Number.isFinite(longitude)) {
      professionalService.geo = {
        '@type': 'GeoCoordinates',
        latitude,
        longitude,
      };
    }
    if (contact.openingHours?.length) {
      professionalService.openingHoursSpecification = contact.openingHours;
    }
    graph.push(professionalService);
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

async function createSocialImage(site) {
  const imagePath = resolve(root, 'public', site.seo.image);
  const outputPath = resolve(dist, 'images', 'og-jaqueline-perollio.webp');
  const textOverlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <path d="M80 130h72" stroke="#b75040" stroke-width="2" />
    <text x="80" y="215" fill="#302b2c" font-family="Georgia,serif" font-size="66">Jaqueline Andreza</text>
    <text x="80" y="292" fill="#302b2c" font-family="Georgia,serif" font-size="66">Perollio</text>
    <text x="82" y="370" fill="#943b31" font-family="Arial,sans-serif" font-size="22" letter-spacing="3">PSICÓLOGA · NEUROPSICOLOGIA</text>
    <text x="82" y="425" fill="#62595a" font-family="Arial,sans-serif" font-size="20">Atendimentos online e presenciais</text>
    <path d="M80 500h220" stroke="#d77d6a" stroke-width="2" />
  </svg>`);

  const portrait = await sharp(imagePath)
    .resize(445, 630, { fit: 'cover', position: sharp.strategy.attention })
    .toBuffer();

  await sharp({
    create: { width: 1200, height: 630, channels: 3, background: '#fcf7f4' },
  })
    .composite([
      { input: portrait, left: 755, top: 0 },
      { input: textOverlay, left: 0, top: 0 },
    ])
    .webp({ quality: 84, effort: 5 })
    .toFile(outputPath);
}

const vite = await createServer({
  mode: 'production',
  server: { middlewareMode: true },
  appType: 'custom',
});

let renderedApp;
let siteData;
try {
  const [{ default: App }, config] = await Promise.all([
    vite.ssrLoadModule('/src/App.jsx'),
    vite.ssrLoadModule('/src/config/site.js'),
  ]);
  renderedApp = renderToString(React.createElement(App));
  siteData = config;
} finally {
  await vite.close();
}

const canonical = normalizeSiteUrl(siteData.siteUrl || defaultUrl);
const basePath = new URL(canonical).pathname;
const description = siteData.seo.description;
const whatsappDigits = siteData.contact.whatsapp.replace(/\D/g, '');
if (/^55\d{10,11}$/.test(whatsappDigits) && !renderedApp.includes(`https://wa.me/${whatsappDigits}?text=`)) {
  throw new Error('The configured WhatsApp number did not produce a working booking link');
}
if (siteData.googleReviewUrl && !renderedApp.includes(siteData.googleReviewUrl)) {
  throw new Error('The configured Google review link is not present in the rendered page');
}
if (siteData.contact.mapsUrl && !renderedApp.includes(escapeHtml(siteData.contact.mapsUrl))) {
  throw new Error('The configured Google Maps link is not present in the rendered page');
}
const logoFile = (await readdir(resolve(dist, 'assets'))).find(name => name.startsWith('logo-site-') && name.endsWith('.webp'));
if (!logoFile) throw new Error('The optimized site logo was not found in dist/assets');
const sourceLogoUrl = `${basePath}src/assets/logo-site.webp`;
if (!renderedApp.includes(sourceLogoUrl)) throw new Error('The server-rendered logo path did not match the production base path');
renderedApp = renderedApp
  .replaceAll(sourceLogoUrl, `${basePath}assets/${logoFile}`)
  .replace(/<link\s+rel="preload"\s+as="image"[^>]*\/>/g, '');
let html = await readFile(resolve(dist, 'index.html'), 'utf8');
const rootPattern = /<div\s+id="root"[^>]*><\/div>/;
if (!rootPattern.test(html)) throw new Error('The empty #root container was not found in dist/index.html');
html = html.replace(rootPattern, `<div id="root">${renderedApp}</div>`);
html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(siteData.seo.title)}</title>`);
html = setMeta(html, 'name', 'description', description);
html = setMeta(html, 'name', 'author', siteData.site.name);
html = setMeta(html, 'property', 'og:title', siteData.seo.title);
html = setMeta(html, 'property', 'og:site_name', `${siteData.site.name} | Psicologia e Neuropsicologia`);
html = setMeta(html, 'property', 'og:description', description);
html = setMeta(html, 'property', 'og:url', canonical);
html = setMeta(html, 'property', 'og:image', `${canonical}images/og-jaqueline-perollio.webp`);
html = setMeta(html, 'property', 'og:image:alt', 'Retrato de Jaqueline Andreza Perollio e identificação de seus atendimentos em Psicologia e Neuropsicologia.');
html = setMeta(html, 'name', 'twitter:title', siteData.seo.title);
html = setMeta(html, 'name', 'twitter:description', 'Atendimento psicológico online e presencial, avaliação e intervenção neuropsicológica.');
html = setMeta(html, 'name', 'twitter:image', `${canonical}images/og-jaqueline-perollio.webp`);
html = setMeta(html, 'name', 'twitter:image:alt', 'Retrato de Jaqueline Andreza Perollio e identificação de seus atendimentos em Psicologia e Neuropsicologia.');

const canonicalPattern = /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/;
if (!canonicalPattern.test(html)) throw new Error('Canonical link was not found in dist/index.html');
html = html.replace(canonicalPattern, `<link rel="canonical" href="${escapeHtml(canonical)}" />`);

const preloadPattern = /<link\s+rel="preload"\s+as="image"[^>]*\/?>/;
if (!preloadPattern.test(html)) throw new Error('Hero image preload was not found in dist/index.html');
html = html.replace(preloadPattern, `<link rel="preload" as="image" href="${canonical}images/optimized/jaqueline-rosto-960.webp" imagesrcset="${canonical}images/optimized/jaqueline-rosto-480.webp 480w, ${canonical}images/optimized/jaqueline-rosto-960.webp 960w, ${canonical}images/optimized/jaqueline-rosto-1440.webp 1122w" imagesizes="(max-width: 1023px) 100vw, 50vw" fetchpriority="high" />`);

const jsonLd = JSON.stringify(buildStructuredData(siteData, canonical, description)).replaceAll('<', '\\u003c');
const jsonLdPattern = /(<script\s+id="seo-jsonld"\s+type="application\/ld\+json">)[\s\S]*?(<\/script>)/;
if (!jsonLdPattern.test(html)) throw new Error('Structured data placeholder was not found in dist/index.html');
html = html.replace(jsonLdPattern, `$1${jsonLd}$2`);

// Keep any manually added verification tag intact; add the configured token only when absent.
if (siteData.searchConsoleVerification && !/<meta\s+name="google-site-verification"/i.test(html)) {
  html = html.replace('</head>', `<meta name="google-site-verification" content="${escapeHtml(siteData.searchConsoleVerification)}" />\n  </head>`);
}

await createSocialImage(siteData);
for (const entry of await readdir(resolve(dist, 'images'), { withFileTypes: true })) {
  // Keep only referenced WebP variants and the generated social preview in deployment output.
  if (entry.isFile() && entry.name !== 'og-jaqueline-perollio.webp') {
    try {
      await unlink(resolve(dist, 'images', entry.name));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
}
await writeFile(resolve(dist, 'index.html'), html, 'utf8');

const sitemapUrl = new URL('sitemap.xml', canonical).href;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${sitemapUrl.replace('sitemap.xml', '')}</loc></url></urlset>\n`;
await writeFile(resolve(dist, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`, 'utf8');

// Fail the build if a future edit removes core crawl metadata or SSR content.
const headingCount = (html.match(/<h1\b/g) || []).length;
const headingLevels = [...html.matchAll(/<h([1-6])\b/g)].map(match => Number(match[1]));
const jsonLdMatch = html.match(/<script\s+id="seo-jsonld"\s+type="application\/ld\+json">([\s\S]*?)<\/script>/);
if (!html.includes('<html lang="pt-BR"') || headingCount !== 1 || !html.includes('Jaqueline Andreza Perollio')) {
  throw new Error('The generated HTML failed the language, single-H1, or rendered-content audit');
}
let previousHeading = 0;
for (const level of headingLevels) {
  if (level > previousHeading + 1) throw new Error(`The heading hierarchy skips from H${previousHeading} to H${level}`);
  previousHeading = level;
}
JSON.parse(jsonLdMatch?.[1] || '');
if (!html.includes(`href="${canonical}"`) || !sitemap.includes(`<loc>${canonical}</loc>`)) {
  throw new Error('Canonical URL and sitemap do not agree');
}
if (html.includes('/src/assets/')) throw new Error('A source-only asset path leaked into the built HTML');
const imageTags = [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]);
for (const [index, tag] of imageTags.entries()) {
  const alt = tag.match(/\balt="([^"]*)"/);
  if (!alt) throw new Error(`Image ${index + 1} has no alt attribute`);
  if (!alt[1]) {
    const imagePosition = html.indexOf(tag);
    const anchorStart = html.lastIndexOf('<a ', imagePosition);
    const anchorEnd = html.indexOf('</a>', imagePosition);
    const anchorMarkup = anchorStart >= 0 && anchorEnd > imagePosition ? html.slice(anchorStart, anchorEnd) : '';
    if (!/class="(?:brand-logo|footer-logo)"/.test(tag) || !/aria-label=/.test(anchorMarkup)) {
      throw new Error(`Image ${index + 1} is decorative without an accessible link name`);
    }
  }
  const sources = [...tag.matchAll(/\bsrc(?:Set)?="([^"]*)"/g)];
  for (const [, attributeValue] of sources) {
    const candidates = attributeValue.split(',').map(candidate => candidate.trim().split(/\s+/)[0]);
    for (const candidate of candidates) {
      const assetUrl = new URL(candidate, canonical);
      if (assetUrl.origin !== new URL(canonical).origin || !assetUrl.pathname.startsWith(basePath)) continue;
      const relativePath = decodeURIComponent(assetUrl.pathname.slice(basePath.length));
      try {
        await access(resolve(dist, relativePath));
      } catch {
        throw new Error(`An image referenced by the generated HTML is missing: ${assetUrl.href}`);
      }
    }
  }
}
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]));
for (const [, target] of html.matchAll(/\bhref="#([^"]+)"/g)) {
  if (!ids.has(target)) throw new Error(`Internal link target #${target} was not found in the rendered HTML`);
}
console.log(`Static HTML generated for ${canonical} (one H1, pt-BR, canonical, sitemap, and JSON-LD validated).`);
