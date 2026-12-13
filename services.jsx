import React, { useEffect, useRef } from 'react'
import ReactDOM from 'react-dom/client'
import { CustomCursor, Magnetic, FadeUp, Nav, Footer, PageTransition } from './site.jsx'
import './styles.css'


const SERVICES = [
  { num: "01", id: "contenido", tone: "m", short: "Contenido", icon: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 8.5v5l4.2-2.5z"/><path d="M8 21h8M12 17v4"/></>, title: "Creación de contenido para empresas",
    desc: "Producimos contenido estratégico para que tu empresa comunique con claridad, consistencia y autoridad en todos sus canales digitales.",
    deliverables: ["Estrategia y calendario editorial", "Copy para redes y web", "Contenido para LinkedIn, IG y TikTok", "Reporte mensual de resultados"] },
  { num: "02", id: "marca-personal", tone: "y", short: "Marca personal", icon: <><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></>, title: "Marca personal",
    desc: "Construimos tu presencia digital como referente en tu industria. Posicionamiento, voz propia y contenido para que te conozcan por lo que sabes.",
    deliverables: ["Definición de posicionamiento", "Estrategia de contenido personal", "Gestión de redes y comunidad", "Sesiones de fotos y video"] },
  { num: "03", id: "web", tone: "b", short: "Sitios web", icon: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M6.5 6.5h.01M9.5 6.5h.01"/><path d="M8 14l-2 1.5L8 17M16 14l2 1.5L16 17"/></>, title: "Creación de sitios web",
    desc: "Sitios rápidos, claros y hechos para convertir. Diseñamos y desarrollamos con foco en resultados reales para tu negocio.",
    deliverables: ["Diseño UX/UI", "Desarrollo en Webflow, Shopify o WordPress", "SEO técnico + analítica", "Soporte y capacitación"] },
  { num: "04", id: "branding", tone: "o", short: "Branding", icon: <><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.3 17 3 12 3z"/><circle cx="7.5" cy="11" r="1.1"/><circle cx="10" cy="7.2" r="1.1"/><circle cx="14.5" cy="7.2" r="1.1"/></>, title: "Branding",
    desc: "Identidad visual completa para marcas que quieren destacar. Sistema de diseño coherente desde el concepto hasta cada pieza gráfica.",
    deliverables: ["Investigación y conceptualización", "Sistema de identidad visual", "Manual de marca", "Aplicaciones y piezas gráficas"] },
  { num: "05", id: "logos", tone: "t", short: "Logos", icon: <><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/></>, title: "Creación de logos",
    desc: "Diseñamos el símbolo que va a representar tu marca. Proceso claro, propuestas reales y entrega de archivos listos para usar en cualquier soporte.",
    deliverables: ["Una identidad visual que genera confianza antes de que hablen contigo", "Tu marca reconocible en Instagram, tu tarjeta y tu letrero", "Deja de parecer improvisado — proyecta profesionalismo desde el logo", "Archivos listos para usar en todos los formatos y soportes"] },
];

/* ----------------------------------------------------------------
   CABECERA — las cinco especialidades como tarjetas en capas.
   Cada capa se mueve a otra velocidad con el scroll y el puntero.
   Sin JS quedan quietas; con reduced-motion no se mueven.
---------------------------------------------------------------- */
const DEPTHS = [1.2, 0.6, 1.6, 0.9, 1.35];

function ServiceStack() {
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
    const k = window.matchMedia("(max-width: 900px)").matches ? -0.06 : -0.22;
    const onScroll = () => { sy = Math.min(window.scrollY, 1000) * k; queue(); };
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 26;
      my = (e.clientY / window.innerHeight - 0.5) * 26;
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
    <div className="svc-stack" ref={ref} aria-hidden="true">
      {SERVICES.map((s, i) => (
        <div key={s.id} className={"svc-tile hero-in svc-tile-" + (i + 1) + " tone-" + s.tone} style={{"--depth": DEPTHS[i], "--d": `${200 + i * 80}ms`}}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg>
          <span>{s.short}</span>
        </div>
      ))}
    </div>
  );
}

/* Los textos de cada servicio aparecen al bajar y se quedan.
   El contenido es visible por defecto: solo se oculta si este efecto corre. */
function useRevealOnScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll(".svc-section, .cta-card");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.3, rootMargin: "0px 0px -8% 0px" });
    document.documentElement.classList.add("js-reveal");
    targets.forEach((t) => { t.classList.add("will-reveal"); io.observe(t); });
    return () => io.disconnect();
  }, []);
}

function Services() {
  useRevealOnScroll();
  return (
    <PageTransition>
      <Nav active="/servicios" />
      <main id="contenido">
      <header className="page-head">
        <div className="container">
          <div className="services-head-split">
            {/* Texto izquierda */}
            <div>
              <FadeUp delay={0.05}><h1 style={{marginTop:24,maxWidth:"14ch"}}>Cinco especialidades. Un <span className="hl">equipo.</span></h1></FadeUp>
              <FadeUp delay={0.12}>
                <p style={{maxWidth:"52ch",fontSize:20,marginTop:32,color:"var(--ink-2)"}}>
                  Tu cliente decide si confía en ti antes de leer una sola palabra. El contenido, el diseño y la marca lo dicen todo en segundos.
                </p>
              </FadeUp>
            </div>
            <ServiceStack />
          </div>
        </div>
      </header>

      {SERVICES.map((s, i) => (
        <section key={s.num} className={"svc-section tone-" + s.tone + (i % 2 === 0 ? " band" : "")}>
          <svg className="svc-bg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{s.icon}</svg>
          <div className="container">
            <FadeUp>
              <div className="svc-row" id={s.id}>
                <div className="num">{s.num}</div>
                <div><h3>{s.title}</h3></div>
                <div className="body">
                  <p>{s.desc}</p>
                  <ul>{s.deliverables.map((d, j) => <li key={d} style={{"--j": j}}>{d}</li>)}</ul>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>
      ))}

      <section>
        <div className="container">
          <FadeUp>
            <div className="glass cta-card" style={{padding:"56px 48px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:32,flexWrap:"wrap"}}>
              <div>
                <h2 style={{fontSize:"clamp(28px,3.5vw,44px)",maxWidth:"16ch"}}>¿Listos para <span className="hl">empezar?</span></h2>
                <p style={{marginTop:12,maxWidth:"42ch"}}>Te respondemos en menos de 24h con propuesta y costos.</p>
              </div>
              <Magnetic>
                <a className="btn btn-primary" href="/contacto">Cotizar
                  <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>
                </a>
              </Magnetic>
            </div>
          </FadeUp>
        </div>
      </section>

      </main>
      <Footer />
      <CustomCursor />
    </PageTransition>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(<Services />);
