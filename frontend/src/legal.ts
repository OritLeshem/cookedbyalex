import { BRAND } from './brand';

/**
 * Legal content for a sole-proprietor service business in Ontario.
 *
 * This is a STATIC site. It has no database, no forms and no accounts, and it
 * collects nothing about the people who visit it. That removes most of what
 * PIPEDA would otherwise require: there is no personal information held, so
 * there is no consent to record, no retention schedule, no breach duty and no
 * question of where data is stored.
 *
 * What still applies:
 *   • PIPEDA — to what Alex does with your details once you email, call or
 *     message her. That is covered here in plain terms.
 *   • CASL — any commercial email Alex sends must identify her, carry a
 *     mailing address and offer a way to opt out.
 *   • AODA — a business this size need not meet WCAG on its website, but must
 *     provide accessible formats on request. The site targets WCAG 2.1 AA.
 *   • Ontario's Consumer Protection Act — the internet-agreement rules apply
 *     to contracts formed online. Nothing is sold or agreed here.
 *
 * ⚠ ITEMS MARKED "CONFIRM" NEED ALEX'S ANSWER. This is a conventional
 * starting point, not legal advice.
 */

/** Things only Alex can answer. They appear verbatim on the page. */
export const LEGAL_FACTS = {
  /** CONFIRM: the registered business name, if different from the trade name. */
  legalName: BRAND.name,
  /** CONFIRM: a mailing address. CASL requires one in commercial email. */
  mailingAddress: 'London, Ontario, Canada',
  effectiveDate: '30 November 2026',
};

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export const PRIVACY: { intro: string; sections: LegalSection[] } = {
  intro: `This website collects nothing about you. There is no contact form, no account to create, no analytics, no advertising pixel and no tracking cookie. You can read every page of it without leaving a trace with us. This policy covers the only privacy question left: what ${LEGAL_FACTS.legalName} does with your details once you choose to get in touch.`,
  sections: [
    {
      heading: 'What this website collects',
      paragraphs: [
        'Nothing. The site is a set of fixed pages. It has no database, stores nothing in your browser, and sends nothing about your visit to anybody.',
        'The only outside services it uses are Google Fonts, to load the typefaces, and the company hosting the pages. Neither is used to build a profile of you.',
      ],
    },
    {
      heading: 'When you contact Alex',
      paragraphs: [
        `If you phone, text, email or message ${BRAND.instagramHandle}, Alex receives whatever you choose to tell her. She uses it to reply to you and to plan and quote the cooking you have asked about, and for nothing else.`,
        'Allergy and dietary information is health information. It is used for one purpose: so that the food Alex cooks does not harm you.',
        'Messages sent through Instagram also pass through Instagram, and are subject to its own privacy policy as well as this one.',
      ],
    },
    {
      heading: 'Who else sees it',
      paragraphs: [
        'Nobody. Your details are not sold, rented, shared with other businesses or used to add you to any mailing list. The only exception is where the law requires disclosure, such as a court order.',
      ],
    },
    {
      heading: 'How long Alex keeps it',
      paragraphs: [
        'Alex keeps your messages for as long as she is cooking for you, and for a reasonable time afterwards in case you come back. Enquiries that do not lead to a booking are deleted once the conversation has clearly ended.',
        `You can ask her to delete what she holds at any time, by emailing ${BRAND.email}.`,
      ],
    },
    {
      heading: 'Email from Alex',
      paragraphs: [
        "Alex replies to enquiries. She does not run a newsletter and will not add you to one. If she ever sends commercial email, it will identify her, give her contact details and mailing address, and include a way to tell her to stop, as Canada's anti-spam legislation requires.",
      ],
    },
    {
      heading: 'Seeing, correcting or deleting your information',
      paragraphs: [
        `Email ${BRAND.email} or call ${BRAND.phoneDisplay} to ask what Alex holds about you, to correct it, or to have it deleted. She will answer within 30 days, free of charge, as PIPEDA requires.`,
        'If you are not satisfied with her answer, you may complain to the Office of the Privacy Commissioner of Canada at priv.gc.ca or 1-800-282-1376.',
      ],
    },
    {
      heading: 'Who is responsible',
      paragraphs: [
        `${LEGAL_FACTS.legalName} is accountable for personal information you provide. Reach her at ${BRAND.email} or ${BRAND.phoneDisplay}. Mailing address: ${LEGAL_FACTS.mailingAddress}.`,
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        `This policy takes effect on ${LEGAL_FACTS.effectiveDate}. If the site ever starts collecting anything — a form, analytics, or anything else — this page will be updated before that happens.`,
      ],
    },
  ],
};

export const TERMS: { intro: string; sections: LegalSection[] } = {
  intro: `These terms apply to this website. They are deliberately short, because nothing is sold or paid for here — the site exists so you can see what ${BRAND.name} does and ask about it.`,
  sections: [
    {
      heading: 'Nothing is sold on this website',
      paragraphs: [
        'This site shows what Alex does and how to reach her. It takes no payment, forms no contract and books no dates. Getting in touch starts a conversation and obliges neither of us to anything.',
        'A booking exists only once Alex has confirmed it with you in writing, together with the agreed price.',
      ],
    },
    {
      heading: 'Prices and menus',
      paragraphs: [
        'Menus shown here are examples of how Alex cooks, and are adjusted for every booking. Any price shown is a starting point and not a quote. Your quote depends on the number of people, the menu and the cost of ingredients, and is confirmed in writing before a booking is held.',
        'Weekly cooking is priced for you rather than per guest, and is quoted after a conversation.',
      ],
    },
    {
      heading: 'Allergies and food safety',
      paragraphs: [
        'Tell Alex about every allergy, intolerance and dietary requirement before she cooks for you. She cooks in your kitchen, using your cookware, and cannot guarantee an environment free of an allergen that is already present in your home.',
        'If an allergy is severe, say so explicitly and in writing, so that it is recorded and planned around.',
      ],
    },
    {
      heading: 'Cancelling',
      paragraphs: [
        'Cancellation terms are agreed with Alex when a booking is confirmed, and are set out in the written confirmation. Nothing on this website creates a cancellation obligation on its own.',
      ],
    },
    {
      heading: 'Accuracy of this site',
      paragraphs: [
        'We keep this site accurate and current, but it is offered for information. It does not form part of any agreement between us.',
      ],
    },
    {
      heading: 'Governing law',
      paragraphs: [
        'These terms are governed by the laws of the Province of Ontario and the laws of Canada that apply there.',
      ],
    },
  ],
};

/**
 * Deliberately short. A business this size is not required to meet WCAG on its
 * website — what it must do is take feedback and provide information in
 * another format on request. That is what this says, and nothing more.
 */
export const ACCESSIBILITY: { intro: string; sections: LegalSection[] } = {
  intro: `${BRAND.name} wants everyone to be able to read this site and book cooking. It is built to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA.`,
  sections: [
    {
      heading: 'If something gets in your way',
      paragraphs: [
        `Email ${BRAND.email} or call ${BRAND.phoneDisplay}. Tell us the page and what happened, and we will fix it and reply to you.`,
        'If you would like anything here — a menu, a price, this page — in a format that works better for you, just ask. There is no charge for it.',
      ],
    },
  ],
};

