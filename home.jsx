import React, { useEffect, useRef, useState } from 'react'
import ReactDOM from 'react-dom/client'
import { motion } from 'framer-motion'
import { CustomCursor, Magnetic, FadeUp, RevealHeadline, StatNumber, Nav, Footer, PageTransition, Marquee } from './site.jsx'
import './styles.css'


// Detecta Safari: tiene "Safari" en el UA pero NO "Chrome" (Chrome incluye ambas palabras)
const IS_SAFARI = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

// Aplica clase al <html> para los fallbacks CSS del nav
if (IS_SAFARI) document.documentElement.classList.add("is-safari");

/* ----------------------------------------------------------------
   INSTAGRAM — pega aquí tu token de acceso
   Instrucciones: ver INSTAGRAM_SETUP.md en la raíz del proyecto
---------------------------------------------------------------- */
const INSTAGRAM_TOKEN = ""; // 👈 pega tu token aquí

/* ----------------------------------------------------------------
   HERO WHEEL — las fotos reales en una rueda que gira con el scroll.
   La foto del frente crece y toma protagonismo; las de atrás se achican.
   Sin JS queda la posición inicial; con reduced-motion no gira.
---------------------------------------------------------------- */
const WHEEL_SHOTS = [
  "assets/galeria/aerocopter-servicios-helicoptero-chile.jpg",
  "assets/galeria/Doctor-claudio-rojas-ginecologo-antofagasta.jpg",
  "assets/galeria/Parafernalia-joyas-anillos-plata-artesanales.jpg",
  "assets/galeria/maquiyogui.paula.albornoz-creacion-contenido-santiago.jpg",
  "assets/galeria/chris-bannister-tio-wom.jpg",
  "assets/galeria/Modelo-sesion-fotos-somos-bro.jpg",
];

function wheelStyle(i, spin, n) {
  const a = ((i * 360) / n - spin) * Math.PI / 180;
  const sin = Math.sin(a), front = (Math.cos(a) + 1) / 2; // 1 al frente, 0 atrás
  const scale = 0.5 + 0.5 * Math.pow(front, 1.4);
  return {
    transform: `translate(${(-50 + sin * 78).toFixed(2)}%, ${(-50 - (1 - front) * 10).toFixed(2)}%) scale(${scale.toFixed(3)})`,
    opacity: front < 0.08 ? (front / 0.08).toFixed(3) : 1,
    zIndex: Math.round(front * 20),
    shade: ((1 - Math.pow(front, 1.5)) * 0.78).toFixed(3),
  };
}

/* íconos del oficio, en línea fina */
const ICONS = {
  camera: <><path d="M3 8h3.5l2-3h7l2 3H21v11H3z"/><circle cx="12" cy="13" r="3.8"/></>,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></>,
  play: <><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/></>,
  plane: <><path d="M21 3 3 10.5l7 2.5 2.5 7z"/><path d="M10 13 21 3"/></>,
  like: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>,
  megaphone: <><path d="M3 10v4h3l9 5V5L6 10z"/><path d="M18 9.5a3.5 3.5 0 0 1 0 5"/></>,
};
const HERO_ICONS = [
  { k: "camera",    cls: "hi-1", depth: 1.4 },
  { k: "mic",       cls: "hi-2", depth: 0.8 },
  { k: "play",      cls: "hi-3", depth: 1.1 },
  { k: "plane",     cls: "hi-4", depth: 1.7 },
  { k: "like",      cls: "hi-5", depth: 0.6 },
  { k: "megaphone", cls: "hi-6", depth: 1.2 },
];

function HeroWheel() {
  const stage = useRef(null);
  const items = useRef([]);
  const n = WHEEL_SHOTS.length;
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let target = 0, cur = 0, raf = 0, mx = 0, my = 0;
    const place = () => {
      items.current.forEach((it, i) => {
        if (!it) return;
        const st = wheelStyle(i, cur, n);
        it.style.transform = st.transform; it.style.opacity = st.opacity; it.style.zIndex = st.zIndex;
        if (it.lastChild) it.lastChild.style.opacity = st.shade;
      });
      el.style.setProperty("--sy", (window.scrollY * -0.12).toFixed(1));
      el.style.setProperty("--mx", mx.toFixed(2));
      el.style.setProperty("--my", my.toFixed(2));
    };
    const tick = () => {
      cur += (target - cur) * 0.1;
      place();
      raf = Math.abs(target - cur) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
    // la rueda da la vuelta completa (las 6 fotos pasan al frente) mientras el hero sale de pantalla
    const hero = el.closest(".hero");
    const onScroll = () => {
      const h = (hero ? hero.offsetHeight : window.innerHeight) * 0.75;
      target = Math.min(window.scrollY / h, 1) * (360 - 360 / n);
      wake();
    };
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 20;
      my = (e.clientY / window.innerHeight - 0.5) * 20;
      wake(); place();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="hero-stage hero-in" style={{"--d":"300ms"}} ref={stage} aria-hidden="true">
      {HERO_ICONS.map((ic) => (
        <svg key={ic.k} className={"hero-icon " + ic.cls} style={{"--depth": ic.depth}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{ICONS[ic.k]}</svg>
      ))}
      <div className="hero-wheel">
        {WHEEL_SHOTS.map((src, i) => {
          const st = wheelStyle(i, 0, n);
          return (
            <figure key={src} className="hw-card" ref={(r) => (items.current[i] = r)} style={{transform: st.transform, opacity: st.opacity, zIndex: st.zIndex}}>
              <img src={src} alt="" width="1080" height="1080" loading={i < 2 || i > n - 2 ? "eager" : "lazy"} decoding="async" />
              <span className="hw-shade" style={{opacity: st.shade}} />
            </figure>
          );
        })}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------
   ANILLO DE MARCA — los cuatro colores del logo, girando con el scroll
---------------------------------------------------------------- */
function BrandRing() {
  const arcs = [
    { r: 168, c: "var(--color-mark-blue)",    len: 0.62, k: 1 },
    { r: 132, c: "var(--color-mark-magenta)", len: 0.70, k: -1.4 },
    { r: 96,  c: "var(--color-mark-orange)",  len: 0.55, k: 1.8 },
    { r: 60,  c: "var(--color-mark-yellow)",  len: 0.75, k: -2.4 },
  ];
  return (
    <div className="brand-ring" aria-hidden="true">
      <svg viewBox="0 0 400 400" fill="none">
        {arcs.map((a) => {
          const circ = 2 * Math.PI * a.r;
          return (
            <g key={a.r} className="ring-arc" style={{"--k": a.k}}>
              <circle cx="200" cy="200" r={a.r} stroke={a.c} strokeWidth="26"
                strokeDasharray={`${circ * a.len} ${circ}`} />
            </g>
          );
        })}
        <path d="M188 176 L222 200 L188 224 Z" fill="var(--color-ink)" />
      </svg>
    </div>
  );
}

/* ----------------------------------------------------------------
   CIUDAD DE NEÓN — skyline generado con semilla fija (siempre igual),
   ventanas que se prenden y apagan, antenas, autos y dos aviones de papel.
   Decorativo: aria-hidden, se pausa fuera de pantalla, quieto con reduced-motion.
---------------------------------------------------------------- */
function seeded(seed) {
  return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const NEON = ["var(--color-mark-magenta)", "var(--color-mark-blue)", "var(--color-mark-teal)", "var(--color-mark-yellow)", "var(--color-mark-orange)"];
const CITY_W = 1440, CITY_H = 320, STREET = 296;
const CITY = (() => {
  const r = seeded(7);
  const out = [];
  let x = -10, k = 0;
  while (x < CITY_W) {
    const w = 46 + Math.round(r() * 70);
    const mid = Math.abs(x + w / 2 - CITY_W * 0.72) / CITY_W; // más alto hacia la derecha, detrás del anillo
    const h = 70 + Math.round(r() * 120 + (0.5 - Math.min(mid, 0.5)) * 160);
    const top = STREET - h;
    const color = NEON[k % NEON.length];
    const wins = [];
    const cols = Math.floor((w - 12) / 13), rows = Math.floor((h - 22) / 17);
    for (let c = 0; c < cols; c++) for (let j = 0; j < rows; j++) {
      const v = r();
      if (v < 0.42) wins.push({ x: x + 8 + c * 13, y: top + 12 + j * 17, live: v < 0.16, dur: (3 + r() * 7).toFixed(1), delay: (-r() * 9).toFixed(1) });
    }
    out.push({ x, w, h, top, color, wins, antenna: h > 220 && r() > 0.3 });
    x += w + 6 + Math.round(r() * 10); k++;
  }
  return out;
})();

function PaperPlane({ dir }) {
  return (
    <div className={"plane-lane plane-" + dir}>
      <svg className="plane" viewBox="0 0 120 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        <path className="plane-trail" d="M2 26 C 22 30, 38 18, 62 22" />
        <path d="M70 20 L118 6 L92 34 L84 24 Z" />
        <path d="M84 24 L118 6" />
        <path d="M84 24 L82 32 L92 34" />
      </svg>
    </div>
  );
}

function NeonCity() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-paused", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="neon-scene is-paused" ref={ref} aria-hidden="true">
      <PaperPlane dir="ltr" />
      <PaperPlane dir="rtl" />
      <svg className="neon-city" viewBox={`0 0 ${CITY_W} ${CITY_H}`} preserveAspectRatio="xMidYMax slice">
        {CITY.map((b, i) => (
          <g key={i} style={{color: b.color}}>
            <rect className="nb-glow" x={b.x} y={b.top} width={b.w} height={b.h} rx="3" />
            <rect className="nb-line" x={b.x} y={b.top} width={b.w} height={b.h} rx="3" />
            {b.wins.map((w, j) => (
              <rect key={j} className={w.live ? "nw nw-live" : "nw"} x={w.x} y={w.y} width="6" height="8" rx="1"
                style={w.live ? {"--dur": w.dur + "s", "--delay": w.delay + "s"} : undefined} />
            ))}
            {b.antenna && <>
              <line className="nb-line" x1={b.x + b.w / 2} y1={b.top} x2={b.x + b.w / 2} y2={b.top - 26} />
              <circle className="n-beacon" cx={b.x + b.w / 2} cy={b.top - 28} r="3" style={{"--delay": (-(i % 5) * 0.4) + "s"}} />
            </>}
          </g>
        ))}
        <line className="n-street" x1="0" y1={STREET + 1} x2={CITY_W} y2={STREET + 1} />
        <line className="n-lane" x1="0" y1={STREET + 13} x2={CITY_W} y2={STREET + 13} />
        <rect className="n-car n-car-1" x="0" y={STREET + 5} width="22" height="5" rx="2.5" />
        <rect className="n-car n-car-2" x="0" y={STREET + 17} width="18" height="5" rx="2.5" />
        <rect className="n-car n-car-3" x="0" y={STREET + 5} width="16" height="5" rx="2.5" />
      </svg>
    </div>
  );
}

/* ----------------------------------------------------------------
   ABOUT SECTION
---------------------------------------------------------------- */
function AboutSection() {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} className="about-night">
      <NeonCity />
      <div className="container" style={{position:"relative", zIndex:1}}>
        <div className="about-split">
          {/* Texto — izquierda */}
          <div>
            <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Agencia creativa con foco en <span className="hl hl-y">resultados.</span></h2></FadeUp>
            <FadeUp delay={0.1}>
              <p style={{fontSize:18,marginTop:24,lineHeight:1.65,maxWidth:"50ch"}}>
                Somos una agencia creativa con base en Santiago, Chile. Trabajamos con empresas y marcas que quieren comunicar mejor — con contenido que genera autoridad, identidades que se recuerdan y sitios web que convierten. Sin rodeos, sin relleno. Solo trabajo bien hecho.
              </p>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div style={{marginTop:32}}>
                <Magnetic><a className="btn btn-ghost" href="/nosotros">Conocer más<svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg></a></Magnetic>
              </div>
            </FadeUp>
          </div>
          <BrandRing />
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------
   GALERÍA MASONRY — "Nuestro trabajo"
---------------------------------------------------------------- */
const GALERIA = [
  { src: "assets/galeria/Doctor-claudio-rojas-ginecologo-antofagasta.jpg",          client: "Dr. Claudio Rojas" },
  { src: "assets/galeria/chris-bannister-tio-wom.jpg",                              client: "Chris Bannister · WOM" },
  { src: "assets/galeria/aerocopter-servicios-helicoptero-chile.jpg",               client: "Aerocopter" },
  { src: "assets/galeria/Modelo-sesion-fotos-somos-bro.jpg",                        client: "Sesión Somos Bro" },
  { src: "assets/galeria/Parafernalia-joyas-anillos-plata-artesanales.jpg",         client: "Parafernalia Joyas" },
  { src: "assets/galeria/maquiyogui.paula.albornoz-creacion-contenido-santiago.jpg",client: "Paula Albornoz · Maquiyogui" },
];

function GaleriaSection() {
  return (
    <section id="galeria">
      <div className="container">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:56,gap:24,flexWrap:"wrap"}}>
          <div>
            <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Detrás de <span className="hl hl-m">cámara.</span></h2></FadeUp>
          </div>
          <FadeUp delay={0.1}>
            <p style={{maxWidth:"38ch",color:"var(--ink-2)",fontSize:17}}>Una buena foto no muestra tu marca. La transforma.</p>
          </FadeUp>
        </div>
        <div className="galeria-grid">
          {GALERIA.map((item, i) => (
            <FadeUp key={item.src} delay={i * 0.07} className="galeria-item-wrap">
              <div className="galeria-item">
                <img
                  src={item.src}
                  alt={item.client}
                  loading="lazy"
                  className="galeria-img"
                />
                <div className="galeria-overlay">
                  <span className="galeria-client">{item.client}</span>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

const SOCIAL_NETWORKS = [
  {
    name: "Instagram",
    handle: "@somos_bro",
    url: "https://www.instagram.com/somos_bro/",
    color: "#E1306C",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: "TikTok",
    handle: "@somos.bro",
    url: "https://www.tiktok.com/@somos.bro",
    color: "#ffffff",
    borderColor: "rgba(255,255,255,0.5)",
    ink: "var(--color-paper)", // fondo blanco en hover: texto oscuro
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.75a8.16 8.16 0 004.77 1.52V6.82a4.85 4.85 0 01-1-.13z"/>
      </svg>
    ),
  },
  {
    name: "YouTube",
    handle: "@somosbro",
    url: "https://www.youtube.com/@somosbro",
    color: "#FF0000",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.19a3.02 3.02 0 00-2.13-2.14C19.51 3.6 12 3.6 12 3.6s-7.51 0-9.37.47A3.02 3.02 0 00.5 6.19 31.6 31.6 0 000 12a31.6 31.6 0 00.5 5.81 3.02 3.02 0 002.13 2.14C4.49 20.4 12 20.4 12 20.4s7.51 0 9.37-.47a3.02 3.02 0 002.13-2.14A31.6 31.6 0 0024 12a31.6 31.6 0 00-.5-5.81zM9.75 15.52V8.48L15.5 12l-5.75 3.52z"/>
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    handle: "Somos Bro",
    url: "https://www.linkedin.com/company/somos-bro",
    color: "#0077B5",
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
      </svg>
    ),
  },
];

function SocialSection() {
  return (
    <section id="redes" className="band">
      <div className="container">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:56,gap:24,flexWrap:"wrap"}}>
          <div>
            <FadeUp delay={0.05}>
              <h2 style={{marginTop:16,maxWidth:"20ch"}}>
                Síguenos y ve el trabajo en tiempo <span className="hl hl-y">real.</span>
              </h2>
            </FadeUp>
          </div>
        </div>
        <div className="social-grid">
          {SOCIAL_NETWORKS.map((net, i) => (
            <FadeUp key={net.name} delay={0.06 + i * 0.07}>
              <a
                href={net.url}
                target="_blank"
                rel="noreferrer"
                className="social-card"
                style={{"--social-color": net.color, "--social-border": net.borderColor || net.color + "44", ...(net.ink ? {"--social-ink": net.ink} : {})}}
              >
                <div className="social-card-icon">{net.icon}</div>
                <div className="social-card-body">
                  <div className="social-card-name">{net.name}</div>
                  <div className="social-card-handle">{net.handle}</div>
                </div>
                <svg className="social-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M9 7h8v8"/></svg>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

const SERVICES = [
  { num: "01", title: "Creación de contenido para empresas", desc: "Producimos contenido estratégico para que tu empresa comunique con claridad, consistencia y autoridad en todos sus canales.", tags: ["Estrategia", "Copy", "Contenido"] },
  { num: "02", title: "Marca personal", desc: "Construimos tu presencia digital como referente. Posicionamiento, voz y contenido para que te conozcan por lo que sabes.", tags: ["Posicionamiento", "Personal brand", "Redes"] },
  { num: "03", title: "Creación de sitios web", desc: "Sitios rápidos, claros y hechos para convertir. Diseño y desarrollo con foco en resultados reales para tu negocio.", tags: ["Diseño", "Desarrollo", "UX/UI"] },
  { num: "04", title: "Branding", desc: "Identidad visual completa para marcas que quieren destacar. Sistema de diseño coherente desde el logo hasta cada pieza gráfica.", tags: ["Identidad", "Visual", "Sistema"] },
  { num: "05", title: "Creación de logos", desc: "Diseñamos el símbolo que va a representar tu marca. Proceso claro, opciones reales y entrega de archivos listos para usar.", tags: ["Logo", "Diseño", "Marca"] },
  { num: "06", title: "Diagnóstico digital para pymes", desc: "Revisamos tu sitio web, redes sociales e identidad de marca, y te entregamos un reporte con lo que está fallando y cómo arreglarlo. Desde $89.000 + IVA.", tags: ["Auditoría", "Diagnóstico", "Pymes"], href: "/servicios/diagnostico-digital-pymes" },
];

const PORTFOLIO = [
  { brand: "Carolyn San Martín", tag: "Diseño web", img: "assets/portfolio/Carolyn-san-martin-abogada-penalista-sitio-web.png" },
  { brand: "Doctek", tag: "Diseño web", img: "assets/portfolio/sitio-web-doctek-ingenieria-antofagasta.png" },
  { brand: "Pamela Olivares", tag: "Diseño web · Marca personal", img: "assets/portfolio/pamela-olivares-abogada-familia-santiago.png" },
];

function GridPortfolio() {
  return (
    <section className="portfolio">
      <div className="container">
        <div className="portfolio-head">
          <div>
            <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Trabajo <span className="hl hl-b">reciente.</span></h2></FadeUp>
          </div>
          <FadeUp delay={0.1}>
            <Magnetic><a className="btn btn-ghost" href="/portfolio">Ver todo<svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg></a></Magnetic>
          </FadeUp>
        </div>
        <div className="portfolio-grid">
          {PORTFOLIO.map((p, i) => (
            <FadeUp key={i} delay={0.08 + i * 0.07} className="portfolio-card-wrap">
              <a href="/portfolio" className="portfolio-card" style={{"--scroll-dur":"8s"}}>
                <div className="portfolio-card-thumb">
                  <picture>
                    <source srcSet={p.img.replace(/\.png$/, ".jpg")} type="image/jpeg" />
                    <img src={p.img} alt={p.brand} loading="lazy" decoding="async" className="portfolio-card-scroll-img" />
                  </picture>
                </div>
                <div className="portfolio-card-overlay">
                  <div className="portfolio-card-overlay-inner">
                    <div className="tag" style={{marginBottom:12}}>{p.tag}</div>
                    <h3 className="portfolio-card-title">{p.brand}</h3>
                    <span className="portfolio-card-cta">Ver proyecto<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{marginLeft:8}}><path d="M7 17 17 7M9 7h8v8"/></svg></span>
                  </div>
                </div>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Cuenta desde `from` hasta `to` la primera vez que el dato entra en pantalla.
   Sin JS o con reduced-motion se ve el número final. */
function CountStat({ to, from = 0, suffix = "", label }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.85) return; // ya visible: no parpadear
    el.textContent = String(from);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1800;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(from + (to - from) * eased));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, from]);
  return (
    <div className="stat">
      <span className="stat-num"><span ref={ref}>{to}</span><span className="suf">{suffix}</span></span>
      <div className="stat-label">{label}</div>
    </div>
  );
}

/* Una palabra a la vez, deslizándose hacia arriba. Se pausa con hover/foco
   y fuera de pantalla. Sin JS o con reduced-motion: la lista completa. */
function WordTicker({ words, label }) {
  const [live, setLive] = useState(false);
  const [idx, setIdx] = useState(0);
  const [snap, setSnap] = useState(false);
  const box = useRef(null);
  const paused = useRef(false);
  const visible = useRef(false);
  useEffect(() => {
    if (prefersReduced()) return;
    setLive(true);
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; });
    if (box.current) io.observe(box.current);
    const id = setInterval(() => {
      if (!paused.current && visible.current) setIdx((i) => i + 1);
    }, 2000);
    return () => { clearInterval(id); io.disconnect(); };
  }, []);
  useEffect(() => {
    if (idx !== words.length) return;
    const t = setTimeout(() => { setSnap(true); setIdx(0); requestAnimationFrame(() => requestAnimationFrame(() => setSnap(false))); }, 650);
    return () => clearTimeout(t);
  }, [idx, words.length]);
  const loop = [...words, words[0]];
  return (
    <div className="stat" ref={box}
      onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)} onBlur={() => (paused.current = false)}>
      {live ? (
        <span className="stat-num ticker" aria-label={words.join(", ")}>
          <span className={"ticker-track" + (snap ? " is-snap" : "")} style={{"--i": idx}} aria-hidden="true">
            {loop.map((w, i) => <span key={i} className="ticker-word">{w}</span>)}
          </span>
        </span>
      ) : (
        <span className="stat-num stat-list">{words.join(", ")}</span>
      )}
      <div className="stat-label">{label}</div>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="band band-stats">
      <div className="container">
        <FadeUp>
          <div className="stats-grid">
            <CountStat to={2022} from={2000} label="Trabajando contigo" />
            <CountStat to={21} suffix="M+" label="Views generadas" />
            <WordTicker words={["Salud","Legal","Finanzas","Lifestyle","Educación"]} label="Industrias" />
            <WordTicker words={["Santiago","Chile","LATAM"]} label="Dónde operamos" />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function HomeContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const formRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        formRef.current?.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form ref={formRef} className="contact-form glass" style={{padding:32}} onSubmit={handleSubmit}>
      <input name="website" type="text" style={{display:"none"}} tabIndex="-1" autoComplete="off"/>
      <div className="field"><label>Tu nombre</label><input name="nombre" type="text" placeholder="Cómo te llamas" required/></div>
      <div className="field"><label>Email</label><input name="email" type="email" placeholder="tu@correo.cl" required/></div>
      <div className="field"><label>Servicio</label>
        <select name="servicio" defaultValue=""><option value="" disabled>¿Qué buscas?</option><option>Diagnóstico digital</option><option>Estrategia de contenido</option><option>Producción audiovisual</option><option>Social media</option><option>Diseño web</option><option>Todo el paquete</option></select>
      </div>
      <div className="field"><label>Cuéntanos</label><textarea name="mensaje" placeholder="Cuéntanos dónde estás y a dónde quieres llegar." rows="3"></textarea></div>

      {status === "success" && (
        <div style={{
          display:"flex", alignItems:"center", gap:12,
          padding:"16px 20px", borderRadius:12,
          background:"color-mix(in oklab, var(--color-brand-teal) 12%, transparent)", border:"1px solid color-mix(in oklab, var(--color-brand-teal) 30%, transparent)",
          color:"var(--teal)", fontSize:15, fontWeight:500,
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M20 6L9 17l-5-5"/></svg>
          ¡Mensaje recibido! Te respondemos en menos de 24h.
        </div>
      )}

      {status === "error" && (
        <div style={{
          display:"flex", alignItems:"center", gap:12,
          padding:"16px 20px", borderRadius:12,
          background:"color-mix(in oklab, var(--color-brand-magenta) 10%, transparent)", border:"1px solid color-mix(in oklab, var(--color-brand-magenta) 30%, transparent)",
          color:"var(--magenta)", fontSize:15, fontWeight:500,
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/></svg>
          Hubo un problema al enviar. Escríbenos a contacto@somosbro.cl
        </div>
      )}

      <Magnetic strength={0.2}>
        <button
          type="submit"
          className="btn btn-primary"
          style={{width:"100%", justifyContent:"center", opacity: status === "sending" ? 0.6 : 1}}
          disabled={status === "sending"}
        >
          {status === "sending" ? "Enviando…" : "Enviar"}
          {status !== "sending" && (
            <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>
          )}
        </button>
      </Magnetic>
    </form>
  );
}

const BLOG_POSTS = [
  {
    href: "/blog/como-cotizar-una-pagina-web",
    category: "Diseño Web",
    title: "Cotizar una página web en Chile: qué preguntar (y qué evitar)",
    excerpt: "Señales de alerta, preguntas clave y por qué el dominio debe quedar a tu nombre desde el primer día.",
    readTime: "6 min",
  },
  {
    href: "/blog/por-que-mi-pagina-web-no-aparece-en-google",
    category: "SEO",
    title: "Mi página web no aparece en Google: causas y soluciones reales",
    excerpt: "Las causas más frecuentes en Chile y qué revisar primero para que Google empiece a indexarte.",
    readTime: "7 min",
  },
  {
    href: "/blog/publicidad-pagada-vs-contenido-organico",
    category: "Marketing Digital",
    title: "Publicidad pagada vs orgánico en Chile: qué conviene según tu etapa",
    excerpt: "Los ads funcionan rápido pero se acaban. El contenido orgánico rinde por años. Te explicamos cuándo usar cada uno.",
    readTime: "8 min",
  },
];

function BlogSection() {
  return (
    <section id="blog">
      <div className="container">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:56,gap:24,flexWrap:"wrap"}}>
          <div>
            <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Lo que necesitas saber antes de <span className="hl">invertir.</span></h2></FadeUp>
          </div>
          <FadeUp delay={0.1}>
            <Magnetic><a className="btn btn-ghost" href="/blog">Ver todo<svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg></a></Magnetic>
          </FadeUp>
        </div>
        <div className="blog-preview-grid">
          {BLOG_POSTS.map((post, i) => (
            <FadeUp key={post.href} delay={0.08 + i * 0.08}>
              <a href={post.href} className="blog-preview-card glass">
                <div className="blog-preview-top">
                  <span className="tag">{post.category}</span>
                  <span className="blog-preview-time">{post.readTime}</span>
                </div>
                <h3 className="blog-preview-title">{post.title}</h3>
                <p className="blog-preview-excerpt">{post.excerpt}</p>
                <div className="blog-preview-cta">
                  Leer artículo
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17 17 7M9 7h8v8"/></svg>
                </div>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Home() {
  // Touch events para móvil — service-cards y portfolio-cards
  useEffect(() => {
    if (!window.matchMedia("(max-width: 768px)").matches) return;

    // Service cards: scroll reveal — .is-active cuando la card llega al centro del viewport
    const serviceCards = Array.from(document.querySelectorAll(".service-card"));
    const serviceIO = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-active");
        } else {
          entry.target.classList.remove("is-active");
        }
      });
    }, { threshold: 0.6 });
    serviceCards.forEach(card => serviceIO.observe(card));

    // Portfolio cards: tap alterna .is-tapped. Tap en otro card cierra el anterior.
    const portfolioCards = Array.from(document.querySelectorAll(".portfolio-card"));
    const portfolioHandlers = portfolioCards.map(card => {
      const onTouch = (e) => {
        e.preventDefault(); // evita el delay de 300ms del navegador
        const isOpen = card.classList.contains("is-tapped");
        // Cierra todos primero
        portfolioCards.forEach(c => c.classList.remove("is-tapped"));
        // Abre este si estaba cerrado
        if (!isOpen) card.classList.add("is-tapped");
      };
      card.addEventListener("touchend", onTouch);
      return { card, onTouch };
    });

    return () => {
      serviceIO.disconnect();
      portfolioHandlers.forEach(({ card, onTouch }) => {
        card.removeEventListener("touchend", onTouch);
      });
    };
  }, []);

  return (
    <PageTransition>
      <Nav active="/" />

      {/* HERO */}
      <section className="hero">
        <div className="container" style={{position:"relative",zIndex:1,width:"100%"}}>
          {/* H1 semántico para SEO — visualmente oculto, legible por Google */}
          <h1 className="sr-only">Agencia de contenido y branding en Santiago, Chile · Somos Bro</h1>
          <div className="hero-grid">
            <div className="hero-copy">
              <RevealHeadline lines={[<span key="l1">Humanizamos</span>, <span key="l2" className="hl">marcas.</span>]} delay={0.15} />
              <p className="hero-lede hero-in" style={{"--d":"240ms"}}>
                Creamos contenido para empresas y marcas que quieren comunicar con claridad y autoridad. Desde Santiago para Chile y LATAM.
              </p>
              <div className="hero-cta-row hero-in" style={{"--d":"320ms"}}>
                <Magnetic><a className="btn btn-primary" href="/contacto">Empezar un proyecto<svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg></a></Magnetic>
                <Magnetic><a className="btn btn-ghost" href="/portfolio">Ver el trabajo</a></Magnetic>
              </div>
            </div>
            <HeroWheel />
          </div>
          <div className="hero-meta hero-in" style={{"--d":"400ms"}}>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Para</span>
              <span className="hero-meta-value">Pymes, startups y empresas en Chile que quieren comunicar mejor y crecer.</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Hablemos</span>
              <span className="hero-meta-value">Agendemos una llamada. Sin costo, sin presión.</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <Marquee items={[
        { text: "La gente agenda con quien conoce.", dot: "" },
        { text: "Tu cara vale más que tu logo.", dot: "b" },
        { text: "De invisible a inevitable.", dot: "c" },
        { text: "Contenido que conecta, marcas que crecen.", dot: "d" },
      ]} />

      {/* SERVICES */}
      <section id="services" className="band">
        <div className="container">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",marginBottom:64,gap:24,flexWrap:"wrap"}}>
            <div>
              <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Lo que <span className="hl hl-y">hacemos.</span></h2></FadeUp>
            </div>
            <FadeUp delay={0.1}>
              <p style={{maxWidth:"42ch",color:"var(--ink-2)",fontSize:18}}>Cinco especialidades, un solo equipo. Trabajamos en paquete o por servicio — tú eliges.</p>
            </FadeUp>
          </div>
          <div className="services-grid">
            {SERVICES.map((s, i) => (
              <FadeUp key={s.num} delay={0.1 + i * 0.07}>
                <a href={s.href || "services.html"} className="service-card">
                  <div className="arrow">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>
                  </div>
                  <span className="service-num">{s.num} ·</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="service-tags">
                    {s.tags.map((t) => <span key={t} className="service-tag">{t}</span>)}
                  </div>
                </a>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <GridPortfolio />

      {/* STATS */}
      <StatsSection />

      {/* ABOUT TEASER — con esfera 3D y partículas */}
      <AboutSection />

      <GaleriaSection />

      <SocialSection />

      {/* BLOG TEASER */}
      <BlogSection />

      {/* CONTACT TEASER */}
      <section className="band">
        <div className="container">
          <div className="contact-grid">
            <div>
              <FadeUp delay={0.05}><h2 style={{marginTop:16,maxWidth:"14ch"}}>Cuéntanos en qué <span className="hl hl-y">andas.</span></h2></FadeUp>
              <FadeUp delay={0.1}>
                <p style={{maxWidth:"46ch",fontSize:18,marginTop:24}}>Respondemos en menos de 24h. Si el proyecto calza, agendamos un café (presencial o Meet).</p>
              </FadeUp>
              <FadeUp delay={0.15}>
                <div style={{marginTop:32,display:"flex",flexDirection:"column",gap:16,alignItems:"flex-start"}}>
                  <Magnetic strength={0.25}>
                    <a className="btn btn-primary" href="mailto:contacto@somosbro.cl">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight:8}}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                      contacto@somosbro.cl
                    </a>
                  </Magnetic>
                </div>
              </FadeUp>
            </div>
            <FadeUp delay={0.1}>
              <HomeContactForm />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* FAQ — AEO + Schema FAQPage */}
      <section id="preguntas-frecuentes" style={{paddingBottom:80}}>
        <div className="container">
          <FadeUp delay={0.05}><h2 style={{marginTop:16,marginBottom:48,maxWidth:"24ch"}}>Todo lo que necesitas saber antes de <span className="hl hl-m">contactarnos.</span></h2></FadeUp>
          <div style={{maxWidth:720}}>
            {[
              { q: "¿Qué incluye el servicio de creación de contenido para empresas?", a: "Incluye estrategia editorial, redacción de textos, producción audiovisual (fotos y video), diseño gráfico para redes sociales y planificación mensual de publicaciones. Trabajamos con un calendario de contenido aprobado por ti antes de publicar nada." },
              { q: "¿Cuánto cuesta contratar una agencia de contenido en Santiago?", a: "Depende del volumen y los canales. Trabajamos por proyecto y con planes mensuales. Agenda una llamada gratuita y te damos una propuesta a medida en 48 horas." },
              { q: "¿Trabajan solo en Santiago o también con empresas en regiones?", a: "Tenemos base en Santiago pero trabajamos con clientes en toda Chile y LATAM de forma remota. Para proyectos de producción audiovisual en regiones lo evaluamos caso a caso." },
              { q: "¿Cuánto demora tener listo un sitio web?", a: "Entre 3 y 5 semanas desde que aprobamos el brief. Depende de la cantidad de páginas y la disponibilidad del cliente para entregar textos e imágenes." },
              { q: "¿Qué es el diagnóstico digital para pymes?", a: "Es una revisión de tu sitio web, redes sociales e identidad de marca, con un reporte escrito de los problemas encontrados y los pasos concretos para arreglarlos. Tiene dos niveles: Diagnóstico Esencial ($89.000 + IVA) y Auditoría Estratégica ($220.000 + IVA), y se abona si contratas un proyecto con nosotros dentro de 15 días." },
              { q: "¿Qué diferencia a Somos Bro de otras agencias?", a: "Combinamos estrategia, producción y diseño en un solo equipo. No subcontratamos piezas clave ni trabajamos con plantillas genéricas. Cada proyecto parte desde la identidad real de tu marca." },
            ].map((item, i) => (
              <details key={i} className="faq-item">
                <summary><h3>{item.q}</h3><span className="faq-icon" aria-hidden="true" /></summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <CustomCursor />
    </PageTransition>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Home />);
