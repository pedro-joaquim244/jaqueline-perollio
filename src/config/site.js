import imageManifest from './image-manifest.json';
import { WHATSAPP_NUMBER } from './whatsapp';
import { DEFAULT_SITE_URL, normalizeSiteUrl } from '../../seo.config.mjs';

const env = import.meta.env;
const DEFAULT_GOOGLE_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJ_cZ3Ir9vSqUR0Oj40JAXzZs';
const googleReviewUrl = env.VITE_GOOGLE_REVIEW_URL || DEFAULT_GOOGLE_REVIEW_URL;

function getGooglePlaceId(value) {
  try {
    const url = new URL(value);
    return url.searchParams.get('placeid') || url.searchParams.get('query_place_id') || '';
  } catch {
    return '';
  }
}

const googlePlaceId = getGooglePlaceId(googleReviewUrl);
const googleMapsUrl = env.VITE_MAPS_URL || (googlePlaceId
  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Jaqueline Andreza Perollio')}&query_place_id=${encodeURIComponent(googlePlaceId)}`
  : '');

function readOpeningHours(value) {
  if (!value) return [];
  try {
    const hours = JSON.parse(value);
    return Array.isArray(hours) ? hours : [];
  } catch {
    return [];
  }
}

// Localização e dados profissionais opcionais só são preenchidos quando confirmados.
export const contact = {
  whatsapp: WHATSAPP_NUMBER,
  telephone: env.VITE_TELEPHONE || `+${WHATSAPP_NUMBER}`,
  email: env.VITE_EMAIL || '',
  instagramUrl: env.VITE_INSTAGRAM_URL || '',
  location: env.VITE_LOCATION || '',
  city: env.VITE_CITY || '',
  state: env.VITE_STATE || '',
  streetAddress: env.VITE_STREET_ADDRESS || '',
  postalCode: env.VITE_POSTAL_CODE || '',
  mapsUrl: googleMapsUrl,
  latitude: env.VITE_LATITUDE || '',
  longitude: env.VITE_LONGITUDE || '',
  openingHours: readOpeningHours(env.VITE_OPENING_HOURS),
  crp: env.VITE_CRP || '',
};

export const siteUrl = normalizeSiteUrl(env.VITE_SITE_URL || DEFAULT_SITE_URL);
export const searchConsoleVerification = env.VITE_GOOGLE_SITE_VERIFICATION || '';
export const seo = {
  title: 'Jaqueline Andreza Perollio | Psicóloga',
  description: 'Psicóloga especialista em Neuropsicologia. Conheça Jaqueline Andreza Perollio e veja os atendimentos online e presenciais, avaliação e intervenção neuropsicológica.',
  image: 'images/optimized/jaqueline-rosto-1440.webp',
  imageAlt: 'Retrato da psicóloga Jaqueline Andreza Perollio',
};

export const site = {
  name: 'Jaqueline Andreza Perollio',
  shortName: 'Jaqueline Perollio',
  profession: 'Psicóloga | Especialista em Neuropsicologia',
  education: 'Psicologia e Pedagogia',
  ...contact,
};

// Base correta para funcionar tanto localmente quanto no GitHub Pages.
const BASE_URL = import.meta.env.BASE_URL;

// As fotografias usam variantes WebP responsivas versionadas em public/images/optimized.
function photo(name, alt, position = 'center') {
  const asset = imageManifest[name];
  return {
    src: `${BASE_URL}${asset.src}`,
    srcSet: asset.variants.map(variant => `${BASE_URL}${variant.src} ${variant.width}w`).join(', '),
    width: asset.width, height: asset.height, alt, position,
  };
}

function portraitPhoto(name, alt, width, height, position) {
  const path = `${BASE_URL}images/optimized/jaqueline-${name}`;
  return { src: `${path}-1440.webp`, srcSet: `${path}-480.webp 480w, ${path}-960.webp 960w, ${path}-1440.webp ${width}w`, width, height, alt, position };
}

export const images = {
  hero: portraitPhoto('rosto', 'Retrato de rosto da psicóloga Jaqueline Andreza Perollio', 1122, 1402, '50% 28%'),
  portrait: portraitPhoto('sentada', 'Jaqueline Andreza Perollio sentada', 1024, 1536, '50% 32%'),
  aboutPortrait: { src: `${BASE_URL}images/optimized/jaqueline-retrato-novo-960.webp`, srcSet: `${BASE_URL}images/optimized/jaqueline-retrato-novo-480.webp 480w, ${BASE_URL}images/optimized/jaqueline-retrato-novo-960.webp 944w`, width: 944, height: 1666, alt: 'Retrato da psicóloga Jaqueline Andreza Perollio', position: '50% 20%' },
  detail: photo('botanica', 'Ramos verdes em um vaso de cerâmica iluminado pelo sol'),
  listening: photo('escuta', 'Poltrona clara com manta e uma mesa lateral junto à janela', '60% 55%'),
  understanding: photo('escrita', 'Caderno aberto e uma xícara sobre uma mesa de madeira', '50% 60%'),
  growth: photo('caminho', 'Caminho entre árvores e vegetação iluminado pela luz da manhã'),
  inPerson: photo('presencial', 'Ambiente de atendimento com poltronas, sofá e plantas'),
  online: photo('online', 'Notebook em uma mesa junto à janela, preparado para uma conversa online'),
  nature: photo('natureza', 'Luz do sol atravessando as árvores de uma floresta verde'),
  closing: photo('recomeco', 'Porta aberta para um jardim tranquilo iluminado pelo sol'),
};

// O mesmo Place ID também forma o link do Perfil no Google Maps, sem chamada de API.
export { googleMapsUrl, googleReviewUrl };
