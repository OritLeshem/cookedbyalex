/**
 * Turns the built single-page app into one real HTML file per page.
 *
 * Why this exists
 * ---------------
 * This site draws itself with JavaScript. A browser runs it, so people see
 * the pages. The crawlers behind ChatGPT, Claude, Perplexity and Copilot
 * (OAI-SearchBot, Claude-SearchBot, PerplexityBot and the rest) fetch the raw
 * HTML and do not run JavaScript at all. Without this step they see an empty
 * shell at every address, so Alex can never be quoted or recommended by any
 * of them.
 *
 * What it does
 * ------------
 * Serves `dist`, opens each page in headless Chrome, waits for React to draw
 * it, then writes the finished HTML to `dist/<path>/index.html`. The result is
 * a plain static site: every page carries its own title, its own description
 * and all of its words in the file itself. Browsers still load the JavaScript
 * and take over exactly as before.
 *
 * It also writes `llms.txt` and `llms-full.txt` from the text of the pages it
 * just rendered, so those can never describe a site that no longer exists.
 *
 * Needs Google Chrome. Without it the build stops rather than quietly shipping
 * pages that assistants cannot read. See README, "Being found by ChatGPT,
 * Claude and the rest".
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, extname, join, resolve } from 'node:path';
import { routes, root, SITE_URL } from './routes.mjs';

const dist = resolve(root, 'dist');
const PORT = 4178;

/** Where Chrome lives on a Mac. Add a path here if it moves. */
const CHROME_PATHS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

/* ------------------------------------------------------------------ */
/* Guards                                                              */
/* ------------------------------------------------------------------ */

if (!existsSync(join(dist, 'index.html'))) {
  console.error('[prerender] no dist/index.html — run vite build first');
  process.exit(1);
}

const chrome = CHROME_PATHS.find((p) => existsSync(p));
if (!chrome) {
  console.error(
    '[prerender] Google Chrome not found, so no static HTML was written.\n' +
      '            Assistants that do not run JavaScript would see empty pages.\n' +
      '            and every address but the home page would 404. Install Chrome.',
  );
  process.exit(1);
}

/* ------------------------------------------------------------------ */
/* A server for the build                                              */
/* ------------------------------------------------------------------ */

/**
 * Held in memory before anything is written, so that every page is rendered
 * from the same original shell even as prerendered files appear beside it.
 */
const shell = readFileSync(join(dist, 'index.html'), 'utf8');

const server = createServer((req, res) => {
  const path = decodeURIComponent(req.url.split('?')[0]);
  const ext = extname(path);

  // Anything without a file extension is a page: always the original shell.
  if (!ext) {
    res.writeHead(200, { 'content-type': MIME['.html'] });
    res.end(shell);
    return;
  }

  const file = join(dist, path);
  if (!file.startsWith(dist) || !existsSync(file)) {
    res.writeHead(404).end('not found');
    return;
  }
  res.writeHead(200, { 'content-type': MIME[ext] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});

/* ------------------------------------------------------------------ */
/* Rendering                                                           */
/* ------------------------------------------------------------------ */

const profile = mkdtempSync(join(tmpdir(), 'cba-prerender-'));

/**
 * Runs the page in Chrome and hands back the finished DOM.
 *
 * Asynchronous on purpose. The server above lives in this same process, so a
 * synchronous spawn would block the event loop and Chrome would sit waiting
 * for a page that can never be sent.
 */
function render(path) {
  return new Promise((ok, fail) => {
    const child = spawn(
      chrome,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--disable-sync',
        // Never touch the real Chrome profile.
        `--user-data-dir=${profile}`,
        /*
         * Fast-forwards timers so that React has not only drawn the page but
         * run its effects before the dump. Without it the page is caught too
         * early, while index.html's default title and canonical URL are still
         * in the head — and the file ends up with two of each.
         */
        '--virtual-time-budget=6000',
        '--dump-dom',
        `http://127.0.0.1:${PORT}${path}`,
      ],
      { stdio: ['ignore', 'pipe', 'ignore'] },
    );

    let html = '';
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (chunk) => {
      html += chunk;
    });

    const giveUp = setTimeout(() => {
      child.kill('SIGKILL');
      fail(new Error(`Chrome did not finish ${path} within 60 seconds`));
    }, 60_000);

    child.on('error', fail);
    child.on('close', () => {
      clearTimeout(giveUp);
      ok(html);
    });
  });
}

/**
 * React appends its own `<title>`, description, canonical and social tags
 * rather than replacing the ones in index.html, which is why Seo.tsx deletes
 * anything marked `data-default-seo` as soon as it has rendered. The tags
 * captured here are React's, and when a browser opens this file React will
 * render them again — so mark them the same way and let that same cleanup
 * remove them. Without this, every prerendered page would end up with two
 * titles and two canonical URLs in a real browser.
 */
function markHoistedTags(html) {
  const headEnd = html.indexOf('</head>');
  if (headEnd === -1) return html;

  const head = html
    .slice(0, headEnd)
    .replace(/<title(?![^>]*data-default-seo)/g, '<title data-default-seo')
    .replace(/<link(?=[^>]*rel="canonical")(?![^>]*data-default-seo)/g, '<link data-default-seo')
    .replace(
      /<meta(?=[^>]*(?:name="description"|property="og:|name="twitter:))(?![^>]*data-default-seo)/g,
      '<meta data-default-seo',
    );

  return head + html.slice(headEnd);
}

/** A note in the file saying where it came from, for whoever opens it next. */
function stamp(html, path) {
  return html.replace(
    '<head>',
    `<head>\n    <!-- Prerendered from ${path} by scripts/prerender.mjs. Do not edit: the next build overwrites it. -->`,
  );
}

/* ------------------------------------------------------------------ */
/* HTML to text, for llms.txt                                          */
/* ------------------------------------------------------------------ */

const ENTITIES = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
  '&mdash;': '—',
  '&ndash;': '–',
  '&hellip;': '…',
  '&rsquo;': '’',
  '&lsquo;': '‘',
  '&rdquo;': '”',
  '&ldquo;': '“',
};

function decode(text) {
  return text
    .replace(/&#(\d+);/g, (_m, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&[a-z]+;/gi, (entity) => ENTITIES[entity] ?? entity);
}

/** The words of the page, as markdown, with the chrome and the line art gone. */
function pageText(html) {
  const start = html.indexOf('<main');
  const end = html.lastIndexOf('</main>');
  let body = start !== -1 && end !== -1 ? html.slice(start, end) : html;

  body = body
    .replace(/<(script|style|svg|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    // Headings become markdown headings, so a model can see the structure.
    .replace(/<h1\b[^>]*>/gi, '\n\n# ')
    .replace(/<h2\b[^>]*>/gi, '\n\n## ')
    .replace(/<h3\b[^>]*>/gi, '\n\n### ')
    .replace(/<h[4-6]\b[^>]*>/gi, '\n\n#### ')
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|section|article|h[1-6]|li|ul|ol|tr|td|th|blockquote|figcaption)>/gi, '\n')
    /*
     * A space, not nothing: two <a> buttons side by side would otherwise come
     * out of here as "Book a weekSee the plans".
     */
    .replace(/<[^>]+>/g, ' ');

  return decode(body)
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .filter((line, i, all) => line !== '' || all[i - 1] !== '')
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    // A heading left with nothing under it, or a stray bullet, reads as noise.
    .replace(/^- $/gm, '')
    .trim();
}

const titleOf = (html) => decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '').trim();
const descriptionOf = (html) =>
  decode(
    html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i)?.[1] ??
      html.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/i)?.[1] ??
      '',
  ).trim();

/* ------------------------------------------------------------------ */
/* Run                                                                 */
/* ------------------------------------------------------------------ */

const pages = [];

await new Promise((done) => server.listen(PORT, '127.0.0.1', done));

try {
  for (const route of routes) {
    const raw = await render(route.path);
    const title = titleOf(raw);

    if (!title) throw new Error(`${route.path} rendered without a title — did React fail?`);
    if (/Page Not Found/i.test(title)) {
      throw new Error(`${route.path} rendered the 404 page — is it a real route in App.tsx?`);
    }

    const html = stamp(markHoistedTags(raw), route.path);

    /*
     * `/services` is written as `services.html`, not `services/index.html`.
     *
     * Both work, but a static host asked for `/services` serves the first
     * one straight away, while the second makes it redirect to `/services/`
     * first. Since `/services` — no trailing slash — is the address in every
     * canonical tag, the sitemap and llms.txt, writing it this way means the
     * address we publish is the address that answers, with no hop in between.
     */
    const file =
      route.path === '/' ? join(dist, 'index.html') : `${join(dist, route.path)}.html`;
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);

    pages.push({
      ...route,
      title,
      description: descriptionOf(raw),
      text: pageText(raw),
      bytes: html.length,
    });
    console.log(`[prerender] ${route.path.padEnd(28)} ${(html.length / 1024).toFixed(0)}kb  ${title}`);
  }

  /**
   * The 404 page, as a file. Netlify and Cloudflare Pages both serve
   * /404.html for an address that does not exist, which is what replaces the
   * catch-all rewrite a client-side-only site needs.
   */
  const notFound = stamp(markHoistedTags(await render('/this-page-does-not-exist')), '404');
  writeFileSync(join(dist, '404.html'), notFound);
  console.log('[prerender] 404.html');

} finally {
  server.close();
  rmSync(profile, { recursive: true, force: true });
}

/* ------------------------------------------------------------------ */
/* llms.txt                                                            */
/* ------------------------------------------------------------------ */

const home = pages.find((p) => p.path === '/');

const header = `# Cooked by Alex

> ${home.description}

Cooked by Alex is a private chef business in London, Ontario, Canada. Its main
service is weekly meal prep: Alex plans a week of dinners with a household,
does the shopping, cooks in that household's own kitchen, and leaves the meals
portioned and labelled in the fridge. She also takes private dinners and
events in smaller numbers. Enquiries are by phone, email or Instagram — there
is no booking form.
`;

const llms = `${header}
## Pages

${pages
  .filter((p) => !p.menu && p.listed !== false)
  .map((p) => `- [${p.label}](${SITE_URL}${p.path}): ${p.summary}`)
  .join('\n')}

## Plans and menus

${pages
  .filter((p) => p.menu)
  .map((p) => `- [${p.title.split(' | ')[0]}](${SITE_URL}${p.path}): ${p.description}`)
  .join('\n')}

## Full text

- [Everything on this site as plain text](${SITE_URL}/llms-full.txt)
`;

const llmsFull = `${header}
> Every page of ${SITE_URL} as plain text. Generated from the site itself on
> ${new Date().toISOString().slice(0, 10)}; the pages are the source of truth.

${pages
  // Aliases are the same page under another address — once is enough here.
  .filter((p) => p.listed !== false)
  .map(
    (p) => `${'='.repeat(70)}
# ${p.title}
URL: ${SITE_URL}${p.path}

${p.text}
`,
  )
  .join('\n')}`;

writeFileSync(join(dist, 'llms.txt'), llms);
writeFileSync(join(dist, 'llms-full.txt'), llmsFull);

console.log(
  `[prerender] ${pages.length} pages + 404.html, llms.txt, llms-full.txt (${(
    llmsFull.length / 1024
  ).toFixed(0)}kb)`,
);
