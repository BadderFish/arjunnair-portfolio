import { useState } from 'react';
import portfolioData from '../data/portfolio.json';
import { useEntranceAnimation } from '../hooks/useEntranceAnimation';
import SectionHeader from './SectionHeader';
import { ArrowUpRight, FileText, Github, Search } from './icons';

export default function Projects() {
  const { projects } = portfolioData;
  const [searchQuery, setSearchQuery] = useState('');
  const { ref, isVisible } = useEntranceAnimation();
  const v = isVisible ? 'visible' : '';

  const filteredProjects = projects.filter((project) => {
    const searchText = searchQuery.toLowerCase();
    const projectText = `${project.title} ${project.organization} ${project.chips.join(' ')} ${project.description.join(' ')}`.toLowerCase();
    return projectText.includes(searchText);
  });

  return (
    <section id="projects" className="section" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container">
        <SectionHeader
          index="02"
          title="Projects & research"
          subtitle="Selected work spanning aerodynamics, embedded systems, materials and space systems"
          className={`animate-in ${v}`}
        />

        <div className={`search-row animate-in ${v}`} style={{ transitionDelay: '60ms' }}>
          <label className="search-field">
            <Search />
            <span className="sr-only">Filter projects</span>
            <input
              id="projectSearch"
              type="search"
              placeholder="Filter by tool or topic, e.g. CFD, MATLAB, ESP32"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </label>
          <span className="count" aria-live="polite">
            {filteredProjects.length} of {projects.length}
          </span>
        </div>

        <div className={`grid cards-2 animate-in ${v}`} style={{ transitionDelay: '120ms' }}>
          {filteredProjects.map((project) => (
            <article key={project.title} className="card project">
              <p className="meta">{project.period}</p>
              <h3>{project.title}</h3>
              {project.organization && <p className="org">{project.organization}</p>}
              <ul className="bullets">
                {project.description.map((desc, descIdx) => (
                  <li key={descIdx} dangerouslySetInnerHTML={{ __html: desc }} />
                ))}
              </ul>
              <div className="card-foot">
                <div className="tags">
                  {project.chips.map((chip) => (
                    <span key={chip} className="tag">{chip}</span>
                  ))}
                </div>
                {project.link && (
                  <a href={project.link.url} target="_blank" rel="noreferrer" className="link">
                    {project.link.text.includes('GitHub') ? <Github /> : <FileText />}
                    {project.link.text}
                    <ArrowUpRight className="arrow" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="empty">No projects match “{searchQuery}”</p>
        )}
      </div>
    </section>
  );
}
