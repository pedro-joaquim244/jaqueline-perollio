import { useEffect, useRef, useState } from 'react';
import { googleReviewUrl } from '../../config/site';
import '../../styles/reviews.css';

const reviews = [
  { name: 'Milena Moreira', text: 'Uma profissional incrível, dedicada e competente, que além de exercer seu trabalho com excelência, tem um coração enorme! Uma pessoa iluminada, que faz a diferença ❤️' },
  { name: 'Menezes Adriana', text: 'A profissional sempre dicada prestativa tá sendo muito bom para Samuel só tenho agradecer' },
  { name: 'Eliane Fernandes', text: 'Jaque vem desenvolvendo um trabalho incrível com a minha filha de 12 anos. Transmite confiança, é amável e acolhedora. Recomendo de olhos fechados.' },
];

function GoogleIcon() {
  return <svg className="reviews-google" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4H24v7.6h11a9.4 9.4 0 0 1-4.1 6.1v5h6.6c3.9-3.6 6.1-8.8 6.1-14.7Z"/><path fill="#34A853" d="M24 44.4c5.5 0 10.1-1.8 13.5-4.9l-6.6-5c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2A20.4 20.4 0 0 0 24 44.4Z"/><path fill="#FBBC05" d="M12.6 28a12.3 12.3 0 0 1 0-8V14.8H5.8a20.4 20.4 0 0 0 0 18.4Z"/><path fill="#EA4335" d="M24 11.6c3 0 5.6 1 7.7 3l5.9-5.8A19.6 19.6 0 0 0 24 3.6 20.4 20.4 0 0 0 5.8 14.8l6.8 5.2c1.6-4.8 6.1-8.4 11.4-8.4Z"/></svg>;
}

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(3);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef(null);
  useEffect(() => {
    const tablet = window.matchMedia('(max-width: 1023px)');
    const mobile = window.matchMedia('(max-width: 650px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { setVisible(mobile.matches ? 1 : tablet.matches ? 2 : 3); setReducedMotion(motion.matches); };
    update();
    [tablet, mobile, motion].forEach(query => query.addEventListener('change', update));
    return () => [tablet, mobile, motion].forEach(query => query.removeEventListener('change', update));
  }, []);
  useEffect(() => {
    if (paused || reducedMotion) return undefined;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % reviews.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, visible]);
  const move = direction => setIndex(current => (current + direction + reviews.length) % reviews.length);
  const displayed = [...reviews, ...reviews.slice(0, visible - 1)];
  const position = index;
  return (
    <section id="avaliacoes" className="reviews-section section-space" aria-labelledby="reviews-title">
      <div className="page-container">
        <div className="reviews-heading" data-reveal>
          <p className="eyebrow">AVALIAÇÕES NO GOOGLE</p>
          <h2 id="reviews-title" className="display-title">O que dizem sobre <em>meu trabalho</em></h2>
        </div>
        <div className="reviews-carousel" role="region" aria-roledescription="carrossel" aria-label="Avaliações no Google"
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
          onTouchStart={event => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; setPaused(true); }}
          onTouchEnd={event => { if (touchStart.current) { const dx = event.changedTouches[0].clientX - touchStart.current.x; const dy = event.changedTouches[0].clientY - touchStart.current.y; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1); } touchStart.current = null; setPaused(false); }}
          onTouchCancel={() => { touchStart.current = null; setPaused(false); }}>
          <div className="reviews-viewport">
            <div className="reviews-track" style={{ '--visible': visible, transform: `translateX(calc(-${position} * (100% + var(--reviews-gap)) / ${visible}))` }}>
              {displayed.map((review, i) => <article className="review-card" key={`${review.name}-${i}`} aria-hidden={i < position || i >= position + visible}>
                <div className="review-card-top"><span className="review-quote" aria-hidden="true">“</span><GoogleIcon /></div>
                <blockquote>{review.text}</blockquote>
                <p className="review-name">{review.name}</p>
              </article>)}
            </div>
          </div>
          <div className="reviews-navigation">
            <button type="button" className="reviews-arrow" onClick={() => move(-1)} aria-label="Avaliação anterior">←</button>
            <div className="reviews-dots" aria-label="Escolher avaliação">{reviews.map((review, i) => <button type="button" key={review.name} className={index === i ? 'is-active' : ''} aria-label={`Mostrar avaliação de ${review.name}`} aria-current={index === i ? 'true' : undefined} onClick={() => setIndex(i)} />)}</div>
            <button type="button" className="reviews-arrow" onClick={() => move(1)} aria-label="Próxima avaliação">→</button>
          </div>
        </div>
        <div className="reviews-action">
          <a className="reviews-button" href={googleReviewUrl} target="_blank" rel="noopener noreferrer"><GoogleIcon />Deixe sua avaliação no Google <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

