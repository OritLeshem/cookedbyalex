# Cooked by Alex — Private Chef

A static marketing website for Alex's private chef business. No server, no
database, no accounts — it is a set of pages, and that is all.

* **React 19 + TypeScript + MUI 7 + React Router 7**, built with Vite
* **No backend.** Every menu, photo caption and price lives in
  `frontend/src/data.ts`
* Customers reach Alex by **phone, email or Instagram** — there is no form

The design comes from Alex's business card: parchment, black botanical line
art, a brush script wordmark, classic serif text and a double hairline frame.

---

## What the business leads with

**Weekly cooking is the main service.** Alex talks to someone about how they
eat, does all the shopping, cooks an afternoon in their kitchen and leaves a
fridge of labelled dinners. Private dinners and events are still offered, but
deliberately secondary — they sit under "Also available" on the home and
services pages, and below the weekly plans on the menus page.

To change that balance, edit `WEEKLY` and `ALSO_AVAILABLE` in
`frontend/src/content.ts`, and the `order` / `featured` fields in
`frontend/src/data.ts`.

---

## Running it

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

To publish it, see **Publishing the site** below.

---

## Publishing the site

The site is a folder of files. There is no server to rent and no database to
run, so hosting it is free.

### 1. Build it

```bash
cd frontend
npm install     # first time only
npm run build
```

That writes **`frontend/dist/`** — the whole website, ready to upload.

The last step of the build opens every page in **Google Chrome** to save it as
a real HTML file, which is what lets assistants read the site. Chrome therefore
has to be installed; if it is not, the build stops and says so.

### 2. Put it online

The simplest route, no command line needed after the build:

1. Go to **netlify.com** and create a free account
2. Open **Sites**, and drag the `frontend/dist` folder onto the page
3. It is live in about ten seconds, at an address like
   `calm-pudding-4f2a.netlify.app`

Vercel and Cloudflare Pages work the same way and are also free. All three
give HTTPS automatically.

**Already handled for you:** every page is written out as its own HTML file at
build time, so opening `/menus/the-week-ahead` directly — or pressing refresh
— serves a real file, and `dist/404.html` covers anything that does not exist.
No host configuration is needed. This also happens to be what makes the site
visible to ChatGPT and Claude; see **Being found by ChatGPT, Claude and the
rest** below.

### 3. Get a domain

Buy it wherever — Netlify, Cloudflare, Namecheap, GoDaddy. A `.ca` says the
business is Canadian; `.com` is the habit most people type. Many businesses
buy both and point one at the other.

Buying it **through the same company that hosts the site** is the least work:
there is no DNS to configure, and it connects itself.

### 4. Connect the domain

If the domain was bought elsewhere, in Netlify:

1. **Site configuration → Domain management → Add a domain**
2. Type the domain and follow the instructions it gives
3. It will ask for one of two things at the registrar:
   * **Nameservers** — simplest. Replace the registrar's nameservers with
     Netlify's four
   * **DNS records** — an `A` record for the bare domain and a `CNAME` for
     `www`, both given on screen
4. Wait. Usually minutes, occasionally a few hours
5. HTTPS turns itself on once the domain resolves — nothing to buy

### 5. Tell the site its own address

The domain has to go into the code, or the SEO points at the wrong place.
In `frontend/src/seo.ts`:

```ts
export const SITE_URL = 'https://your-real-domain.ca';
```

Then `npm run build` again and re-upload `dist`. That one line updates every
canonical URL, the sitemap, the social preview and the business listing.

### Updating the site later

Change the content, `npm run build`, drag `dist` over again.

If that gets tedious, put the project on GitHub and connect the repository to
Netlify once. After that every saved change publishes itself, and there is
nothing to drag.

### After it is live

- [ ] Verify the domain in **Google Search Console** and submit
      `https://yourdomain/sitemap.xml`
- [ ] Create a **Google Business Profile** — for a local service business this
      brings in more enquiries than the website does
- [ ] Put the domain in the **Instagram bio**
- [ ] Open a page directly, like `yourdomain/menus`, and refresh it. If that
      works, the redirect rule is doing its job

## Changing the content

Almost everything is in two files.

| What | Where |
| --- | --- |
| Menus, plans, prices, gallery captions | `frontend/src/data.ts` |
| Service descriptions, the process, FAQs, About, diets | `frontend/src/content.ts` |
| Name, phone, email, Instagram, service area | `frontend/src/brand.ts` |
| Colours, fonts, spacing | `frontend/src/theme/index.ts` |
| Privacy, terms, accessibility text | `frontend/src/legal.ts` |

Photos live in `frontend/public/` under `menus/`, `gallery/`, `services/` and
`brand/`. The published JPEGs are the only copies — the full-size masters were
deleted, so a new crop means a new photograph.

After any change: `npm run build`, then upload `dist/` again.

---

## Alex's photo

The site shows `frontend/public/brand/alex.png` exactly as supplied — no
filter, no blur, no crop.

To swap it, drop a new photo into `frontend/public/brand/` named `alex`
(`.png`, `.jpg`, `.jpeg` or `.webp`; an iPhone `.HEIC` needs exporting as JPEG
first). The frame is `3 / 4` to match the current photo; a different shape will
be cropped, so pass a matching `ratio` to `<Portrait />` to avoid that.

---

## SEO

### The domain

**`cookedbyalex.com`**, registered through Cloudflare on 2 December 2026 and
renewing automatically.

It is written once, as `SITE_URL` in `frontend/src/seo.ts`. Canonical URLs, the
sitemap, `robots.txt`, `llms.txt`, the social preview and the business listing
are all built from that line, so a move to another address is a one-line change
followed by `npm run build`.

### What is in place

* **A title and description per page**, written around what people actually
  search — "private chef London Ontario", "meal prep London Ontario" — and
  kept near 60 and 155 characters so Google does not truncate them
* **Canonical URLs** on every page, including each menu
* **Open Graph and Twitter cards**, so a link shared on Instagram, WhatsApp or
  iMessage shows the card design rather than a bare URL
* **Structured data** (`schema.org`):
  * `Caterer` — a `LocalBusiness` subtype — with the phone, email, Instagram
    and a 50km service radius around London. This is what earns a business
    panel and a map listing
  * `FAQPage` on the services page, which can win the expandable question
    list in Google's results
  * `BreadcrumbList` on every inner page
* **`sitemap.xml` and `robots.txt`**, generated from the site's own routes by
  `scripts/generate-seo-files.mjs` on every build, so they cannot drift out of
  date when a menu is added or removed
* `lang="en-CA"` and `geo` tags for the region

### Being found by ChatGPT, Claude and the rest

People increasingly ask an assistant for a private chef rather than searching
for one. Those assistants do not see a normal website.

**The problem.** This site draws itself with JavaScript. A browser runs that
JavaScript, so people see the pages. The crawlers behind ChatGPT, Claude,
Perplexity and Copilot fetch the raw HTML and do not run JavaScript at all —
so every address looked identical and almost empty to them. Alex could not be
quoted or recommended, because there was nothing to quote. (This is observed
behaviour rather than something the AI companies document, first measured by
Vercel and MERJ. Google's crawler is the exception: it does render.)

**The fix.** `npm run build` now ends by writing out a real HTML file for every
page — `scripts/prerender.mjs` opens each one in headless Chrome, waits for
React to finish, and saves the result. `dist` is now a plain static site:

```
dist/index.html      dist/services.html      dist/menus.html
dist/about.html      dist/contact.html       dist/menus/the-week-ahead.html   …
dist/404.html
```

They are flat `.html` files rather than `page/index.html` folders on purpose:
a static host asked for `/services` serves `services.html` immediately, where
the folder form makes it redirect to `/services/` first. `/services` is the
address in every canonical tag, the sitemap and `llms.txt`, so this way the
address we publish is the address that answers.

Every one of those carries its own title, its own description and all of its
words in the file itself. A crawler that runs no JavaScript now reads about
1,800 words on the services page, where before it read none. Browsers load the
JavaScript and take over exactly as they did.

This needs **Google Chrome installed** on the machine doing the build. If it is
missing the build stops rather than quietly shipping empty pages — and without
the prerendered files every address but the home page would 404, since the site
no longer carries a catch-all redirect.

**What else is in place.**

* **`robots.txt` names the assistants one at a time** and allows them, in two
  groups, because they are two different things. *Answer engines* —
  OAI-SearchBot, Claude-SearchBot, PerplexityBot, Googlebot, bingbot, Applebot
  and friends — fetch a page in order to cite it, which sends people to Alex.
  *Training crawlers* — GPTBot, ClaudeBot, CCBot and friends — keep a copy to
  train on, which does not. To opt out of either group, change its `Allow: /`
  to `Disallow: /` in `scripts/generate-seo-files.mjs`. Opting out of the first
  group means never being recommended by an assistant.
* **`llms.txt` and `llms-full.txt`**, an emerging convention for handing an
  assistant a site as plain text instead of HTML. Both are generated from the
  text of the pages that were just rendered, so they cannot drift into
  describing a site that no longer exists.
* **Structured data on every page.** The business — name, phone, email,
  Instagram, London and a 50km radius, Alex named as the chef — is attached to
  every page rather than only the home page, so a single page can be read on
  its own. The services page also declares the weekly cooking as a typed
  `Service` with its plans, and the nine FAQs as a `FAQPage`, which is the
  cleanest question-and-answer format any of these models can be handed.

### What is still off-site, and matters more

An assistant recommends a business mostly on what **other** places say about
it. A good website is the thing it checks afterwards. None of this can be done
in code:

- [ ] **Google Business Profile.** The single highest-value item, and free.
      Gemini and AI Overviews read it directly, and so do humans. Use exactly
      the same name, phone number and service area as this site
- [ ] **Ask real clients for real reviews** — on the Google profile first. This
      is what an assistant quotes when someone asks whether Alex is any good
- [ ] **The domain in the Instagram bio.** Instagram is currently the only
      place Alex exists online, and it is the strongest link she has
- [ ] **A few local listings** — Yelp, Nextdoor, London-area business
      directories, local Facebook groups. Consistent name, phone and area
      across all of them is what makes a model confident enough to name her
- [ ] Once live, ask ChatGPT and Claude "who does weekly meal prep in London,
      Ontario?" every few weeks. That is the actual measure of whether any of
      this worked

### After launch

- [ ] Verify the domain in **Google Search Console** and submit
      `https://yourdomain/sitemap.xml`
- [ ] Create a **Google Business Profile** — for a local service business this
      drives more enquiries than the website does. Use the same name, phone
      and service area as the site, exactly, since Google cross-checks them
- [ ] Put the domain in the **Instagram bio**. It is the strongest link Alex
      has, and it is currently the only way anyone finds her
- [ ] Test with Google's **Rich Results Test** and the **Facebook Sharing
      Debugger** once the domain is live

## Canadian compliance

**Not legal advice.** An Ontario lawyer should read the three legal pages
before launch.

Going static removed most of the obligations. The site has no database, no
form and no tracking, so it collects nothing about visitors — which means no
consent to record, no retention schedule, no breach-notification duty and no
question of where data is stored.

| Law | Still applies? | Where |
| --- | --- | --- |
| **PIPEDA** (privacy) | Only to what Alex does with your details after you contact her | `/privacy` |
| **CASL** (anti-spam) | Any commercial email Alex sends must identify her, carry a mailing address and offer a way to opt out | `/privacy` |
| **AODA** (accessibility) | Under 50 employees, WCAG is not required — accessible formats on request are. The site targets WCAG 2.1 AA anyway | `/accessibility` |
| **Consumer Protection Act** | The internet-agreement rules apply to contracts formed online. Nothing is sold here | `/terms` |

### Accessibility work done

* Secondary text darkened to `#70685B`; the previous colour failed AA at
  4.29:1 on parchment and 3.90:1 on the deeper band
* Skip-to-content link, a real `<main>` landmark, visible focus rings
* Exactly one `<h1>` per page
* `prefers-reduced-motion` honoured; every image has alt text

### Before launch — Alex must confirm

Flagged `CONFIRM` in `frontend/src/legal.ts`, and shown verbatim on the
privacy page:

- [ ] **Registered business name**, if different from "Cooked by Alex"
- [ ] **A mailing address** — CASL requires one in commercial email
- [ ] **The real domain**, set in `frontend/src/seo.ts` (see SEO above)

Outside the website:

- [ ] **HTTPS in production** (free and automatic on every host named above)
- [ ] **Liability insurance**, and **food handler certification** if catering
      from anywhere other than the client's own kitchen
- [ ] If analytics are ever added, consent must be collected first and
      `/privacy` updated — it currently states there is no tracking

---

## Still to do

- [ ] **Real guest quotes, when there are some.** The three invented ones were
      deleted along with the component that displayed them, so adding real
      quotes now means building that section again — worth it, since a quote
      is what an assistant repeats when asked whether Alex is any good
- [ ] **Check the prices.** The per-guest figures for dinners, events and brunch
      are starting points, not Alex's rates. Weekly plans deliberately carry no
      figure and are quoted per person
- [ ] **Name the weekly dishes.** They are described by shape — "a noodle soup",
      "a stir-fry with rice" — because Alex has not yet said what she actually
      cooks each week
- [ ] **Rewrite the two private dinner menus.** They are the generic
      Italian/French ones written before any of Alex's food had been seen, and
      do not match her photographs
- [ ] **Verify the macro claims.** The services page offers "macro-counted" and
      "weighed portions". An athlete will expect grams, not estimates

---

## Where things are

```
frontend/
  public/
    brand/      logo mark, business card, Alex's photo
    menus/      menu photographs
    gallery/    gallery photographs
    services/   service photographs
  src/
    brand.ts    name, contact details, colours
    data.ts     menus and gallery
    content.ts  all marketing copy
    legal.ts    privacy, terms, accessibility
    labels.ts   display names for menu categories
    theme/      the MUI theme built from the business card
    components/ Frame, Wordmark, BotanicalRow, Portrait, cards, header, footer
      botanical/ the fork, spoon, knife, rosemary, lavender and basil line art
    pages/      Home, Services, Menus, MenuDetail, Gallery, About, Contact, Legal

  scripts/
    routes.mjs            the one list of pages the site has
    generate-seo-files.mjs  writes sitemap.xml and robots.txt
    prerender.mjs           writes a real HTML file per page, plus llms.txt

```
