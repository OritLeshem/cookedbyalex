import { BRAND } from './brand';
import { FAQS, WEEKLY } from './content';
import { MENUS, FEATURED_MENUS } from './data';

/**
 * The site's own address. Registered 2 December 2026.
 *
 * Canonical URLs, the sitemap, robots.txt, llms.txt, the social preview image
 * and the structured data are all built from this one line. Change it here and
 * nowhere else; `npm run build` rewrites the rest.
 */
export const SITE_URL = 'https://cookedbyalex.com';

/** Social preview. 1200×630 is what Facebook, LinkedIn and iMessage expect. */
export const OG_IMAGE = `${SITE_URL}/brand/business-card.jpg`;

export interface PageSeo {
  title: string;
  description: string;
  path: string;
}

/**
 * Titles lead with what someone types into Google — "private chef London
 * Ontario", "meal prep London Ontario" — and end with the brand. Kept near
 * 60 characters so Google does not truncate them. Descriptions sit at
 * 150–160 and say the thing that earns the click, not a list of keywords.
 */
export const PAGE_SEO: Record<string, PageSeo> = {
  home: {
    title: 'Private Chef & Weekly Meal Prep in London, Ontario',
    description:
      'Alex cooks a week of dinners in your own kitchen — shopping, cooking and clean-up included, portioned and labelled for your fridge. London, Ontario and area.',
    path: '/',
  },
  services: {
    title: 'Weekly Meal Prep & Private Chef Services | London, Ontario',
    description:
      'A week of dinners cooked in your kitchen, every week or every second week. Vegan, gluten-free, protein-first and macro-counted plans. Private dinners and events too.',
    path: '/services',
  },
  menus: {
    title: 'Weekly Meal Prep Plans & Menus | London, Ontario',
    description:
      'Three dinners a week or five, plus lunches and sauces. Seasonal private dinner menus, grazing tables and brunch. Priced for you, quoted after a conversation.',
    path: '/menus',
  },
  gallery: {
    title: 'What a Week of Home-Cooked Meals Looks Like',
    description:
      'Dinners cooked in a London, Ontario kitchen: portioned into containers, labelled and dated, stacked ready for the week ahead.',
    path: '/gallery',
  },
  about: {
    title: 'About Alex — Private Chef in London, Ontario',
    description:
      'Alex cooks for people in their own homes across London, Ontario and the surrounding area. Meet the chef behind Cooked by Alex.',
    path: '/about',
  },
  contact: {
    title: 'Contact Alex — Private Chef in London, Ontario',
    description:
      'Call, email or message Alex on Instagram to arrange weekly cooking, a private dinner or an event in London, Ontario and the surrounding area.',
    path: '/contact',
  },
  legal: {
    title: 'Privacy & Terms',
    description:
      'This website collects nothing about you. Our privacy policy, terms of use and accessibility statement, in one place.',
    path: '/privacy',
  },
  notFound: {
    title: 'Page Not Found',
    description: 'That page has been cleared away. The plans and menus are still here.',
    path: '/404',
  },
};

/**
 * Search engines cut a description around 160 characters. Cutting it here, on
 * a word, means the snippet ends as a phrase rather than mid-syllable.
 */
function clamp(text: string, max = 158): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]$/, '')}…`;
}

export function menuSeo(slug: string): PageSeo | null {
  const menu = MENUS.find((m) => m.slug === slug);
  if (!menu) return null;
  const kind = menu.kind === 'Meal prep' ? 'Weekly Meal Prep' : menu.kind;
  return {
    title: `${menu.title} — ${kind} Menu`,
    description: clamp(menu.blurb),
    path: `/menus/${menu.slug}`,
  };
}

/* ------------------------------------------------------------------ */
/* Structured data                                                     */
/* ------------------------------------------------------------------ */

/**
 * schema.org/Caterer is the closest published type for a private chef, and it
 * inherits LocalBusiness — which is what earns a map listing and the business
 * panel in Google.
 */
export function businessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Caterer',
    '@id': `${SITE_URL}/#business`,
    name: BRAND.name,
    description:
      'Private chef cooking a week of dinners in your own kitchen, plus private dinners and events, in London, Ontario and the surrounding area.',
    url: SITE_URL,
    image: OG_IMAGE,
    logo: `${SITE_URL}/brand/mark.svg`,
    email: BRAND.email,
    telephone: `+${BRAND.phoneHref.replace(/\D/g, '')}`,
    priceRange: '$',
    currenciesAccepted: 'CAD',
    sameAs: [BRAND.instagramUrl],
    /**
     * The chef, named. An assistant asked "who is Alex of Cooked by Alex" then
     * has something to resolve the name against instead of guessing.
     */
    founder: {
      '@type': 'Person',
      name: 'Alex',
      jobTitle: 'Private chef',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'London',
      addressRegion: 'ON',
      addressCountry: 'CA',
    },
    /**
     * Twice over, on purpose: the named city is what a language model reads
     * when someone asks for a private chef in London, Ontario, and the circle
     * is what a map listing uses.
     */
    areaServed: [
      {
        '@type': 'City',
        name: 'London',
        containedInPlace: { '@type': 'AdministrativeArea', name: 'Ontario, Canada' },
      },
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          // London, Ontario
          latitude: 42.9849,
          longitude: -81.2453,
        },
        geoRadius: '50000',
        description: BRAND.serviceArea,
      },
    ],
    knowsAbout: [
      'Weekly meal prep',
      'Private chef dinners',
      'Vegan cooking',
      'Gluten-free cooking',
      'Macro-counted meal plans',
      'Allergy-aware cooking',
      'Hands-on cooking lessons',
    ],
    makesOffer: MENUS.map((menu) => ({
      '@type': 'Offer',
      name: menu.title,
      description: menu.blurb,
      url: `${SITE_URL}/menus/${menu.slug}`,
      ...(menu.priceFrom
        ? {
            priceSpecification: {
              '@type': 'PriceSpecification',
              price: menu.priceFrom,
              priceCurrency: 'CAD',
              valueAddedTaxIncluded: false,
              description: `From $${menu.priceFrom} ${menu.priceUnit}`,
            },
          }
        : {}),
    })),
  };
}

/** Ties the pages together as one site, published by the business above. */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND.name,
    inLanguage: 'en-CA',
    publisher: { '@id': `${SITE_URL}/#business` },
  };
}

/**
 * The weekly cooking, as a thing with a type rather than a paragraph.
 *
 * This is the node that answers "who cooks a week of meals in your own kitchen
 * in London, Ontario" — it says what the service is, who provides it, where,
 * and that the price comes after a conversation.
 */
export function weeklyServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services#weekly`,
    name: 'Weekly meal prep, cooked in your own kitchen',
    serviceType: 'Weekly meal prep',
    description: WEEKLY.body,
    provider: { '@id': `${SITE_URL}/#business` },
    areaServed: {
      '@type': 'City',
      name: 'London',
      containedInPlace: { '@type': 'AdministrativeArea', name: 'Ontario, Canada' },
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'CAD',
      url: `${SITE_URL}/contact`,
      description:
        'Priced per household after a conversation, and confirmed in writing before anything is booked.',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Weekly plans',
      itemListElement: FEATURED_MENUS.map((menu) => ({
        '@type': 'Offer',
        name: menu.title,
        description: menu.blurb,
        url: `${SITE_URL}/menus/${menu.slug}`,
      })),
    },
  };
}

/** Earns the expandable question list in Google's results. */
export function faqJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((step, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: step.name,
      item: `${SITE_URL}${step.path}`,
    })),
  };
}

