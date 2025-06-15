import './Main.css'
import * as data from '../../data/data.json';

function Main({ id }: { id: string }) {

  // images
  const images = import.meta.glob('/src/assets/icons/**/*', { eager: true, import: 'default' }) as Record<string, string>;

  // methods
  const onLinkedinClick = () => {
    window.open('https://www.linkedin.com/in/sanmartin8a/', '_blank', 'noopener,noreferrer');
  }

  const onCvClick = () => {
    const cvUrl = '/cv.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'AlejandroSanmartinCV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <>
      <div id={id} className="main">
        <div className="main_subtitle">{data.profession}</div>
        <div className="main_title">{data.name}</div>
        <div className="main_description">{data.description}</div>
        <div className="main_buttons">
          <div className="main_buttons_item" onClick={() => onLinkedinClick()}>
            <img className='main_buttons_item_img' src={images[`/src/assets/icons/linkedin.png`] ?? ''} alt='Linkedin de Alejandro Sanmartín' title='Linkedin' />
            <span>LinkedIn</span>
          </div>
          <div className="main_buttons_item" onClick={() => onCvClick()}>
            <img className='main_buttons_item_img' src={images[`/src/assets/icons/cv.png`] ?? ''} alt='Currículum de Alejandro Sanmartín' title='Curriculum' />
            <span>Currículum</span>
          </div>
        </div>
      </div>
    </>
  )
}

export default Main
