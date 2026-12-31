import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { EMAIL, LINKEDIN, PROJECTS, STACK, STUDIES, WORK } from './content';
import { Eye } from './Eye';

export default function App() {
  return (
    <>
      <header className="hero" id="inicio">
        <nav aria-label="Secciones">
          <a className="nick" href="#inicio">sanmartin8a</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#estudios">Estudios</a>
        </nav>
        <Eye />
        <div className="who">
          <h1>Alejandro Sanmartín</h1>
          <div>
            <p>Desarrollador full stack en Zaragoza. Hago webs y aplicaciones, del diseño a la base de datos. También estudié Economía, y me interesan el arte y el diseño.</p>
            <p className="links">
              <a className="btn" href={`mailto:${EMAIL}`}>Escríbeme</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="/cv.pdf" download="AlejandroSanmartinCV.pdf">Currículum</a>
            </p>
          </div>
        </div>
      </header>

      <main>
        <section className="projects" id="proyectos" aria-labelledby="t-projects">
          <h2 id="t-projects">Proyectos</h2>
          <ul>
            {PROJECTS.map((p) => (
              <li key={p.name}>
                <a className="shot" href={p.link} tabIndex={-1} aria-hidden="true"><img src={p.image} alt="" loading="lazy" /></a>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="tech">{p.tech}</p>
                <p className="links">
                  <a className="btn" href={p.link}>{p.action}</a>
                  {p.code && <a href={p.code} target="_blank" rel="noreferrer">Ver el código</a>}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="plain" id="experiencia" aria-labelledby="t-work">
          <h2 id="t-work">Experiencia</h2>
          <ol>
            {WORK.map((w) => (
              <li key={w.company}>
                <div>
                  <h3><a href={w.link} target="_blank" rel="noreferrer">{w.company}</a></h3>
                  <p>{w.role}</p>
                  <p className="soft">{w.dates}</p>
                </div>
                <div>
                  <p>{w.text}</p>
                  <p className="soft">{w.tech}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="plain" id="estudios" aria-labelledby="t-studies">
          <h2 id="t-studies">Estudios</h2>
          <ol>
            {STUDIES.map((s) => (
              <li key={s.grade}>
                <div>
                  <h3>{s.grade}</h3>
                  <p className="soft">{s.place}, {s.year}</p>
                </div>
                <p>Trabajo final: {s.thesis.charAt(0).toLowerCase() + s.thesis.slice(1)}.</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="plain" aria-labelledby="t-stack">
          <h2 id="t-stack">Con qué trabajo</h2>
          <dl>
            {STACK.map((s) => <div key={s.area}><dt>{s.area}</dt><dd>{s.items}</dd></div>)}
          </dl>
        </section>
      </main>

      <footer>
        <p className="motto" lang="en">Stay busy</p>
        <div>
          <a className="mail" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href="#inicio">Volver arriba</a>
        </div>
      </footer>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
