import React, { useEffect, useRef, useState, useCallback, createContext, useContext } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'

/* ------------------------------------------------------------------
   1. CUSTOM CURSOR — portal-based, always visible
   Rendered directly into document.body via createPortal so that
   position:fixed is never broken by parent transform/stacking contexts
   (Framer Motion, page-enter animation, etc.)
   ------------------------------------------------------------------ */
export function CustomCursor() {
  // Cursor propio retirado: el sitio usa el puntero del sistema.
  return null;
}

/* ------------------------------------------------------------------
   2. MAGNETIC BUTTON — translate towards cursor when near
   ------------------------------------------------------------------ */
export function Magnetic({ children, className = "" }) {
  // Efecto magnético retirado; se mantiene el wrapper para no tocar el marcado.
  return <span className={className} style={{ display: "inline-block" }}>{children}</span>;
}

/* ------------------------------------------------------------------
   3. REVEAL ON SCROLL — fade-up + slide-in primitives
   ------------------------------------------------------------------ */
export function FadeUp({ children, className = "", as = "div" }) {
  // Sin reveal al hacer scroll: el contenido se ve siempre, también sin JavaScript.
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}

/* Word-by-word headline reveal with mask */
export function RevealHeadline({ lines, srPrefix }) {
  // La entrada del titular es una animación CSS (.reveal-line > span): corre sin JS.
  return (
    <h1>
      {srPrefix && <span className="sr-only">{srPrefix}</span>}
      {lines.map((line, li) => (
        <span key={li} className="reveal-line">
          <span className="reveal-line-inner" style={{ "--d": `${li * 90}ms` }}>{line}</span>
        </span>
      ))}
    </h1>
  );
}

/* ------------------------------------------------------------------
   4. STATS COUNTER
   ------------------------------------------------------------------ */
export function StatNumber({ to, suffix = "" }) {
  return <span className="stat-num">{to}<span className="suf">{suffix}</span></span>;
}

/* ------------------------------------------------------------------
   5. HEADER NAV — page-aware active state, scroll-aware bg
   ------------------------------------------------------------------ */
export function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Bloquea el scroll del body mientras el menú está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const links = [
    ["Home", "/"],
    ["Servicios", "/servicios"],
    ["Portfolio", "/portfolio"],
    ["Nosotros", "/nosotros"],
    ["Blog", "/blog"],
    ["Contacto", "/contacto"],
  ];

  const menuEl = (
    <div className={"mobile-menu" + (menuOpen ? " is-open" : "")} aria-hidden={!menuOpen} inert={!menuOpen ? true : undefined}>
      <nav className="mobile-menu-links">
        {links.map(([label, href], i) => (
          <a
            key={href}
            href={href}
            className={"mobile-menu-link" + (active === href ? " is-active" : "")}
            style={{ animationDelay: menuOpen ? `${0.05 + i * 0.07}s` : "0s" }}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <a
        className="btn btn-primary mobile-menu-cta"
        href="/contacto"
        onClick={() => setMenuOpen(false)}
      >
        Hablemos
        <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>
      </a>
    </div>
  );

  return (
    <>
      <header className="nav-wrapper">
        <div className={"nav-island" + (scrolled ? " is-scrolled" : "")}>
          <a href="/" className="nav-logo" aria-label="Somos Bro · home">
            <img src="/assets/logo-somosbro-white.webp" alt="Somos Bro" width="59" height="30" style={{height:30,width:"auto"}} />
          </a>

          {/* Links desktop */}
          <nav className="nav-links">
            {links.map(([label, href]) => (
              <a key={href} href={href} className={"nav-link" + (active === href ? " is-active" : "")}>{label}</a>
            ))}
          </nav>

          {/* Botón hamburguesa — solo móvil */}
          <button
            className={"nav-hamburger" + (menuOpen ? " is-open" : "")}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(o => !o)}
          >
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="5" y1="5" x2="19" y2="19"/>
                <line x1="19" y1="5" x2="5" y2="19"/>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="3" y1="6"  x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            )}
          </button>

          <Magnetic strength={0.25}>
            <a className="btn btn-primary nav-cta-desktop" href="/contacto" style={{padding:"10px 18px",fontSize:13}}>
              Hablemos
              <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>
            </a>
          </Magnetic>
        </div>
      </header>

      {/* Portal al body — escapa del PageTransition wrapper que tiene transform y rompe position:fixed */}
      {createPortal(menuEl, document.body)}
    </>
  );
}

/* ------------------------------------------------------------------
   6. FOOTER — shared across pages
   ------------------------------------------------------------------ */
export function Footer() {
  return (
    <footer>
      <div className="footer-band">
      <div className="container">
        <div className="footer-top">
          <FadeUp>
            <div className="footer-cta">
              ¿Listos para <span className="hl">crear</span>?
            </div>
            <div className="row" style={{marginTop:32}}>
              <Magnetic><a className="btn btn-primary" href="/contacto">Empezar un proyecto<svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg></a></Magnetic>
              <Magnetic><a className="btn btn-ghost" href="mailto:contacto@somosbro.cl">Escribir un correo</a></Magnetic>
            </div>
          </FadeUp>
          <div className="footer-cols">
            <div className="footer-col"><p className="footer-col-title">Estudio</p>
              <a href="/nosotros">Nosotros</a>
              <a href="/servicios">Servicios</a>
              <a href="/portfolio">Portfolio</a>
              <a href="/blog">Blog</a>
              <a href="/contacto">Contacto</a>
            </div>
            <div className="footer-col"><p className="footer-col-title">Servicios</p>
              <a href="/servicios">Creación de contenido</a>
              <a href="/servicios">Marca personal</a>
              <a href="/servicios">Diseño web</a>
              <a href="/servicios">Branding</a>
              <a href="/servicios">Logos</a>
            </div>
            <div className="footer-col"><p className="footer-col-title">Síguenos</p>
              <a href="https://www.instagram.com/somos_bro/" target="_blank" rel="noreferrer">Instagram ↗</a>
              <a href="https://www.tiktok.com/@somos.bro" target="_blank" rel="noreferrer">TikTok ↗</a>
              <a href="https://www.linkedin.com/company/somos-bro" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://www.youtube.com/@somosbro" target="_blank" rel="noreferrer">YouTube ↗</a>
            </div>
          </div>
        </div>
      </div>
      </div>
      <div className="container">
        <div className="footer-bot">
          <span>© 2026 Somos Bro · Santiago, CL</span>
          <span>Construimos marcas digitales desde Santiago · Chile y LATAM</span>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------
   7. PAGE TRANSITION WRAPPER — fade + slide on first paint
   ------------------------------------------------------------------ */
export function PageTransition({ children }) {
  return <div className="page-enter">{children}</div>;
}

/* ------------------------------------------------------------------
   Marquee strip — looping word band
   ------------------------------------------------------------------ */
export function Marquee({ items }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {doubled.map((it, i) => (
          <span key={i} className={"marquee-item mq-" + (i % 4)}>
            <span>{it.text}</span>
            <span className={"dot " + it.dot}></span>
          </span>
        ))}
      </div>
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

export function NeonCity() {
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

const prefersReduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Cuenta desde `from` hasta `to` la primera vez que el dato entra en pantalla.
   Sin JS o con reduced-motion se ve el número final. */
export function CountStat({ to, from = 0, suffix = "", label }) {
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
export function WordTicker({ words, label }) {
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
        <span className="stat-num ticker">
          <span className="sr-only">{words.join(", ")}</span>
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

