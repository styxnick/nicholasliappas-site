import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getStyles, FONT_SANS, FONT_SERIF } from '../components/styles';
import ContactForm from '../components/ContactForm';
import { useSeo, SITE_URL } from '../lib/seo';
import { GOOGLE_REVIEWS_URL } from '../data/site';
import {
  HOME_TITLE, HOME_DESCRIPTION, ID, entityGraph, faqPage, breadcrumbList, homeFaqs,
  OFFICE_DISPLAY, LICENSE, OFFICE_ADDRESS,
} from '../data/entity';
import { guides } from '../data/guides';
import { useMediaQuery } from '../lib/useMediaQuery';

export default function Home({ track }) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const styles = getStyles(false);
  // Hero background: looping video on desktop; poster image only on phones
  // (saves data) and for users who prefer reduced motion.
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const smallScreen = useMediaQuery('(max-width: 768px)');
  // Only after mount: the prerendered HTML must not carry the <video> (phones
  // would start fetching it before React can take it out).
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const showHeroVideo = mounted && !reducedMotion && !smallScreen;
  // Tighter tracking on phones so the hero lines don't wrap or orphan a word.
  const heroButtonMobile = smallScreen ? { padding: '18px 28px', whiteSpace: 'nowrap' } : {};

  // Verbatim excerpts from Google reviews (5.0, all five-star). Full names as shown on Google.
  const testimonials = [
    {
      name: "Marc DeSimone",
      text: "From our very first meeting, Nick took the time to understand exactly what we were looking for and went above and beyond to make sure we found the perfect home. The negotiation process can be daunting, but Nick handled it with finesse, ensuring we got the best possible deal.",
      location: "Home Purchase"
    },
    {
      name: "Kevin Caballes",
      text: "We were moving from Brooklyn back to Long Island and he really helped us navigate the buying process when searching for the right home for us including recommending different lawyers, inspectors, etc who were all also great to work with. He also was able to guide us in getting my mother's home ready for sale and had multiple offers ready for us after the first open house.",
      location: "Bought and Sold, Long Island"
    },
    {
      name: "Matthew Weitzman",
      text: "I had 3 cash offers within the first four days. He yielded me a closing deal $7k above asking price, and the highest selling 1 bedroom Coop price in Roslyn Gardens history. I couldn't have been happier!",
      location: "Sold, Roslyn"
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [activeTestimonial, testimonials.length]);

  const schemas = [
    ...entityGraph(),
    faqPage(homeFaqs, `${SITE_URL}/#faq`, {
      url: `${SITE_URL}/`,
      isPartOf: { '@id': ID.website },
      about: { '@id': ID.person },
    }),
    breadcrumbList([{ name: 'Home', item: `${SITE_URL}/` }], `${SITE_URL}/#breadcrumb`),
  ];

  useSeo({
    title: HOME_TITLE,
    meta: [
      { name: 'description', content: HOME_DESCRIPTION },
      { name: 'keywords', content: 'Nicholas Liappas, Nick Liappas, The Liappas Team at Compass, teardown broker North Shore Long Island, gut renovation feasibility Long Island, land assemblage Nassau County, development sales Long Island, luxury homes North Shore, real estate agent Manhasset NY, real estate agent Port Washington NY, real estate agent Roslyn NY, real estate agent East Hills NY, real estate agent Glen Head NY, real estate agent Glenwood Landing NY, real estate agent Great Neck NY, real estate agent Bayside Queens, real estate agent North Fork NY, Nicholas Liappas Compass, commercial real estate Long Island, Nassau County realtor, Suffolk County realtor' },
      { name: 'author', content: 'Nicholas Liappas' },
      { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' },
      { name: 'googlebot', content: 'index, follow, max-snippet:-1, max-image-preview:large' },
      { name: 'geo.region', content: 'US-NY' },
      { name: 'geo.placename', content: 'Manhasset, New York' },
      { name: 'geo.position', content: '40.793234;-73.692156' },
      { name: 'ICBM', content: '40.793234, -73.692156' },
      { name: 'revisit-after', content: '7 days' },
      { name: 'language', content: 'English' },
      { name: 'category', content: 'Real Estate' },
      { name: 'coverage', content: 'Long Island, Queens, North Fork, New York' },
      { property: 'og:title', content: HOME_TITLE },
      { property: 'og:description', content: HOME_DESCRIPTION },
      { property: 'og:url', content: `${SITE_URL}/` },
      { name: 'twitter:title', content: HOME_TITLE },
      { name: 'twitter:description', content: HOME_DESCRIPTION },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
    schemas,
  });

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section aria-label="Introduction" style={styles.hero}>
        {/* Background: poster image always (instant paint), video layered on top when allowed */}
        <img
          src="/video/colonial-home-loop-poster.jpg"
          alt=""
          aria-hidden="true"
          width="832"
          height="464"
          fetchpriority="high"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
        />
        {showHeroVideo && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/video/colonial-home-loop-poster.jpg"
            aria-hidden="true"
            tabIndex={-1}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
          >
            <source src="/video/colonial-home-loop.mp4" type="video/mp4" />
          </video>
        )}
        {/* One flat scrim keeps the white hero text readable over the footage (single hue, no gradients) */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.5)',
          zIndex: 1
        }} />

        <div style={styles.heroContent}>
          <p style={{
            fontFamily: FONT_SANS,
            fontSize: '11px',
            fontWeight: 400,
            letterSpacing: smallScreen ? '2px' : '4px',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}>
            The Liappas Team at Compass
          </p>

          <h1 style={{
            fontSize: 'clamp(34px, 9vw, 100px)',
            fontWeight: 300,
            lineHeight: 1,
            marginBottom: '24px',
            whiteSpace: 'nowrap'
          }}>
            Nicholas Liappas
          </h1>

          <p style={{
            fontFamily: FONT_SANS,
            fontSize: 'clamp(13px, 2vw, 16px)',
            fontWeight: 500,
            letterSpacing: smallScreen ? '1px' : '2px',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            North Shore, Queens & North Fork Real Estate Agent
          </p>

          <p style={{
            fontFamily: FONT_SANS,
            fontSize: 'clamp(13px, 2vw, 16px)',
            fontWeight: 500,
            letterSpacing: smallScreen ? '1px' : '2px',
            textTransform: 'uppercase',
            marginBottom: '16px',
          }}>
            For Sellers and Buyers
          </p>

          <p style={{
            fontFamily: FONT_SANS,
            fontSize: 'clamp(14px, 2vw, 18px)',
            fontWeight: 500,
            letterSpacing: smallScreen ? '2px' : '5px',
            textTransform: 'uppercase',
            marginBottom: '40px',
          }}>
            Built Different, Sold Better.
          </p>

          <p style={{
            fontFamily: FONT_SANS,
            fontSize: '13px',
            fontWeight: 400,
            maxWidth: '640px',
            margin: '0 auto 48px',
            lineHeight: 1.5,
            textShadow: '0 1px 14px rgba(0,0,0,0.7), 0 0 2px rgba(0,0,0,0.5)'
          }}>
            Nicholas Liappas (Nick Liappas), Licensed Associate Real Estate Broker and Co-Principal of The Liappas Team at Compass. Seller and buyer representation for luxury homes, teardowns, gut renovations, land, and development across the North Shore, Queens, and the North Fork.
          </p>

          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/#contact" onClick={() => track('cta_click', { cta: 'schedule', placement: 'hero' })} style={{ ...styles.btnPrimary, ...heroButtonMobile }}>
              Schedule Consultation
            </Link>
            <a href="https://www.compass.com" target="_blank" rel="noopener noreferrer" onClick={() => track('cta_click', { cta: 'search', placement: 'hero' })} style={{ ...styles.btnOutline, ...heroButtonMobile }}>
              Your Search Begins Here
            </a>
          </div>
        </div>

        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px'
        }}>
          <span style={{
            fontFamily: FONT_SANS,
            fontSize: '10px',
            color: '#fff',
            textShadow: '0 1px 8px rgba(0,0,0,0.7)'
          }}>SCROLL</span>
          <div style={{
            width: '1px',
            height: '60px',
            background: '#fff'
          }} />
        </div>
      </section>

      {/* Lead Capture Section */}
      <section id="contact" aria-label="Contact form" style={{ padding: '120px 5%', background: '#fff', scrollMarginTop: '72px' }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '80px',
          alignItems: 'center'
        }}>
          <div>
            <p style={styles.sectionSubtitle}>Let’s Connect</p>
            <h2 style={styles.sectionTitle}>Your Real&nbsp;Estate<br />Journey Starts Here</h2>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              lineHeight: 1.5,
              color: '#000',
              marginBottom: '40px',
              maxWidth: '480px'
            }}>
              Selling for top dollar or buying with a clear all-in number. I represent homeowners and buyers across the North Shore, Queens, and the North Fork, and I read the house and the lot with a construction background before either side commits.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
              {[
                'Sellers: pricing from the sales around that address, and what to repair before a showing',
                'Buyers: teardown and gut-renovation feasibility against an all-in budget',
                'Village zoning, floor area, setbacks, and lot coverage, read before the price',
                'Compass marketing, and outreach to end-user buyers and to builders and developers',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ color: '#000', fontSize: '8px' }}>◆</span>
                  <span style={{
                    fontFamily: FONT_SANS,
                    fontSize: '13px',
                  }}>{item}</span>
                </div>
              ))}
            </div>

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
              <a href="tel:516-517-4751"
                 onClick={() => track('phone_click', { placement: 'contact_office' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '14px',
                   color: '#000',
                   textDecoration: 'none',
                 }}>
                O: {OFFICE_DISPLAY}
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
              <a href="https://instagram.com/nicholasliappas" target="_blank" rel="noopener noreferrer"
                 onClick={() => track('social_click', { network: 'instagram', placement: 'contact' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '14px',
                   color: '#000',
                   textDecoration: 'none',
                   marginTop: '8px',
                   display: 'flex',
                   alignItems: 'center',
                   gap: '8px'
                 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="1.5" fill="currentColor" />
                </svg>
                @nicholasliappas
              </a>
              <a href="https://www.linkedin.com/in/nicholas-liappas-73482128/" target="_blank" rel="noopener noreferrer"
                 onClick={() => track('social_click', { network: 'linkedin', placement: 'contact' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '14px',
                   color: '#000',
                   textDecoration: 'none',
                   marginTop: '4px',
                   display: 'flex',
                   alignItems: 'center',
                   gap: '8px'
                 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                LinkedIn
              </a>
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer"
                 onClick={() => track('social_click', { network: 'google_business', placement: 'contact' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '14px',
                   color: '#000',
                   textDecoration: 'none',
                   marginTop: '4px',
                 }}>
                Google Business Profile
              </a>
              <p style={{ fontFamily: FONT_SANS, fontSize: '12px', color: '#000', marginTop: '8px' }}>
                {OFFICE_ADDRESS}
              </p>
              <p style={{ fontFamily: FONT_SANS, fontSize: '12px', color: '#000' }}>
                NY Real Estate License {LICENSE}
              </p>
            </div>
          </div>

          <ContactForm track={track} formName="contact" />
        </div>
      </section>

      {/* About Nicholas Section */}
      <section id="about" aria-label="About Nicholas Liappas" style={{ padding: '120px 5%', background: '#fff', borderTop: '1px solid #ccc', scrollMarginTop: '72px' }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '80px',
          alignItems: 'center'
        }}>
          <div style={{ position: 'relative' }}>
            <div style={{
              aspectRatio: '3/4',
              background: '#ccc',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <picture>
                <source srcSet="/nicholas-headshot.webp" type="image/webp" />
                <img
                  src="/nicholas-headshot.jpg"
                  alt="Nicholas Liappas - Licensed Associate Real Estate Broker at Compass"
                  width="1800"
                  height="1201"
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top'
                  }}
                />
              </picture>
            </div>
            <div style={{
              position: 'absolute',
              bottom: '-24px',
              right: '-24px',
              background: '#000',
              color: '#fff',
              padding: '32px'
            }}>
              <span style={{
                fontFamily: FONT_SANS,
                fontSize: '11px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '8px'
              }}>Co-Principal</span>
              <span style={{ fontSize: '18px', fontWeight: 300, }}>The Liappas Team</span>
            </div>
          </div>

          <div>
            <p style={styles.sectionSubtitle}>Meet Nicholas</p>
            <h2 style={styles.sectionTitle}>For Sellers and Buyers</h2>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              lineHeight: 1.5,
              color: '#000',
              marginBottom: '24px'
            }}>
              I am Nicholas Liappas, a Licensed Associate Real Estate Broker and Co-Principal of The Liappas Team at Compass, and a native of the North Shore. I represent sellers and buyers of luxury homes, teardowns, gut renovations, land, and development sites across the North Shore, Queens, and the North Fork.
            </p>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              lineHeight: 1.5,
              color: '#000',
              marginBottom: '24px'
            }}>
              For sellers, I price from the sales and listings around that address. On the house you are selling, a construction background is a read of what to repair before anyone walks through, and what to leave alone. On a teardown, an older home a buyer may replace, or a development site, I price what the village allows a builder to build, and I put the property in front of end-user buyers and builders through Compass.
            </p>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              lineHeight: 1.5,
              color: '#000',
              marginBottom: '24px'
            }}>
              For buyers, including luxury homebuyers and people moving from New York City, I walk the house and underwrite the purchase before you offer. A teardown is the land plus what the village allows. A gut renovation is the house that stays, plus the work. Construction costs are similar from town to town on the North Shore. The all-in budget changes with the land price, village zoning (floor area ratio, setbacks, and lot coverage), property taxes, and the resale ceiling. Through Compass Private Exclusives I can also show homes that are not yet on the open market.
            </p>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              paddingTop: '32px',
              borderTop: '1px solid #ccc'
            }}>
              {['Seller Representation', 'Buyer Representation', 'Teardowns', 'Gut Renovations', 'Land & Development', 'Commercial'].map((spec, i) => (
                <span key={i} style={{
                  fontFamily: FONT_SANS,
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  padding: '10px 20px',
                  background: '#fff',
                  border: '1px solid #ccc'
                }}>{spec}</span>
              ))}
            </div>

            <div style={{ marginTop: '24px' }}>
              <p style={{ fontFamily: FONT_SANS, fontSize: '12px', color: '#000', marginBottom: '8px' }}>
                Languages: English and Greek
              </p>
              <p style={{ fontFamily: FONT_SANS, fontSize: '12px', color: '#000', marginBottom: '8px' }}>
                Education: Stony Brook University, B.A. Philosophy
              </p>
              <p style={{ fontFamily: FONT_SANS, fontSize: '12px', color: '#000' }}>
                NY Real Estate License {LICENSE} · {OFFICE_ADDRESS}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About The Team Section */}
      <section aria-label="About The Liappas Team" style={{ padding: '120px 5%', background: '#fff' }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '80px',
          alignItems: 'center'
        }}>
          <div style={{ order: 2 }}>
            <p style={styles.sectionSubtitle}>The Liappas Team</p>
            <h2 style={styles.sectionTitle}>Full-Service Real&nbsp;Estate Solutions</h2>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              lineHeight: 1.5,
              color: '#000',
              marginBottom: '24px'
            }}>
              The Liappas Team is a premier real estate group at Compass, combining decades of collective experience with an unwavering commitment to client success. Our team approach ensures you always have a knowledgeable professional available to assist you.
            </p>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              lineHeight: 1.5,
              color: '#000',
              marginBottom: '24px'
            }}>
              From first-time homebuyers to seasoned investors, from residential sales to commercial development deals, our diverse expertise covers every aspect of real estate across Long Island’s North Shore, Queens, and the North Fork.
            </p>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '14px',
              lineHeight: 1.5,
              color: '#000',
              marginBottom: '24px'
            }}>
              When you work with The Liappas Team, you get the personalized attention of a boutique firm backed by the global reach and cutting-edge technology of Compass.
            </p>

            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '24px',
              paddingTop: '32px',
              borderTop: '1px solid #ccc'
            }}>
              <div>
                <span style={{
                  fontFamily: FONT_SERIF,
                  fontSize: '36px',
                  fontWeight: 300,
                  display: 'block',
                  marginBottom: '4px'
                }}>$150M+</span>
                <span style={{
                  fontFamily: FONT_SANS,
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#000'
                }}>Team Sales Volume</span>
              </div>
              <div>
                <span style={{
                  fontFamily: FONT_SERIF,
                  fontSize: '36px',
                  fontWeight: 300,
                  display: 'block',
                  marginBottom: '4px'
                }}>200+</span>
                <span style={{
                  fontFamily: FONT_SANS,
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#000'
                }}>Team Transactions</span>
              </div>
              <div>
                <span style={{
                  fontFamily: FONT_SERIF,
                  fontSize: '36px',
                  fontWeight: 300,
                  display: 'block',
                  marginBottom: '4px'
                }}>15+</span>
                <span style={{
                  fontFamily: FONT_SANS,
                  fontSize: '10px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#000'
                }}>Years Experience</span>
              </div>
            </div>
          </div>

          <div style={{ position: 'relative', order: 1 }}>
            <div style={{
              aspectRatio: '4/3',
              background: '#ccc',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <picture>
                <source srcSet="/team-photo.webp" type="image/webp" />
                <img
                  src="/team-photo.jpg"
                  alt="The Liappas Team at Compass - Real Estate Agents serving North Shore, Queens and North Fork"
                  width="1400"
                  height="934"
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center'
                  }}
                />
              </picture>
            </div>
            <div style={{
              position: 'absolute',
              bottom: '-24px',
              left: '-24px',
              background: '#000',
              color: '#fff',
              padding: '32px'
            }}>
              <span style={{
                fontFamily: FONT_SANS,
                fontSize: '11px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '12px'
              }}>Powered By</span>
              <img
                src="/compass_white.png"
                alt="Compass"
                width="102"
                height="14"
                loading="lazy"
                style={{ height: '14px', width: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" aria-label="Real estate services" style={{ padding: '120px 5%', background: '#fff', scrollMarginTop: '72px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <p style={styles.sectionSubtitle}>Full-Service Real Estate</p>
            <h2 style={styles.sectionTitle}>Full-Service Real&nbsp;Estate Solutions</h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '24px'
          }}>
            {[
              {
                title: 'Seller Representation',
                description: 'Pricing from the sales around your address, a construction read of what to repair and what to leave alone, and Compass marketing with outreach to end-user buyers, builders, and developers. Luxury homes, older houses, teardowns, and development sites.',
                icon: '◈'
              },
              {
                title: 'Buyer Representation',
                description: 'For luxury homebuyers, moves from New York City, and teardown or gut-renovation purchases. I walk the property and read the all-in cost, including village floor area, setbacks, and lot coverage, before you offer.',
                icon: '⌂',
                guideLinks: true
              },
              {
                title: 'Land and Development',
                description: 'Sellers of land and development sites are priced on what a builder can legally build. Buyers and developers get site sourcing, assemblage, and the same feasibility read before price.',
                icon: '◆',
                to: '/commercial',
                cta: 'Commercial services →'
              },
              {
                title: 'Relocation and Consulting',
                description: 'For sellers leaving a North Shore house and for buyers arriving from New York City. The market analysis and the construction read cover the house you have and the house you want.',
                icon: '◇'
              },
            ].map((service, i) => {
              const Card = service.to ? Link : 'div';
              const linkProps = service.to ? { to: service.to, onClick: () => track('cta_click', { cta: service.ctaKey || 'commercial', placement: 'services' }) } : {};
              return (
              <Card key={i} {...linkProps} style={{
                padding: '40px',
                background: '#fff', border: '1px solid #ccc',
                transition: 'all 0.4s ease',
                textDecoration: 'none',
                color: '#000',
                display: 'block'
              }}>
                <span style={{ fontSize: '32px', display: 'block', marginBottom: '24px' }}>{service.icon}</span>
                <h3 style={{
                  fontSize: '22px',
                  fontWeight: 400,
                  marginBottom: '16px',
                }}>{service.title}</h3>
                <p style={{
                  fontFamily: FONT_SANS,
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: '#000'
                }}>{service.description}</p>
                {service.guideLinks && Object.values(guides).map((g) => (
                  <Link key={g.slug} to={`/${g.slug}/buyers-guide`}
                    onClick={() => track('cta_click', { cta: 'buyers_guide', town: g.slug, placement: 'services' })}
                    style={{ fontFamily: FONT_SANS, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#000', fontWeight: 500, marginTop: '20px', display: 'block', textDecoration: 'none' }}>
                    {g.town} Buyer’s Guide →
                  </Link>
                ))}
                {service.cta && (
                  <span style={{ fontFamily: FONT_SANS, fontSize: '12px', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#000', fontWeight: 500, display: 'inline-block', marginTop: '20px' }}>{service.cta}</span>
                )}
              </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Questions an answer engine can quote. Same strings as the FAQPage JSON-LD. */}
      <section id="faq" aria-label="Questions for sellers and buyers" style={{ padding: '120px 5%', background: '#fff', borderTop: '1px solid #ccc', scrollMarginTop: '72px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p style={styles.sectionSubtitle}>Sellers and Buyers</p>
          <h2 style={{ ...styles.sectionTitle, marginBottom: '48px' }}>Questions Nicholas Liappas Answers</h2>
          {homeFaqs.map((f) => (
            <div key={f.q} style={{ padding: '28px 0', borderTop: '1px solid #ccc' }}>
              <h3 style={{ fontSize: '22px', fontWeight: 400, lineHeight: 1.3, margin: '0 0 12px' }}>{f.q}</h3>
              <p style={{ fontFamily: FONT_SANS, fontSize: '15px', lineHeight: 1.6, color: '#000', margin: 0 }}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section style={{ padding: '120px 5%', background: '#fff' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <p style={styles.sectionSubtitle}>Client Testimonials</p>
          <h2 style={{ ...styles.sectionTitle, marginBottom: '60px' }}>What Clients Say</h2>

          <div style={{ position: 'relative', minHeight: '220px' }}>
            {testimonials.map((testimonial, i) => (
              <div key={i} style={{
                position: i === activeTestimonial ? 'relative' : 'absolute',
                top: 0,
                left: 0,
                right: 0,
                opacity: i === activeTestimonial ? 1 : 0,
                transition: 'all 0.6s ease',
                pointerEvents: i === activeTestimonial ? 'auto' : 'none'
              }}>
                <div aria-hidden="true" style={{ fontSize: '48px', color: '#ccc', marginBottom: '24px' }}>"</div>
                <p style={{
                  fontSize: 'clamp(16px, 2vw, 22px)',
                  fontWeight: 300,
                  lineHeight: 1.5,
                  fontStyle: 'italic',
                  marginBottom: '32px',
                  color: '#000',
                  maxWidth: '750px',
                  margin: '0 auto 32px'
                }}>
                  {testimonial.text}
                </p>
                <div style={{ marginTop: '32px' }}>
                  <span style={{
                    fontFamily: FONT_SANS,
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'block',
                    marginBottom: '4px'
                  }}>{testimonial.name}</span>
                  <span style={{
                    fontFamily: FONT_SANS,
                    fontSize: '11px',
                    color: '#000',
                  }}>{testimonial.location}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '48px' }}>
            {testimonials.map((_, i) => (
              <button key={i} type="button" onClick={() => setActiveTestimonial(i)}
                aria-label={`Show testimonial ${i + 1} of ${testimonials.length}`}
                aria-pressed={i === activeTestimonial}
                style={{
                width: i === activeTestimonial ? '40px' : '10px',
                height: '10px',
                background: i === activeTestimonial ? '#000' : '#ccc',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }} />
            ))}
          </div>

          <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer"
             onClick={() => track('social_click', { network: 'google_reviews', placement: 'testimonials' })}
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

      {/* Instagram CTA */}
      <section style={{ padding: '80px 5%', background: '#fff', borderTop: '1px solid #ccc', textAlign: 'center' }}>
        <a href="https://instagram.com/nicholasliappas" target="_blank" rel="noopener noreferrer"
           onClick={() => track('social_click', { network: 'instagram', placement: 'bottom_cta' })}
           style={{ textDecoration: 'none', color: '#000' }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginBottom: '24px' }}>
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="18" cy="6" r="1.5" fill="currentColor" />
          </svg>
          <p style={{
            fontFamily: FONT_SANS,
            fontSize: '11px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '12px',
            color: '#000'
          }}>Follow Along</p>
          <h3 style={{ fontSize: '28px', fontWeight: 300, }}>@nicholasliappas</h3>
        </a>
      </section>

      {/* CTA Section */}
      <section style={{
        padding: '100px 5%',
        background: '#000',
        textAlign: 'center',
        color: '#fff'
      }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 300,
            marginBottom: '24px',
            lineHeight: 1.3
          }}>
            Ready to Make Your Move?
          </h2>
          <p style={{
            fontFamily: FONT_SANS,
            fontSize: '14px',
            color: '#fff',
            marginBottom: '40px',
            lineHeight: 1.5
          }}>
            Let’s discuss your real estate goals and create a personalized strategy.
          </p>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/#contact" onClick={() => track('cta_click', { cta: 'schedule', placement: 'bottom_cta' })} style={{ ...styles.btnPrimary, background: '#fff', color: '#000' }}>
              Schedule Consultation
            </Link>
            <a href="tel:516-214-7761"
               onClick={() => track('phone_click', { placement: 'bottom_cta' })}
               style={{
                 ...styles.btnOutline,
                 border: '1px solid #fff'
               }}>
              Call 516-214-7761
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
