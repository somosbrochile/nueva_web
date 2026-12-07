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
    filter:       "web",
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
              {/* copia liviana (900px JPG); el PNG original queda como respaldo y para el schema */}
              <source srcSet={p.image.replace(/\.png$/, ".jpg")} type="image/jpeg" />
              <img
                src={p.image}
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

function Portfolio() {
  const [f, setF] = useState("all");

  const regularList = f === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.filter === f);

  const videoList = f === "all"
    ? VIDEOS
    : VIDEOS.filter(p => p.filter === f);

  const showRegular = regularList.length > 0;
  const showVideos  = videoList.length > 0;

  return (
    <PageTransition>
      <Nav active="/portfolio" />
      <header className="page-head">
        <div className="container" style={{position:"relative",zIndex:1}}>
          <FadeUp delay={0.05}><h1 style={{marginTop:24}}>Contenido que <span className="hl">convierte.</span></h1></FadeUp>
          <FadeUp delay={0.12}>
            <p style={{maxWidth:"58ch",fontSize:20,marginTop:32,color:"var(--ink-2)"}}>
              Empresas y profesionales de Santiago que apostaron por contenido con estrategia, branding con identidad y sitios web que convierten.
            </p>
          </FadeUp>
        </div>
      </header>

      <section style={{paddingTop:48}}>
        <div className="container">

          {/* Filtros */}
          <FadeUp>
            <div className="row" style={{marginBottom:48,gap:8}}>
              {FILTERS.map(([k,label]) => (
                <button
                  key={k}
                  onClick={() => setF(k)}
                  className="service-tag"
                  style={{
                    border:     f===k ? "1px solid var(--ink)" : "1px solid var(--line-2)",
                    background: f===k ? "var(--ink)"          : "transparent",
                    color:      f===k ? "var(--bg)"           : "var(--ink-2)",
                    padding:"10px 18px", fontSize:13, fontWeight:600,
                  }}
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

          {/* Grid videos — 3 columnas */}
          {showVideos && (
            <div style={{marginTop: showRegular ? 64 : 0}}>
              <FadeUp>
                <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:32}}>
                </div>
              </FadeUp>
              <div className="video-grid">
                {videoList.map((p, i) => (
                  <FadeUp key={p.videoId} delay={i * 0.06}>
                    <VideoCard p={p} />
                  </FadeUp>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>

      <Footer />
      <CustomCursor />
    </PageTransition>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Portfolio />);
