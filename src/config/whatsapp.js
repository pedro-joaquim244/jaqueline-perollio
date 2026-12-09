export const WHATSAPP_NUMBER = '5514988174971';
export const WHATSAPP_MESSAGE = 'Olá! Encontrei seu site e gostaria de saber mais sobre os atendimentos.';

export function getWhatsAppUrl() {
  const number = WHATSAPP_NUMBER.replace(/\D/g, '');
  if (!/^55\d{10,11}$/.test(number)) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}
