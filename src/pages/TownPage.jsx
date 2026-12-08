import { useParams, Link } from 'react-router-dom';
import { towns } from '../data/towns';
import { getStyles, FONT_SANS } from '../components/styles';
import ContactForm from '../components/ContactForm';
import NotFound from './NotFound';
import GuideForm from '../components/GuideForm';
import Photo from '../components/Photo';
import { guideForTown } from '../data/guides';
import { useSeo, pageMeta, SITE_URL } from '../lib/seo';

export default function TownPage({ track }) {
  const { slug } = useParams();
  const town = towns[slug];
  const styles = getStyles(false);

  const canonicalUrl = town ? `${SITE_URL}/${town.slug}` : null;
  const seo = town ? pageMeta({ title: town.title, description: town.metaDescription, path: `/${town.slug}` }) : null;
  const heroImage = town?.hero ? `${SITE_URL}${town.hero.src}.jpg` : null;

  useSeo(town ? {
    ...seo,
    meta: [
      ...seo.meta,
      { name: 'keywords', content: `${town.name} real estate, homes for sale ${town.name}, ${town.name} real estate agent, Nicholas Liappas, Compass` },
      ...(heroImage ? [
        { property: 'og:image', content: heroImage },
        { name: 'twitter:image', content: heroImage },
      ] : []),
    ],
    schemas: [
      {
        "@context": "https://schema.org",
        "@type": ["RealEstateAgent", "LocalBusiness"],
        "@id": `${canonicalUrl}#business`,
        "name": `Nicholas Liappas – Real Estate in ${town.name}`,
        "url": canonicalUrl,
        "image": `${SITE_URL}/nicholas-headshot.jpg`,
        "telephone": "+1-516-214-7761",
        "email": "nicholas.liappas@compass.com",
        "priceRange": "$$$",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "1468 Northern Blvd",
          "addressLocality": "Manhasset",
          "addressRegion": "NY",
          "postalCode": "11030",
          "addressCountry": "US"
        },
        "areaServed": {
          "@type": "City",
          "name": town.name,
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": town.lat,
            "longitude": town.lng
          }
        },
        "parentOrganization": { "@type": "Organization", "name": "Compass", "url": "https://www.compass.com" }
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": town.name, "item": canonicalUrl }
        ]
      }
    ]
  } : {});

  if (!town) {
    return <NotFound />;
  }

  const otherTowns = Object.values(towns).filter(t => t.slug !== slug);

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={{
        ...styles.hero,
        ...(town.hero
          ? { height: 'auto', minHeight: '640px', padding: '200px 24px 120px' }
          : { paddingTop: '200px', minHeight: '600px' }),
        background: '#000',
        textAlign: 'center'
      }}>
        {town.hero && (
          <>
            <Photo
              src={town.hero.src}
              small={town.hero.small}
              alt={town.hero.alt}
              eager
              position={town.hero.position || 'center'}
              style={{ position: 'absolute', inset: 0, zIndex: 0 }}
            />
            <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(10,10,10,0.5)', zIndex: 1 }} />
          </>
        )}
        <div style={{ ...styles.heroContent, ...(town.hero ? { textShadow: '0 1px 14px rgba(0,0,0,0.6)' } : {}) }}>
          <p style={{
            fontFamily: FONT_SANS,
            fontSize: '11px',
            fontWeight: 400,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '24px',
            color: '#fff'
          }}>
            North Shore Real&nbsp;Estate
          </p>

          <h1 style={{
            fontSize: 'clamp(36px, 8vw, 80px)',
            fontWeight: 300,
            lineHeight: 1,
            marginBottom: '24px',
            color: '#fff'
          }}>
            {town.h1}
          </h1>

          <p style={{
            fontFamily: FONT_SANS,
            fontSize: 'clamp(14px, 2vw, 18px)',
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '40px',
            color: '#fff'
          }}>
            {town.subtitle}
          </p>

          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to={`/${town.slug}#contact`} onClick={() => track('cta_click', { cta: 'schedule', placement: 'hero' })} style={{ ...styles.btnPrimary, background: '#fff', color: '#000' }}>
              Schedule Consultation
            </Link>
            <a href="tel:516-214-7761"
               onClick={() => track('phone_click', { placement: 'hero' })}
               style={styles.btnOutline}>
              Call 516-214-7761
            </a>
          </div>
        </div>
      </section>

      {/* Town Description */}
      <section style={{ padding: '120px 5%', background: '#fff' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={styles.sectionTitle}>{town.name} Real&nbsp;Estate</h2>
          <p style={{
            fontFamily: FONT_SANS,
            fontSize: '16px',
            lineHeight: 1.5,
            color: '#000',
            marginBottom: '40px'
          }}>
            {town.description}
          </p>

          <div style={{ marginBottom: '60px' }}>
            <h3 style={{
              fontFamily: FONT_SANS,
              fontSize: '18px',
              fontWeight: 500,
              marginBottom: '24px',
            }}>
              Why {town.name}?
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {town.highlights.map((highlight, i) => (
                <li key={i} style={{
                  fontFamily: FONT_SANS,
                  fontSize: '14px',
                  lineHeight: 1.5,
                  color: '#000',
                  marginBottom: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <span style={{ color: '#000', fontSize: '8px' }}>◆</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Buyer's Guide (towns that have one in src/data/guides.js) */}
      {guideForTown(slug) && (
        <section id="buyers-guide" aria-label={`${town.name} Buyer's Guide`} style={{ padding: '120px 5%', background: '#fff', scrollMarginTop: '72px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '80px', alignItems: 'center' }}>
            <div>
              <p style={styles.sectionSubtitle}>Buying in {town.name}?</p>
              <h2 style={styles.sectionTitle}>Start With the Buyer’s Guide</h2>
              <p style={{ fontFamily: FONT_SANS, fontSize: '15px', lineHeight: 1.5, color: '#000', marginBottom: '28px', maxWidth: '500px' }}>
                {guideForTown(slug).intro}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px' }}>
                {guideForTown(slug).sections.slice(0, 6).map((sec) => (
                  <li key={sec.id} style={{ fontFamily: FONT_SANS, fontSize: '13px', lineHeight: 1.5, color: '#000', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span aria-hidden="true" style={{ color: '#000', fontSize: '8px' }}>◆</span>{sec.heading}
                  </li>
                ))}
              </ul>
              <Link to={`/${guideForTown(slug).slug}/buyers-guide`} onClick={() => track('cta_click', { cta: 'read_guide', placement: 'town' })} style={{ fontFamily: FONT_SANS, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#000', textDecoration: 'none', borderBottom: '1px solid #000', paddingBottom: '4px' }}>
                Read it online →
              </Link>
            </div>
            <GuideForm track={track} guide={guideForTown(slug)} />
          </div>
        </section>
      )}

      {/* Market Snapshot */}
      <section style={{ padding: '120px 5%', background: '#fff', borderTop: '1px solid #ccc' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{
            ...styles.sectionTitle,
            textAlign: 'center',
            marginBottom: '60px'
          }}>Market Snapshot</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '40px'
          }}>
            <div style={{
              background: '#fff',
              padding: '40px',
              textAlign: 'center',
              }}>
              <p style={{
                fontFamily: FONT_SANS,
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#000',
                marginBottom: '12px'
              }}>Average Price</p>
              <p style={{
                fontSize: '32px',
                fontWeight: 300,
                color: '#000',
                marginBottom: '8px'
              }}>
                {town.avgPrice}
              </p>
            </div>

            <div style={{
              background: '#fff',
              padding: '40px',
              textAlign: 'center',
              }}>
              <p style={{
                fontFamily: FONT_SANS,
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#000',
                marginBottom: '12px'
              }}>Zip Code</p>
              <p style={{
                fontSize: '32px',
                fontWeight: 300,
                color: '#000',
                marginBottom: '8px'
              }}>
                {town.zipCode}
              </p>
            </div>

            <div style={{
              background: '#fff',
              padding: '40px',
              textAlign: 'center',
              }}>
              <p style={{
                fontFamily: FONT_SANS,
                fontSize: '12px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#000',
                marginBottom: '12px'
              }}>Property Style</p>
              <p style={{
                fontSize: '14px',
                fontWeight: 300,
                color: '#000',
                marginBottom: '8px',
                lineHeight: 1.5
              }}>
                {town.style}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" style={{ padding: '120px 5%', background: '#fff', scrollMarginTop: '72px' }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '80px',
          alignItems: 'center'
        }}>
          <div>
            <p style={styles.sectionSubtitle}>Ready to Explore?</p>
            <h2 style={styles.sectionTitle}>Find Your {town.name} Home</h2>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              lineHeight: 1.5,
              color: '#000',
              marginBottom: '40px'
            }}>
              Whether you're searching for your dream home, ready to sell, or exploring investment opportunities in {town.name}, I'm here to guide you through every step. Schedule a consultation to discuss your real estate goals.
            </p>

            <div style={{
              paddingTop: '32px',
              borderTop: '1px solid #ccc',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <a href="tel:516-214-7761"
                 onClick={() => track('phone_click', { placement: 'contact' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '14px',
                   color: '#000',
                   textDecoration: 'none',
                 }}>
                M: 516-214-7761
              </a>
              <a href="mailto:nicholas.liappas@compass.com"
                 onClick={() => track('email_click', { placement: 'contact' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '14px',
                   color: '#000',
                   textDecoration: 'none'
                 }}>
                nicholas.liappas@compass.com
              </a>
            </div>
          </div>

          <ContactForm track={track} formName="contact" />
        </div>
      </section>

      {/* Browse Other Communities */}
      <section style={{ padding: '120px 5%', background: '#fff', borderTop: '1px solid #ccc' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            ...styles.sectionTitle,
            textAlign: 'center',
            marginBottom: '60px'
          }}>Explore Other North Shore Communities</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {otherTowns.map((t) => (
              <Link
                key={t.slug}
                to={`/${t.slug}`}
                style={{
                  padding: '40px',
                  background: '#fff',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.1)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <h3 style={{
                  fontSize: '24px',
                  fontWeight: 400,
                  marginBottom: '12px',
                  color: '#000',
                }}>
                  {t.name}
                </h3>
                <p style={{
                  fontFamily: FONT_SANS,
                  fontSize: '13px',
                  color: '#000',
                  marginBottom: '16px',
                  lineHeight: 1.5
                }}>
                  {t.description.substring(0, 120)}...
                </p>
                <span style={{
                  fontFamily: FONT_SANS,
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#000',
                  fontWeight: 500
                }}>
                  Explore {t.name} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
