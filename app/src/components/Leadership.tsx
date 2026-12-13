import portfolioData from '../data/portfolio.json';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import SectionHeader from './SectionHeader';

export default function Leadership() {
  const { leadership, volunteer } = portfolioData;
  const { ref, isVisible } = useEntranceAnimation();
  const v = isVisible ? 'visible' : '';

  return (
    <section id="leadership" className="section" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <SectionHeader
          index="05"
          title="Leadership & activities"
          subtitle="Communication, outreach and community-building alongside engineering"
          className={`animate-in ${v}`}
        />

        <div className={`grid cards-2 animate-in ${v}`} style={{ transitionDelay: '60ms' }}>
          {leadership.map((item) => (
            <div key={item.title} className="card">
              <p className="meta">{item.period}</p>
              <h3>{item.title}</h3>
              <ul className="bullets">
                {item.description.map((desc, descIdx) => (
                  <li key={descIdx}>{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={`card volunteer-card animate-in ${v}`} style={{ transitionDelay: '120ms' }}>
          <h3>Volunteer experience</h3>
          <ul className="vol-list">
            {volunteer.map((item) => (
              <li key={item.title} className="vol-row">
                <div>
                  <span className="vol-title">{item.title}</span>
                  {item.organization && <span className="vol-sub"> · {item.organization}</span>}
                  {item.details && <p className="vol-details">{item.details}</p>}
                </div>
                <span className="meta">{item.period}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
