/**
 * Writes public/sitemap.xml and public/robots.txt from the site's own routes,
 * so they can never drift out of sync with the pages that actually exist.
 *
 * Runs automatically before every build (see package.json).
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { routes, menuSlugs, root, SITE_URL } from './routes.mjs';

/** Aliases are prerendered but not advertised — see routes.mjs. */
const listed = routes.filter((route) => route.listed !== false);

const today = new Date().toISOString().slice(0, 10);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${listed
  .map(
    (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

/**
 * The assistants are named one by one on purpose.
 *
 * `User-agent: *` already allows them, but naming them is a record of a
 * decision: this business wants to be quotable when somebody asks ChatGPT,
 * Claude, Perplexity or Google's AI for a private chef in London, Ontario.
 * The two groups are different things, and Alex may want them treated
 * differently one day:
 *
 *   - answer engines fetch a page to cite it in a reply, which sends people here
 *   - training crawlers keep a copy to train on, which does not
 *
 * To opt out of either, change that group's `Allow: /` to `Disallow: /`.
 * Opting out of the first group means never being recommended by an assistant.
 */
const groups = [
  {
    comment: 'Everything else',
    agents: ['*'],
    allow: true,
  },
  {
    comment: 'Answer engines — these are the ones that can recommend Alex',
    agents: [
      'OAI-SearchBot', // ChatGPT search
      'ChatGPT-User', // ChatGPT fetching a page a user asked about
      'Claude-SearchBot', // Claude search
      'Claude-User', // Claude fetching a page a user asked about
      'PerplexityBot',
      'Perplexity-User',
      'Googlebot', // Google Search, and AI Overviews with Google-Extended
      'Google-Extended', // Gemini and AI Overviews grounding
      'bingbot', // Microsoft Copilot answers from the Bing index
      'Applebot', // Siri and Spotlight
      'DuckAssistBot',
      'MistralAI-User',
      'YouBot',
    ],
    allow: true,
  },
  {
    comment: 'Training crawlers — a copy for model training, no traffic back',
    agents: [
      'GPTBot',
      'ClaudeBot',
      'anthropic-ai',
      'Applebot-Extended',
      'meta-externalagent',
      'Amazonbot',
      'CCBot',
      'cohere-ai',
    ],
    allow: true,
  },
];

const robots = `# Cooked by Alex — ${SITE_URL}
#
# Alex cooks a week of dinners in her clients' own kitchens, in London,
# Ontario and the surrounding area. Plain-language summaries of this whole
# site, for assistants that prefer text over HTML:
#
#   ${SITE_URL}/llms.txt
#   ${SITE_URL}/llms-full.txt

${groups
  .map(
    (group) =>
      `# ${group.comment}\n${group.agents.map((a) => `User-agent: ${a}`).join('\n')}\n${
        group.allow ? 'Allow: /' : 'Disallow: /'
      }`,
  )
  .join('\n\n')}

Sitemap: ${SITE_URL}/sitemap.xml
`;

writeFileSync(resolve(root, 'public/sitemap.xml'), sitemap);
writeFileSync(resolve(root, 'public/robots.txt'), robots);

const named = groups.flatMap((g) => g.agents).length - 1;
console.log(`[seo] sitemap.xml: ${listed.length} urls (${menuSlugs.length} menus) at ${SITE_URL}`);
console.log(`[seo] robots.txt: ${named} assistants named and allowed`);
