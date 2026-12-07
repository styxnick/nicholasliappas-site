// Copy for /upsize, the North Shore move-up landing page.
// No prices, rankings, or production stats in this file. Experience wording
// matches the home-valuation page ("8 years of North Shore expertise").

export const upsize = {
  path: '/upsize',
  // Hero photo behind the title. Files live in public/upsize/ as
  // hero.{webp,jpg} (landscape) and hero-960.{webp,jpg} (phones; a portrait crop).
  hero: {
    src: '/upsize/hero',
    small: '/upsize/hero-960',
    alt: 'A generous backyard and bluestone patio behind a shingle colonial, with hydrangeas and a covered porch.',
    position: 'center',
  },
  title: 'You’ve Outgrown the House | North Shore Move-Up | Nicholas Liappas',
  metaDescription: 'Selling and buying in the same North Shore town. Nicholas Liappas, Licensed Associate Real Estate Broker at Compass, on a move-up in Manhasset, Port Washington, Roslyn, Sands Point, East Hills, Glen Head and Sea Cliff.',
  eyebrow: 'North Shore sellers',
  heading: 'You’ve outgrown the house, not the neighborhood.',
  subtitle: 'More room, in the town you already live in.',
  intro: [
    'The house is what stopped fitting. Another bedroom. A room to work in. A first floor you can live on. A yard you will actually use. The town is not the problem.',
    'Selling the house you have and buying the next one, in the same market and often in the same season, is a timing job. Price either house off the wrong sales and the two deals stop lining up.',
  ],
  who: 'Nicholas Liappas is a Licensed Associate Real Estate Broker and Co-Principal of The Liappas Team at Compass. He is a native of the North Shore, with 8 years of North Shore expertise, and a hands-on construction background.',
  how: {
    heading: 'How a move-up gets handled',
    items: [
      ['Price the house you own first.', 'A comparative market analysis is recent sales and current listings around that address. It is not a number chosen so the next house becomes affordable. You can request one on this page.'],
      ['See what is actually for sale.', 'If the larger house is not on the market in your town this season, you should know that before you list.'],
      ['Then pick an order.', 'List first, buy first, or line the two closings up, sometimes with a short rent-back. None of these removes the chance that one side slips. The useful version is the one that fits these two houses and your calendar.'],
      ['Use the construction background on both houses.', 'On the house you are selling, it is a read of what to repair before anyone walks through, and what to leave alone. On the house you want, it is a read of what a change will take before you pay for it.'],
    ],
  },
  townsHeading: 'Seven North Shore places',
  townsIntro: 'This page is for owners in these towns who want to stay. Where the site has a town page, it is linked. Sands Point and Sea Cliff do not have their own pages.',
  towns: [
    { name: 'Manhasset', text: 'The hamlet on Manhasset Bay.', href: '/manhasset', link: 'Manhasset' },
    { name: 'Port Washington', text: 'The peninsula and the harbor.', href: '/port-washington', link: 'Port Washington' },
    { name: 'Roslyn', text: 'Roslyn and Roslyn Heights.', href: '/roslyn', link: 'Roslyn' },
    { name: 'Sands Point', text: 'On the Port Washington peninsula. Read that town page for the market around it.', href: '/port-washington', link: 'Port Washington' },
    { name: 'East Hills', text: 'The village east of Roslyn.', href: '/east-hills', link: 'East Hills' },
    { name: 'Glen Head', text: 'South of Sea Cliff.', href: '/glen-head', link: 'Glen Head' },
    { name: 'Sea Cliff', text: 'The village on Hempstead Harbor.' },
  ],
  form: {
    heading: 'Request a comparative market analysis',
    text: 'Same form as the home valuation page. It comes to Nicholas. There is no obligation. He will review recent sales around the address and reply within 24–48 business hours.',
  },
};
