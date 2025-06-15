import './Toolbar.css'
import * as data from './../../data/data.json';

interface ToolbarProps {
  visible: boolean;
  onSectionClick: (section: string) => void;
}

function Toolbar({ visible, onSectionClick }: ToolbarProps) {

  // images
  const images = import.meta.glob('/src/assets/logo/**/*', { eager: true, import: 'default' }) as Record<string, string>;

  // size
  // const breakpoint = useBreakpoint();

  return (
    <>
      <div className={`toolbar ${visible ? 'visible' : ''}`}>
        <div className="toolbar_title" onClick={() => onSectionClick("main")}>
          <img
            src={images[`/src/assets/logo/eye_white.png`] ?? ''}
            alt='sanmartin8a'
            className="toolbar_title_icon"
          />
          {data.nickname}
        </div>
        <div className="toolbar_sections">
          {data.sections.slice(1).map((section: { title: string }, index: number) => (
            <div key={index} className="toolbar_sections_item" onClick={() => onSectionClick(section.title.toLowerCase())}>
              {section.title}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Toolbar
