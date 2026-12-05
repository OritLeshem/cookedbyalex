/**
 * The one list of pages this site has.
 *
 * generate-seo-files.mjs (sitemap, robots) and prerender.mjs (static HTML,
 * llms.txt) both read this, so a new menu cannot appear in one and be missing
 * from the other.
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const read = (rel) => readFileSync(resolve(root, rel), 'utf8');

/** Pulled out of seo.ts rather than repeated, so there is one domain. */
export const SITE_URL = (() => {
  const found = read('src/seo.ts').match(/export const SITE_URL = '([^']+)'/)?.[1];
  if (!found) throw new Error('SITE_URL not found in src/seo.ts');
  return found.replace(/\/$/, '');
})();

/** Every menu slug, read straight out of the content file. */
export const menuSlugs = [...read('src/data.ts').matchAll(/^\s{4}slug: '([^']+)',$/gm)].map(
  (m) => m[1],
);

/**
 * `label` and `summary` are what llms.txt shows for each page — written for a
 * machine deciding whether this page answers a question, not for a browser tab.
 */
const fixed = [
  {
    path: '/',
    label: 'Home',
    summary: 'What Alex does, who she cooks for, and how a week works.',
    priority: '1.0',
    changefreq: 'monthly',
  },
  {
    path: '/services',
    label: 'Services',
    summary:
      'Weekly cooking in your kitchen, the diets Alex cooks to, how the process runs, and the full FAQ.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/menus',
    label: 'Plans and menus',
    summary: 'Weekly meal-prep plans, private dinner menus, event and brunch menus.',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    path: '/gallery',
    label: 'Gallery',
    summary: "Photographs of Alex's food and a finished week of portioned dinners.",
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    path: '/about',
    label: 'About Alex',
    summary: 'Who Alex is and how she came to cook for people in their homes.',
    priority: '0.7',
    changefreq: 'yearly',
  },
  {
    path: '/contact',
    label: 'Contact',
    summary: 'Phone, email and Instagram — the three ways to reach Alex, and what to tell her.',
    priority: '0.8',
    changefreq: 'yearly',
  },
  {
    path: '/privacy',
    label: 'Privacy, terms and accessibility',
    summary: 'What this site collects (nothing), terms of use, and accessibility.',
    priority: '0.2',
    changefreq: 'yearly',
  },
];

/**
 * Two more addresses for the legal page, kept because somebody may have saved
 * one. They need a file each or they would land on the 404 page, but they are
 * the same page as /privacy — which is what all three name as canonical — so
 * they stay out of the sitemap and out of llms.txt rather than look like three
 * pages that say the same thing.
 */
const aliases = ['/terms', '/accessibility'].map((path) => ({
  path,
  label: null,
  summary: null,
  listed: false,
}));

/** The pages a crawler should see, in the order they matter. */
export const routes = [
  ...fixed,
  ...aliases,
  ...menuSlugs.map((slug) => ({
    path: `/menus/${slug}`,
    label: slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()),
    summary: null,
    priority: '0.6',
    changefreq: 'monthly',
    menu: true,
  })),
];
