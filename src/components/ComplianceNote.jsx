import { FONT_SANS } from './styles';
import { LICENSE, OFFICE_DISPLAY } from '../data/entity';

// Closing line for pages that promote licensed activity.
// The second sentence is the site's Equal Housing line, kept intact.
export default function ComplianceNote({ color = '#000' }) {
  return (
    <p style={{
      fontFamily: FONT_SANS,
      fontSize: '12px',
      lineHeight: 1.6,
      color,
      margin: 0
    }}>
      Nicholas Liappas, Licensed Associate Real Estate Broker, NY license {LICENSE} · The Liappas Team at Compass · 1468 Northern Blvd, Manhasset, NY 11030 · M: <a href="tel:+15162147761" style={{ color, textDecoration: 'none' }}>516-214-7761</a> · O: <a href="tel:+15165174751" style={{ color, textDecoration: 'none' }}>{OFFICE_DISPLAY}</a>
      <br />
      Compass is a licensed real estate broker. Equal Housing Opportunity.
    </p>
  );
}
