import React, { useRef, useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { CustomCursor, Magnetic, FadeUp, StatNumber, Nav, Footer, PageTransition } from './site.jsx'
import './styles.css'

/* ── Carousel de texto con fade suave ──────────────────────────
   Rota entre palabras cada 2s. Fade out 320ms → cambia → fade in.
────────────────────────────────────────────────────────────── */
function TextCarousel({ words }) {
  return <span className="stat-num stat-list">{words.join(", ")}</span>;
}

/* ── Typewriter — escribe, pausa, borra, siguiente palabra ─────
   Usa ref para estado interno → evita closures stale sin deps.
────────────────────────────────────────────────────────────── */
function Typewriter({ words }) {
  return <span className="stat-num stat-list">{words.join(", ")}</span>;
}

const VALUES = [
  {
    t:        "Tu inversión, protegida.",
    d:        "Si algo no va a funcionar, te lo decimos antes de cobrarlo. Sin sorpresas, sin letra chica.",
    gradFrom: "#f8ac08", gradTo: "#e47204", glowColor: "#f8ac08",
  },
  {
    t:        "Resultados medibles, no likes vacíos.",
    d:        "Métricas que importan: agendamientos, consultas, ventas. No seguidores que no compran.",
    gradFrom: "#e47204", gradTo: "#d00a5f", glowColor: "#e47204",
  },
  {
    t:        "Tu tiempo vale.",
    d:        "El mal del emprendedor es querer hacerlo todo. Nosotros existimos para que crear contenido deje de ser tu carga y empiece a ser tu mayor ventaja competitiva.",
    gradFrom: "#d00a5f", gradTo: "#491c4b", glowColor: "#d00a5f",
  },
  {
    t:        "Tu marca, a otro nivel.",
    d:        "Contenido, branding y web que hacen que tu cliente diga 'quiero trabajar con ellos' antes de escribirte.",
    gradFrom: "#491c4b", gradTo: "#206ea6", glowColor: "#206ea6",
  },
];

function ValueCard({ t, d, gradFrom, gradTo, glowColor, delay }) {
  const glowRef = useRef(null);

  const onMove = (e) => {
    if (!glowRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    glowRef.current.style.background =
      `radial-gradient(circle 220px at ${x}% ${y}%, ${glowColor}30 0%, transparent 65%)`;
    glowRef.current.style.opacity = "1";
  };

  const onLeave = () => {
    if (glowRef.current) glowRef.current.style.opacity = "0";
  };

  return (
    <FadeUp delay={delay}>
      <div
        className="value-wrap"
        style={{"--vg-from": gradFrom, "--vg-to": gradTo}}
      >
        <div className="value-card glass" onMouseMove={onMove} onMouseLeave={onLeave}>
          <div ref={glowRef} className="value-glow" />
          <h3 className="value-title">{t}</h3>
          <p  className="value-desc">{d}</p>
        </div>
      </div>
    </FadeUp>
  );
}

function About() {
  return (
    <PageTransition>
      <Nav active="/nosotros" />
      <header className="page-head">
        <div className="container">
          <FadeUp delay={0.05}><h1 style={{marginTop:24,maxWidth:"15ch"}}>Agencia creativa. <span className="grad-text">Foco en resultados.</span></h1></FadeUp>
          <FadeUp delay={0.12}>
            <p style={{maxWidth:"60ch",fontSize:20,marginTop:32,color:"var(--ink-2)"}}>
              Somos una agencia creativa con base en Santiago, Chile. Trabajamos con empresas y marcas que quieren comunicar mejor — con contenido que genera autoridad, identidades que se recuerdan y sitios web que convierten. Sin rodeos, sin relleno. Solo trabajo bien hecho.
            </p>
          </FadeUp>
        </div>
      </header>

      {/* VALORES */}
      <section>
        <div className="container">
          <div className="about-values-grid" style={{display:"grid",gridTemplateColumns:"1fr 1.3fr",gap:80,alignItems:"start"}}>
            <div>
              <FadeUp delay={0.05}>
                <h2 style={{marginTop:16,maxWidth:"14ch"}}>
                  Así trabajamos <span className="grad-text">tu marca.</span>
                </h2>
              </FadeUp>
            </div>
            <div className="about-values-cards" style={{display:"grid",gap:20}}>
              {VALUES.map((v, i) => (
                <ValueCard
                  key={v.t}
                  t={v.t}
                  d={v.d}
                  gradFrom={v.gradFrom}
                  gradTo={v.gradTo}
                  glowColor={v.glowColor}
                  delay={i * 0.07}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{position:"relative", overflow:"hidden"}}>
        <div className="container" style={{position:"relative", zIndex:1}}>
          <FadeUp>
            <div className="stats-grid">

              {/* 1 — Año desde */}
              <div className="stat">
                <StatNumber to={2022} />
                <div className="stat-label">Trabajando contigo</div>
              </div>

              {/* 2 — Views */}
              <div className="stat">
                <StatNumber to={21} suffix="M+" />
                <div className="stat-label">Views generadas</div>
              </div>

              {/* 3 — Carousel industrias */}
              <div className="stat">
                <TextCarousel words={["Salud","Legal","Finanzas","Lifestyle","Educación"]} />
                <div className="stat-label">Industrias</div>
              </div>

              {/* 4 — Typewriter ubicación */}
              <div className="stat">
                <Typewriter words={["Santiago","Chile","LATAM"]} />
                <div className="stat-label">Dónde operamos</div>
              </div>

            </div>
          </FadeUp>
        </div>
      </section>

      <Footer />
      <CustomCursor />
    </PageTransition>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<About />);
