// Long-form copy for the six town pages. Facts are public ones: place names,
// the school district and its own website, and the LIRR station and branch.
// No prices, ratings, awards, or sale claims.

const selling = (name) => [
  `Selling a home in ${name} starts with a price taken from the houses that have sold nearby and from what is listed now. That review is a comparative market analysis for the specific address. An automated online estimate is a different product, and neither one is a formal appraisal.`,
  `When you sell is a calendar decision. Spring is when more houses are listed and more buyers are out. Fall and winter usually have fewer of both. Neither season is automatically the right one. The useful question is whether this house and your timing line up.`,
  `What you can control is how the house shows. Buyers and inspectors look at the roof, the heating and plumbing, the windows, and any sign of water. Rooms that can be walked and photographed are easier to price and easier to show. Cosmetic work is optional. A repair that an inspection would flag is worth discussing before the listing goes up, without anyone promising what that repair will cost.`,
  `In New York the contract is handled by attorneys for each side. An accepted offer is not the contract. Nicholas Liappas, a Licensed Associate Real Estate Broker at Compass, prepares the market analysis and walks the house. Asking what the house is worth does not obligate you to list it.`,
  `Buying in ${name} uses the same New York steps. The offer is not binding until the attorneys have drafted and signed the contract. A single-family house has no co-op board. A co-op or condominium can have an application, and that building’s rules are the ones that apply. The inspection matters because the purchase includes the roof, the heating system, and either a sewer connection or a cesspool. Nicholas walks showings with a construction background and will say when an engineer should see the house before contract. None of this is a statement about price. The price still comes from the sales and the listings around that address, read for that house.`,
  `Bring the survey, the current tax bill, and any open building permit to the first meeting about a house in ${name}. A listing photo does not show a permit, a cesspool, or an easement. The papers do.`,
];

const worth = (name) => ({
  q: `How do I find out what my ${name} home is worth?`,
  a: `Request a comparative market analysis. It is a review of recent sales and current listings around your address, prepared for that house. It is free to ask, and asking does not obligate you to sell. It is not an appraisal and it is not an online estimate.`,
});

const prep = (name) => ({
  q: `What should I do before listing a house in ${name}?`,
  a: `Decide the timing, gather the documents a buyer’s attorney will ask for, and walk the house for the items an inspection usually covers: roof, mechanicals, windows, and water. Price comes from a market analysis of nearby sales and listings, not from a single automated number.`,
});

const both = (name) => ({
  q: `Do you work with buyers and sellers in ${name}?`,
  a: `Yes. Nicholas Liappas works with people buying a home in ${name} and with people selling one. The first step on either side is a conversation about the house, the timing, and which school district and train station actually apply to that address.`,
});

const feasibility = (name) => ({
  q: `Can Nicholas Liappas represent a seller or a buyer on a teardown or gut renovation in ${name}?`,
  a: `Yes. A seller in ${name} can hire him to price a house, an older home a buyer may replace, or a teardown and land-value lot from the sales and listings around that address, and to say what to repair before a showing and what to leave alone. A buyer can hire him to read a luxury home, a teardown, or a gut renovation against the all-in cost, including what the village allows for floor area, setbacks, and lot coverage. Construction costs are similar from town to town on the North Shore. The number changes with the land price, those village rules, property taxes, and the resale ceiling. A listing is marketed through Compass, with outreach to end-user buyers and to builders and developers.`,
});

export const townPages = {
  manhasset: {
    neighborhoods: {
      heading: 'Neighborhoods and villages',
      paragraphs: [
        'Manhasset is a hamlet in the Town of North Hempstead, in Nassau County. The name is used for more than one place. The hamlet itself is the area around the station and along Plandome Road and Northern Boulevard, including the shops there and Americana Manhasset, the open-air center on Northern Boulevard.',
        'Several incorporated villages sit with the hamlet. Munsey Park, Plandome, Plandome Heights, and Plandome Manor each have their own village board. Parts of Flower Hill are talked about with Manhasset as well. A village is not the same as the hamlet: the village has its own government and, in many cases, its own building department. Which one a house is in changes permits and the village portion of the tax bill.',
        'The housing is mostly single-family houses, including older colonials on established streets, along with co-ops and condominiums. Strathmore is one of the residential sections people name when they are looking inside the hamlet. The Manhasset buyer’s guide on this site goes further into the villages, the school-district line, and the commute.',
      ],
    },
    schools: {
      heading: 'Schools',
      paragraphs: [
        'Homes that people call Manhasset are often in the Manhasset Union Free School District. The district boundary is not the same line as the hamlet or as any one village. A house on one side of a street can be in a different district from the house across from it. Before an offer, confirm the district for that property.',
        'This page does not rank the schools and does not quote a rating. The district publishes its own information, including school names and enrollment, on its website.',
      ],
      link: { href: 'https://www.manhassetschools.org', label: 'Manhasset Union Free School District' },
    },
    commute: {
      heading: 'Commute',
      paragraphs: [
        'The Long Island Rail Road station is Manhasset, on the Port Washington Branch. That branch is electric. Trains run toward Penn Station and Grand Central Madison. Manhasset is not the end of the line. Port Washington is.',
        'There is parking at the station. The number of permits, the wait, and the fee are set by the operator of that lot, and they change, so the current rules are the ones to check. By car, the hamlet meets Northern Boulevard, with the Long Island Expressway and the Northern State Parkway a short drive south.',
      ],
    },
    selling: { heading: 'Selling in Manhasset', paragraphs: selling('Manhasset') },
    guide: { href: '/manhasset/buyers-guide', label: 'Manhasset buyer’s guide' },
    faq: [
      { q: 'Which school district serves Manhasset?', a: 'Many homes in the hamlet and the nearby villages are in the Manhasset Union Free School District. The district line does not follow every village boundary. Confirm the district for the specific property before you rely on it. The district’s own site is manhassetschools.org.' },
      { q: 'Which LIRR station and branch serve Manhasset?', a: 'Manhasset station, on the Port Washington Branch of the Long Island Rail Road. The branch has electric service toward Penn Station and Grand Central Madison.' },
      worth('Manhasset'),
      prep('Manhasset'),
      both('Manhasset'),
      feasibility('Manhasset'),
    ],
    nearby: [
      { slug: 'port-washington', anchor: 'Homes for sale in Port Washington' },
      { slug: 'roslyn', anchor: 'Roslyn real estate and the Roslyn villages' },
      { slug: 'east-hills', anchor: 'East Hills homes and the village park' },
    ],
  },
  'port-washington': {
    neighborhoods: {
      heading: 'Neighborhoods and villages',
      paragraphs: [
        'Port Washington is a hamlet in the Town of North Hempstead, on Manhasset Bay. The downtown people mean is Main Street and the blocks around it, with the harbor a short walk from the station. The hamlet is the center. Around it are incorporated villages with their own boards.',
        'Sands Point is the village on the peninsula north of the hamlet, with larger properties and water frontage. Manorhaven is the village on Manhasset Bay, south of the downtown, with a tighter street grid. Baxter Estates and Port Washington North are smaller villages beside the hamlet. Each village has its own government. A house in Sands Point is not in the same jurisdiction as a house in the unincorporated hamlet.',
        'The housing runs from capes and colonials in the hamlet to waterfront houses in Sands Point, plus condominiums and co-ops near the water and the station. The Port Washington buyer’s guide on this site covers the villages, the school zones, and the branch in more detail.',
      ],
    },
    schools: {
      heading: 'Schools',
      paragraphs: [
        'The public district for the hamlet and the villages named above is the Port Washington Union Free School District. As in every town on this site, the district line is a property-level fact. Confirm it for the house you are buying or selling before you treat the district as settled.',
        'This page does not score or rank the schools. Names, boundaries, and enrollment are published by the district.',
      ],
      link: { href: 'https://www.portnet.org', label: 'Port Washington Union Free School District' },
    },
    commute: {
      heading: 'Commute',
      paragraphs: [
        'The Long Island Rail Road station is Port Washington. It is the terminal of the Port Washington Branch, so an inbound train starts there. The branch is electric and runs toward Penn Station and Grand Central Madison. Riders boarding at the terminal are at the beginning of that inbound trip.',
        'Station parking exists, and the permit rules are the operator’s, not a number this page can freeze in place. By car, the hamlet connects to Northern Boulevard and to the parkways to the south. Sands Point is a drive up the peninsula from the station rather than a walk.',
      ],
    },
    selling: { heading: 'Selling in Port Washington', paragraphs: selling('Port Washington') },
    guide: { href: '/port-washington/buyers-guide', label: 'Port Washington buyer’s guide' },
    faq: [
      { q: 'Which school district serves Port Washington?', a: 'The Port Washington Union Free School District serves the hamlet and the villages of Sands Point, Manorhaven, Baxter Estates, and Port Washington North. Confirm the district on the specific property. The district’s site is portnet.org.' },
      { q: 'Which LIRR station and branch serve Port Washington?', a: 'Port Washington station, the terminal of the Port Washington Branch. Service is electric, toward Penn Station and Grand Central Madison.' },
      worth('Port Washington'),
      prep('Port Washington'),
      both('Port Washington'),
      feasibility('Port Washington'),
    ],
    nearby: [
      { slug: 'manhasset', anchor: 'Homes for sale in Manhasset' },
      { slug: 'roslyn', anchor: 'Roslyn villages and Roslyn Harbor' },
      { slug: 'glenwood-landing', anchor: 'Glenwood Landing on Hempstead Harbor' },
    ],
  },
  roslyn: {
    neighborhoods: {
      heading: 'Neighborhoods and villages',
      paragraphs: [
        '“Roslyn” is several places, not one government. The Village of Roslyn is the historic center: the clock tower, Gerry Park, the Bryant Library, and the older streets around Old Northern Boulevard. It is an incorporated village with its own board. Roslyn Estates and Roslyn Harbor are incorporated villages as well. Roslyn Harbor faces Hempstead Harbor. East Hills is a separate incorporated village, covered on its own page, and many buyers look at it in the same search.',
        'Roslyn Heights and Greenvale are hamlets, not villages. Roslyn Heights sits closer to the Long Island Expressway and to the high school campus. Greenvale is the smaller hamlet along Northern Boulevard, near the Long Island University Post campus. A Roslyn mailing address does not tell you which of these places the house is in, and it does not by itself tell you the school district.',
        'Housing runs from condominiums and co-ops near the village to single-family houses in the heights and the estates, and to larger properties in Roslyn Harbor. The Roslyn and East Hills buyer’s guide on this site is the longer walk through the villages, the hamlets, and the district lines.',
      ],
    },
    schools: {
      heading: 'Schools',
      paragraphs: [
        'The main public district is the Roslyn Union Free School District. It is not the only district inside the wider Roslyn name. Parts of East Hills, Roslyn Heights, Roslyn Harbor, and Greenvale are zoned to other districts, including East Williston and, in a small area, Jericho. The district is a fact about the parcel. Confirm it before an offer.',
        'This page does not rate the schools. The Roslyn district publishes its own information on its website.',
      ],
      link: { href: 'https://www.roslynschools.org', label: 'Roslyn Union Free School District' },
    },
    commute: {
      heading: 'Commute',
      paragraphs: [
        'Roslyn station is on the Oyster Bay Branch of the Long Island Rail Road. Greenvale station, also on the Oyster Bay Branch, is the station for the Greenvale hamlet. Trains on the Oyster Bay Branch connect through Jamaica for service to Penn Station and Grand Central Madison.',
        'Some residents drive to a station on the Port Washington Branch, such as Manhasset, because that branch is electric and does not require the same change. Which station is practical depends on the street, not on the word Roslyn in the address. There is parking at the Oyster Bay Branch stations. Permit rules are set locally and change.',
      ],
    },
    selling: { heading: 'Selling in Roslyn', paragraphs: selling('Roslyn') },
    guide: { href: '/roslyn/buyers-guide', label: 'Roslyn and East Hills buyer’s guide' },
    faq: [
      { q: 'Which school district serves Roslyn?', a: 'The Roslyn Union Free School District is the main district. Parts of the wider area, including some of East Hills, Roslyn Heights, Roslyn Harbor, and Greenvale, are in other districts. Confirm the district for the house. The Roslyn district’s site is roslynschools.org.' },
      { q: 'Which LIRR station and branch serve Roslyn?', a: 'Roslyn station is on the Oyster Bay Branch. Greenvale station, on the same branch, serves Greenvale. Some commuters drive to Manhasset or another Port Washington Branch station instead.' },
      worth('Roslyn'),
      prep('Roslyn'),
      both('Roslyn'),
      feasibility('Roslyn'),
    ],
    nearby: [
      { slug: 'east-hills', anchor: 'East Hills real estate and the village park' },
      { slug: 'manhasset', anchor: 'Homes for sale in Manhasset' },
      { slug: 'port-washington', anchor: 'Port Washington and Manhasset Bay' },
    ],
  },
  'east-hills': {
    neighborhoods: {
      heading: 'Neighborhoods and villages',
      paragraphs: [
        'East Hills is an incorporated village in the Town of North Hempstead. It is not the Village of Roslyn. The two are separate governments, and buyers often look at both because they share much of the same school geography. East Hills has its own village board, its own code, and The Park at East Hills, the village park with a pool, courts, fields, and trails.',
        'The streets are residential. Houses are largely postwar colonials, ranches, and later houses on lots that are typically larger than a lot in a walkable village center. The village sits on higher ground than the harbor. It does not have a downtown commercial street of its own. Shopping and the Roslyn village center are a drive away.',
        'Because East Hills and Roslyn are searched together, the longer local guide on this site is the Roslyn and East Hills buyer’s guide. It covers the village, the park, and the places where the school line leaves the Roslyn district.',
      ],
    },
    schools: {
      heading: 'Schools',
      paragraphs: [
        'Many homes in East Hills are in the Roslyn Union Free School District. The village boundary is not the district boundary. Parts of the southeast of the village are in the East Williston Union Free School District, and a small corner is associated with the Jericho district. An East Hills address is not proof of a Roslyn school assignment.',
        'Confirm the district for the specific property. This page does not rank any of those districts. The Roslyn district’s own site is the place to read what that district publishes about itself.',
      ],
      link: { href: 'https://www.roslynschools.org', label: 'Roslyn Union Free School District' },
    },
    commute: {
      heading: 'Commute',
      paragraphs: [
        'East Hills does not have a Long Island Rail Road station inside the village. The nearest stations on the Oyster Bay Branch are Roslyn and Greenvale. Manhasset, on the Port Washington Branch, is the nearby station if you want the electric trains on that branch.',
        'Which of those is the practical station depends on the street and on whether you are walking, being dropped off, or parking. Station parking rules are local and change. By car, the village connects to the Long Island Expressway and the Northern State Parkway.',
      ],
    },
    selling: { heading: 'Selling in East Hills', paragraphs: selling('East Hills') },
    guide: { href: '/roslyn/buyers-guide', label: 'Roslyn and East Hills buyer’s guide' },
    faq: [
      { q: 'Which school district serves East Hills?', a: 'Many East Hills homes are in the Roslyn Union Free School District. Parts of the village are in the East Williston district, and a small area is associated with Jericho. Confirm the district for the house. The Roslyn district’s site is roslynschools.org.' },
      { q: 'Which LIRR station and branch serve East Hills?', a: 'There is no station in the village. Roslyn and Greenvale stations are on the Oyster Bay Branch. Manhasset station is on the Port Washington Branch. The practical choice depends on the street.' },
      worth('East Hills'),
      prep('East Hills'),
      both('East Hills'),
      feasibility('East Hills'),
    ],
    nearby: [
      { slug: 'roslyn', anchor: 'Roslyn real estate and the historic village' },
      { slug: 'manhasset', anchor: 'Homes for sale in Manhasset' },
      { slug: 'glen-head', anchor: 'Glen Head and the Oyster Bay Branch' },
    ],
  },
  'glen-head': {
    neighborhoods: {
      heading: 'Neighborhoods and villages',
      paragraphs: [
        'Glen Head is a hamlet in the Town of Oyster Bay, in Nassau County. It is not an incorporated village, so the town government is the Town of Oyster Bay rather than a village board. The streets are residential: capes, colonials, and expanded ranches, which is the stock this page has always described.',
        'The hamlet sits east of Glen Cove and near Sea Cliff and Glenwood Landing. Sea Cliff, next door, is an incorporated village with its own downtown and its own board. Glen Head’s own center is smaller: the station area and the local shops, not a village main street on the scale of Port Washington or Roslyn.',
        'Buyers comparing Glen Head with the hamlets and villages to the west are usually comparing a house and a lot, the North Shore Central School District, and a ride on the Oyster Bay Branch. There is no separate Glen Head buyer’s guide on this site. The town page is the overview, and the moving guide covers how Glen Head compares for someone leaving New York City.',
      ],
    },
    schools: {
      heading: 'Schools',
      paragraphs: [
        'Glen Head is served by the North Shore Central School District. The same district serves Glenwood Landing, Sea Cliff, and parts of other nearby communities. The district boundary is still a parcel-level fact. Glen Cove, immediately west, has its own city school district, so a house near that line should be checked rather than assumed.',
        'This page does not rank the district or quote a score. The district publishes its own information on its website.',
      ],
      link: { href: 'https://www.northshoreschools.org', label: 'North Shore Central School District' },
    },
    commute: {
      heading: 'Commute',
      paragraphs: [
        'The Long Island Rail Road station is Glen Head, on the Oyster Bay Branch. Trains on that branch connect through Jamaica for Penn Station and Grand Central Madison. Glen Head is a local stop on the branch, between Greenvale and Sea Cliff.',
        'Some commuters drive west to a Port Washington Branch station for the electric service on that line. Whether that saves time depends on the schedule that day and on where the house is. Station parking at Glen Head is governed locally. By car, the hamlet is near Glen Cove Road and the parkways to the south.',
      ],
    },
    selling: { heading: 'Selling in Glen Head', paragraphs: selling('Glen Head') },
    faq: [
      { q: 'Which school district serves Glen Head?', a: 'The North Shore Central School District. Confirm the assignment for the specific property, especially near the Glen Cove line. The district’s site is northshoreschools.org.' },
      { q: 'Which LIRR station and branch serve Glen Head?', a: 'Glen Head station, on the Oyster Bay Branch of the Long Island Rail Road, between Greenvale and Sea Cliff.' },
      worth('Glen Head'),
      prep('Glen Head'),
      both('Glen Head'),
      feasibility('Glen Head'),
    ],
    nearby: [
      { slug: 'glenwood-landing', anchor: 'Glenwood Landing on Hempstead Harbor' },
      { slug: 'roslyn', anchor: 'Roslyn villages and Roslyn station' },
      { slug: 'port-washington', anchor: 'Homes for sale in Port Washington' },
    ],
  },
  'glenwood-landing': {
    neighborhoods: {
      heading: 'Neighborhoods and villages',
      paragraphs: [
        'Glenwood Landing is a hamlet on Hempstead Harbor, between the Village of Sea Cliff and the City of Glen Cove. It is not an incorporated village. Depending on the street, the town government is the Town of North Hempstead or the Town of Oyster Bay. That split is one more reason to read the deed and the tax bill rather than the hamlet name alone.',
        'The place is residential and smaller than the villages to the west. Houses include capes and ranches, and some properties are near the harbor. Sea Cliff, immediately south, is the incorporated village with the walkable downtown. Glen Cove, immediately north, is a city with its own downtown and its own school district. Glenwood Landing is the ground between them.',
        'People looking here are often comparing it with Glen Head, which shares the school district and the Oyster Bay Branch, and with Sea Cliff, which shares the harbor. This page is the overview. There is no separate Glenwood Landing buyer’s guide on this site.',
      ],
    },
    schools: {
      heading: 'Schools',
      paragraphs: [
        'Glenwood Landing is served by the North Shore Central School District, the same district as Glen Head and Sea Cliff. Glen Cove has a separate city school district. A house close to the city line needs the district checked for that parcel. The hamlet name is not the assignment.',
        'This page does not rate the district. What the district says about its own schools is on the district website.',
      ],
      link: { href: 'https://www.northshoreschools.org', label: 'North Shore Central School District' },
    },
    commute: {
      heading: 'Commute',
      paragraphs: [
        'There is no Long Island Rail Road station named Glenwood Landing. The nearby stations are Glen Head and Sea Cliff, both on the Oyster Bay Branch. Sea Cliff station is the closer stop for the south end of the hamlet. Glen Head station is the stop to the east.',
        'Oyster Bay Branch trains connect through Jamaica for Penn Station and Grand Central Madison. Parking at those stations is a local permit question. By car, the hamlet is a short drive from Glen Cove Road and from the parkways, and Hempstead Harbor is the water to the west.',
      ],
    },
    selling: { heading: 'Selling in Glenwood Landing', paragraphs: selling('Glenwood Landing') },
    faq: [
      { q: 'Which school district serves Glenwood Landing?', a: 'The North Shore Central School District. Glen Cove’s city district is separate, so confirm the parcel if the house is near that line. The North Shore district’s site is northshoreschools.org.' },
      { q: 'Which LIRR station and branch serve Glenwood Landing?', a: 'There is no Glenwood Landing station. Glen Head and Sea Cliff stations, both on the Oyster Bay Branch, are the nearby stops.' },
      worth('Glenwood Landing'),
      prep('Glenwood Landing'),
      both('Glenwood Landing'),
      feasibility('Glenwood Landing'),
    ],
    nearby: [
      { slug: 'glen-head', anchor: 'Glen Head homes and Glen Head station' },
      { slug: 'roslyn', anchor: 'Roslyn real estate and Roslyn Harbor' },
      { slug: 'port-washington', anchor: 'Homes for sale in Port Washington' },
    ],
  },
};
