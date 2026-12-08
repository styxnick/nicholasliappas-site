import { Link } from 'react-router-dom';
import { marketUpdate as m } from '../data/marketUpdate';
import { getStyles, FONT_SANS } from '../components/styles';
import ComplianceNote from '../components/ComplianceNote';
import { useSeo, pageMeta, SITE_URL } from '../lib/seo';

const INK = '#000';
const body = { fontFamily: FONT_SANS, fontSize: '16px', lineHeight: 1.6, color: INK, margin: '0 0 20px' };
const h2 = { fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 400, lineHeight: 1.2, margin: '0 0 22px', color: INK };
const label = { fontFamily: FONT_SANS, fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: INK, margin: '0 0 8px' };
const outLink = { color: INK, textDecoration: 'none', borderBottom: '1px solid #000' };

export default function MarketUpdate({ track }) {
  const styles = getStyles(false);
  const seo = pageMeta({ title: m.title, description: m.metaDescription, path: m.path });

  useSeo({
    ...seo,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: m.tagline,
        description: m.metaDescription,
        dateModified: '2026-12-07',
        url: SITE_URL + m.path,
        author: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: 'Nicholas Liappas' },
        publisher: { '@type': 'Organization', name: 'Nicholas Liappas – The Liappas Team at Compass' },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Market Update', item: SITE_URL + m.path },
        ],
      },
    ],
  });

  return (
    <div style={styles.container}>
      <section style={{ ...styles.hero, height: 'auto', minHeight: '440px', padding: '160px 24px 80px', background: '#000', textAlign: 'center' }}>
        <div style={styles.heroContent}>
          <p style={{ fontFamily: FONT_SANS, fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '24px' }}>{m.issue}</p>
          <h1 style={{ fontSize: 'clamp(34px, 6vw, 68px)', fontWeight: 300, lineHeight: 1.12, margin: '0 auto 24px', maxWidth: '16ch' }}>North Shore Market Update, December 2026</h1>
          <p style={{ fontFamily: FONT_SANS, fontSize: 'clamp(13px, 2vw, 16px)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 auto 16px' }}>{m.tagline}</p>
          <p style={{ fontFamily: FONT_SANS, fontSize: 'clamp(14px, 2vw, 16px)', lineHeight: 1.6, maxWidth: '560px', margin: '0 auto' }}>{m.dek}</p>
        </div>
      </section>

      <article style={{ padding: '72px 5% 24px', background: '#fff' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <p style={label}>Updated {m.issue}</p>
          <h2 style={h2}>{m.winter.heading}</h2>
          <p style={body}>{m.winter.intro}</p>
          <p style={{ ...body, fontSize: '13px' }}>Checked {m.winter.checked}.</p>

          <div style={{ display: 'grid', gap: '16px', margin: '8px 0 28px' }}>
            {m.winter.items.map((item) => (
              <div key={item.place} style={{ border: '1px solid #ccc', padding: '24px' }}>
                <p style={label}>{item.where} · {item.when}</p>
                <h3 style={{ fontSize: '24px', fontWeight: 400, margin: '0 0 12px' }}>{item.place}</h3>
                <p style={{ ...body, marginBottom: '16px' }}>{item.detail}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer" style={{ ...body, fontSize: '14px', margin: 0, ...outLink }}>
                  {item.source}
                </a>
              </div>
            ))}
          </div>
          <p style={body}>{m.winter.outside}</p>
        </div>
      </article>

      <section aria-label="Market snapshot" style={{ padding: '24px 5% 24px', background: '#fff' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', paddingTop: '36px', borderTop: '1px solid #ccc' }}>
          <p style={label}>{m.snapshot.asOf} · checked {m.snapshot.checked}</p>
          <h2 style={h2}>{m.snapshot.heading}</h2>
          <p style={body}>{m.snapshot.intro}</p>

          {m.snapshot.stats.map((stat) => (
            <div key={stat.label} style={{ borderTop: '1px solid #ccc', borderBottom: '1px solid #ccc', padding: '28px 0', margin: '8px 0 28px' }}>
              <p style={label}>{stat.label}</p>
              <p style={{ fontSize: 'clamp(40px, 8vw, 64px)', fontWeight: 300, lineHeight: 1, margin: '0 0 12px' }}>{stat.value}</p>
              <p style={{ ...body, margin: 0 }}>{stat.detail}</p>
            </div>
          ))}

          <p style={label}>Sources</p>
          <ul style={{ ...body, fontSize: '14px', paddingLeft: '18px', marginBottom: '20px' }}>
            {m.snapshot.sources.map((s) => (
              <li key={s.href} style={{ marginBottom: '12px' }}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" style={outLink}>{s.name}</a>
                {'. '}{s.detail}
              </li>
            ))}
          </ul>
          <p style={body}>{m.snapshot.qualitative}</p>
        </div>
      </section>

      <section style={{ padding: '12px 5% 48px', background: '#fff' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', paddingTop: '36px', borderTop: '1px solid #ccc' }}>
          <h2 style={h2}>{m.valuation.heading}</h2>
          <p style={body}>{m.valuation.text}</p>
          <Link
            to={m.valuation.href}
            onClick={() => track('cta_click', { cta: 'valuation', placement: 'market_update' })}
            style={{ ...styles.btnPrimary, display: 'inline-block' }}
          >
            {m.valuation.label}
          </Link>
        </div>
      </section>

      <section style={{ padding: '8px 5% 72px', background: '#fff' }}>
        <div style={{ maxWidth: '680px', margin: '0 auto', paddingTop: '28px', borderTop: '1px solid #ccc' }}>
          <ComplianceNote />
        </div>
      </section>
    </div>
  );
}
