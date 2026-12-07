// Monthly note for /market-update. To publish the next one, replace `issue`,
// `winter`, and `snapshot` together. Leave the page shape alone.
//
// Every entry in snapshot.stats must be a figure you fetched, with sourceUrl
// and checked. If you cannot source a number, leave stats as [] and keep
// snapshot.qualitative. Do not put a placeholder in value.
//
// Checked December 7, 2026.

export const marketUpdate = {
  path: '/market-update',
  issue: 'December 2026',
  title: 'North Shore Market Update | Nicholas Liappas | Compass',
  metaDescription: 'A December note from Nicholas Liappas: things to do this winter on the North Shore, and a short Nassau County market snapshot from OneKey MLS. Built Different, Sold Better.',
  tagline: 'Built Different, Sold Better.',
  dek: 'Three North Shore holiday outings worth a weekend, plus where Nassau prices landed: the median single-family sale hit $871,000 in October, up 4.9% from a year ago.',
  winter: {
    heading: 'Things to do this winter on the North Shore',
    checked: 'December 7, 2026',
    intro: 'Three dates that were on the organizers’ own pages that day. Hours change, so the link is the source. The first weekend of Christmas at Westbury House (December 5–6) had already passed.',
    items: [
      {
        place: 'Planting Fields',
        where: 'Oyster Bay',
        when: 'December 9–30, 2026',
        detail: 'Holiday House Tours of the Main House. Self-guided tours run 10am to 4pm, with December 9 ending at 1pm. The park is at 1395 Planting Fields Road.',
        href: 'https://plantingfields.org/happenings/holiday-house-tours-2026/',
        source: 'Planting Fields Foundation',
      },
      {
        place: 'Nassau County Museum of Art',
        where: 'Roslyn Harbor',
        when: 'December 12–13',
        detail: 'Holiday Fine Craft Fair with the Long Island Craft Guild, 10am to 4pm, in the Manes Art Education Center at One Museum Drive. The museum lists free admission.',
        href: 'https://nassaumuseum.org/programs-and-events-category/programs-and-events/',
        source: 'Nassau County Museum of Art',
      },
      {
        place: 'Old Westbury Gardens',
        where: 'Old Westbury',
        when: 'December 12–13 and December 19–20',
        detail: 'Christmas at Westbury House, 10am to 5pm, at 71 Old Westbury Road. On the final weekend, last admission for non-members is 3pm.',
        href: 'https://www.oldwestburygardens.org/christmas-at-westbury-house/',
        source: 'Old Westbury Gardens',
      },
    ],
    outside: 'If you want to be outside without a ticket, the Port Washington harbor and the Sea Cliff shore are both walkable in winter. Dress for wind off the water.',
  },
  snapshot: {
    heading: 'Market snapshot',
    asOf: 'October 2026 closings',
    checked: 'December 7, 2026',
    intro: 'This is Nassau County as a whole. It is not a median for Manhasset, Port Washington, Roslyn, Sands Point, East Hills, Glen Head or Sea Cliff, and it is not a value for any one house.',
    stats: [
      {
        label: 'Nassau County single-family median sale price',
        value: '$871,000',
        detail: 'October 2026. Up 4.9% from $830,000 in October 2025.',
      },
    ],
    sources: [
      {
        name: 'OneKey MLS, Market Statistics',
        detail: 'October 2026 year-over-year single-family median sales prices.',
        href: 'https://corporate.onekeymls.com/market-statistics',
      },
      {
        name: 'OneKey MLS, “October Market Brings More Options for Buyers”',
        detail: 'November 24, 2026. States the same Nassau single-family median, $871,000, up 4.9% year over year.',
        href: 'https://corporate.onekeymls.com/news/wt4i5sx0fl8xc401lfh9qg2o62h9pk',
      },
    ],
    qualitative: 'In that November 24 note, OneKey described October across its whole region as slower sales than a year earlier, with prices still higher and more homes listed, heading into the holidays. That is not a North Shore price, and it is not a forecast.',
  },
  valuation: {
    heading: 'A number for your house',
    text: 'A county median will not tell you what to list for. A comparative market analysis uses recent sales around your address. It is free, and there is no obligation.',
    href: '/home-valuation',
    label: 'Request a home valuation',
  },
};
