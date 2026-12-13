import React, { useRef, useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { CustomCursor, Magnetic, FadeUp, StatNumber, Nav, Footer, PageTransition, NeonCity, CountStat, WordTicker } from './site.jsx'
import './styles.css'



const VALUES = [
  {
    t:        "Tu inversión, protegida.",
    d:        "Si algo no va a funcionar, te lo decimos antes de cobrarlo. Sin sorpresas, sin letra chica.",
    tone: "y",
  },
  {
    t:        "Resultados medibles, no likes vacíos.",
    d:        "Métricas que importan: agendamientos, consultas, ventas. No seguidores que no compran.",
    tone: "o",
  },
  {
    t:        "Tu tiempo vale.",
    d:        "El mal del emprendedor es querer hacerlo todo. Nosotros existimos para que crear contenido deje de ser tu carga y empiece a ser tu mayor ventaja competitiva.",
    tone: "m",
  },
  {
    t:        "Tu marca, a otro nivel.",
    d:        "Contenido, branding y web que hacen que tu cliente diga 'quiero trabajar con ellos' antes de escribirte.",
    tone: "b",
  },
];

function ValueCard({ t, d, tone, i }) {
  return (
    <div className={"value-card glass tone-" + tone} style={{"--k": i}}>
      <span className="value-num">{String(i + 1).padStart(2, "0")}</span>
      <h3 className="value-title">{t}</h3>
      <p className="value-desc">{d}</p>
    </div>
  );
}

/* ----------------------------------------------------------------
   CABECERA — dos columnas de fotos reales que se deslizan en sentidos
   opuestos con el scroll. Decorativo; quieto sin JS o con reduced-motion.
---------------------------------------------------------------- */
const COL_A = [
  "assets/galeria/aerocopter-servicios-helicoptero-chile.webp",
  "assets/galeria/Parafernalia-joyas-anillos-plata-artesanales.webp",
  "assets/galeria/chris-bannister-tio-wom.webp",
];
const COL_B = [
  "assets/galeria/Doctor-claudio-rojas-ginecologo-antofagasta.webp",
  "assets/galeria/Modelo-sesion-fotos-somos-bro.webp",
  "assets/galeria/maquiyogui.paula.albornoz-creacion-contenido-santiago.webp",
];

function PhotoColumns() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const paint = () => { raf = 0; el.style.setProperty("--sy", Math.min(window.scrollY, 1400).toFixed(0)); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint); };
    window.addEventListener("scroll", onScroll, { passive: true });
    paint();
    return () => { window.removeEventListener("scroll", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  const col = (list, cls) => (
    <div className={"pc-col " + cls}>
      {[...list, ...list].map((src, i) => (
        <figure key={i} className="pc-shot"><img src={src} alt="" width="1080" height="1080" loading={i < 2 ? "eager" : "lazy"} decoding="async" /></figure>
      ))}
    </div>
  );
  return (
    <div className="photo-columns hero-in" style={{"--d":"250ms"}} ref={ref} aria-hidden="true">
      {col(COL_A, "pc-up")}
      {col(COL_B, "pc-down")}
    </div>
  );
}

/* Las tarjetas de valores aparecen una a una al bajar y se quedan. */
function useReveal(selector) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll(selector);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.35, rootMargin: "0px 0px -6% 0px" });
    document.documentElement.classList.add("js-reveal");
    els.forEach((el) => { el.classList.add("will-reveal"); io.observe(el); });
    return () => io.disconnect();
  }, [selector]);
}

function About() {
  useReveal(".value-card");
  return (
    <PageTransition>
      <Nav active="/nosotros" />
      <main id="contenido">
      <header className="page-head about-head">
        <div className="container">
          <div className="about-head-grid">
            <div>
              <FadeUp delay={0.05}><h1 style={{marginTop:24,maxWidth:"15ch"}}>Agencia creativa. Foco en <span className="hl">resultados.</span></h1></FadeUp>
              <FadeUp delay={0.12}>
                <p style={{maxWidth:"60ch",fontSize:20,marginTop:32,color:"var(--ink-2)"}}>
                  Somos una agencia creativa con base en Santiago, Chile. Trabajamos con empresas y marcas que quieren comunicar mejor — con contenido que genera autoridad, identidades que se recuerdan y sitios web que convierten. Sin rodeos, sin relleno. Solo trabajo bien hecho.
                </p>
              </FadeUp>
            </div>
            <PhotoColumns />
          </div>
        </div>
      </header>

      {/* VALORES */}
      <section className="band about-values">
        <div className="container">
          <div className="about-values-grid">
            <div className="about-values-head">
              <FadeUp delay={0.05}>
                <h2 style={{marginTop:16,maxWidth:"14ch"}}>
                  Así trabajamos tu <span className="hl hl-y">marca.</span>
                </h2>
              </FadeUp>
            </div>
            <div className="about-values-cards">
              {VALUES.map((v, i) => (
                <ValueCard key={v.t} t={v.t} d={v.d} tone={v.tone} i={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS — de noche, con la ciudad */}
      <section className="about-night about-stats">
        <NeonCity />
        <div className="container" style={{position:"relative", zIndex:1}}>
          <div className="stats-grid">
            <CountStat to={2022} from={2000} label="Trabajando contigo" />
            <CountStat to={21} suffix="M+" label="Views generadas" />
            <WordTicker words={["Salud","Legal","Finanzas","Lifestyle","Educación"]} label="Industrias" />
            <WordTicker words={["Santiago","Chile","LATAM"]} label="Dónde operamos" />
          </div>
        </div>
      </section>

      </main>
      <Footer />
      <CustomCursor />
    </PageTransition>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<About />);
