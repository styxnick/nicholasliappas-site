import { describe, it, expect } from 'vitest';
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { render } from '../entry-server.jsx';
import { buildDocument, mergeSeo, outputPath } from '../../scripts/prerender.mjs';
import { sitePaths } from '../../scripts/site-paths.mjs';

const template = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
const routes = sitePaths();

describe('server render', () => {
  it.each(routes)('%s renders a page with an <h1> and a title', (route) => {
    const { html, seo } = render(route);
    expect(html).toMatch(/<h1[\s>]/);
    expect(html).not.toContain('undefined');
    expect(mergeSeo(seo).title).toBeTruthy();
  });

  it('renders the nav with both breakpoint variants in the markup', () => {
    const { html } = render('/manhasset');
    expect(html).toContain('class="nav-desktop"');
    expect(html).toContain('class="nav-mobile"');
  });

  it('uses the approved photo as the hero on Manhasset, Port Washington, Roslyn, East Hills, and Glen Head only', () => {
    const photos = [
      ['/manhasset', '/towns/manhasset/hero', 'Spring on the North Shore: a white Colonial in Manhasset framed by flowering trees and azaleas'],
      ['/port-washington', '/towns/port-washington/hero', 'Sunset over Manhasset Bay from Port Washington, with the Manhattan skyline on the horizon'],
      ['/roslyn', '/towns/roslyn/hero', 'Roslyn Duck Pond in spring with cherry blossoms and the historic clock tower'],
      ['/east-hills', '/towns/east-hills/hero', 'Entrance to the Village of East Hills park with its stone gate and village seal'],
      ['/glen-head', '/towns/glen-head/hero', 'Tree-lined residential street in Glen Head at golden hour'],
    ];
    for (const [route, base, alt] of photos) {
      const { html, seo } = render(route);
      expect(html, route).toContain(`alt="${alt}"`);
      expect(html, route).toContain(`src="${base}.jpg"`);
      expect(html, route).toContain(`${base}.webp`);
      expect(html, route).toContain(`${base}-960.webp`);
      expect(mergeSeo(seo).meta, route).toContainEqual({ property: 'og:image', content: `https://nicholasliappas.com${base}.jpg` });
      for (const file of [`${base}.jpg`, `${base}.webp`, `${base}-960.jpg`, `${base}-960.webp`]) {
        const bytes = statSync(resolve(process.cwd(), `public${file}`)).size;
        expect(bytes, file).toBeGreaterThan(10_000);
        expect(bytes, file).toBeLessThan(300_000);
      }
    }
    expect(render('/glenwood-landing').html).not.toContain('/towns/');
    expect(render('/').html).not.toContain('/towns/');
    expect(render('/upsize').html).not.toContain('/towns/');
    const guide = render('/manhasset/buyers-guide').html;
    expect(guide).toContain('/guides/manhasset/hero.jpg');
    expect(guide).not.toContain('/towns/manhasset/hero');
    const roslynGuide = render('/roslyn/buyers-guide');
    expect(roslynGuide.html).toContain('/guides/roslyn/hero.jpg');
    expect(roslynGuide.html).toContain('Historic storefronts on Old Northern Boulevard in Roslyn, white clapboard shops with porches, a street lamp, and spring trees');
    expect(roslynGuide.html).not.toContain('/towns/roslyn/hero');
    expect(mergeSeo(roslynGuide.seo).meta).toContainEqual({ property: 'og:image', content: 'https://nicholasliappas.com/guides/roslyn/hero.jpg' });
  });

  it('does not put the hero video in the static home page', () => {
    expect(render('/').html).not.toContain('<video');
    expect(render('/').html).toContain('colonial-home-loop-poster.jpg');
  });

  it('discloses the Meta Pixel and Google Analytics on the privacy page', () => {
    const { html } = render('/privacy');
    expect(html).toContain('Automatic Advanced Matching');
    expect(html).toContain('https://www.facebook.com/privacy/policy/');
    expect(html).toContain('https://www.facebook.com/adpreferences');
    expect(html).toContain('Google Analytics');
    expect(html).toContain('December 7, 2026');
  });

  it('renders the 404 page for unknown urls with noindex', () => {
    const { html, seo } = render('/__prerender__/not-found');
    expect(html).toContain('Page Not Found');
    expect(mergeSeo(seo).meta).toContainEqual({ name: 'robots', content: 'noindex' });
  });
});

describe('buildDocument', () => {
  const { html, seo } = render('/manhasset');
  const doc = buildDocument(template, html, seo);

  it('puts the markup inside #root', () => {
    expect(doc).toMatch(/<div id="root"><div/);
    expect(doc).toContain('Manhasset Real Estate');
  });

  it('writes the route title, description, canonical and open graph tags once each', () => {
    expect(doc.match(/<title>/g)).toHaveLength(1);
    expect(doc).toMatch(/<title>Manhasset Real Estate Agent &amp; Homes for Sale \| Nicholas Liappas, Compass<\/title>/);
    expect(doc.match(/<meta name="description"/g)).toHaveLength(1);
    expect(doc.match(/<link rel="canonical"/g)).toHaveLength(1);
    expect(doc).toContain('<link rel="canonical" href="https://nicholasliappas.com/manhasset" data-seo-ssr />');
    expect(doc.match(/<meta property="og:title"/g)).toHaveLength(1);
    expect(doc.match(/<meta property="og:type"/g)).toHaveLength(1);
  });

  it('inlines the JSON-LD the page declares, marked for the client to take over', () => {
    const scripts = doc.match(/<script type="application\/ld\+json" data-seo-ssr>[^<]*<\/script>/g) || [];
    expect(scripts.length).toBeGreaterThan(0);
    expect(JSON.parse(scripts[0].replace(/<[^>]+>/g, ''))['@context']).toBe('https://schema.org');
  });

  it('keeps dollar signs in JSON-LD that a string replacement would eat', () => {
    const out = buildDocument(template, '<p>x</p>', [{
      schemas: [{ '@context': 'https://schema.org', '@type': 'Offer', priceRange: '$$$', description: 'Team figure of $150M+' }],
    }]);
    expect(out).toContain('"priceRange":"$$$"');
    expect(out).toContain('Team figure of $150M+');
  });

  it('escapes title and meta content', () => {
    const out = buildDocument(template, '<p>x</p>', [{ title: 'A "q" <b>', meta: [{ name: 'description', content: 'd & "e"' }] }]);
    expect(out).toContain('<title>A &quot;q&quot; &lt;b&gt;</title>');
    expect(out).toContain('<meta name="description" content="d &amp; &quot;e&quot;" />');
  });

  it('keeps the Meta Pixel base code in the document head', () => {
    expect(doc).toContain('https://connect.facebook.net/en_US/fbevents.js');
    expect(doc).toContain("fbq('init', '29439410045680077')");
    expect(doc).toContain("fbq('track', 'PageView')");
    expect(doc).toContain('id=29439410045680077&ev=PageView&noscript=1');
    expect(doc).toContain('https://www.googletagmanager.com');
  });

  it('maps routes to flat html files so Netlify serves them without a trailing slash', () => {
    expect(outputPath('/d', '/')).toBe('/d/index.html');
    expect(outputPath('/d', '/manhasset')).toBe('/d/manhasset.html');
    expect(outputPath('/d', '/home-valuation')).toBe('/d/home-valuation.html');
  });
});
