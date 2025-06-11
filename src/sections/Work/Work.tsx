import './Work.css'
import * as data from '../../data/data.json';

function Work({ id }: { id: string }) {

  // dynamic import for images
  const images = import.meta.glob('/src/assets/**/*', { eager: true, import: 'default' }) as Record<string, string>;

  return (
    <>
      <div id={id} className="work">
        <div className="work_title">
          <img
            src={images[`/src/assets/${data.sections[2].icon}`]}
            alt={data.sections[2].title}
            className="work_title_icon"
          />
          {data.sections[2].title}
        </div>
      </div>
    </>
  )
}

export default Work
