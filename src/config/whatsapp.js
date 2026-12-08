const DEFAULT_WHATSAPP_NUMBER = '5514988174971';
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP || DEFAULT_WHATSAPP_NUMBER;
export const WHATSAPP_MESSAGE = 'Olá, encontrei seu site e gostaria de saber mais sobre os atendimentos.';

export function getWhatsAppUrl() {
  const number = WHATSAPP_NUMBER.replace(/\D/g, '');
  if (!/^55\d{10,11}$/.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}
