import './Experience.css';
import * as dataJson from '../../data/data.json';
import type { Data, Work } from '../../data/types';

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
    <div id={id} className="work">
      <div className="work_title">
        <img
          src={images[`/src/assets/${workSection.icon}`] ?? ''}
          alt={workSection.title}
          className="work_title_icon"
        />
        {workSection.title}
      </div>

      <div className="work_content">
        {workSection.items.map((work, index) => (













          <div key={index} className="work_content_card">
            <img src={images[`/src/assets/${work.image}`] ?? ''} alt={work.company} title={work.company} className="work_content_card_img" onClick={() => onIconClick(work.link)} />
            <div className="work_content_card_info">
              <div className="work_content_card_info_details">
                <div className="work_content_card_info_type">{work.type} - {work.city}</div>
                <div className="work_content_card_info_position">{work.position}</div>
                <span className="work_content_card_info_company_name">{work.company}</span>
              </div>
              <div className="work_content_card_info_caption">{work.caption}</div>
            </div>
          </div>















        ))}
      </div>
    </div>
  );
}

export default Experience;