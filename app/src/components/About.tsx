import portfolioData from '../data/portfolio.json';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import SectionHeader from './SectionHeader';
import { Check } from './icons';

export default function About() {
  const { about, education, highlights, highlightChips } = portfolioData;
  const { ref, isVisible } = useEntranceAnimation();
  const v = isVisible ? 'visible' : '';

  return (
    <section id="about" className="section" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <SectionHeader
          index="01"
          title="About"
          subtitle="Validated engineering, clear communication and steady delivery"
          className={`animate-in ${v}`}
        />

        <div className={`about-grid animate-in ${v}`} style={{ transitionDelay: '60ms' }}>
          <p className="about-lead">{about.description}</p>

          <div className="card">
            <h3>Highlights</h3>
            <ul className="checks">
              {highlights.map((highlight, idx) => (
                <li key={idx}>
                  <Check />
                  <span dangerouslySetInnerHTML={{ __html: highlight }} />
                </li>
              ))}
            </ul>
            <div className="tags">
              {highlightChips.map((chip) => (
                <span key={chip} className="tag">{chip}</span>
              ))}
            </div>
          </div>
        </div>

        <div className={`two-col animate-in ${v}`} style={{ transitionDelay: '120ms' }}>
          <div className="card">
            <h3>Education</h3>
            <div className="timeline">
              {education.map((edu, idx) => (
                <div key={idx} className="t-item">
                  <div className="t-when">{edu.period}</div>
                  <div>
                    <div className="t-title">{edu.degree}</div>
                    <div className="t-sub">{edu.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3>At a glance</h3>
            <ul className="bullets">
              {about.atAGlance.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
