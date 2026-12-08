import { getStyles, FONT_SANS } from '../components/styles';
import ValuationForm from '../components/ValuationForm';
import Photo from '../components/Photo';
import { useSeo, pageMeta, SITE_URL } from '../lib/seo';
import { GOOGLE_REVIEWS_URL } from '../data/site';

// Hero behind the title. Files live in public/home-valuation/ as
// hero.{webp,jpg} (landscape) and hero-960.{webp,jpg} (phones; a portrait crop).
const HERO = {
  src: '/home-valuation/hero',
  small: '/home-valuation/hero-960',
  alt: 'White Colonial home on a North Shore lawn',
  position: 'center',
};

export default function HomeValuation({ track }) {
  const styles = getStyles(false);

  const seo = pageMeta({
    title: 'Free Home Valuation | Nicholas Liappas | Compass Real Estate',
    description: 'Free, no-obligation North Shore home valuation. Nicholas Liappas at Compass prepares a personal market analysis for Manhasset, Port Washington and Roslyn.',
    path: '/home-valuation'
  });
  const heroImage = `${SITE_URL}${HERO.src}.jpg`;
  useSeo({
    ...seo,
    meta: [
      ...seo.meta,
      { name: 'keywords', content: 'home valuation, free home valuation, CMA, comparative market analysis, North Shore real estate, Manhasset valuation, Port Washington valuation' },
      { property: 'og:image', content: heroImage },
      { name: 'twitter:image', content: heroImage },
    ]
  });

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section className="landing-hero" style={{
        ...styles.hero,
        paddingTop: '200px',
        minHeight: '600px',
        background: '#000',
        textAlign: 'center'
      }}>
        <Photo src={HERO.src} small={HERO.small} alt={HERO.alt} eager position={HERO.position} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'rgba(10,10,10,0.5)', zIndex: 1 }} />
        <div style={{ ...styles.heroContent, textShadow: '0 1px 14px rgba(0,0,0,0.6)' }}>
          <h1 style={{
            fontSize: 'clamp(36px, 8vw, 80px)',
            fontWeight: 300,
            lineHeight: 1.1,
            marginBottom: '24px',
            color: '#fff'
          }}>
            What’s Your Home Worth?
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
            Get a Free, No-Obligation Home Valuation
          </p>

          <p style={{
            fontFamily: FONT_SANS,
            fontSize: '14px',
            color: '#fff',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: 1.5
          }}>
            Receive a personalized Comparative Market Analysis (CMA) from Nicholas Liappas, a Licensed Associate Real Estate Broker at Compass with 8 years of North Shore expertise.
          </p>
        </div>
      </section>

      {/* Valuation Form Section */}
      <section id="cma" style={{ padding: '120px 5%', background: '#fff', scrollMarginTop: '90px' }}>
        <ValuationForm track={track} />
      </section>

      {/* Why Valuation Section */}
      <section style={{ padding: '120px 5%', background: '#fff', borderTop: '1px solid #ccc' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{
            ...styles.sectionTitle,
            textAlign: 'center',
            marginBottom: '60px'
          }}>Why Get a Home Valuation?</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '40px'
          }}>
            {[
              {
                title: 'Selling Your Home',
                description: 'Understand your home\'s true market value before listing. Strategic pricing leads to faster sales and better results.'
              },
              {
                title: 'Refinancing',
                description: 'Know your home\'s current value for refinancing decisions and to understand your equity position.'
              },
              {
                title: 'Estate Planning',
                description: 'Accurate home valuations are essential for estate settlements, insurance coverage, and financial planning.'
              },
              {
                title: 'Investment Decisions',
                description: 'Evaluate whether a property is a good investment opportunity with accurate market data and comparable sales.'
              },
            ].map((item, i) => (
              <div key={i}>
                <h3 style={{
                  fontSize: '22px',
                  fontWeight: 400,
                  marginBottom: '12px',
                }}>
                  {item.title}
                </h3>
                <p style={{
                  fontFamily: FONT_SANS,
                  fontSize: '14px',
                  lineHeight: 1.5,
                  color: '#000'
                }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: '120px 5%', background: '#fff' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            ...styles.sectionTitle,
            marginBottom: '60px'
          }}>What Sellers Say</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '40px'
          }}>
            {[
              {
                name: 'Gra Falos',
                text: 'We were unsure about the market and even willing to sell cheap, but Nick knew the real value of our home and had a list of serious, respectful buyers ready to go. Thanks to him, we sold our property in record time and for far more than we ever could have expected.'
              },
              {
                name: 'Leslie Granger',
                text: 'From the moment I was in contract on my new home out of state, Nick moved quickly to advise and position my house in the best way possible for the market. Nick was diligent with open houses, communicative and calming during a turbulent time in the market and ultimately, was successful in getting the best deal done.'
              },
              {
                name: 'Evangelia Urquiola',
                text: 'Within one days time he had pictures taken and my home listed on the market. He was very efficient in setting up open houses, following up with prospective buyers, keeping in contact with lawyers and myself throughout the entire process.'
              },
            ].map((testimonial, i) => (
              <div key={i} style={{
                background: '#fff', borderTop: '1px solid #ccc',
                padding: '32px',
                }}>
                <p style={{
                  fontSize: '18px',
                  fontStyle: 'italic',
                  lineHeight: 1.5,
                  color: '#000',
                  marginBottom: '24px'
                }}>
                  "{testimonial.text}"
                </p>
                <p style={{
                  fontFamily: FONT_SANS,
                  fontSize: '12px',
                  fontWeight: 600,
                  color: '#000'
                }}>
                  {testimonial.name}
                </p>
              </div>
            ))}
          </div>

          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer"
             onClick={() => track('social_click', { network: 'google_reviews', placement: 'valuation' })}
             style={{
               display: 'inline-block',
               marginTop: '40px',
               fontFamily: FONT_SANS,
               fontSize: '12px',
               letterSpacing: '0.08em',
               textTransform: 'uppercase',
               color: '#000',
               textDecoration: 'none',
               borderBottom: '1px solid #000',
               paddingBottom: '4px'
             }}>
            Read all reviews on Google →
          </a>
        </div>
      </section>

    </div>
  );
}
