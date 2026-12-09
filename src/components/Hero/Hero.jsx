import { useRef } from 'react';
import { images, site } from '../../config/site';
import { gsap, useScrollScene } from '../../lib/motion';
import ArrowLink from '../Shared/ArrowLink';
import CircularBadge from '../Shared/CircularBadge';
import Photo from '../Shared/Photo';
import FloralMark from '../Shared/FloralMark';
import '../../styles/hero.css';

function animateHero({ desktop, reduced }, root) {
  if (reduced) return;
  const photo = root.querySelector('.hero-photo');
  const photoImage = photo?.querySelector('img');
  if (!photo || !photoImage) return;

  if (!desktop) {
    gsap.fromTo(photoImage, { scale: 1.07 }, {
      scale: 1,
      ease: 'none',
      scrollTrigger: { trigger: photo, start: 'top 80%', end: 'bottom 20%', scrub: true, invalidateOnRefresh: true },
    });
    return;
  }
  const timeline = gsap.timeline({
    scrollTrigger: {
      id: 'hero-expand', trigger: root, start: 'top top', end: () => `+=${Math.round(root.clientHeight * .82)}`,
      scrub: 1, pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true,
    }
  });
  // Medidas sem transformações mantêm o cálculo estável ao redimensionar.
  timeline.to('.hero-copy', { y: -32, autoAlpha: 0, duration: 0.45, ease: 'none' }, 0)
    .to('.hero-meta, .photo-note, .hero-side-note, .hero-badge', { autoAlpha: 0, duration: 0.3, ease: 'none' }, 0)
    .to(photo, {
      x: () => -photo.offsetLeft,
      y: () => -photo.offsetTop,
      width: () => root.clientWidth,
      height: () => root.clientHeight,
      borderRadius: 0,
      duration: 1, ease: 'none',
    }, 0.08)
    .fromTo(photoImage, { scale: 1.025 }, { scale: 1, duration: 1, ease: 'none' }, 0.08)
    .fromTo('.hero-photo-shade', { opacity: 0 }, { opacity: 0.92, duration: 0.5 }, 0.65)
    .fromTo('.hero-photo-message', { opacity: 0, y: 25 }, { opacity: .72, y: 0, duration: 0.3 }, .62);
}

export default function Hero() {
  const ref = useRef(null);
  useScrollScene(ref, animateHero);
  return (
    <section id="inicio" ref={ref} className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><FloralMark /> PSICÓLOGA · ESPECIALISTA EM NEUROPSICOLOGIA</p>
        <p className="hero-crp">CRP {site.crp}</p>
        <h1 id="hero-title">Cuidado psicológico especializado, respeitando a <em>singularidade de cada pessoa.</em></h1>
        <p className="hero-description">Atendimento psicológico e neuropsicológico com uma abordagem individualizada, acolhedora e fundamentada na ciência, respeitando as necessidades de cada paciente. Cada percurso considera sua história, seus objetivos e seu momento de vida, com um plano de cuidado construído em conjunto.</p>
        <div className="hero-actions"><ArrowLink className="button button-dark">Conheça os atendimentos</ArrowLink><a className="text-link" href="#sobre">Conheça meu trabalho <i className="bi bi-arrow-down" aria-hidden="true" /></a></div>
        <ul className="hero-trust-list" aria-label="Informações do atendimento"><li><i className="bi bi-camera-video" aria-hidden="true" /> Online e presencial</li><li><i className="bi bi-stars" aria-hidden="true" /> 5 anos com o público neurodivergente</li></ul>
      </div>
      <figure className="hero-photo">
        <Photo image={images.hero} loading="eager" fetchPriority="high" sizes="(max-width: 1023px) 100vw, 50vw" />
        <div className="hero-photo-shade" />
      </figure>
      <CircularBadge className="hero-badge" />
      <span className="photo-note">Um lugar de pausa. Um encontro com você.</span>
      <span className="hero-side-note" aria-hidden="true">PRESENÇA. ESCUTA. CUIDADO.</span>
      <div className="hero-photo-message" aria-hidden="true"><span className="eyebrow">SEU TEMPO. SEU ESPAÇO.</span><p>Você pode<br /><em>simplesmente ser.</em></p></div>
      <div className="hero-meta"><span>{site.profession} <span className="meta-divider">/</span></span><a href="#processo">DESACELERE. CONTINUE A DESCOBRIR. <span className="scroll-circle"><i className="bi bi-arrow-down" aria-hidden="true" /></span></a><span className="hero-index">01 — 12</span></div>
    </section>
  );
}
