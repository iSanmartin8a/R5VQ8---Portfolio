import './Studies.css';
import * as dataJson from '../../data/data.json';
import type { Data, Study } from '../../data/types';

function Studies({ id }: { id: string }) {

  // data
  const data = dataJson as Data;

  const estudiosSection = data.sections.find(
    (section): section is { title: "Estudios"; icon: string; items: Study[] } => section.title === "Estudios"
  );

  if (!estudiosSection) {
    return <div>No hay datos de estudios disponibles.</div>;
  }

  // images
  const images = import.meta.glob('/src/assets/**/*', { eager: true, import: 'default' }) as Record<string, string>;

  return (
    <div id={id} className="studies">
      <div className="studies_title">
        <img
          src={images[`/src/assets/${estudiosSection.icon}`] ?? ''}
          alt={estudiosSection.title}
          className="studies_title_icon"
        />
        {estudiosSection.title}
      </div>

      <div className="studies_content">
        {estudiosSection.items.map((study, index) => (
          <div key={index} className="studies_content_card">
            <div className="studies_content_card_img">
              <img
                src={images[`/src/assets/${study.image}`] ?? ''}
                alt={study.city}
                className="studies_content_card_img_item base"
              />
              <img
                src={images[`/src/assets/${study.hover}`] ?? ''}
                alt={study.city}
                className="studies_content_card_img_item hover"
              />
            </div>
            <div className="studies_content_card_details">
              <div className="studies_content_card_details_first">
                {study.type} - {study.city}
              </div>
              <div className="studies_content_card_details_second">{study.grade}</div>
              <div className="studies_content_card_details_third">{study.location}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Studies;