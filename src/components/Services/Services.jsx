import { site } from '../../config/site';
import ArrowLink from '../Shared/ArrowLink';
import SectionLabel from '../Shared/SectionLabel';
import '../../styles/services.css';

const services = [
  { title: 'presencial', icon: 'bi-door-open', text: 'Sessões realizadas em um ambiente reservado, confortável e acolhedor.', location: site.location || 'Atendimento presencial', locationIcon: 'bi-geo-alt', caption: 'Um lugar para chegar com calma.' },
  { title: 'online', icon: 'bi-camera-video', text: 'Atendimento por videochamada, permitindo que o processo terapêutico aconteça de onde você estiver.', location: 'Cuidado que atravessa distâncias', locationIcon: 'bi-globe2', caption: 'Presença, mesmo à distância.' },
];

export default function Services() {
  return (
    <section id="atendimento" className="services-section section-space page-container" aria-labelledby="services-title">
      <div className="section-intro row g-0"><SectionLabel number="05" className="col-lg-4" data-reveal>ATENDIMENTO</SectionLabel><h2 id="services-title" className="display-title col-lg-8" data-reveal>Um espaço que pode<br />acompanhar você<br /><em>onde estiver.</em></h2></div>
      <div className="services-editorial">
        {services.map((service, index) => (
          <article className={`service-card service-card-${service.title}`} key={service.title} data-reveal>
            <div className="service-card-top">
              <span className="service-number" aria-hidden="true">0{index + 1} <span>/</span> 02</span>
              <span className="service-icon" aria-hidden="true"><i className={`bi ${service.icon}`} /></span>
            </div>
            <div className="service-content">
              <span className="service-overline eyebrow">PSICOTERAPIA</span>
              <h3>Psicoterapia <em>{service.title}</em></h3>
              <p className="service-description">{service.text}</p>
              <p className="service-location"><i className={`bi ${service.locationIcon}`} aria-hidden="true" /> <span>{service.location}</span></p>
            </div>
            <div className="service-card-bottom">
              <span className="service-caption">{service.caption}</span>
              <ArrowLink href="#contato" className="service-link" aria-label={`Saiba mais para psicoterapia ${service.title}`}>Saiba mais</ArrowLink>
            </div>
          </article>
        ))}
      </div>
      <div className="services-booking-cta" data-reveal>
        <div><span className="eyebrow">PRÓXIMO PASSO</span><p>Conheça as possibilidades de atendimento e a modalidade que faz sentido para você.</p></div>
        <ArrowLink href="#contato" className="button button-dark">Saiba mais</ArrowLink>
      </div>
    </section>
  );
}
