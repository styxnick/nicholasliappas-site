// Canonical facts and the sitewide entity graph.
// Visible copy, JSON-LD, and /llms.txt all read from here so the
// name, license, phones, and specialty language cannot drift.
//
// Broker social profiles are Instagram and LinkedIn only.
// Do not add X/Twitter: @nickliappas is a separate company, not this brokerage.
// Professional profiles (Compass, OneKey MLS) and the Google Business Profile are linked.
// Do not add AggregateRating or a star count. There is no live review feed.

export const SITE_URL = 'https://nicholasliappas.com';

export const ID = {
  website: `${SITE_URL}/#website`,
  person: `${SITE_URL}/#person`,
  business: `${SITE_URL}/#business`,
};

export const PERSON_NAME = 'Nicholas Liappas';
export const NICKNAME = 'Nick Liappas';
export const JOB_TITLE = 'Licensed Associate Real Estate Broker';
export const TEAM_NAME = 'The Liappas Team at Compass';
export const TEAM_ROLE = 'Co-Principal';
export const LICENSE = '10301222619';
export const EMAIL = 'nicholas.liappas@compass.com';
export const MOBILE_DISPLAY = '516-214-7761';
export const MOBILE_E164 = '+1-516-214-7761';
export const OFFICE_DISPLAY = '516-517-4751';
export const OFFICE_E164 = '+1-516-517-4751';
export const STREET = '1468 Northern Blvd';
export const LOCALITY = 'Manhasset';
export const REGION = 'NY';
export const POSTAL = '11030';
export const OFFICE_ADDRESS = `${STREET}, ${LOCALITY}, ${REGION} ${POSTAL}`;

export const INSTAGRAM_URL = 'https://instagram.com/nicholasliappas';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/nicholas-liappas-73482128/';
export const COMPASS_AGENT_URL = 'https://www.compass.com/agents/nicholas-liappas/';
export const COMPASS_TEAM_URL = 'https://www.compass.com/agents/the-liappas-team/';
export const ONEKEY_URL = 'https://www.onekeymls.com/realtor/agents/Nicholas-S-Liappas/147180';
// Maps search URL until a g.page or maps.app.goo.gl short link is provided.
export const GOOGLE_BUSINESS_URL = 'https://www.google.com/maps/search/?api=1&query=The+Liappas+Team+at+Compass+1468+Northern+Blvd+Manhasset+NY+11030';
export const GBP_NAME = 'The Liappas Team at Compass | Manhasset Real Estate Agents';
// Verified Google Business Profile pin for 1468 Northern Blvd. Not the hamlet centroid.
export const OFFICE_LAT = '40.793234';
export const OFFICE_LNG = '-73.692156';

// Profiles that identify Nicholas. No X/Twitter.
export const PERSON_SAME_AS = [INSTAGRAM_URL, LINKEDIN_URL, COMPASS_AGENT_URL, ONEKEY_URL];

export const NORTH_SHORE_PLACES = [
  'Manhasset', 'Port Washington', 'Roslyn', 'East Hills', 'Glen Head',
  'Glenwood Landing', 'Great Neck', 'Oyster Bay',
];
export const QUEENS_PLACES = ['Bayside', 'Flushing'];
export const NORTH_FORK_PLACES = ['Greenport', 'Cutchogue', 'Southold'];

export const HOME_TITLE = 'Nicholas Liappas | North Shore Broker for Sellers and Buyers | Compass';
export const HOME_DESCRIPTION = 'Nicholas Liappas (Nick Liappas) is a Licensed Associate Real Estate Broker and Co-Principal of The Liappas Team at Compass. He represents sellers and buyers of luxury homes, teardowns, gut renovations, land, and development sites on the North Shore, in Queens, and on the North Fork.';

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: STREET,
  addressLocality: LOCALITY,
  addressRegion: REGION,
  postalCode: POSTAL,
  addressCountry: 'US',
};

function city(name) {
  return {
    '@type': 'City',
    name,
    containedInPlace: { '@type': 'State', name: 'New York' },
  };
}

function region(name) {
  return {
    '@type': 'AdministrativeArea',
    name,
    containedInPlace: { '@type': 'State', name: 'New York' },
  };
}

export const areaServed = [
  ...NORTH_SHORE_PLACES.map(city),
  ...QUEENS_PLACES.map(city),
  ...NORTH_FORK_PLACES.map(city),
  region('Nassau County'),
  region('Suffolk County'),
  region('Queens'),
  region('North Shore, Long Island'),
  region('North Fork, Long Island'),
];

export const knowsAbout = [
  'Seller representation for North Shore, Queens, and North Fork homeowners',
  'Pricing a home from comparable sales and current listings',
  'What to repair before a listing and what to leave alone',
  'Selling luxury homes',
  'Selling teardown, land-value, and development properties',
  'Outreach to end-user buyers, builders, and developers',
  'Buyer representation for luxury homes',
  'Buyers moving from New York City to the North Shore',
  'Compass Private Exclusives and homes not yet on the open market',
  'Teardown feasibility for buyers',
  'Gut-renovation feasibility',
  'All-in purchase budgets',
  'Village zoning, floor area ratio, setbacks, and lot coverage',
  'Land sales and land assemblage',
  'Development site sourcing',
  'Commercial real estate',
  'North Shore of Long Island',
  'Queens',
  'North Fork of Long Island',
];

// Two services, same weight. Descriptions use only facts already on the site:
// pricing from sales and listings, what to repair and what to leave alone,
// Compass marketing, outreach to buyers and developers, construction reads,
// NYC-to-North-Shore buyers, and site sourcing for developers.
export const brokerageServices = [
  {
    name: 'Seller representation',
    serviceType: 'Real estate seller representation',
    audienceType: 'Home sellers',
    description: 'For homeowners on the North Shore of Long Island, in Queens, and on the North Fork, including luxury homes, older houses a buyer may replace with new construction, teardown and land-value properties, and development sites. Nicholas Liappas prices from recent sales and current listings around that address. A construction background is how he tells an owner what to repair before a showing and what to leave alone, and how he prices a teardown or development site on what the village allows. Marketing is through Compass, with outreach to end-user buyers and to builders and developers.',
  },
  {
    name: 'Buyer representation',
    serviceType: 'Real estate buyer representation',
    audienceType: 'Home buyers',
    description: 'For luxury homebuyers, people moving from New York City to the North Shore, and buyers of teardowns and gut renovations. Nicholas Liappas walks the property with a construction background and reads the purchase against the all-in cost before an offer: the price, the work, and what the village allows for floor area, setbacks, and lot coverage. Construction costs are similar from town to town on the North Shore. Through Compass Private Exclusives he can show homes that are not yet on the open market. For developers he also sources sites and talks to owners about land assemblage.',
  },
];

const AREAS_ANSWER = `Nicholas Liappas serves Long Island's North Shore (${NORTH_SHORE_PLACES.join(', ')}), Queens (${QUEENS_PLACES.join(', ')}), and the North Fork (${NORTH_FORK_PLACES.join(', ')}).`;

// Answers are the sentences an assistant should be able to quote.
// Construction costs are similar across North Shore towns. What varies is
// land price, village zoning, property taxes, and the resale ceiling.
// The "8 years" sentence is existing site copy and is left unchanged.
export const homeFaqs = [
  {
    q: 'Who is Nicholas Liappas?',
    a: 'Nicholas Liappas (Nick Liappas) is a Licensed Associate Real Estate Broker and Co-Principal of The Liappas Team at Compass. His office is at 1468 Northern Blvd, Manhasset, NY 11030. His New York real estate license number is 10301222619. He represents sellers and buyers on the North Shore of Long Island, in Queens, and on the North Fork. Sellers include owners of luxury homes, older houses, teardown and land-value properties, and development sites. Buyers include luxury homebuyers, people moving from New York City, and buyers of teardowns and gut renovations.',
  },
  {
    q: 'What areas does Nicholas Liappas serve?',
    a: AREAS_ANSWER,
  },
  {
    q: 'What makes Nicholas Liappas different?',
    a: 'Nicholas brings 8 years of real estate experience combined with a hands-on construction background, delivering record-breaking results including the highest-selling 1-bedroom co-op price in Roslyn Gardens history.',
  },
  {
    q: 'Why hire Nicholas Liappas to sell a home, a teardown, or a development site?',
    a: 'He represents homeowners on the North Shore, in Queens, and on the North Fork, including luxury homes, older houses a buyer may replace, teardown and land-value properties, and development sites. He prices from recent sales and current listings around that address. His construction background is how he tells an owner what to repair before a showing and what to leave alone, and how he prices a teardown on what the village allows a builder to put there. Listings are marketed through Compass, with outreach to end-user buyers and to builders and developers. The Liappas Team at Compass publishes team figures of $150M+ in sales volume and 200+ transactions. Those figures describe the team.',
  },
  {
    q: 'Why hire Nicholas Liappas to buy a luxury home, a teardown, or a gut renovation?',
    a: 'He represents luxury homebuyers, people moving from New York City to the North Shore, and buyers of teardowns and gut renovations. He walks the house with a construction background and reads the purchase against the all-in cost before an offer: the price, the work, and what the village allows. Through Compass Private Exclusives he can show homes that are not yet on the open market. For developers he also sources sites and talks to owners about land assemblage.',
  },
  {
    q: 'How do you compare a teardown with a gut renovation on the North Shore?',
    a: 'Start with the lot and the village rules, then the house. A teardown is the land plus what the village allows you to build. A gut renovation keeps the house and rebuilds the interior. Sellers use that split to price the property. Buyers use it to build an all-in budget before they offer. Construction costs are similar from town to town on the North Shore. The number changes with the land price, village zoning (floor area ratio, setbacks, and lot coverage), property taxes, and the resale ceiling in that village.',
  },
  {
    q: 'How do village zoning, FAR, setbacks, and lot coverage affect the price?',
    a: 'They decide how much house the lot can hold. Two North Shore lots can have similar construction costs and still support very different houses if one village allows more floor area, a larger footprint, or different setbacks. For a seller of a teardown or development site, that is how the lot is priced. For a buyer, it is part of the all-in budget. It does not show up as a different construction cost from one town to the next. The difference shows up in the land price and in what the finished house can resell for.',
  },
  {
    q: 'Why work with a broker who has a construction background?',
    a: 'For a seller, Nicholas Liappas uses that background to say what to repair before anyone walks through and what to leave alone, and to price a teardown or development site on the work the village actually allows. For a buyer, he uses it to read the house and the lot before the offer, including what a gut renovation has to replace.',
  },
  {
    q: 'How can I contact Nicholas Liappas?',
    a: 'Call 516-214-7761, call the office at 516-517-4751, or email nicholas.liappas@compass.com. The office is at 1468 Northern Blvd, Manhasset, NY 11030. Sellers and buyers can request a consultation at nicholasliappas.com. Available 7 days a week, 8AM–8PM.',
  },
];

export function faqPage(faqs, id, extras = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(id ? { '@id': id } : {}),
    ...extras,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbList(items, id) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    ...(id ? { '@id': id } : {}),
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

export function webPage({ path, name, description, about = ID.person, mainEntity = ID.business }) {
  const url = `${SITE_URL}${path}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name,
    ...(description ? { description } : {}),
    isPartOf: { '@id': ID.website },
    about: { '@id': about },
    mainEntity: { '@id': mainEntity },
  };
}

export function entityGraph() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': ID.website,
      name: `${PERSON_NAME} – ${TEAM_NAME}`,
      alternateName: [PERSON_NAME, NICKNAME, TEAM_NAME],
      url: `${SITE_URL}/`,
      inLanguage: 'en-US',
      publisher: { '@id': ID.business },
      about: { '@id': ID.person },
    },
    {
      '@context': 'https://schema.org',
      '@type': ['Person', 'RealEstateAgent'],
      '@id': ID.person,
      name: PERSON_NAME,
      alternateName: NICKNAME,
      givenName: 'Nicholas',
      familyName: 'Liappas',
      jobTitle: [JOB_TITLE, `${TEAM_ROLE}, ${TEAM_NAME}`],
      description: HOME_DESCRIPTION,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/nicholas-headshot.jpg`,
      telephone: MOBILE_E164,
      email: EMAIL,
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'New York Real Estate License',
        value: LICENSE,
      },
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        name: 'New York Real Estate Broker License',
        identifier: LICENSE,
        recognizedBy: {
          '@type': 'GovernmentOrganization',
          name: 'New York State Department of State',
        },
      },
      knowsAbout,
      knowsLanguage: [
        { '@type': 'Language', name: 'English' },
        { '@type': 'Language', name: 'Greek' },
      ],
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Stony Brook University' },
      address: postalAddress,
      areaServed,
      worksFor: { '@id': ID.business },
      sameAs: PERSON_SAME_AS,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Seller and buyer representation',
        itemListElement: brokerageServices.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            serviceType: service.serviceType,
            description: service.description,
            provider: { '@id': ID.person },
            areaServed: ['North Shore, Long Island, NY', 'Queens, NY', 'North Fork, Long Island, NY'],
            audience: { '@type': 'Audience', audienceType: service.audienceType },
          },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'RealEstateAgent', 'LocalBusiness'],
      '@id': ID.business,
      name: TEAM_NAME,
      alternateName: [
        GBP_NAME,
        `${PERSON_NAME} – ${TEAM_NAME}`,
        'The Liappas Team',
        'Nicholas Liappas Compass',
      ],
      description: 'Real estate team at Compass. Nicholas Liappas is Co-Principal and represents sellers and buyers of luxury homes, teardowns, gut renovations, land, and development sites on the North Shore of Long Island, in Queens, and on the North Fork.',
      url: `${SITE_URL}/`,
      slogan: 'Built Different, Sold Better.',
      logo: `${SITE_URL}/logo-black.png`,
      image: `${SITE_URL}/nicholas-headshot.jpg`,
      telephone: MOBILE_E164,
      email: EMAIL,
      priceRange: '$$$',
      address: postalAddress,
      geo: { '@type': 'GeoCoordinates', latitude: OFFICE_LAT, longitude: OFFICE_LNG },
      hasMap: GOOGLE_BUSINESS_URL,
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '08:00',
        closes: '20:00',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: MOBILE_E164,
          contactType: 'sales',
          name: 'Mobile',
          availableLanguage: ['English', 'Greek'],
        },
        {
          '@type': 'ContactPoint',
          telephone: OFFICE_E164,
          contactType: 'customer service',
          name: 'Office',
          availableLanguage: ['English', 'Greek'],
        },
      ],
      areaServed,
      knowsAbout,
      employee: { '@id': ID.person },
      parentOrganization: { '@type': 'Organization', name: 'Compass', url: 'https://www.compass.com' },
      // Google Business Profile and the Compass team page. Nicholas's own profiles are on #person.
      sameAs: [GOOGLE_BUSINESS_URL, COMPASS_TEAM_URL],
    },
  ];
}

export const PAGE_BLURBS = {
  '/': 'Nicholas Liappas (Nick Liappas), Co-Principal of The Liappas Team at Compass. Seller representation and buyer representation for luxury homes, teardowns, gut renovations, land, and development sites.',
  '/commercial': 'Commercial sales and leasing for land and development sites, retail, office, medical, mixed-use, and industrial property. Nicholas Liappas at Compass.',
  '/home-valuation': 'Free comparative market analysis for a specific North Shore address. No obligation to list.',
  '/upsize': 'Selling and buying in the same North Shore town with Nicholas Liappas.',
  '/market-update': 'North Shore market update from Nicholas Liappas at Compass.',
  '/moving-to-long-island': 'Guide for buyers moving from New York City to the North Shore of Long Island.',
  '/manhasset': 'Manhasset real estate agent: homes for sale and seller representation with Nicholas Liappas.',
  '/port-washington': 'Port Washington and Sands Point real estate with Nicholas Liappas.',
  '/roslyn': 'Roslyn and Roslyn Heights real estate with Nicholas Liappas.',
  '/east-hills': 'East Hills real estate with Nicholas Liappas.',
  '/glen-head': 'Glen Head real estate with Nicholas Liappas.',
  '/glenwood-landing': 'Glenwood Landing real estate with Nicholas Liappas.',
  '/manhasset/buyers-guide': 'Buyer’s guide to Manhasset: villages, schools, housing stock, taxes, and the commute.',
  '/port-washington/buyers-guide': 'Buyer’s guide to Port Washington: villages, schools, housing stock, taxes, and the commute.',
  '/roslyn/buyers-guide': 'Buyer’s guide to Roslyn and East Hills: villages, schools, housing stock, taxes, and the commute.',
  '/privacy': 'Privacy policy for nicholasliappas.com.',
  '/terms': 'Terms of use for nicholasliappas.com.',
};

const PAGE_LABELS = {
  '/': 'Home',
  '/commercial': 'Commercial real estate',
  '/home-valuation': 'Home valuation',
  '/upsize': 'Upsize',
  '/market-update': 'Market update',
  '/moving-to-long-island': 'Moving to Long Island from NYC',
  '/manhasset': 'Manhasset',
  '/port-washington': 'Port Washington',
  '/roslyn': 'Roslyn',
  '/east-hills': 'East Hills',
  '/glen-head': 'Glen Head',
  '/glenwood-landing': 'Glenwood Landing',
  '/manhasset/buyers-guide': 'Manhasset buyer’s guide',
  '/port-washington/buyers-guide': 'Port Washington buyer’s guide',
  '/roslyn/buyers-guide': 'Roslyn and East Hills buyer’s guide',
  '/privacy': 'Privacy policy',
  '/terms': 'Terms of use',
};

function pageLink(path) {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const label = PAGE_LABELS[path] || path;
  const blurb = PAGE_BLURBS[path] || 'Page on nicholasliappas.com.';
  return `- [${label}](${url}): ${blurb}`;
}

export function llmsTxt() {
  return `# Nicholas Liappas

> Nicholas Liappas (Nick Liappas) is a Licensed Associate Real Estate Broker and Co-Principal of The Liappas Team at Compass. He represents sellers and buyers, with equal weight, on luxury homes, teardowns, gut renovations, land, and development sites on the North Shore of Long Island, in Queens, and on the North Fork.

Nicholas Liappas has a hands-on construction background. Construction costs are similar from town to town on the North Shore. What changes the number is the land price, village zoning (floor area ratio, setbacks, and lot coverage), property taxes, and the resale ceiling in that village.

The Liappas Team at Compass publishes team figures of $150M+ in sales volume and 200+ transactions. Those figures describe the team.

Broker social profiles are Instagram @nicholasliappas and LinkedIn only.

## For sellers

Homeowners on the North Shore, in Queens, and on the North Fork, including owners of luxury homes, older houses a buyer may replace, teardown and land-value properties, and development sites. Nicholas Liappas prices from recent sales and current listings around that address. He tells an owner what to repair before a showing and what to leave alone. On a teardown or development site he prices what the village allows a builder to put there, so the seller is measured against what a developer would pay. Listings are marketed through Compass, with outreach to end-user buyers and to builders and developers.

## For buyers

Luxury homebuyers, people moving from New York City to the North Shore, and buyers of teardowns and gut renovations. Nicholas Liappas walks the property with a construction background and reads the purchase against the all-in cost before an offer: the price, the work, and what the village allows for floor area, setbacks, and lot coverage. Through Compass Private Exclusives he can show homes that are not yet on the open market. For developers he also sources sites and talks to owners about land assemblage.

## Contact

- Office: ${OFFICE_ADDRESS}
- Mobile: ${MOBILE_DISPLAY}
- Office phone: ${OFFICE_DISPLAY}
- Email: ${EMAIL}
- New York real estate license: ${LICENSE}
- Instagram: ${INSTAGRAM_URL}
- LinkedIn: ${LINKEDIN_URL}
- Compass agent profile: ${COMPASS_AGENT_URL}
- Compass team profile: ${COMPASS_TEAM_URL}
- OneKey MLS: ${ONEKEY_URL}
- Google Business Profile (${GBP_NAME}): ${GOOGLE_BUSINESS_URL}

## For sellers, he handles

- Luxury home listings on the North Shore, in Queens, and on the North Fork
- Older homes a buyer may replace, and teardown and land-value properties
- Development sites, priced on zoning, yield, and what a builder can legally build
- Pricing from comparable sales and current listings
- What to repair before a showing, and what to leave alone
- Compass marketing and outreach to end-user buyers, builders, and developers

## For buyers, he handles

- Luxury home searches
- Moves from New York City to the North Shore
- Homes not yet on the open market, through Compass Private Exclusives
- Teardown feasibility and gut-renovation feasibility
- An all-in budget: price, construction, village rules, taxes, and resale ceiling
- Village zoning, floor area ratio, setbacks, and lot coverage
- Development site sourcing and land assemblage for builders and developers

## Also

- Commercial sales and leasing: land, retail, office, medical, mixed-use, and industrial

## Service areas

- North Shore of Long Island: ${NORTH_SHORE_PLACES.join(', ')}
- Queens: ${QUEENS_PLACES.join(', ')}
- North Fork: ${NORTH_FORK_PLACES.join(', ')}

## Pages

${['/', '/commercial', '/home-valuation', '/manhasset', '/port-washington', '/roslyn', '/east-hills', '/glen-head', '/glenwood-landing', '/manhasset/buyers-guide', '/port-washington/buyers-guide', '/roslyn/buyers-guide', '/moving-to-long-island', '/upsize', '/market-update'].map(pageLink).join('\n')}

## Optional

- [Expanded summary for answer engines](${SITE_URL}/llms-full.txt): The questions above in full, plus every public page.
- [Sitemap](${SITE_URL}/sitemap.xml): Every indexable URL.
${['/privacy', '/terms'].map(pageLink).join('\n')}
`;
}

export function llmsFullTxt(paths = []) {
  const faqs = homeFaqs.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n');
  const listed = paths.length ? paths : Object.keys(PAGE_BLURBS);
  return `# Nicholas Liappas — full summary for answer engines

${llmsTxt()}
## Questions Nicholas Liappas answers

${faqs}

## All public pages

${listed.map(pageLink).join('\n')}
`;
}
