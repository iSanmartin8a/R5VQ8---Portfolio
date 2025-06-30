import Title from '../Title/Title'
import './Section.scss'

function Section({ height, icon, title, children }: { height?: string, icon?: string, title?: string, children: React.ReactNode }) {

  // styles
  const sectionStyle: React.CSSProperties = {
    height: height ?? '100%',
  };

  return (
    <>
      <div className="section" style={sectionStyle}>
        {icon && title && <Title icon={icon} title={title} />}
        <div className="section_content">
          {children}
        </div>
      </div>
    </>
  )
}

export default Section
