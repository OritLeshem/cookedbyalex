import { BRAND } from './brand';

/** Site copy lives here so it can be rewritten without touching components. */

/**
 * The weekly service is the business. It gets its own shape on the page —
 * everything else is listed under ALSO_AVAILABLE.
 */
export const WEEKLY = {
  slug: 'meal-prep',
  image: '/gallery/week-of-dinners.jpg',
  imageAlt: 'Five dishes cooked for the week on a butcher block in a home kitchen — roasted cauliflower with chickpeas, mashed potato, a courgette and aubergine bake, a pasta bake, and cut watermelon and pineapple',
  title: 'A week of dinners, cooked at yours',
  lede: 'What Alex does most.',
  body: 'Alex plans the week with you, does the shopping, and cooks it all in your own kitchen in one afternoon — then leaves it portioned and labelled in your fridge. Every evening for the rest of the week, dinner is already made.',
  includes: [
    {
      title: 'A conversation first',
      body: 'Before anything is cooked, Alex asks how you really eat. Who is home which nights, what disappears first, what gets pushed around the plate, and everything nobody can have.',
    },
    {
      title: 'All of the shopping',
      body: 'Alex plans the week and buys every ingredient herself. Nothing on your list, nothing to carry, no forgotten thing at eight in the evening.',
    },
    {
      title: 'Cooked in your kitchen',
      body: 'One afternoon, start to finish, in your own kitchen — every dish cooked where you are going to eat it.',
    },
    {
      title: 'Portioned, labelled, ready',
      body: 'Every container labelled and dated, reheating notes on each lid, and the counters wiped down before she leaves.',
    },
  ],
  points: ['Three or five dinners', 'Weekly or biweekly', 'Shopping, cooking & clean-up included'],
};

/** Special diets are a service in their own right, shown as its own band. */
export const DIET_NOTE = {
  title: 'Cooked the way you eat',
  body: "Whether you are an athlete counting protein to the gram, or a family where one of you is gluten-free and another went vegan in the spring — Alex cooks to it. All of it, in the same week, and every plate is a proper dinner rather than a compromise.",
};

/** Diets Alex regularly cooks for. Shown as a row on the services page. */
export const DIETS = [
  'Protein-first',
  'Macro-counted',
  'Weighed portions',
  'Vegan',
  'Vegetarian',
  'Gluten-free',
  'Dairy-free',
  'Nut-free',
  'Lower-carb',
  'Allergy-safe',
];

/** Still offered, fitted around the weekly cooking. Deliberately secondary. */
export const ALSO_AVAILABLE = [
  {
    slug: 'private-dinners',
    image: '/services/private-dinners.jpg',
    imageAlt: 'A bowl of noodle soup with prawns, greens and fresh herbs',
    title: 'Private Dinners',
    body: 'Alex plans the menu with you, shops that morning, cooks in your kitchen and serves each course — so you stay at the table with your guests.',
    points: ['Three to five courses', 'From 4 guests'],
  },
  {
    slug: 'lessons',
    image: '/services/cooking-lessons.jpg',
    imageAlt:
      'Alex slicing spring onions at a kitchen island while two people chop alongside her, with rice noodles, herbs, lime and carrots laid out ready',
    title: 'Cooking Lessons',
    body: 'A hands-on evening in your own kitchen — one person, a couple, or a group around the island. Alex cooks alongside you, shows you the knife work and the timing, and everyone sits down to what they made.',
    points: ['From 1 to 10 people', 'Birthdays, showers & bachelorettes'],
  },
  {
    slug: 'events',
    image: '/services/events.jpg',
    imageAlt: 'A sharing platter of grilled skewers, spring rolls, noodles and herbs',
    title: 'Events & Catering',
    body: 'Grazing tables and passed bites for showers, birthdays and the occasions that come up. A limited number each season, fitted around the weekly cooking.',
    points: ['From 12 guests', 'Limited availability'],
  },
];

export const PROCESS = [
  {
    step: '01',
    title: 'Tell her how you eat',
    body: 'How many of you, what you love, what nobody will touch, and anything the kitchen can’t have in it.',
  },
  {
    step: '02',
    title: 'Agree the week and the price',
    body: 'Alex sends a shortlist for the week and a clear price. You swap things out until it looks like food you want.',
  },
  {
    step: '03',
    title: 'She shops and cooks',
    body: 'One afternoon in your kitchen. Alex arrives with everything, cooks, portions and labels, and leaves the counters clean.',
  },
  {
    step: '04',
    title: 'You open the fridge',
    body: 'Dinner is already made, every night, for the rest of the week. No planning, no shopping, no five o’clock panic.',
  },
];

export const ABOUT = {
  heading: 'Hello — I’m Alex.',
  paragraphs: [
    'I cook for people in their own homes. Not in a banquet hall, not out of a van — in your kitchen, with your music on, while the people you invited get to stay at the table.',
    'Cooking for others is the part of this job I have never gotten tired of: the quiet before service, the first course going out, the moment a room settles. I cook seasonally because food simply tastes better that way, and I build every menu around the people eating it — the allergies, the picky eater, the one who only wants the potatoes.',
    `${BRAND.name} is my own kitchen, finally. If you are planning something — a dinner for six, a week of meals, a party you'd rather enjoy than run — I'd love to hear about it.`,
  ],
  signature: 'Alex',
};

export const FAQS = [
  {
    q: 'How does the weekly cooking actually work?',
    a: 'Alex comes to your kitchen for an afternoon, usually the same day each week. She shops beforehand, cooks everything there, portions it into containers, labels each one and writes reheating notes. You come home to a full fridge and a clean kitchen.',
  },
  {
    q: 'What does it cost?',
    a: 'Weekly cooking is priced for you — it depends on how many of you there are and how many meals you want, so Alex quotes it after a quick conversation. Dinners and events list a starting price per guest. Every quote is confirmed in writing before anything is booked.',
  },
  {
    q: 'How long does the food keep?',
    a: 'Dinners are cooked to be eaten across the week, and Alex orders them so the most delicate dishes come first and the braises and bakes come later. Anything that will not hold is frozen flat and labelled instead.',
  },
  {
    q: 'Do I need to supply containers?',
    a: 'You can use your own if you would rather — most people do, and it keeps the cost down. If you would like Alex to bring them, just say so when you book.',
  },
  {
    q: 'What do you bring, and what do I need to have?',
    a: 'Alex shops for every ingredient and brings her own knives. She cooks with the pots and pans in your kitchen, so all she needs from you is a working stove, an oven, some counter space and the use of your cookware.',
  },
  {
    q: 'What about allergies and the way I eat?',
    a: 'This is a large part of the job. Alex cooks vegan, vegetarian, gluten-free, dairy-free and nut-free weeks, and builds protein-first, macro-counted or lower-carb menus for anyone training seriously — often several different plans in the same week. Tell her everything when you first get in touch, including the child who eats only beige food.',
  },
  {
    q: 'Do you still do dinners and events?',
    a: 'Yes. Private dinners and the occasional event are still very much on offer — Alex simply takes a limited number of them now, fitted around the weekly cooking. Ask early for a date that matters.',
  },
  {
    q: 'Do you teach?',
    a: 'Yes. Alex runs hands-on lessons in your own kitchen, for one person, a couple, or a group of up to ten. You cook alongside her and then sit down and eat what you made. They are booked most often for birthdays, showers and bachelorette parties.',
  },
  {
    q: 'How far ahead should I book?',
    a: 'For weekly cooking, a week or two is usually enough to find a regular afternoon that works. For a dinner, two to three weeks; for a larger event, four to six.',
  },
  {
    q: 'Where do you travel?',
    a: `Alex cooks across ${BRAND.serviceArea}, with no travel charge. Further afield is usually possible — ask and she'll tell you honestly.`,
  },
];
