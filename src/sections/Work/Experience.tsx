import './Experience.scss';
import * as dataJson from '../../data/data.json';
import type { Data, Work } from '../../data/types';
import Section from '../../components/Section/Section';

function Experience({ id }: { id: string }) {

  // data
  const data = dataJson as Data;

  const workSection = data.sections.find(
    (section): section is { title: "Experiencia"; icon: string; items: Work[] } => section.title === "Experiencia"
  );

  if (!workSection) {
    return <div>No hay datos de experiencia profesional disponibles.</div>;
  }

  // images
  const images = import.meta.glob('/src/assets/**/*', { eager: true, import: 'default' }) as Record<string, string>;

  // methods
  const onIconClick = (link: string) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  }

  return (
    <div id={id} className="experience">
      <Section icon={workSection.icon} title={workSection.title}>
        <div className="work_content">
          {workSection.items.map((work, index) => (
            <div key={index} className="work_content_card">
              <div className="work_content_card_first">
                <img src={images[`/src/assets/${work.image}`] ?? ''} alt={work.company} title={work.company} className="work_content_card_first_img" onClick={() => onIconClick(work.link)} />
                <div className="work_content_card_first_info">
                  <div className="work_content_card_first_info_type">{work.type} - {work.city}</div>
                  <div className="work_content_card_first_info_position">{work.position}</div>
                  <span className="work_content_card_first_info_company">{work.company}</span>
                </div>

              </div>
              <div className="work_content_card_second">{work.caption}</div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

export default Experience;