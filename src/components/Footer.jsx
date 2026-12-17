import { Link } from 'react-router-dom';
import { towns } from '../data/towns';
import { guides } from '../data/guides';
import { GOOGLE_BUSINESS_URL, LICENSE, OFFICE_ADDRESS, OFFICE_DISPLAY } from '../data/entity';
import { FONT_SANS, FONT_MONO } from './styles';

export default function Footer({ track }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ background: '#000', color: '#fff', padding: '80px 5% 40px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '60px',
          marginBottom: '60px',
          paddingBottom: '60px',
          borderBottom: '1px solid #ccc'
        }}>
          {/* About */}
          <div>
            <h2 style={{
              fontFamily: FONT_SANS,
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '24px'
            }}>About</h2>
            <p style={{
              fontFamily: FONT_SANS,
              fontSize: '13px',
              lineHeight: 1.5,
              color: '#fff',
              marginBottom: '16px'
            }}>
              Nicholas Liappas (Nick Liappas), Co-Principal of The Liappas Team at Compass. Seller and buyer representation for luxury homes, teardowns, gut renovations, land, and development on the North Shore, in Queens, and on the North Fork. NY license {LICENSE}.
            </p>
            {/* Compass accoutrement: the needle (45°, weight 6–9% of length) and the
                office coordinates in mono with prime marks, kept small and technical. */}
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" style={{ display: 'block', margin: '8px 0 10px' }}>
              <line x1="3" y1="19" x2="19" y2="3" stroke="#fff" strokeWidth="1.6" strokeLinecap="square" />
            </svg>
            <p style={{ fontFamily: FONT_MONO, fontSize: '11px', lineHeight: 1.5, color: '#fff', margin: '0 0 20px' }} aria-label="Office coordinates">
              40°47'36"N&nbsp;&nbsp;|&nbsp;&nbsp;73°41'32"W
            </p>
            <div style={{ display: 'flex', gap: '16px', marginTop: '20px' }}>
              <a href="https://instagram.com/nicholasliappas" target="_blank" rel="noopener noreferrer"
                 onClick={() => track('social_click', { network: 'instagram', placement: 'footer' })}
                 aria-label="Follow Nicholas Liappas on Instagram"
                 style={{ color: '#fff', textDecoration: 'none' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" fill="#000" />
                  <circle cx="18" cy="6" r="1.5" fill="#000" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/nicholas-liappas-73482128/" target="_blank" rel="noopener noreferrer"
                 onClick={() => track('social_click', { network: 'linkedin', placement: 'footer' })}
                 aria-label="Connect with Nicholas Liappas on LinkedIn"
                 style={{ color: '#fff', textDecoration: 'none' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Communities */}
          <div>
            <h2 style={{
              fontFamily: FONT_SANS,
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '24px'
            }}>Communities</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {Object.values(towns).map((town) => (
                <li key={town.slug} style={{ marginBottom: '12px' }}>
                  <Link to={`/${town.slug}`}
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: '13px',
                      color: '#fff',
                      textDecoration: 'none',
                      transition: 'color 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#fff'}
                    onMouseLeave={(e) => e.target.style.color = '#ccc'}
                  >
                    {town.name}
                  </Link>
                  {guides[town.slug] && (
                    <Link to={`/${guides[town.slug].slug}/buyers-guide`}
                      style={{ display: 'block', marginTop: '4px', fontFamily: FONT_SANS, fontSize: '12px', color: '#fff', textDecoration: 'none', transition: 'color 0.3s' }}
                      onMouseEnter={(e) => e.target.style.color = '#fff'}
                      onMouseLeave={(e) => e.target.style.color = '#fff'}
                    >
                      {guides[town.slug].town} Buyer’s Guide
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 style={{
              fontFamily: FONT_SANS,
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '24px'
            }}>Services</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {['Home Buying', 'Home Selling', 'Home Valuation', 'Commercial', 'Investment Properties', 'Relocation'].map((service) => (
                <li key={service} style={{ marginBottom: '12px' }}>
                  <Link to="/#services"
                    style={{
                      fontFamily: FONT_SANS,
                      fontSize: '13px',
                      color: '#fff',
                      textDecoration: 'none',
                      transition: 'color 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#fff'}
                    onMouseLeave={(e) => e.target.style.color = '#ccc'}
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 style={{
              fontFamily: FONT_SANS,
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: '24px'
            }}>Contact</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <a href="tel:516-214-7761"
                 onClick={() => track('phone_click', { placement: 'footer' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '13px',
                   color: '#fff',
                   textDecoration: 'none'
                 }}>
                516-214-7761
              </a>
              <a href="tel:516-517-4751"
                 onClick={() => track('phone_click', { placement: 'footer_office' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '13px',
                   color: '#fff',
                   textDecoration: 'none'
                 }}>
                Office {OFFICE_DISPLAY}
              </a>
              <p style={{ fontFamily: FONT_SANS, fontSize: '13px', color: '#fff', margin: 0 }}>{OFFICE_ADDRESS}</p>
              <a href="mailto:nicholas.liappas@compass.com"
                 onClick={() => track('email_click', { placement: 'footer' })}
                 style={{
                   fontFamily: FONT_SANS,
                   fontSize: '13px',
                   color: '#fff',
                   textDecoration: 'none'
                 }}>
                nicholas.liappas@compass.com
              </a>
              <a href={GOOGLE_BUSINESS_URL} target="_blank" rel="noopener noreferrer"
                 onClick={() => track('social_click', { network: 'google_business', placement: 'footer' })}
                 style={{ fontFamily: FONT_SANS, fontSize: '13px', color: '#fff', textDecoration: 'none' }}>
                Google Business Profile
              </a>
              <Link to="/home-valuation"
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: '13px',
                  color: '#fff',
                  textDecoration: 'none',
                  transition: 'color 0.3s'
                }}
                onMouseEnter={(e) => e.target.style.color = '#fff'}
                onMouseLeave={(e) => e.target.style.color = '#ccc'}
              >
                Free Home Valuation
              </Link>
              <Link to="/upsize"
                style={{ fontFamily: FONT_SANS, fontSize: '13px', color: '#fff', textDecoration: 'none' }}>
                Upsize
              </Link>
              <Link to="/market-update"
                style={{ fontFamily: FONT_SANS, fontSize: '13px', color: '#fff', textDecoration: 'none' }}>
                Market Update
              </Link>
              <Link to="/moving-to-long-island"
                style={{ fontFamily: FONT_SANS, fontSize: '13px', color: '#fff', textDecoration: 'none' }}>
                Moving from NYC
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px 24px',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONT_SANS,
          fontSize: '12px',
          color: '#fff',
          paddingTop: '20px',
          borderTop: '1px solid #ccc'
        }}>
          <p>&copy; {currentYear} Nicholas Liappas. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="https://www.compass.com" target="_blank" rel="noopener noreferrer"
               style={{ color: '#fff', textDecoration: 'none' }}>
              Compass
            </a>
            <Link to="/privacy" style={{ color: '#fff', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <Link to="/terms" style={{ color: '#fff', textDecoration: 'none' }}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
