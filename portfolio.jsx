import React, { useState, useRef, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { CustomCursor, Magnetic, FadeUp, Nav, Footer, PageTransition } from './site.jsx'
import './styles.css'


const PROJECTS = [
  {
    brand:        "Munay Rehabilitación",
    tag:          "Creación de Contenido · Redes Sociales",
    year:         "2025",
    image:        "assets/portfolio/Munay-rehabilitacion-fisica-antofagasta.png",
    filter:       "social",
    scroll:       true,
    scrollDur:    "8s",
  },
  {
    brand:        "Pamela Olivares",
    tag:          "Creación de Contenido · Marca Personal",
    year:         "2025",
    image:        "assets/portfolio/pamela-olivares-abogada-familia-santiago.png",
    filter:       "web",
    scroll:       true,
    scrollDur:    "8s",
  },
  {
    brand:        "Carolyn San Martín",
    tag:          "Diseño Web",
    year:         "2025",
    image:        "assets/portfolio/Carolyn-san-martin-abogada-penalista-sitio-web.png",
    filter:       "web",
    scroll:       true,
    scrollDur:    "11s",
  },
  {
    brand:        "Doctek Ingeniería",
    tag:          "Branding · Logo · Sitio Web",
    year:         "2025",
    image:        "assets/portfolio/sitio-web-doctek-ingenieria-antofagasta.png",
    filter:       ["web", "branding"],
    scroll:       true,
    scrollDur:    "11s",
  },
];

const VIDEOS = [
  {
    videoId: "ph5-Fvsredc",
    brand:   "Sacha Damjanic · Bodyboarder Profesional",
    tag:     "Programa · Tu Historia",
    year:    "2024",
    thumb:   "https://img.youtube.com/vi/ph5-Fvsredc/maxresdefault.jpg",
    link:    "https://youtube.com/watch?v=ph5-Fvsredc",
    filter:  "audiovisual",
  },
  {
    videoId: "XZf6teyOMtE",
    brand:   "Campaña FyF · Hombres Jóvenes",
    tag:     "Producción Audiovisual · Felices y Forrados",
    year:    "2024",
    thumb:   "https://img.youtube.com/vi/XZf6teyOMtE/maxresdefault.jpg",
    link:    "https://youtube.com/watch?v=XZf6teyOMtE",
    filter:  "audiovisual",
  },
  {
    videoId: "O-vrXXRWk84",
    brand:   "Christian Dawson · Skater Profesional",
    tag:     "Programa · Tu Historia",
    year:    "2024",
    thumb:   "https://img.youtube.com/vi/O-vrXXRWk84/maxresdefault.jpg",
    link:    "https://youtube.com/watch?v=O-vrXXRWk84",
    filter:  "audiovisual",
  },
];

const FILTERS = [
  ["all",        "Todo"],
  ["branding",   "Branding"],
  ["audiovisual","Audiovisual"],
  ["social",     "Social"],
  ["web",        "Web"],
];

/* ── Tarjeta de video con preview Netflix-style ─────────────── */
function VideoCard({ p }) {
  const [preview, setPreview] = useState(false);

  const embedSrc = `https://www.youtube.com/embed/${p.videoId}` +
    `?autoplay=1&mute=1&controls=0&loop=1&playlist=${p.videoId}` +
    `&rel=0&modestbranding=1&playsinline=1`;

  return (
    <a
      className="work-item work-item--video"
      href={p.link}
      target="_blank"
      rel="noreferrer noopener"
      onMouseEnter={() => setPreview(true)}
      onMouseLeave={() => setPreview(false)}
    >
      <div className="work-thumb work-thumb--video">

        <img
          src={p.thumb}
          alt={p.brand}
          loading="lazy"
          className={"work-thumb-img" + (preview ? " work-thumb-img--hidden" : "")}
        />

        {preview && (
          <iframe
            className="work-thumb-iframe"
            src={embedSrc}
            frameBorder="0"
            allow="autoplay; encrypted-media"
            title={p.brand}
          />
        )}

        <div className={"work-play" + (preview ? " work-play--hidden" : "")}>
          <div className="work-play-circle">
            <svg viewBox="0 0 24 24" fill="white" width="22" height="22" style={{marginLeft:2}}>
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>

      </div>
      <div className="work-foot">
        <div>
          <h4>{p.brand}</h4>
          <div className="tag">{p.tag}</div>
        </div>
        <span className="year-pill">{p.year}</span>
      </div>
    </a>
  );
}

function PlaceholderCard({ p }) {
  return (
    <a
      className={"work-item" + (p.scroll ? " work-item--scroll" : "")}
      href="#"
      style={p.scrollDur ? {"--scroll-dur": p.scrollDur} : {}}
    >
      <div className="work-thumb" style={p.image ? {} : {background: p.color}}>
        {p.image
          ? <picture>
              {/* WebP 1400px; respaldo JPG 900px. El PNG original no se descarga */}
              <source srcSet={p.image.replace(/\.png$/, ".webp")} type="image/webp" />
              <img
                src={p.image.replace(/\.png$/, ".jpg")}
                alt={p.brand}
                loading="lazy"
                decoding="async"
                className={p.scroll ? "work-scroll-img" : "work-thumb-img"}
              />
            </picture>
          : <div className="ph">{p.initial}</div>
        }
      </div>
      <div className="work-foot">
        <div>
          <h4>{p.brand}</h4>
          <div className="tag">{p.tag}</div>
        </div>
        <span className="year-pill">{p.year}</span>
      </div>
    </a>
  );
}

/* ----------------------------------------------------------------
   CABECERA — collage de rodajes y miniaturas reales. Cada pieza está a
   otra profundidad: al bajar (y con el puntero) se separan en capas.
   Quieto sin JS / reduced-motion.
---------------------------------------------------------------- */
const COLLAGE = [
  { img: "assets/trabajos/miniatura-14.webp", kind: "video", depth: 0.5 },
  { img: "assets/trabajos/trabajo-11.webp",   kind: "photo", depth: 1.1 },
  { img: "assets/trabajos/trabajo-6.webp",    kind: "photo", depth: 1.5 },
  { img: "assets/trabajos/miniatura-13.webp", kind: "video", depth: 0.8 },
  { img: "assets/trabajos/trabajo-5.webp",    kind: "photo", depth: 1.8 },
  { img: "assets/trabajos/trabajo-2.webp",    kind: "photo", depth: 1.25 },
];

function WorkCollage() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, mx = 0, my = 0, sy = 0;
    const paint = () => {
      raf = 0;
      el.style.setProperty("--mx", mx.toFixed(2));
      el.style.setProperty("--my", my.toFixed(2));
      el.style.setProperty("--sy", sy.toFixed(1));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const k = window.matchMedia("(max-width: 900px)").matches ? -0.08 : -0.2;
    const onScroll = () => { sy = Math.min(window.scrollY, 900) * k; queue(); };
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 18;
      my = (e.clientY / window.innerHeight - 0.5) * 18;
      queue();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) window.addEventListener("pointermove", onMove, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="work-collage" ref={ref} aria-hidden="true">
      {COLLAGE.map((c, i) => (
        <figure key={c.img} className={"wc-piece hero-in wc-" + (i + 1) + " wc-" + c.kind} style={{"--depth": c.depth, "--d": `${200 + i * 80}ms`}}>
          <img src={c.img} alt="" width={c.kind === "video" ? 960 : 640} height={c.kind === "video" ? 540 : 800} loading="eager" decoding="async" />
          {c.kind === "video" && (
            <span className="wc-play">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </span>
          )}
        </figure>
      ))}
    </div>
  );
}

/* Las tarjetas aparecen al bajar y se quedan (visibles por defecto). */
function useReveal(selector, deps) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js-reveal");
    const els = document.querySelectorAll(selector);
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }), { threshold: 0.2 });
    els.forEach((el) => { if (!el.classList.contains("is-in")) { el.classList.add("will-reveal"); io.observe(el); } });
    return () => io.disconnect();
  }, deps);
}

function Portfolio() {
  const [f, setF] = useState("all");

  const regularList = f === "all"
    ? PROJECTS
    : PROJECTS.filter(p => [].concat(p.filter).includes(f));

  const videoList = f === "all"
    ? VIDEOS
    : VIDEOS.filter(p => p.filter === f);

  const showRegular = regularList.length > 0;
  const showVideos  = videoList.length > 0;
  useReveal(".work-grid .work-item, .video-grid .work-item", [f]);

  return (
    <PageTransition>
      <Nav active="/portfolio" />
      <main id="contenido">
      <header className="page-head portfolio-head">
        <div className="container" style={{position:"relative",zIndex:1}}>
          <div className="portfolio-head-grid">
            <div>
              <FadeUp delay={0.05}><h1 style={{marginTop:24}}>Contenido que <span className="hl">convierte.</span></h1></FadeUp>
              <FadeUp delay={0.12}>
                <p style={{maxWidth:"58ch",fontSize:20,marginTop:32,color:"var(--ink-2)"}}>
                  Empresas y profesionales de Santiago que apostaron por contenido con estrategia, branding con identidad y sitios web que convierten.
                </p>
              </FadeUp>
            </div>
            <WorkCollage />
          </div>
        </div>
      </header>

      <section style={{paddingTop:48}} className="portfolio-work">
        <div className="container">

          {/* Filtros */}
          <FadeUp>
            <div className="row pf-filters" style={{marginBottom:48,gap:8}}>
              {FILTERS.map(([k,label]) => (
                <button
                  key={k}
                  onClick={() => setF(k)}
                  className={"service-tag pf-filter" + (f === k ? " is-active" : "")}
                  aria-pressed={f === k}
                >
                  {label}
                </button>
              ))}
            </div>
          </FadeUp>

          {/* Grid proyectos regulares — 2 columnas */}
          {showRegular && (
            <div className="work-grid">
              {regularList.map((p, i) => (
                <FadeUp key={p.brand} delay={i * 0.05}>
                  <PlaceholderCard p={p} />
                </FadeUp>
              ))}
            </div>
          )}
          {!showRegular && !showVideos && <p style={{color:"var(--ink-2)"}}>Pronto sumamos proyectos en esta categoría.</p>}
        </div>
      </section>

      {/* Grid videos — 3 columnas, en banda */}
      {showVideos && (
        <section className="band portfolio-videos">
          <div className="container">
            <div className="video-grid">
              {videoList.map((p, i) => (
                <FadeUp key={p.videoId} delay={i * 0.06}>
                  <VideoCard p={p} />
                </FadeUp>
              ))}
            </div>
          </div>
        </section>
      )}

      </main>
      <Footer />
      <CustomCursor />
    </PageTransition>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Portfolio />);
