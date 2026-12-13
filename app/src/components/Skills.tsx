import portfolioData from '../data/portfolio.json';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import SectionHeader from './SectionHeader';

const split = (list: string) => list.split('•').map((s) => s.trim()).filter(Boolean);

export default function Skills() {
  const { skills, certifications, languages } = portfolioData;
  const { ref, isVisible } = useEntranceAnimation();
  const v = isVisible ? 'visible' : '';

  const rows: [string, string[]][] = [
    ...(Object.entries(skills) as [string, string[]][]),
    ['Certifications', split(certifications)],
    ['Languages', split(languages)],
  ];

  return (
    <section id="skills" className="section" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <SectionHeader
          index="04"
          title="Skills"
          subtitle="A practical toolkit: analysis, design, software and hardware"
          className={`animate-in ${v}`}
        />

        <div className={`spec animate-in ${v}`} style={{ transitionDelay: '60ms' }}>
          {rows.map(([category, list]) => (
            <div key={category} className="spec-row">
              <h3>{category}</h3>
              <div className="tags">
                {list.map((skill) => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
