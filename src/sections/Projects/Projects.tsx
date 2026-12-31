import './Projects.scss';
import * as dataJson from '../../data/data.json';
import type { Data, Project } from '../../data/types';
import { useEffect } from 'react';
import Section from '../../components/Section/Section';

function Projects({ id }: { id: string }) {

  // data
  const data = dataJson as Data;

  const proyectosSection = data.sections.find(
    (section): section is { title: "Proyectos"; icon: string; items: Project[] } => section.title === "Proyectos"
  );

  if (!proyectosSection) {
    return <div>No hay datos de proyectos disponibles.</div>;
  }

  // images
  const images = import.meta.glob('/src/assets/**/*', { eager: true, import: 'default' }) as Record<string, string>;

  // methods
  useEffect(() => {
    const randomInRange = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

    document.querySelectorAll('.blocked .projects_content_card_info_title').forEach(title => {
      const width = randomInRange(25, 45);
      (title as HTMLElement).style.width = `${width}%`;
    });

    document.querySelectorAll('.blocked .projects_content_card_info_subtitle').forEach(subtitle => {
      const width = randomInRange(55, 80);
      (subtitle as HTMLElement).style.width = `${width}%`;
    });

  }, []);

  return (
    <div id={id} className="projects">
      <Section icon={proyectosSection.icon} title={proyectosSection.title}>
        <div className="projects_content">
          {proyectosSection.items.map((project, index) => (
            <div
              key={index}
              className={`projects_content_card${project.blocked ? ' blocked' : ''}`}
            >
              <div className="projects_content_card_img">
                {project.blocked ? (
                  <div className="projects_content_card_img_blocked">
                    <img
                      src={images['/src/assets/icons/lock.png'] ?? ''}
                      alt="No disponible"
                      className="projects_content_card_img_blocked_img"
                    />
                  </div>
                ) : (
                  <a href={project.link} className="projects_content_card_img_link" tabIndex={-1} aria-hidden="true">
                    <img
                      src={images[`/src/assets/${project.image}`] ?? ''}
                      alt=""
                      className="projects_content_card_img_real"
                    />
                  </a>
                )}
              </div>
              <div className="projects_content_card_info">
                <div className="projects_content_card_info_title">
                  {project.link ? <a href={project.link}>{project.title}</a> : project.title}
                </div>
                <div className="projects_content_card_info_subtitle">{project.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

export default Projects;