import React, { useState, useRef, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { CustomCursor, Nav, Footer, PageTransition, FadeUp } from '../site.jsx'
import { articles, categories } from '../blog-data.js'
import '../styles.css'

/* ----------------------------------------------------------------
   CABECERA — las portadas de los últimos artículos en abanico.
   Al bajar el abanico se abre (y sigue al puntero en escritorio).
   Quieto sin JS / reduced-motion.
---------------------------------------------------------------- */
function CoverFan({ covers }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, p = 0, mx = 0, my = 0;
    const paint = () => {
      raf = 0;
      el.style.setProperty('--p', p.toFixed(3));
      el.style.setProperty('--mx', mx.toFixed(2));
      el.style.setProperty('--my', my.toFixed(2));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };
    const onScroll = () => { p = Math.min(window.scrollY / 520, 1); queue(); };
    const onMove = (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 16;
      my = (e.clientY / window.innerHeight - 0.5) * 16;
      queue();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) window.addEventListener('pointermove', onMove, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div className="cover-fan" ref={ref} aria-hidden="true">
      {covers.map((src, i) => (
        <figure key={src} className={'cf-card hero-in cf-' + (i + 1)} style={{ '--d': `${220 + i * 90}ms` }}>
          <img src={src} alt="" width="1280" height="720" loading="eager" decoding="async" />
        </figure>
      ))}
    </div>
  );
}

function BlogIndex() {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filtered = activeCategory === 'Todos'
    ? articles
    : articles.filter(a => a.category === activeCategory);

  return (
    <PageTransition>
      <CustomCursor />
      <Nav active="/blog" />
      <main id="contenido">

      <header className="page-head">
        <div className="container">
          <div className="blog-head-grid">
          <div>
          <FadeUp delay={0.05}>
            <h1 style={{ marginTop: 24, maxWidth: '18ch' }}>
              Ideas que generan <span className="hl">resultados.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.12}>
            <p style={{ maxWidth: '60ch', fontSize: 20, marginTop: 32, color: 'var(--ink-2)' }}>
              Marketing digital, branding, diseño web y marca personal para empresas en Santiago y Chile.
            </p>
          </FadeUp>
          </div>
          <CoverFan covers={articles.filter(a => a.image).slice(0, 3).map(a => a.image)} />
          </div>
        </div>
      </header>

      <section style={{ padding: '80px 0' }}>
        <div className="container">

          {/* Filtro categorías */}
          <FadeUp>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 56 }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 999,
                    border: '1px solid var(--line)',
                    background: activeCategory === cat ? 'var(--color-accent)' : 'transparent',
                    color: activeCategory === cat ? 'var(--color-accent-ink)' : 'var(--color-ink)',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 600,
                    fontSize: 14,
                    cursor: 'pointer',
                    transition: 'background-color 200ms, color 200ms'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </FadeUp>

          {/* Grid artículos */}
          {filtered.length === 0 ? (
            <FadeUp>
              <p style={{ color: 'var(--ink-2)', fontSize: 18 }}>
                Próximamente — el primer artículo ya está en camino.
              </p>
            </FadeUp>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 32 }}>
              {filtered.map((article, i) => (
                <FadeUp key={article.slug} delay={i * 0.06}>
                  <a
                    href={`/blog/${article.slug}`}
                    className="blog-card-link"
                    style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                  >
                    <article className="blog-card" style={{
                      borderRadius: 16,
                      height: '100%',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column'
                    }}>
                      {article.image && (
                        <div style={{ aspectRatio: '16 / 9', background: 'var(--bg-3)', overflow: 'hidden' }}>
                          <img
                            src={article.image}
                            alt={article.title}
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                        </div>
                      )}
                      <div style={{ padding: 28, display: 'flex', flexDirection: 'column', flex: 1 }}>
                        <span style={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: 'var(--orange)'
                        }}>
                          {article.category}
                        </span>
                        <h2 style={{ fontSize: 22, marginTop: 12, color: 'var(--color-ink)', lineHeight: 1.3 }}>
                          {article.title}
                        </h2>
                        <p style={{ color: 'var(--ink-2)', marginTop: 12, fontSize: 15, lineHeight: 1.6 }}>
                          {article.excerpt}
                        </p>
                        <div style={{ display: 'flex', gap: 16, marginTop: 'auto', paddingTop: 24, fontSize: 13, color: 'var(--ink-3)' }}>
                          <span>{article.date}</span>
                          <span>·</span>
                          <span>{article.readTime} lectura</span>
                        </div>
                      </div>
                    </article>
                  </a>
                </FadeUp>
              ))}
            </div>
          )}

        </div>
      </section>

      </main>
      <Footer />
    </PageTransition>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<BlogIndex />);
