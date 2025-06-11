import './Toolbar.css'
import * as data from './../../data/data.json';

interface ToolbarProps {
  visible: boolean;
  onSectionClick: (section: string) => void;
}

function Toolbar({ visible, onSectionClick }: ToolbarProps) {

  return (
    <>
      <div className={`toolbar ${visible ? 'visible' : ''}`}>
        <div className="toolbar_title" onClick={() => onSectionClick("main")}>{data.name.replace(' ', '_')}</div>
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
