import portfolioData from '../data/portfolio.json';
import { useScrollToSection } from '../hooks/useScrollToSection';
import AirfoilFigure from './AirfoilFigure';
import { Github, Linkedin, Mail, MessageCircle, Phone } from './icons';

export default function Hero() {
  const { personal } = portfolioData;
  const { scrollToSection } = useScrollToSection();

  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text rise">
          <p className="eyebrow">{personal.role}</p>
          <h1>{personal.title}</h1>
          <p className="lead">{personal.lead}</p>

          <div className="hero-actions">
            <a className="btn primary" href="#projects" onClick={(e) => handleCTAClick(e, '#projects')}>
              View projects
            </a>
            <a className="btn" href="#contact" onClick={(e) => handleCTAClick(e, '#contact')}>
              Get in touch
            </a>
          </div>

          <ul className="hero-links">
            <li>
              <a className="link" href={`mailto:${personal.email}`}><Mail />{personal.email}</a>
            </li>
            <li>
              <a className="link" href={`tel:${personal.phone.replace(/\s/g, '')}`}><Phone />{personal.phone}</a>
            </li>
            <li>
              <a className="link" href={`https://wa.me/${personal.whatsapp.replace(/\+/g, '')}`} target="_blank" rel="noreferrer">
                <MessageCircle />WhatsApp
              </a>
            </li>
            <li>
              <a className="link" href={personal.linkedin} target="_blank" rel="noreferrer"><Linkedin />LinkedIn</a>
            </li>
            <li>
              <a className="link" href={personal.github} target="_blank" rel="noreferrer"><Github />GitHub</a>
            </li>
          </ul>
        </div>

        <div className="hero-visual rise delay">
          <AirfoilFigure />
        </div>
      </div>
    </section>
  );
}
