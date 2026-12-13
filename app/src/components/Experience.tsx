import portfolioData from '../data/portfolio.json';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import SectionHeader from './SectionHeader';
import { ArrowUpRight, FileText } from './icons';

export default function Experience() {
  const { experience } = portfolioData;
  const { ref, isVisible } = useEntranceAnimation();
  const v = isVisible ? 'visible' : '';

  return (
    <section id="experience" className="section" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <SectionHeader
          index="03"
          title="Professional experience"
          subtitle="Leadership and delivery across a startup and aerospace internships"
          className={`animate-in ${v}`}
        />

        <div className={`entries animate-in ${v}`} style={{ transitionDelay: '60ms' }}>
          {experience.map((exp) => (
            <article key={exp.title} className="entry">
              <div className="entry-when">
                <span>{exp.period}</span>
                <span className="entry-where">{exp.location}</span>
              </div>
              <div>
                <h3>{exp.title}</h3>
                <p className="org">{exp.company}</p>
                <ul className="bullets">
                  {exp.description.map((desc, descIdx) => (
                    <li key={descIdx} dangerouslySetInnerHTML={{ __html: desc }} />
                  ))}
                </ul>
                <div className="entry-foot">
                  <div className="tags">
                    {exp.chips.map((chip) => (
                      <span key={chip} className="tag">{chip}</span>
                    ))}
                  </div>
                  {exp.link && (
                    <a href={exp.link.url} target="_blank" rel="noreferrer" className="link">
                      <FileText />
                      {exp.link.text}
                      <ArrowUpRight className="arrow" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
