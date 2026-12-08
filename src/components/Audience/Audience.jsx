import { useRef, useState } from 'react';
import SectionLabel from '../Shared/SectionLabel';
import WhatsAppLink from '../Shared/WhatsAppLink';
import AudienceItem from './AudienceItem';

const topics = [
  { title: 'Avaliação neuropsicológica', description: 'Investigação das funções cognitivas, emocionais e comportamentais para compreender as necessidades individuais.' },
  { title: 'Intervenções neuropsicológicas', description: 'Intervenções individualizadas considerando as necessidades identificadas no atendimento.' },
  { title: 'Acompanhamento psicológico', description: 'Um espaço de escuta e cuidado que respeita a singularidade de cada pessoa.' },
  { title: 'Público neurodivergente', description: 'Atendimento atento às particularidades e necessidades de cada pessoa.' },
  { title: 'Atendimento infantil', description: 'Acompanhamento psicológico que considera as características e o desenvolvimento da criança.' },
  { title: 'Psicologia e Pedagogia', description: 'Formação em Psicologia e Pedagogia para um olhar individualizado.' },
  { title: 'Terapia Cognitivo-Comportamental', description: 'Abordagem que considera as relações entre pensamentos, emoções e comportamentos.' },
  { title: 'Análise do Comportamento', description: 'Abordagem utilizada no atendimento infantil, com atenção ao contexto da criança.' },
];

export default function Audience() {
  const [opened, setOpened] = useState(null);
  const buttons = useRef([]);
  const navigateTopics = (event, index) => {
    const destinations = { ArrowDown: (index + 1) % topics.length, ArrowUp: (index - 1 + topics.length) % topics.length, Home: 0, End: topics.length - 1 };
    if (!(event.key in destinations)) return;
    event.preventDefault();
    buttons.current[destinations[event.key]]?.focus();
  };

  return (
    <section className="audience-section section-space page-container" aria-labelledby="audience-title">
      <div className="row g-0 justify-content-between">
        <div className="col-lg-6">
          <SectionLabel number="07" data-reveal>ÁREAS DE ATUAÇÃO</SectionLabel>
          <h2 id="audience-title" className="display-title" data-reveal>Talvez seja hora de<br />olhar com mais<br />atenção para <em>você.</em></h2>
          <p className="audience-description" data-reveal>Conheça os serviços e as abordagens que orientam meu trabalho:</p>
        </div>
        <div className="col-lg-5">
          <ul className="audience-list">
            {topics.map((topic, index) => <AudienceItem key={topic.title} topic={topic} index={index} opened={opened === index}
              buttonRef={element => { buttons.current[index] = element; }}
              onToggle={() => setOpened(current => current === index ? null : index)}
              onKeyDown={event => navigateTopics(event, index)} />)}
          </ul>
          <p className="audience-footnote">Cada pessoa tem uma história. O cuidado começa ao reconhecer a sua.</p>
          <WhatsAppLink className="text-link audience-cta">Agendar uma conversa <i className="bi bi-whatsapp" aria-hidden="true" /></WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
