/**
 * Site-wide constants and build-time configuration.
 * Update contact details here once the RWA confirms them.
 */
export const SITE = {
  name: 'DDA RWA LIG Narela',
  nameHi: 'डीडीए आरडब्ल्यूए एलआईजी नरेला',
  shortName: 'DDA RWA LIG Narela',
  legalName:
    "Residents' Welfare Association, DDA LIG Flats, Pocket-4, Sector G7/G8, Narela",
  tagline: 'Official community website',
  taglineHi: 'आधिकारिक सामुदायिक वेबसाइट',
  description:
    "Official community website of the Residents' Welfare Association (RWA), DDA LIG Flats, Pocket-4, Sector G7/G8, Narela, Delhi 110040 — notices, meeting minutes, emergency contacts and resident information.",
  descriptionHi:
    'निवासी कल्याण समिति (आरडब्ल्यूए), डीडीए एलआईजी फ्लैट्स, पॉकेट-4, सेक्टर जी7/जी8, नरेला, दिल्ली 110040 की आधिकारिक वेबसाइट — सूचनाएँ, बैठकों के विवरण, आपातकालीन नंबर और निवासियों के लिए जानकारी।',
  address: {
    line1: 'RWA Office, Pocket-4, DDA LIG Flats',
    line2: 'Sector G7/G8, Narela',
    line3: 'Delhi – 110040, India',
  },
  locationShort: 'Pocket-4, Sector G7/G8, Narela, Delhi 110040',
  // These stay null until the RWA confirms official contact details.
  email: null as string | null,
  phone: null as string | null,
  officeHours: null as string | null,
  map: {
    // Approximate area view; replace with an exact pinned location when confirmed.
    embed:
      'https://www.openstreetmap.org/export/embed.html?bbox=77.0680%2C28.8330%2C77.1160%2C28.8720&layer=mapnik&marker=28.8525%2C77.0920',
    link: 'https://www.openstreetmap.org/?mlat=28.8525&mlon=77.0920#map=14/28.8525/77.0920',
  },
} as const;

/** Latest review date for public helplines. Update after verification. */
export const HELPLINES_REVIEWED = 'December 2026';

/**
 * Preview builds are intentionally hidden from search engines.
 * Set SITE_LIVE=true only after RWA sign-off and content verification.
 */
export const isLive = process.env.SITE_LIVE === 'true';

export const formEndpoint = (import.meta.env.PUBLIC_FORM_ENDPOINT ?? '').trim();
export const goatcounter = (import.meta.env.PUBLIC_GOATCOUNTER ?? '').trim();
