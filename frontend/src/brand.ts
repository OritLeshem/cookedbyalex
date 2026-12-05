/**
 * Single source of truth for everything on the business card.
 * Change it here and it changes everywhere on the site.
 */
export const BRAND = {
  name: 'Cooked by Alex',
  /**
   * The card says 'Private Chef & Catering'. The site says this instead:
   * catering is the part of the business Alex is stepping back from, and
   * the city is what people and search engines both want in line two.
   */
  tagline: 'Private Chef · London, Ontario',
  /**
   * Forwarded by Cloudflare Email Routing into cookedbyalex93@gmail.com.
   * Mail to this address reaches Alex; her replies come from the Gmail.
   */
  email: 'info@cookedbyalex.com',
  phoneDisplay: '519 282 4739',
  phoneHref: '+15192824739',
  instagramHandle: '@cooked_by_alex_93',
  instagramUrl: 'https://instagram.com/cooked_by_alex_93',
  /** Full list — used where there is room to spell it out. */
  serviceArea: 'London, Ontario and the surrounding area',
  /** Short form for headings and captions. */
  serviceAreaShort: 'London, Ontario & area',
  promise:
    'Once a week, Alex cooks in your kitchen and fills your fridge with dinners worth coming home to.',
} as const;

export const PALETTE = {
  parchment: '#F7F3EA',
  parchmentDeep: '#EFE8DA',
  paper: '#FCFAF5',
  ink: '#15130F',
  inkSoft: '#403A31',
  /** Secondary text. Dark enough for WCAG AA (4.5:1) on every background here. */
  muted: '#70685B',
  /** Decorative hairlines only — never the sole carrier of meaning. */
  rule: '#C9BFAC',
  ruleSoft: '#DED5C4',
  /** Form field borders: a real UI boundary, so WCAG 1.4.11 wants 3:1. */
  field: '#998F7C',
} as const;
