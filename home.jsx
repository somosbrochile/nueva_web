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
   ABOUT SECTION
---------------------------------------------------------------- */
function AboutSection() {
  const sectionRef = useRef(null);

  return (
    <section ref={sectionRef} style={{position:"relative"}}>
      <div className="container" style={{position:"relative", zIndex:1}}>
        <div className="about-split">
          {/* Texto — izquierda */}
          <div>
            <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Agencia creativa <span className="grad-text">con foco en resultados.</span></h2></FadeUp>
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
            <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Detrás de <span className="grad-text">cámara.</span></h2></FadeUp>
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
    <section id="redes">
      <div className="container">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:56,gap:24,flexWrap:"wrap"}}>
          <div>
            <FadeUp delay={0.05}>
              <h2 style={{marginTop:16,maxWidth:"20ch"}}>
                Síguenos y ve el trabajo <span className="grad-text">en tiempo real.</span>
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
                style={{"--social-color": net.color, "--social-border": net.borderColor || net.color + "44"}}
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
            <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Trabajo<br/>reciente.</h2></FadeUp>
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
                  <img src={p.img} alt={p.brand} loading="lazy" className="portfolio-card-scroll-img" />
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

function CountStat({ to, suffix = "", label }) {
  return (
    <div className="stat">
      <span className="stat-num">{to}<span className="suf">{suffix}</span></span>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function CarouselStat({ items, label }) {
  return (
    <div className="stat">
      <span className="stat-num stat-list">{items.join(", ")}</span>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function TypewriterStat({ words, label }) {
  return (
    <div className="stat">
      <span className="stat-num stat-list">{words.join(", ")}</span>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function StatsSection() {
  return (
    <section style={{paddingTop:0,paddingBottom:80}}>
      <div className="container">
        <FadeUp>
          <div className="stats-grid">
            <CountStat to={2022} label="Trabajando contigo" />
            <CountStat to={21} suffix="M+" label="Views generadas" />
            <CarouselStat items={["Salud","Legal","Finanzas","Lifestyle","Educación"]} label="Industrias" />
            <TypewriterStat words={["Santiago","Chile","LATAM"]} label="Dónde operamos" />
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
            <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Lo que necesitas saber <span className="grad-text">antes de invertir.</span></h2></FadeUp>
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
          <RevealHeadline lines={[<span key="l1">Humanizamos</span>, <span key="l2" className="grad-text">marcas.</span>]} delay={0.15} />
          <p className="hero-lede hero-in" style={{"--d":"240ms"}}>
            Creamos contenido para empresas y marcas que quieren comunicar con claridad y autoridad. Desde Santiago para Chile y LATAM.
          </p>
          <div className="hero-cta-row hero-in" style={{"--d":"320ms"}}>
            <Magnetic><a className="btn btn-primary" href="/contacto">Empezar un proyecto<svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg></a></Magnetic>
            <Magnetic><a className="btn btn-ghost" href="/portfolio">Ver el trabajo</a></Magnetic>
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
      <section id="services">
        <div className="container">
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",marginBottom:64,gap:24,flexWrap:"wrap"}}>
            <div>
              <FadeUp delay={0.05}><h2 style={{marginTop:16}}>Lo que <span className="grad-text">hacemos.</span></h2></FadeUp>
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
      <section>
        <div className="container">
          <div className="contact-grid">
            <div>
              <FadeUp delay={0.05}><h2 style={{marginTop:16,maxWidth:"14ch"}}>Cuéntanos en qué andas.</h2></FadeUp>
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
          <FadeUp delay={0.05}><h2 style={{marginTop:16,marginBottom:48,maxWidth:"24ch"}}>Todo lo que necesitas saber <span className="grad-text">antes de contactarnos.</span></h2></FadeUp>
          <div style={{maxWidth:720}}>
            {[
              { q: "¿Qué incluye el servicio de creación de contenido para empresas?", a: "Incluye estrategia editorial, redacción de textos, producción audiovisual (fotos y video), diseño gráfico para redes sociales y planificación mensual de publicaciones. Trabajamos con un calendario de contenido aprobado por ti antes de publicar nada." },
              { q: "¿Cuánto cuesta contratar una agencia de contenido en Santiago?", a: "Depende del volumen y los canales. Trabajamos por proyecto y con planes mensuales. Agenda una llamada gratuita y te damos una propuesta a medida en 48 horas." },
              { q: "¿Trabajan solo en Santiago o también con empresas en regiones?", a: "Tenemos base en Santiago pero trabajamos con clientes en toda Chile y LATAM de forma remota. Para proyectos de producción audiovisual en regiones lo evaluamos caso a caso." },
              { q: "¿Cuánto demora tener listo un sitio web?", a: "Entre 3 y 5 semanas desde que aprobamos el brief. Depende de la cantidad de páginas y la disponibilidad del cliente para entregar textos e imágenes." },
              { q: "¿Qué es el diagnóstico digital para pymes?", a: "Es una revisión de tu sitio web, redes sociales e identidad de marca, con un reporte escrito de los problemas encontrados y los pasos concretos para arreglarlos. Tiene dos niveles: Diagnóstico Esencial ($89.000 + IVA) y Auditoría Estratégica ($220.000 + IVA), y se abona si contratas un proyecto con nosotros dentro de 15 días." },
              { q: "¿Qué diferencia a Somos Bro de otras agencias?", a: "Combinamos estrategia, producción y diseño en un solo equipo. No subcontratamos piezas clave ni trabajamos con plantillas genéricas. Cada proyecto parte desde la identidad real de tu marca." },
            ].map((item, i) => (
              <FadeUp key={i} delay={0.04 * i}>
                <div style={{borderTop:"1px solid rgba(255,255,255,0.07)",padding:"1.4rem 0"}}>
                  <h3 style={{fontSize:"1rem",fontWeight:600,marginBottom:"0.5rem"}}>{item.q}</h3>
                  <p style={{fontSize:"0.9rem",color:"var(--ink-2)",lineHeight:1.7}}>{item.a}</p>
                </div>
              </FadeUp>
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
