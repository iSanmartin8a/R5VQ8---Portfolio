import './App.scss'
import Footer from './components/Footer/Footer';
import Toolbar from './components/Toolbar/Toolbar'
import Main from './sections/Main/Main'
import Projects from './sections/Projects/Projects';
import Studies from './sections/Studies/Studies'
import Work from './sections/Work/Experience';
import { useEffect, useRef, useState } from 'react';
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/react"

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

  // Scroll on menu with offset and using the ids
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
        <Work id="experiencia" />
        <Projects id="proyectos" />
        <Studies id="estudios" />
        <Footer />
        {/* <General id="general" /> */}
      </div>
      <Analytics />
      <SpeedInsights />
    </>
  )
}

export default App
