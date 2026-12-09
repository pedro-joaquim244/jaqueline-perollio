import { site } from '../../config/site';
import logo from '../../assets/logo-site.webp';
import SectionLink from '../Shared/SectionLink';
import WhatsAppLink from '../Shared/WhatsAppLink';
import '../../styles/footer.css';

export default function Footer() {
  const cityAndState = [site.city, site.state].filter(Boolean).join(' – ');
  const localityLine = [cityAndState, site.postalCode && `CEP: ${site.postalCode}`].filter(Boolean).join(' · ');

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-identity">
            <SectionLink section="inicio" className="footer-brand" aria-label={`${site.name}, voltar ao início`}>
              <img className="footer-logo" src={logo} alt="" width="725" height="375" />
            </SectionLink>
            <p className="footer-description">Um espaço de escuta, presença e cuidado.</p>
            <div className="footer-professional">
              <span>{site.profession}</span>
              {site.crp && <span>CRP {site.crp}</span>}
              {site.email && <a className="professional-link" href={`mailto:${site.email}`}>E-mail <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>}
            </div>
          </div>
          <nav className="footer-links" aria-label="Navegação do rodapé">
            <p className="footer-heading">NAVEGUE</p>
            <SectionLink section="sobre">Sobre</SectionLink>
            <SectionLink section="atendimento">Atendimento</SectionLink>
            <SectionLink section="faq">FAQ</SectionLink>
            <SectionLink section="contato">Contato</SectionLink>
          </nav>
          <div className="footer-links">
            <p className="footer-heading">VAMOS CONVERSAR</p>
            <WhatsAppLink><i className="bi bi-whatsapp" aria-hidden="true" /> WhatsApp</WhatsAppLink>
            {site.instagramUrl && <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer"><i className="bi bi-instagram" aria-hidden="true" /> Instagram</a>}
          </div>
          <div className="footer-links footer-location">
            <p className="footer-heading">LOCALIZAÇÃO</p>
            {site.mapsUrl && <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer"><i className="bi bi-geo-alt" aria-hidden="true" /> Ver no Google Maps <i className="bi bi-arrow-up-right" aria-hidden="true" /></a>}
            <address className="footer-address">
              {site.streetAddress && <span>{site.streetAddress}</span>}
              {localityLine && <span>{localityLine}</span>}
            </address>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.shortName}. Todos os direitos reservados.</span>
          <SectionLink section="inicio" className="back-top">Voltar ao início <i className="bi bi-arrow-up" aria-hidden="true" /></SectionLink>
        </div>
      </div>
    </footer>
  );
}
