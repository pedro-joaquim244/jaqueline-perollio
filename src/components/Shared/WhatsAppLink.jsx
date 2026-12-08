import { getWhatsAppUrl } from '../../config/whatsapp';

export default function WhatsAppLink({ children, className = '', ...props }) {
  const href = getWhatsAppUrl();
  if (!href) {
    return <span className={`${className} whatsapp-link is-disabled`} aria-disabled="true" title="Contato de WhatsApp indisponível no momento." {...props}>{children}</span>;
  }
  return <a className={`${className} whatsapp-link`} href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}
