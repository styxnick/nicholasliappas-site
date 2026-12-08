import { Link } from 'react-router-dom';
import { upsize as u } from '../data/upsize';
import { getStyles, FONT_SANS } from '../components/styles';
import ValuationForm from '../components/ValuationForm';
import ComplianceNote from '../components/ComplianceNote';
import Photo from '../components/Photo';
import { useSeo, pageMeta, SITE_URL } from '../lib/seo';

const INK = '#000';
const body = { fontFamily: FONT_SANS, fontSize: '16px', lineHeight: 1.6, color: INK, margin: '0 0 20px' };
const lead = { fontWeight: 600, color: INK };
const h2 = { fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 400, lineHeight: 1.2, margin: '0 0 22px', color: INK };
const inlineLink = { fontFamily: FONT_SANS, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: INK, fontWeight: 500, textDecoration: 'none', borderBottom: '1px solid #000', paddingBottom: '2px' };

export default function Upsize({ track }) {
  const styles = getStyles(false);
  const seo = pageMeta({ title: u.title, description: u.metaDescription, path: u.path });
  const heroImage = `${SITE_URL}${u.hero.src}.jpg`;

  useSeo({
    ...seo,
    meta: [
      ...seo.meta,
      { property: 'og:image', content: heroImage },
      { name: 'twitter:image', content: heroImage },
    ],
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Moving Up', item: SITE_URL + u.path },
        ],
      },
    ],
  });

  return (
    <div style={styles.container}>
      <section style={{ ...styles.hero, height: 'auto', minHeight: '560px', padding: '160px 24px 80px', background: '#000', textAlign: 'center' }}>
        <Photo src={u.hero.src} small={u.hero.small} alt={u.hero.alt} eager width={1280} height={720} position={u.hero.position} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(10,10,10,0.5)', zIndex: 1 }} />
        <div style={{ ...styles.heroContent, textShadow: '0 1px 14px rgba(0,0,0,0.6)' }}>
          <p style={{ fontFamily: FONT_SANS, fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '24px' }}>{u.eyebrow}</p>
          <h1 style={{ fontSize: 'clamp(34px, 6vw, 68px)', fontWeight: 300, lineHeight: 1.12, margin: '0 auto 24px', maxWidth: '16ch' }}>{u.heading}</h1>
          <p style={{ fontFamily: FONT_SANS, fontSize: 'clamp(13px, 2vw, 16px)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', margin: 0 }}>{u.subtitle}</p>
          <div style={{ marginTop: '40px' }}>
            <a href="#cma" onClick={() => track('cta_click', { cta: 'valuation', placement: 'hero' })} style={{ ...styles.btnPrimary, background: '#fff', color: '#000', display: 'inline-block' }}>Request a CMA</a>
          </div>
        </div>
      </section>

      <article style={{ padding: '72px 5% 20px', background: '#fff' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          {u.intro.map((p) => <p key={p} style={{ ...body, fontSize: '18px' }}>{p}</p>)}
          <p style={body}>{u.who}</p>

          <h2 style={{ ...h2, marginTop: '48px' }}>{u.how.heading}</h2>
          <ul style={{ ...body, listStyle: 'none', padding: 0, margin: '0 0 8px' }}>
            {u.how.items.map(([l, t]) => (
              <li key={l} style={{ display: 'flex', gap: '14px', marginBottom: '16px' }}>
                <span aria-hidden="true" style={{ color: INK, fontSize: '8px', marginTop: '11px', flex: 'none' }}>◆</span>
                <span><span style={lead}>{l} </span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <section aria-label="Towns" style={{ padding: '48px 5% 20px', background: '#fff' }}>
        <div style={{ maxWidth: '980px', margin: '0 auto' }}>
          <div style={{ maxWidth: '680px' }}>
            <h2 style={h2}>{u.townsHeading}</h2>
            <p style={body}>{u.townsIntro}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '16px' }}>
            {u.towns.map((town) => (
              <div key={town.name} style={{ border: '1px solid #ccc', padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ fontSize: '24px', fontWeight: 400, margin: 0, color: INK }}>{town.name}</h3>
                <p style={{ ...body, fontSize: '15px', margin: 0 }}>{town.text}</p>
                {town.href && (
                  <Link
                    to={town.href}
                    onClick={() => track('cta_click', { cta: 'town_page', town: town.href.slice(1), placement: 'upsize' })}
                    style={{ ...inlineLink, marginTop: 'auto' }}
                  >
                    {town.link} →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="cma" style={{ padding: '72px 5% 48px', background: '#fff', scrollMarginTop: '90px' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto 48px', textAlign: 'center' }}>
          <h2 style={h2}>{u.form.heading}</h2>
          <p style={{ ...body, marginBottom: 0 }}>{u.form.text}</p>
        </div>
        <ValuationForm track={track} />
      </section>

      <section style={{ padding: '8px 5% 72px', background: '#fff' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', paddingTop: '28px', borderTop: '1px solid #ccc' }}>
          <ComplianceNote />
        </div>
      </section>
    </div>
  );
}
