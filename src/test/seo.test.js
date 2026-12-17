import { describe, it, expect } from 'vitest';
import { statSync } from 'node:fs';
import { resolve } from 'node:path';
import { render } from '../entry-server.jsx';
import { mergeSeo } from '../../scripts/prerender.mjs';
import { towns } from '../data/towns.js';
import { townPages } from '../data/townPages.js';

const words = (parts) => parts.join(' ').split(/\s+/).filter(Boolean).length;

describe('seo copy', () => {
  it('gives each town page a title, an h1, a long body, and no price stat', () => {
    for (const town of Object.values(towns)) {
      const page = townPages[town.slug];
      const copy = [
        town.description, ...town.highlights,
        ...page.neighborhoods.paragraphs, ...page.schools.paragraphs,
        ...page.commute.paragraphs, ...page.selling.paragraphs,
        ...page.faq.flatMap((f) => [f.q, f.a]),
      ];
      expect(words(copy), town.slug).toBeGreaterThanOrEqual(1000);
      expect(town.title).toBe(`${town.name} Real Estate Agent & Homes for Sale | Nicholas Liappas, Compass`);
      expect(town.h1).toBe(`${town.name} Real Estate Agent: Buy or Sell with Nicholas Liappas`);
      expect(town.avgPrice, town.slug).toBeUndefined();
      const { html, seo } = render(`/${town.slug}`);
      expect(html).toContain(town.h1);
      expect(html).toContain('href="/home-valuation"');
      expect(html).toContain('home worth?');
      expect(html).toContain('Nearby towns');
      expect(html).not.toContain('Average Price');
      expect(html).not.toContain('$1.5M');
      expect(html).not.toMatch(/\$\d/);
      const schemas = mergeSeo(seo).schemas || mergeSeo(seo).schema || [];
      const faq = (seo.flatMap((c) => c.schemas || [])).find((s) => s['@type'] === 'FAQPage');
      expect(faq.mainEntity).toHaveLength(6);
      const types = seo.flatMap((c) => c.schemas || []).map((s) => s['@type']);
      expect(types).not.toContain('RealEstateAgent');
      expect(JSON.stringify(seo)).toContain('https://nicholasliappas.com/#business');
      expect(schemas).toBeDefined();
    }
  });

  it('links Roslyn and East Hills to the shared buyer’s guide', () => {
    for (const slug of ['roslyn', 'east-hills']) {
      expect(render(`/${slug}`).html).toContain('href="/roslyn/buyers-guide"');
    }
  });

  it('links each buyer’s guide back to the town, the valuation, and the move from NYC', () => {
    for (const slug of ['manhasset', 'port-washington', 'roslyn']) {
      const html = render(`/${slug}/buyers-guide`).html;
      expect(html).toContain(`href="/${slug}"`);
      expect(html).toContain('href="/home-valuation"');
      expect(html).toContain('href="/moving-to-long-island"');
    }
    expect(render('/roslyn/buyers-guide').html).toContain('href="/east-hills"');
  });

  it('sets the valuation, market, move, and commercial headings', () => {
    const valuation = render('/home-valuation');
    expect(mergeSeo(valuation.seo).title).toBe('Free Home Valuation: Manhasset, Port Washington, Roslyn | Nicholas Liappas');
    const schemas = valuation.seo.flatMap((c) => c.schemas || []);
    expect(schemas.map((s) => s['@type'])).toEqual(expect.arrayContaining(['WebPage', 'Service', 'BreadcrumbList', 'FAQPage']));
    expect(schemas.find((s) => s['@type'] === 'Service').provider).toEqual({ '@id': 'https://nicholasliappas.com/#business' });
    expect(valuation.html).toContain('name="home-valuation"');
    expect(valuation.html).toContain('name="address"');
    expect(render('/market-update').html).toContain('North Shore Market Update, December 2026');
    expect(render('/moving-to-long-island').html).toContain('Moving to Long Island from NYC: A North Shore Guide');
    expect(mergeSeo(render('/commercial').seo).title).toBe('Commercial Real Estate Broker: North Shore & Queens | Nicholas Liappas');
    const home = render('/');
    expect(home.html).toContain('North Fork Real Estate Agent');
    expect(JSON.stringify(home.seo)).toContain('https://www.compass.com/agents/the-liappas-team/');
    expect(JSON.stringify(home.seo)).toContain('https://www.compass.com/agents/nicholas-liappas/');
    expect(JSON.stringify(home.seo)).toContain('https://www.onekeymls.com/realtor/agents/Nicholas-S-Liappas/147180');
    expect(JSON.stringify(home.seo)).toContain('https://www.google.com/maps/search/?api=1&query=The+Liappas+Team+at+Compass+1468+Northern+Blvd+Manhasset+NY+11030');
    expect(JSON.stringify(home.seo)).not.toContain('x.com');
    expect(JSON.stringify(home.seo)).not.toContain('AggregateRating');
    expect(home.html).toContain('Google Business Profile');
    expect(home.html).toContain('For sellers');
    expect(home.html).toContain('For buyers');
    expect(home.html).not.toContain('x.com/nickliappas');
    const crumbs = home.seo.flatMap((c) => c.schemas || []).find((s) => s['@type'] === 'BreadcrumbList');
    expect(crumbs.itemListElement).toHaveLength(1);
    expect(crumbs.itemListElement[0].name).toBe('Home');
  });

  it('keeps the commercial hero under 300 KB', () => {
    for (const file of ['hero.jpg', 'hero.webp']) {
      const bytes = statSync(resolve(process.cwd(), `public/commercial/${file}`)).size;
      expect(bytes, file).toBeLessThan(300_000);
      expect(bytes, file).toBeGreaterThan(10_000);
    }
  });
});
