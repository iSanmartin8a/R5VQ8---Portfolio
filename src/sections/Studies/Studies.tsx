import './Studies.css'
import * as data from '../../data/data.json';

function Studies({ id }: { id: string }) {

  // dynamic import for images
  const images = import.meta.glob('/src/assets/**/*', { eager: true, import: 'default' }) as Record<string, string>;

  return (
    <>
      <div id={id} className="studies">
        <div className="studies_title">
          <img
            src={images[`/src/assets/${data.sections[1].icon}`]}
            alt={data.sections[1].title}
            className="studies_title_icon"
          />
          {data.sections[1].title}
        </div>
        <div className="studies_content">
          {data.sections[1].items?.map((study, index) => {

            return (
              <div key={index} className="studies_content_card">
                <div className="studies_content_card_img">
                  <img
                    src={images[`/src/assets/${study.image}`]}
                    alt={study.city}
                    className="studies_content_card_img_item base"
                  />
                  <img
                    src={images[`/src/assets/${study.hover}`] as string | undefined}
                    alt={study.city}
                    className="studies_content_card_img_item hover"
                  />
                </div>
                <div className="studies_content_card_details">
                  <div className="studies_content_card_details_first">{study.type} - {study.city}</div>
                  <div className="studies_content_card_details_second">{study.grade}</div>
                  <div className="studies_content_card_details_third">{study.location}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  )
}

export default Studies
