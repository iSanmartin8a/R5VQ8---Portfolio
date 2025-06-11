import './App.css'
import Toolbar from './components/Toolbar/Toolbar'
import Main from './sections/Main/Main'
import Studies from './sections/Studies/Studies'
import Work from './sections/Work/Experience';
import { useEffect, useRef, useState } from 'react';

function App() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [toolbarVisible, setToolbarVisible] = useState(false);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollTop = container.scrollTop;
      const trigger = window.innerHeight / 4;
      setToolbarVisible(scrollTop > trigger);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  // scroll on menu with offset and using the ids
  const handleSectionClick = (section: string) => {
    const element = document.getElementById(section.toLowerCase());
    if (element && contentRef.current) {
      const offset = element.offsetTop - 150;
      contentRef.current.scrollTo({
        top: offset > 0 ? offset : 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <Toolbar visible={toolbarVisible} onSectionClick={handleSectionClick} />
      <div className="content" ref={contentRef}>
        <Main id="main" />
        <Studies id="estudios" />
        <Work id="experiencia" />
        {/* <General id="general" /> */}
      </div>
    </>
  )
}

export default App
