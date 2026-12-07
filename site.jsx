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
export function RevealHeadline({ lines }) {
  // La entrada del titular es una animación CSS (.reveal-line > span): corre sin JS.
  return (
    <h1>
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
    <div className={"mobile-menu" + (menuOpen ? " is-open" : "")} aria-hidden={!menuOpen}>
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
            <img src="/assets/logo-somosbro-white.png" alt="Somos Bro" style={{height:30,width:"auto"}} />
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
            <div className="footer-col"><h5>Estudio</h5>
              <a href="/nosotros">Nosotros</a>
              <a href="/servicios">Servicios</a>
              <a href="/portfolio">Portfolio</a>
              <a href="/blog">Blog</a>
              <a href="/contacto">Contacto</a>
            </div>
            <div className="footer-col"><h5>Servicios</h5>
              <a href="/servicios">Creación de contenido</a>
              <a href="/servicios">Marca personal</a>
              <a href="/servicios">Diseño web</a>
              <a href="/servicios">Branding</a>
              <a href="/servicios">Logos</a>
            </div>
            <div className="footer-col"><h5>Síguenos</h5>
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
