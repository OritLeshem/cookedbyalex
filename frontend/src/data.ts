/**
 * All of the site's content, as plain data.
 *
 * There is no database and no server: this file is the content. To change a
 * menu, a price or a photo caption, edit it here and redeploy.
 */

export interface MenuCourse {
  course: string;
  name: string;
  description: string;
}

export type MenuKind = 'Meal prep' | 'Private dinner' | 'Event' | 'Brunch';

export interface Menu {
  slug: string;
  title: string;
  season: 'Spring' | 'Summer' | 'Autumn' | 'Winter' | 'Year-round';
  kind: MenuKind;
  blurb: string;
  imageUrl: string;
  imageAlt: string;
  /** A starting price, or null when it is always quoted individually. */
  priceFrom: number | null;
  priceUnit: 'per guest' | 'per week' | 'per batch';
  minGuests: number;
  dietary: string[];
  featured: boolean;
  order: number;
  courses: MenuCourse[];
}

export interface GalleryItem {
  title: string;
  caption: string;
  imageUrl: string;
  tag: string;
}

export const MENUS: Menu[] = [
  {
    slug: 'the-week-ahead',
    title: 'The Week Ahead',
    season: 'Year-round',
    kind: 'Meal prep',
    blurb: 'The heart of what Alex does. One afternoon in your kitchen turns into five dinners in your fridge — portioned for you, labelled, with reheating notes on every lid.',
    imageUrl: '/menus/week-ahead.jpg',
    imageAlt: 'A week of dinners in glass containers on a wooden counter — chicken skewers, vegetable fried rice, herbed potatoes, asparagus with tomatoes, beef with green beans and a cucumber salad',
    priceFrom: null,
    priceUnit: 'per week',
    minGuests: 1,
    dietary: [
      'Built around you',
      'Allergy-aware',
      'Weekly or biweekly',
    ],
    featured: true,
    order: 1,
    courses: [
      {
        course: 'Dinner one',
        name: 'A noodle soup',
        description: 'Broth packed separately, so it reheats bright instead of stewed.',
      },
      {
        course: 'Dinner two',
        name: 'Something grilled, with noodles and herbs',
        description: 'Dressing on the side. Two minutes to put together.',
      },
      {
        course: 'Dinner three',
        name: 'A stir-fry with rice',
        description: 'The one everyone eats without negotiation.',
      },
      {
        course: 'Dinner four',
        name: 'A braise',
        description: 'Made to be better on day two than it was on day one.',
      },
      {
        course: 'Dinner five',
        name: 'Your standing request',
        description: 'Whatever your house asks for every single week.',
      },
    ],
  },
  {
    slug: 'the-full-fridge',
    title: 'The Full Fridge',
    season: 'Year-round',
    kind: 'Meal prep',
    blurb: 'Five dinners plus the lunches, breakfasts and sauces that stop you buying something sad at eleven in the morning.',
    imageUrl: '/menus/full-fridge.jpg',
    imageAlt: 'Containers of shrimp vermicelli noodles, beef with peppers and onion, roast potato wedges, garlic greens with bean sprouts and fresh tomato salsa',
    priceFrom: null,
    priceUnit: 'per week',
    minGuests: 1,
    dietary: [
      'Built around you',
      'Allergy-aware',
      'Weekly or biweekly',
    ],
    featured: true,
    order: 2,
    courses: [
      {
        course: 'Dinners',
        name: 'Five, your portion sizes',
        description: 'Chosen together at the start of the week.',
      },
      {
        course: 'Midday',
        name: 'Two lunches or breakfasts',
        description: 'Grain bowls, soups, baked eggs, overnight oats.',
      },
      {
        course: 'Alongside',
        name: 'A sauce and a pickle',
        description: 'The two things that make leftovers taste new.',
      },
      {
        course: 'Base',
        name: 'Rice or bread, done properly',
        description: 'So the rest of the week has something to sit on.',
      },
    ],
  },
  {
    slug: 'the-half-week',
    title: 'The Half Week',
    season: 'Year-round',
    kind: 'Meal prep',
    blurb: 'Three dinners instead of five. The easiest way to try it, and enough to cover the nights that reliably fall apart.',
    imageUrl: '/menus/half-week.jpg',
    imageAlt: 'Four containers on a wooden counter — herbed chicken, steamed broccoli, chickpeas with kale, and a chopped apple, cucumber and tomato salad',
    priceFrom: null,
    priceUnit: 'per week',
    minGuests: 1,
    dietary: [
      'Built around you',
      'Allergy-aware',
      'No commitment',
    ],
    featured: true,
    order: 3,
    courses: [
      {
        course: 'Dinner one',
        name: 'The weeknight one',
        description: 'On the table in the time it takes to set it.',
      },
      {
        course: 'Dinner two',
        name: 'The one that stretches',
        description: 'Enough for seconds, or tomorrow’s lunch.',
      },
      {
        course: 'Dinner three',
        name: 'The one you look forward to',
        description: 'Saved for the night you need it most.',
      },
    ],
  },
  {
    slug: 'freezer-stock',
    title: 'Freezer Stock',
    season: 'Year-round',
    kind: 'Meal prep',
    blurb: 'A one-off batch for a new baby, a surgery, a move or simply a hard month. Frozen flat, labelled and dated, with notes on how to bring each one back.',
    imageUrl: '/menus/freezer-stock.jpg',
    imageAlt: 'A batch cooked ahead — baked white fish with lemon and tomato, roast chicken thighs, chickpeas in tomato, spaghetti, roasted courgette and carrot, and a walnut salad',
    priceFrom: null,
    priceUnit: 'per batch',
    minGuests: 1,
    dietary: [
      'Freezer-tested dishes',
      'Allergy-aware',
      'One-off',
    ],
    featured: false,
    order: 4,
    courses: [
      {
        course: 'Included',
        name: 'Eight to twelve portions',
        description: 'Sized for how you actually eat.',
      },
      {
        course: 'Included',
        name: 'Soups, braises and bakes',
        description: 'Only dishes that genuinely survive the freezer.',
      },
      {
        course: 'Included',
        name: 'Labels and dates on everything',
        description: 'Reheating notes written for someone exhausted.',
      },
      {
        course: 'Included',
        name: 'Shopping and a clean kitchen',
        description: 'You come home to it done.',
      },
    ],
  },
  {
    slug: 'the-harvest-table',
    title: 'The Harvest Table',
    season: 'Autumn',
    kind: 'Private dinner',
    blurb: 'Four courses built around whatever the farm stands are proudest of that week — squash, apples, late herbs, slow-roasted everything.',
    priceFrom: 95,
    priceUnit: 'per guest',
    minGuests: 4,
    dietary: [
      'Vegetarian on request',
      'Gluten-free on request',
    ],
    imageUrl: '/menus/harvest-table.jpg',
    imageAlt: 'A bowl of squash soup finished with crisp sage, an apple galette behind it',
    featured: false,
    order: 5,
    courses: [
      {
        course: 'To start',
        name: 'Roasted squash & brown butter soup',
        description: 'Toasted sage, crème fraîche, pumpkin seed crumble.',
      },
      {
        course: 'Second',
        name: 'Little gem & orchard apple',
        description: 'Aged cheddar, candied walnuts, cider vinaigrette.',
      },
      {
        course: 'Main',
        name: 'Braised short rib',
        description: 'Red wine and thyme, whipped potato, glazed root vegetables.',
      },
      {
        course: 'To finish',
        name: 'Warm apple galette',
        description: 'Vanilla bean cream, burnt honey.',
      },
    ],
  },
  {
    slug: 'long-summer-evening',
    title: 'A Long Summer Evening',
    season: 'Summer',
    kind: 'Private dinner',
    blurb: 'Light, herb-heavy and built for the patio. Everything comes out on boards and platters so the table keeps talking.',
    priceFrom: 85,
    priceUnit: 'per guest',
    minGuests: 4,
    dietary: [
      'Pescatarian',
      'Dairy-free on request',
    ],
    imageUrl: '/menus/summer-evening.jpg',
    imageAlt: 'Grilled fish with lime and herbs on a platter, with corn and tomato salads alongside',
    featured: false,
    order: 6,
    courses: [
      {
        course: 'To start',
        name: 'Heirloom tomato & stone fruit',
        description: 'Torn basil, olive oil, flaked salt, grilled sourdough.',
      },
      {
        course: 'Second',
        name: 'Charred corn & lime',
        description: 'Whipped feta, chili, lots of fresh herbs.',
      },
      {
        course: 'Main',
        name: 'Grilled market fish',
        description: 'Lemon and oregano, blistered beans, new potatoes.',
      },
      {
        course: 'To finish',
        name: 'Peaches in rosé',
        description: 'Honeyed mascarpone, lavender shortbread.',
      },
    ],
  },
  {
    slug: 'garden-party-grazing',
    title: 'Garden Party Grazing',
    season: 'Spring',
    kind: 'Event',
    blurb: 'For the occasions that do come up — showers, birthdays, engagements. Abundant boards and warm passed bites, set up and taken down.',
    priceFrom: 38,
    priceUnit: 'per guest',
    minGuests: 12,
    dietary: [
      'Vegetarian',
      'Gluten-free options',
    ],
    imageUrl: '/gallery/charcuterie-garden-table.jpg',
    imageAlt: 'A grazing board of cheeses, cured meats, figs and grapes on a long table',
    featured: false,
    order: 7,
    courses: [
      {
        course: 'The table',
        name: 'Seasonal grazing board',
        description: 'Cheeses, cured meats, honeycomb, fruit, pickles, breads.',
      },
      {
        course: 'Passed warm',
        name: 'Three hot bites',
        description: 'Chosen seasonally — skewers, rolls, savoury tarts.',
      },
      {
        course: 'Sweet',
        name: 'Petite desserts',
        description: 'Tarts, truffles, shortbread.',
      },
      {
        course: 'Service',
        name: 'Set-up, service & take-down',
        description: 'Platters, styling and a kitchen left spotless.',
      },
    ],
  },
  {
    slug: 'slow-morning-brunch',
    title: 'Slow Morning Brunch',
    season: 'Year-round',
    kind: 'Brunch',
    blurb: 'For houseguests, holidays and the morning after. Everything arrives warm, in waves, for as long as people keep sitting there.',
    priceFrom: 55,
    priceUnit: 'per guest',
    minGuests: 4,
    dietary: [
      'Vegetarian',
      'Gluten-free on request',
    ],
    imageUrl: '/gallery/slow-morning-brunch.jpg',
    imageAlt: 'Buttermilk pancakes with berries, soft eggs and coffee',
    featured: false,
    order: 8,
    courses: [
      {
        course: 'First',
        name: 'Pastry basket & seasonal fruit',
        description: 'Baked that morning, yoghurt and honey alongside.',
      },
      {
        course: 'Warm',
        name: 'Baked eggs in tomato & pepper',
        description: 'Whipped feta, herbs, charred bread.',
      },
      {
        course: 'Warm',
        name: 'Buttermilk pancakes',
        description: 'Maple butter, macerated berries.',
      },
      {
        course: 'Alongside',
        name: 'Crisp potatoes & good bacon',
        description: 'Plus coffee, properly made.',
      },
    ],
  },
];

/** The plans shown on the home page. */
export const FEATURED_MENUS: Menu[] = MENUS.filter((m) => m.featured);

export const GALLERY: GalleryItem[] = [
  {
    title: 'Noodles, greens and a good salsa',
    caption: 'Every dinner named on the lid, so nobody has to guess what is in the box.',
    imageUrl: '/menus/full-fridge.jpg',
    tag: 'Weekly cooking',
  },
  {
    title: 'Skewers, rice and something green',
    caption: 'Five dinners boxed for the fridge, with the delicate things kept separate.',
    imageUrl: '/menus/week-ahead.jpg',
    tag: 'Weekly cooking',
  },
  {
    title: 'Something for the fussy one',
    caption: 'Crumbed chicken the children will actually eat, with squash, chickpeas and kale for everyone else.',
    imageUrl: '/gallery/crumbed-chicken-week.jpg',
    tag: 'Weekly cooking',
  },
  {
    title: 'Trays, not boxes',
    caption: 'Family-sized bakes for a houseful — you serve from the dish rather than from a container.',
    imageUrl: '/gallery/week-of-dinners.jpg',
    tag: 'Weekly cooking',
  },
  {
    title: 'Six dishes, one afternoon',
    caption: 'Rice, stir-fries and braises — chosen because they are as good on day four.',
    imageUrl: '/services/meal-prep.jpg',
    tag: 'Weekly cooking',
  },
];

/**
 * ⚠ SAMPLE COPY. These are not real guest quotes. Replace them with real
 * ones, with permission, or delete this list — the section hides itself
 * when it is empty.
 */
