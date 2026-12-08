
import { images, site } from '../../config/site';
import Photo from '../Shared/Photo';
import WhatsAppLink from '../Shared/WhatsAppLink';
import CircularBadge from '../Shared/CircularBadge';
import SectionLabel from '../Shared/SectionLabel';
import '../../styles/cta.css';

export default function CTA() {

  return (
    <section id="contato" className="cta-section" aria-labelledby="cta-title">
      <div className="page-container cta-grid">
        <div className="cta-copy">
        <SectionLabel number="10" data-reveal>ENTRE EM CONTATO</SectionLabel>
        <h2 id="cta-title" data-reveal>Vamos conversar<br />sobre o <em>cuidado?</em></h2>
        <p className="cta-description" data-reveal>Conheça as possibilidades de atendimento e esclareça suas dúvidas.</p>
        <div className="contact-options" data-reveal><p className="format-description">Atendimentos online e presenciais. Um espaço para conversar, esclarecer dúvidas e conhecer as possibilidades.</p><WhatsAppLink className="arrow-link button button-dark cta-button"><span>Conversar pelo WhatsApp</span><i className="bi bi-whatsapp" aria-hidden="true" /></WhatsAppLink></div>
        <span className="cta-note">A CONVERSA TAMBÉM PODE SER O PRIMEIRO PASSO.</span>
        </div>
        <div className="cta-visual"><figure className="cta-photo" data-image-reveal><Photo image={images.closing} sizes="(max-width: 650px) 90vw, (max-width: 1600px) 36vw, 520px" /></figure><CircularBadge /><p className="cta-photo-note">Seu próximo capítulo<br /><em>pode começar aqui.</em></p></div>
      </div>
    </section>
  );
}
