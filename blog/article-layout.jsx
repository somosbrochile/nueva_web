import React, { Children } from 'react'
import { CustomCursor, Nav, Footer, PageTransition, FadeUp, Magnetic } from '../site.jsx'
import '../styles.css'

/* ------------------------------------------------------------------
   PLANTILLA REUTILIZABLE DE ARTÍCULO
   Para crear un artículo nuevo:
   1. Copia el par de archivos de un artículo existente
      (blog/mi-slug.html  +  blog/mi-slug.jsx).
   2. En el .html cambia: <title>, description, keywords, canonical,
      og:*, y los bloques de schema (BlogPosting + BreadcrumbList + FAQ).
   3. En el .jsx cambia el objeto `meta` y el contenido dentro de <Article>.
   4. Registra el artículo en blog-data.js (arriba del todo).
   5. Agrega la entrada al input de vite.config.js.
   6. Agrega la URL al sitemap.xml.

   IMÁGENES
   - Portada: en `meta` agrega  heroImage: '/assets/tu-foto.jpg'  y
     heroAlt: 'texto alternativo con keyword'. Si heroImage queda vacío
     ('') no se muestra nada — el artículo queda limpio.
   - Fotos dentro del texto: usa el componente <Figure> en el cuerpo:
        <Figure src="/assets/galeria/foto.webp" alt="descripcion con keyword"
                caption="Pie de foto opcional" />
   ------------------------------------------------------------------ */

/* Imagen dentro del cuerpo del artículo (con pie de foto opcional) */
export function Figure({ src, alt = '', caption }) {
  return (
    <FadeUp>
      <figure className="article-figure">
        <img src={src} alt={alt} loading="lazy" />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </FadeUp>
  );
}

/* ------------------------------------------------------------------
   CTAs DENTRO DEL ARTÍCULO
   Se intercalan solos antes de un subtítulo (h2), a un tercio y a dos
   tercios del texto. El primero va según el tema del artículo.
   No usan encabezados, para no tocar la estructura de títulos (SEO).
   ------------------------------------------------------------------ */
const MID_CTAS = {
  auditoria: {
    tone: 'b',
    title: '¿Tu sitio no está trayendo clientes?',
    text: 'Agenda una auditoría de tu sitio web: revisamos velocidad, SEO y conversión, y te decimos qué arreglar primero.',
    href: '/servicios/diagnostico-digital-pymes',
    btn: 'Agendar auditoría',
    icon: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M8 11h6M11 8v6"/></>,
  },
  packs: {
    tone: 'm',
    title: 'Contenido constante sin hacerlo tú',
    text: 'Aprovecha nuestros packs de contenido para emprendedores: estrategia, diseño y publicación cada mes, desde un plan inicial.',
    href: '/servicios/redes-sociales-para-empresas#planes',
    btn: 'Ver packs de contenido',
    icon: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 8.5v5l4.2-2.5z"/><path d="M8 21h8M12 17v4"/></>,
  },
  agendar: {
    tone: 'y',
    title: '¿Lo conversamos 20 minutos?',
    text: 'Agenda una llamada sin costo y te decimos cómo aplicar esto en tu marca, con propuesta en menos de 24 horas.',
    href: '/contacto',
    btn: 'Agendar llamada',
    icon: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/></>,
  },
};

const CTA_ORDER = {
  'SEO':               ['auditoria', 'agendar'],
  'Diseño Web':        ['auditoria', 'packs'],
  'Marca Personal':    ['packs', 'agendar'],
  'Branding':          ['agendar', 'packs'],
  'Marketing Digital': ['packs', 'auditoria'],
};

function MidCta({ kind }) {
  const c = MID_CTAS[kind];
  return (
    <aside className={'mid-cta tone-' + c.tone}>
      <svg className="mid-cta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{c.icon}</svg>
      <div className="mid-cta-body">
        <p className="mid-cta-title">{c.title}</p>
        <p className="mid-cta-text">{c.text}</p>
      </div>
      <a className="btn btn-primary mid-cta-btn" href={c.href}>
        {c.btn}
        <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>
      </a>
    </aside>
  );
}

function withMidCtas(children, category) {
  const kids = Children.toArray(children);
  const h2s = kids.map((k, i) => (k && k.type === 'h2' ? i : -1)).filter((i) => i > 0);
  if (h2s.length < 2) return kids;
  const order = CTA_ORDER[category] || ['agendar', 'auditoria'];
  const spots = [h2s[Math.floor(h2s.length / 3)], h2s[Math.floor((h2s.length * 2) / 3)]];
  const out = [];
  kids.forEach((k, i) => {
    const n = spots.indexOf(i);
    if (n !== -1 && (n === 0 || spots[0] !== spots[1])) out.push(<MidCta key={'cta-' + n} kind={order[n]} />);
    out.push(k);
  });
  return out;
}

/* ------------------------------------------------------------------
   FAQ EN ACORDEÓN
   Después del h2 "Preguntas frecuentes…", cada h3 + su respuesta se
   envuelve en <details>. El texto queda igual y en el HTML (el schema
   FAQPage del .html no cambia); solo se pliega.
   ------------------------------------------------------------------ */
const textOf = (node) => (typeof node === 'string' ? node : Children.toArray(node?.props?.children).map(textOf).join(''));

function withFaqAccordion(kids) {
  const start = kids.findIndex((k) => k && k.type === 'h2' && /^preguntas frecuentes/i.test(textOf(k).trim()));
  if (start === -1) return kids;
  const out = kids.slice(0, start + 1);
  let i = start + 1, n = 0;
  while (i < kids.length && kids[i] && kids[i].type === 'h3') {
    const q = kids[i];
    const answer = [];
    i++;
    while (i < kids.length && kids[i] && ['p', 'ul', 'ol'].includes(kids[i].type)) { answer.push(kids[i]); i++; }
    out.push(
      <details key={'faq-' + n++} className="faq-item article-faq">
        <summary><h3>{q.props.children}</h3><span className="faq-icon" aria-hidden="true" /></summary>
        {answer}
      </details>
    );
  }
  return out.concat(kids.slice(i));
}

export function Article({ meta, children }) {
  return (
    <PageTransition>
      <CustomCursor />
      <Nav active="/blog" />
      <main id="contenido">

      <article>
        {/* HEADER */}
        <header className="article-head">
          <div className="container article-container">

            {/* Breadcrumb visible (coincide con el schema BreadcrumbList del .html) */}
            <nav className="breadcrumb" aria-label="Ruta de navegación">
              <a href="/">Home</a>
              <span>/</span>
              <a href="/blog">Blog</a>
              <span>/</span>
              <span className="breadcrumb-current">{meta.category}</span>
            </nav>

            <FadeUp>
              <span className="article-category">{meta.category}</span>
            </FadeUp>
            <FadeUp delay={0.05}>
              <h1 className="article-title">{meta.title}</h1>
            </FadeUp>
            <FadeUp delay={0.1}>
              <div className="article-meta">
                <span>{meta.author || 'Somos Bro'}</span>
                <span>·</span>
                <time dateTime={meta.dateISO}>{meta.dateLabel}</time>
                <span>·</span>
                <span>{meta.readTime} de lectura</span>
              </div>
            </FadeUp>
          </div>
        </header>

        {/* PORTADA — solo se muestra si meta.heroImage tiene una ruta */}
        {meta.heroImage && (
          <div className="container article-container">
            <FadeUp>
              <figure className="article-hero">
                <img src={meta.heroImage} alt={meta.heroAlt || meta.title} />
              </figure>
            </FadeUp>
          </div>
        )}

        {/* CUERPO */}
        <div className="container article-container">
          <div className="article-prose">
            {withFaqAccordion(withMidCtas(children, meta.category))}
          </div>

          {/* CTA final (genérico, sirve para cualquier artículo) */}
          <FadeUp>
            <div className="article-cta">
              <h2>{meta.ctaTitle || '¿Hablamos de tu proyecto?'}</h2>
              <p>
                {meta.ctaText || 'En Somos Bro construimos marcas que generan autoridad: contenido, branding y diseño web para empresas en Santiago y todo Chile.'}
              </p>
              <div className="row" style={{ marginTop: 24 }}>
                <Magnetic>
                  <a className="btn btn-primary" href="/contacto">
                    Empezar un proyecto
                    <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M7 17 17 7M9 7h8v8"/></svg>
                  </a>
                </Magnetic>
                <Magnetic>
                  <a className="btn btn-ghost" href="/blog">Ver más artículos</a>
                </Magnetic>
              </div>
            </div>
          </FadeUp>
        </div>
      </article>

      </main>
      <Footer />
    </PageTransition>
  );
}
