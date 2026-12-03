#!/usr/bin/env node
/**
 * Rebuilds this repo from Kinetic's Pave prototype (the pave-v2 repository
 * behind pave.kineticstudio.com): the navigation and the research pages.
 * Kinetic runs it after every design change, then commits, so each change
 * arrives here as a readable diff. Nothing in it is needed for the Webflow
 * build.
 *
 *   PAVE=/path/to/pave-v2 npm run sync
 *   ONLY=community npm run sync     just the pages under community/; every other
 *                                   page and every file already in src/ stays as it is
 *
 * 1. Serves pave-v2 and opens each page in headless Chromium twice. Once in
 *    full, scrolled top to bottom, to record every file it loads. Once with
 *    the motion and the menus held back, to capture the markup the page's own
 *    scripts write (the nav, the content, the footer) before anything
 *    animates it. The research pages get the approved navigation (the Agent
 *    Panel) in place of the one they were reviewed with.
 * 2. Copies only those files to src/, plus the scripts the markup came from
 *    (for reading), and writes each page with its markup in place, so only
 *    the menus (src/nav.js) and the motion (src/research-v3-animations.js)
 *    run on top. Cache stamps (?v=) are dropped; links point at these pages
 *    or at pave.com.
 * 3. Serves the result and loads every page at desktop and phone widths. A
 *    missing file, a script error, a doubled nav or a page that scrolls
 *    sideways fails the sync.
 */
import {promises as fs} from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
import * as prettier from 'prettier';
import {serve} from './server.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAVE = path.resolve(process.env.PAVE || path.join(os.homedir(), 'Developer/kinetic/pave-v2'));
const SITE = 'https://www.pave.com';
const SHOTS = process.env.SHOTS || path.join(os.tmpdir(), 'pave-pages-check');

// The posts, from the prototype's content file.
const sandbox = {window: {}};
vm.runInNewContext(await fs.readFile(path.join(PAVE, 'research-posts.js'), 'utf8'), sandbox);
const POSTS = sandbox.window.PaveResearch;
// The Pave Agent use cases, from their data file.
const CASES = JSON.parse(await fs.readFile(path.join(PAVE, 'use-cases-data.json'), 'utf8')).useCases;
// Insights: the articles (plus the two specimen articles) and the customer
// stories, one per company as the pages list them.
const INSIGHTS = JSON.parse(await fs.readFile(path.join(PAVE, 'insights-data.json'), 'utf8'));
const ARTICLES = INSIGHTS.articles.concat(INSIGHTS.extra || []);
const STORIES = INSIGHTS.caseStudies.filter((c, i, all) => all.findIndex(x => x.company === c.company) === i);
// Product updates (round three, approved for dev Nov 16): every update, from the data file.
const upSandbox = {window: {}};
vm.runInNewContext(await fs.readFile(path.join(PAVE, 'updates-v2-data.js'), 'utf8'), upSandbox);
const UPDATES = upSandbox.window.PaveUpdates.updates;
const IN_LISTS = {'insights-v2.html': 'insights/', 'insights-articles-v2.html': 'insights/articles/', 'insights-guides-v2.html': 'insights/guides-and-reports/', 'insights-events-v2.html': 'insights/events-and-webinars/'};

// Each page: the prototype page and query, the file here, its name, and an
// element that shows it has rendered.
const ALL_PAGES = [
  {src: 'nav-v5.html', query: '?product=panel', out: 'nav/index.html', name: 'Navigation', ready: '.nav-card.pm-panel'},
  {src: 'research-c4.html', query: '', out: 'research/index.html', name: 'Research', ready: '[data-rows] .lg-row'},
  ...POSTS.map(p => ({src: 'research-light-post-v3.html', query: `?post=${p.slug}&from=c4`, out: `research/${p.slug}.html`, name: p.title, ready: '[data-title]:not(:empty)'})),
  {src: 'research-light-post-v3.html', query: `?post=${POSTS[0].slug}&from=c4&without=figure,image`, out: 'research/text-only.html', name: 'A post with no number or image', ready: '[data-title]:not(:empty)'},
  // The value calculator stays live: src/calculator-ui.js fills and runs it
  // from src/calculator-data.json, so its scripts stay; the markup is written
  // in as it first renders (Matt's defaults), once the numbers have counted up.
  {src: 'calculator-questions-v3.html', query: '', out: 'calculator/index.html', name: 'Value calculator', ready: '[data-calculator].is-ready', settle: 2000},
  // The use cases stay live too: src/use-cases.js runs the filters and the
  // copy button from src/use-cases-data.json; the markup is written in.
  {src: 'use-cases-grid-v2.html', query: '', out: 'use-cases/index.html', name: 'Use cases', ready: '[data-uc-root].is-ready .uc-tile'},
  // Hire Pave Agent, approved by Tim on November 6 (V6, with Teresa's V7
  // notes). The hero is pave.com's own homepage hero code; the reasons' visuals
  // and the logo wall move on top of the written-in markup.
  {src: 'hire-agent-v7.html', query: '', out: 'hire-pave-agent/index.html', name: 'Hire Pave Agent', ready: '.ha-reason'},
  // Insights, approved by Pave on November 4 (Round 5, Glow V2 on the four
  // main pages; the article and customer story templates from Round 2).
  // src/insights.js still runs the lists, the filters and Show more from
  // src/insights-data.json; the markup is written in.
  {src: 'insights-v2.html', query: '?hero=glow2', out: 'insights/index.html', name: 'Insights', ready: '[data-insights-root].is-ready'},
  {src: 'insights-articles-v2.html', query: '?hero=glow2', out: 'insights/articles/index.html', name: 'Insights: articles', ready: '[data-insights-root].is-ready'},
  {src: 'insights-guides-v2.html', query: '?hero=glow2', out: 'insights/guides-and-reports/index.html', name: 'Insights: guides & reports', ready: '[data-insights-root].is-ready'},
  {src: 'insights-events-v2.html', query: '?hero=glow2', out: 'insights/events-and-webinars/index.html', name: 'Insights: events & webinars', ready: '[data-insights-root].is-ready'},
  ...ARTICLES.map(a => ({src: 'insights-article-v2.html', query: `?post=${a.slug}`, out: `insights/articles/${a.slug}.html`, name: a.title, ready: '[data-insights-root].is-ready'})),
  ...STORIES.map(c => ({src: 'insights-case-study-v2.html', query: `?case=${c.slug}${c.video ? '&layout=video' : ''}`, out: `insights/customer-stories/${c.slug}.html`, name: `${c.company} customer story${c.video ? ' (video)' : ''}`, ready: '[data-insights-root].is-ready'})),
  // Customers V2 (Tim, Dec 2): the story grid with the video cards and the carousel's quotes as cards.
  // src/customers-v2.js writes the grid, runs See more and the hover previews.
  {src: 'customers-v2.html', query: '', out: 'customers/index.html', name: 'Customers: stories, videos and quotes', ready: '[data-grid="cases"] .cs-card2--clip'},
  // Product updates, round three (approved for dev Nov 16; content to come).
  // src/updates-v2.js writes the feed and each update from src/updates-v2-data.js.
  {src: 'updates-v3.html', query: '', out: 'product-updates/index.html', name: 'Product updates', ready: '[data-up-list] .up2-entry'},
  ...UPDATES.map(u => ({src: 'update-v2.html', query: `?u=${u.id}`, out: `product-updates/${u.id}.html`, name: `Product update: ${u.title}`, ready: '[data-up-title]:not(:empty)'})),
  // Build vs Buy, V2 (Teresa: ready for dev, Nov 30). Built on Hire Pave
  // Agent V7's system, so it shares src/hire-pave-agent.css and the hero; its
  // own rules are src/build-vs-buy.css + src/build-vs-buy-v2.css, and
  // src/build-vs-buy.js fills the dots and the "who handles it" switch.
  {src: 'build-vs-buy-v2.html', query: '', out: 'build-vs-buy/index.html', name: 'Build vs Buy', ready: '.bvb-stats'},
  // Community, approved for dev by Teresa on December 2 (V2, with her and
  // Sasha's notes). Built on the Insights system; its own rules are
  // src/community.css. The 3 forms are placeholders for Marketo's.
  {src: 'community-3.html', query: '', out: 'community/index.html', name: 'Community', ready: '.cm-tiles'},
  ...CASES.map(u => ({src: 'use-case-v2.html', query: `?case=${u.id}&from=grid`, out: `use-cases/${u.id}.html`, name: u.title, ready: '[data-uc-root].is-ready [data-title]:not(:empty)'})),
];
const ONLY = process.env.ONLY;
const PAGES = ONLY ? ALL_PAGES.filter(p => p.out.startsWith(ONLY)) : ALL_PAGES;
if (!PAGES.length) throw new Error(`ONLY=${ONLY} matches no page`);
// Scripts whose only job is writing markup that is now written in.
const RENDERERS = ['nav-v1.js', 'nav-v2.js', 'research-footer.js', 'research-posts.js', 'research-v3.js', 'agent-result.js'];
// Held back while the markup is captured: the menus and the motion.
const BEHAVIOUR = ['nav.js', 'research-v3-animations.js', 'home-hero.js', 'hire-agent.js', 'hire-agent-v3.js', 'hire-agent-v7.js', 'params-dials.js'];
// Prototype-only tools: the settings dials and their scripts.
const DIALS = ['params-dials.js', 'hire-agent-v4.js', 'hire-agent-v5.js'];
// Hire Pave Agent's stylesheets were layered one round at a time; here they're one file, in the same order.
const COMMUNITY_CSS = ['community.css', 'community-2.css', 'community-3.css'];
// The design tokens the Community rules read, so they work on a site that doesn't define them.
const COMMUNITY_TOKENS = `.cm {
  --blue: #235cf3; --blue-ultra-light: #f3f8ff; --ink: #101014; --ink-muted: rgba(16, 16, 20, .62);
  --band-light: #eef2f8; --card-hover: #f5f6f8; --p1-grid-gap: 24px;
}`;
// Loaded by the Hire Pave Agent prototype but unused there.
const HIRE_UNUSED = ['vendor/gsap/gsap.min.js', 'vendor/gsap/ScrollTrigger.min.js', 'vendor/lenis/lenis.min.js', 'mesh.js', 'orb.js', 'agent-orb-living.js', 'agent-orb-presets.js', 'agent-orb-state.js', 'agent-materials.js', 'agent-phase-1-results.js', 'animations.js'];
const HIRE_CSS = ['hire-agent.css', 'hire-agent-v2.css', 'hire-agent-v3.css', 'hire-agent-v4.css', 'hire-agent-v5.css', 'hire-agent-v6.css', 'hire-agent-v7.css'];
// Not loaded by these pages, but copied for reading: the content and the
// templates the markup was written from.
const REFERENCE = ['research-posts.js', 'research-v3.js', 'nav-v2.js'];
// Loaded by the prototype but not needed here (the Bento menu's Agent demo).
const SKIP = ['agent-result.js', 'agent-result.css'];
// Prototype pages, as this repo's pages or pave.com's.
const ELSEWHERE = {
  'research-c3.html': '/research/',
  'research-c4.html': '/research/',
  'research-d.html': '/research/',
  'research-light-post-v2.html': `/research/${POSTS[0].slug}.html`,
  'research-light-post-v3.html': `/research/${POSTS[0].slug}.html`,
  'index.html': `${SITE}/`,
  'agent-phase-1.html': `${SITE}/products/pave-agent`,
  'customers.html': `${SITE}/customers`,
  'pricing.html': `${SITE}/pricing`,
  'calculator.html': `${SITE}/calculator`,
};
const TEXT = /\.(html|js|mjs|css)$/i;
const STAMP = /\?v=[0-9a-f]+/g;

// The research pages were reviewed with the October 14 nav; Pave approved
// the Agent Panel nav for the site, so they carry that here.
function approvedNav(html) {
  return html
    .replace(/href="nav-v1\.css(?:\?v=[0-9a-f]+)?"/, 'href="nav-v2.css"')
    .replace(/<script src="nav-v1\.js(?:\?v=[0-9a-f]+)?" data-current="resources"><\/script>/, '<script src="nav-v2.js" data-current="ai" data-product="panel"></script>');
}
async function withApprovedNav(page, base) {
  await page.route(url => url.origin === base && /\/research-[\w-]+\.html$/.test(url.pathname), async route => {
    const response = await route.fetch();
    await route.fulfill({response, body: approvedNav(await response.text())});
  });
}
async function scrollThrough(page) {
  await page.evaluate(async () => {
    const stage = document.scrollingElement;
    for (let y = 0; y < stage.scrollHeight; y += 480) { stage.scrollTop = y; await new Promise(r => setTimeout(r, 70)); }
    stage.scrollTop = 0;
  });
  await page.waitForLoadState('networkidle');
}

async function capture(browser, base) {
  const files = new Set(), markup = new Map();
  const record = url => { const u = new URL(url); if (u.origin === base) files.add(decodeURIComponent(u.pathname).slice(1)); };
  for (const page of PAGES) {
    const url = `${base}/${page.src}${page.query}`;
    const full = await browser.newPage({viewport: {width: 1440, height: 900}});
    await withApprovedNav(full, base);
    full.on('requestfinished', request => record(request.url()));
    await full.goto(url, {waitUntil: 'networkidle'});
    await scrollThrough(full);
    await full.close();
    const bare = await browser.newPage({viewport: {width: 1440, height: 900}});
    await withApprovedNav(bare, base);
    await bare.route(u => BEHAVIOUR.includes(u.pathname.split('/').pop()), route => route.abort());
    bare.on('requestfinished', request => record(request.url()));
    await bare.goto(url, {waitUntil: 'networkidle'});
    await bare.waitForSelector(page.ready);
    if (page.settle) await bare.waitForTimeout(page.settle);
    // Lazy images below the fold may never load during capture; take them from the markup.
    for (const src of await bare.evaluate(() => [...document.querySelectorAll('img[src]')].map(img => img.src))) record(src);
    markup.set(page.out, await bare.content());
    await bare.close();
  }
  return {files, markup};
}

// A link or asset in a page, as this repo's or pave.com's.
function relink(value) {
  if (/^(?:[a-z]+:|\/\/|#|\/)/i.test(value)) return value;
  const [rest, hash = ''] = value.split('#');
  const [file, query = ''] = rest.replace(STAMP, '').split('?');
  const params = new URLSearchParams(query.replace(/&amp;/g, '&'));
  if (/^research-light-post-v[23]\.html$/.test(file) && params.get('post')) return `/research/${params.get('post')}.html${hash ? '#' + hash : ''}`;
  if (/^use-case(?:-v2)?\.html$/.test(file) && params.get('case')) return `/use-cases/${params.get('case')}.html${hash ? '#' + hash : ''}`;
  if (/^use-cases-(?:grid|hub|ledger)(?:-v2)?\.html$/.test(file)) return '/use-cases/' + (hash ? '#' + hash : '');
  if (/^insights-article(?:-v2)?\.html$/.test(file) && params.get('post')) return `/insights/articles/${params.get('post')}.html${hash ? '#' + hash : ''}`;
  if (/^insights-case-study(?:-v2)?\.html$/.test(file) && params.get('case')) return `/insights/customer-stories/${params.get('case')}.html${hash ? '#' + hash : ''}`;
  const list = (/^insights/.test(file) && IN_LISTS[file.replace(/(?:-v2)?\.html$/, '-v2.html')]);
  if (list) return '/' + list + (hash ? '#' + hash : '');
  // The customer stories listing stayed out (Pave redid the Customers page).
  if (/^insights-case-studies(?:-v2)?\.html$/.test(file)) return `${SITE}/customers`;
  if (/^update-v2\.html$/.test(file) && params.get('u')) return `/product-updates/${params.get('u')}.html${hash ? '#' + hash : ''}`;
  if (/^updates(?:-v[23])?\.html$/.test(file)) return '/product-updates/' + (hash ? '#' + hash : '');
  if (ELSEWHERE[file]) return ELSEWHERE[file] + (hash ? '#' + hash : '');
  if (/\.[a-z0-9]+$/i.test(file)) return `/src/${file}`;
  return value;
}
// Open Graph: a 1200x630 still for every unfurl, and a short H.264 loop of the
// hero's own motion where it moves. The files are in og/; OG_BASE serves them
// until Pave hosts its own copies.
const OG_BASE = 'https://cdn.jsdelivr.net/gh/kineticstudio/pave-pages@og-2026-10-28/og';
const OG = {
  'research/index.html': {name: 'research', video: true, alt: 'Pave research: the purple gradient shapes beside the title.'},
  'calculator/index.html': {name: 'calculator', video: true, alt: 'Pave value calculator: $38.2M total value per year for 4,500 employees.'},
  'insights/index.html': {name: 'insights', alt: 'Pave Insights: the light blue Glow gradient behind the title and the featured article.'},
  'insights/articles/index.html': {name: 'insights', alt: 'Pave Insights: the light blue Glow gradient behind the title and the featured article.'},
  'insights/guides-and-reports/index.html': {name: 'insights', alt: 'Pave Insights: the light blue Glow gradient behind the title and the featured article.'},
  'insights/events-and-webinars/index.html': {name: 'insights', alt: 'Pave Insights: the light blue Glow gradient behind the title.'},
  'hire-pave-agent/index.html': {name: 'hire-pave-agent', video: true, base: 'https://cdn.jsdelivr.net/gh/kineticstudio/pave-pages@og-2026-11-06/og', alt: 'Build a Frontier Compensation Team: Pave\'s gradient, with market data flowing in below.'},
};
function ogTags(og) {
  const base = og.base || OG_BASE;
  const tags = [
    ['og:image', `${base}/${og.name}-og.jpg`], ['og:image:type', 'image/jpeg'], ['og:image:width', '1200'], ['og:image:height', '630'], ['og:image:alt', og.alt],
    ...(og.video ? [['og:video', `${base}/${og.name}-og.mp4`], ['og:video:secure_url', `${base}/${og.name}-og.mp4`], ['og:video:type', 'video/mp4'], ['og:video:width', '1200'], ['og:video:height', '630']] : []),
  ].map(([k, v]) => `<meta property="${k}" content="${v}">`);
  return [...tags, '<meta name="twitter:card" content="summary_large_image">', `<meta name="twitter:image" content="${base}/${og.name}-og.jpg">`].join('\n');
}
function finish(html, page) {
  html = html.replace(/<script src="([^"?]+)(?:\?v=[0-9a-f]+)?"[^>]*><\/script>/g, (tag, src) => (RENDERERS.includes(src) ? '' : tag));
  html = html.replace(/<link rel="stylesheet" href="([^"?]+)(?:\?v=[0-9a-f]+)?">/g, (tag, href) => (SKIP.includes(href) ? '' : tag));
  html = html.replace(/<!-- The Agent page result chart, for the Bento's Pave Agent card -->/, '');
  // Community's three layers are one stylesheet here.
  if (page.out.startsWith('community/')) html = html.replace(/<link rel="stylesheet" href="community-[23]\.css(?:\?v=[0-9a-f]+)?">\s*/g, '');
  // No dials outside the prototype.
  html = html.replace(/<script src="([^"?]+)(?:\?v=[0-9a-f]+)?"[^>]*><\/script>/g, (tag, src) => (DIALS.includes(src) ? '' : tag));
  html = html.replace(/<script type="module">[\s\S]*?defineParams[\s\S]*?<\/script>/g, '');
  html = html.replace(/<div class="px-dials[\s\S]*?<\/div>\s*(?=<\/body>)/, '');
  if (page.out.startsWith('hire-pave-agent/') || page.out.startsWith('build-vs-buy/')) {
    // One stylesheet where the last round's sat, so it still comes after home-hero.css.
    const links = html.match(/<link rel="stylesheet" href="hire-agent(?:-v\d)?\.css(?:\?v=[0-9a-f]+)?">/g) || [];
    links.forEach((tag, i) => { html = html.replace(tag, i === links.length - 1 ? '<link rel="stylesheet" href="hire-pave-agent.css">' : ''); });
    // The Pave Agent page's scripts that this page loads but never uses (its motion exits without the Agent demo).
    html = html.replace(/<script src="([^"?]+)(?:\?v=[0-9a-f]+)?"[^>]*><\/script>/g, (tag, src) => (HIRE_UNUSED.includes(src) ? '' : tag));
    html = html.replace(/<body ([^>]*)data-over-hero=""/, '<body $1').replace(/ data-section-ctas="on"| data-reason-ctas="on"/g, '');
  }
  // The nav page opens Product on arrival, as in Pave's approved screenshot.
  html = html.replace(/if \(\/\[\?&\]product=\/\.test\(location\.search\) && /, 'if (');
  html = html.replace(/\b(href|src|poster)="([^"]*)"/g, (all, attr, value) => `${attr}="${relink(value)}"`);
  html = html.replace(STAMP, '');
  // The calculator fetches its data file from wherever the page sits.
  html = html.replace(/data-calculator="calculator-questions-v3-data\.json"/, 'data-calculator="/src/calculator-data.json"');
  // The use cases fetch their data from here and link to these pages.
  if (page.src.startsWith('use-case')) {
    html = html.replace(/data-uc-root="use-cases-data\.json"/, 'data-uc-root="/src/use-cases-data.json"');
    const id = new URLSearchParams(page.query).get('case');
    html = html.replace(/<body ([^>]*)data-uc="(\w+)"/, `<body $1data-uc="$2" data-uc-href="/use-cases/{id}.html" data-uc-index="/use-cases/"${id ? ` data-uc-case="${id}"` : ''}`);
  }
  // Insights fetch their data from here, link to these pages, and keep the query on the body.
  if (page.src.startsWith('insights')) {
    html = html.replace(/data-insights-root="insights-data\.json"/, 'data-insights-root="/src/insights-data.json"');
    const q = new URLSearchParams(page.query);
    const extra = [['article', '/insights/articles/{slug}.html'], ['case', '/insights/customer-stories/{slug}.html'], ['hub', '/insights/'], ['articles', '/insights/articles/'],
      ['post', q.get('post')], ['case-slug', q.get('case')], ['layout', q.get('layout')]].filter(([, v]) => v).map(([k, v]) => ` data-in-${k}="${v}"`).join('');
    html = html.replace(/<body ([^>]*)data-insights="(\w+)"/, `<body $1data-insights="$2"${extra}`);
  }
  // Product updates link to these pages and name their update on the body.
  if (/^updates?-v[23]\.html$/.test(page.src)) {
    const id = new URLSearchParams(page.query).get('u');
    html = html.replace(/<body ([^>]*)data-up="(\w+)"/, `<body $1data-up="$2" data-up-href="/product-updates/{id}.html" data-up-index="/product-updates/"${id ? ` data-up-id="${id}"` : ''}`);
  }
  if (page.out === 'nav/index.html') html = html.replace(/<title>[^<]*<\/title>/, '<title>Pave navigation</title>');
  if (OG[page.out]) html = html.replace(/(<meta name="description"[^>]*>)/, `$1\n${ogTags(OG[page.out])}`);
  const runs = page.src.startsWith('build-vs-buy') ? 'src/home-hero.js runs the hero (pave.com\'s own), src/hire-agent.js, src/hire-agent-v3.js and src/hire-agent-v7.js the reveals, the counting numbers and the nav at the top, and src/build-vs-buy.js the dots and the "who handles it" switch' : page.src.startsWith('hire-agent') ? 'src/home-hero.js runs the hero (pave.com\'s own), and src/hire-agent.js, src/hire-agent-v3.js and src/hire-agent-v7.js the reveals, the logo wall and the nav at the top' : page.src.startsWith('nav') ? 'nothing else runs' : page.src.startsWith('calculator') ? 'src/calculator-ui.js runs the calculator from src/calculator-data.json (with src/calculator-v21.js, the math), and src/research-v3-animations.js the motion' : page.src.startsWith('insights') ? 'src/insights.js runs the lists, the filters and Show more from src/insights-data.json, and src/research-v3-animations.js the motion' : page.src.startsWith('customers') ? 'src/customers-v2.js writes the grid and runs See more and the hover previews' : /^updates?-v/.test(page.src) ? 'src/updates-v2.js writes the feed or the update from src/updates-v2-data.js and plays the videos, and src/research-v3-animations.js the motion' : page.src.startsWith('community') ? 'src/research-v3-animations.js the motion; the script at the end only fakes the forms, for Marketo to replace' : page.src.startsWith('use-case') ? 'src/use-cases.js runs the filters and the copy button from src/use-cases-data.json, and src/research-v3-animations.js the motion' : 'src/research-v3-animations.js the motion';
  const note = `<!-- Generated by tools/sync-from-pave.mjs from pave-v2's ${page.src}${page.query}. The markup is written in; src/nav.js mounts the menus and ${runs}. -->`;
  return html.replace(/^<!DOCTYPE html>/i, `<!doctype html>\n${note}`);
}

async function write(files, markup) {
  if (!ONLY) await fs.rm(path.join(ROOT, 'src'), {recursive: true, force: true});
  if (!ONLY) for (const dir of ['community', 'nav', 'research', 'calculator', 'use-cases', 'hire-pave-agent', 'build-vs-buy', 'insights', 'customers', 'product-updates']) await fs.rm(path.join(ROOT, dir), {recursive: true, force: true});
  const copied = [];
  for (const file of [...new Set([...files, ...REFERENCE])].sort()) {
    if (file.endsWith('.html') || SKIP.includes(file) || DIALS.includes(file) || HIRE_CSS.includes(file) || COMMUNITY_CSS.includes(file) || file.startsWith('shared/') || (HIRE_UNUSED.includes(file) && !['vendor/gsap/gsap.min.js', 'vendor/gsap/ScrollTrigger.min.js', 'vendor/lenis/lenis.min.js', 'mesh.js'].includes(file)) || (RENDERERS.includes(file) && !REFERENCE.includes(file)) || !file) continue;
    const source = path.join(PAVE, file), target = path.join(ROOT, 'src', file);
    try { await fs.access(source); } catch { continue; }
    if (ONLY && await fs.access(target).then(() => true, () => false)) continue;
    await fs.mkdir(path.dirname(target), {recursive: true});
    if (TEXT.test(file)) await fs.writeFile(target, (await fs.readFile(source, 'utf8')).replace(STAMP, ''));
    else await fs.copyFile(source, target);
    copied.push(file);
  }
  // The calculator's data keeps one name here from version to version.
  if (PAGES.some(p => p.out.startsWith('calculator/'))) {
    await fs.copyFile(path.join(PAVE, 'calculator-questions-v3-data.json'), path.join(ROOT, 'src', 'calculator-data.json'));
    await fs.rm(path.join(ROOT, 'src', 'calculator-questions-v3-data.json'), {force: true});
    copied.push('calculator-data.json');
  }
  if (PAGES.some(p => p.out.startsWith('community/'))) {
    const parts = [];
    for (const file of COMMUNITY_CSS) parts.push((await fs.readFile(path.join(PAVE, file), 'utf8')).replace(STAMP, ''));
    await fs.writeFile(path.join(ROOT, 'src', 'community.css'), await prettier.format(`/* Community (body class \`cm cm2\`), on top of the Insights styles. Generated by tools/sync-from-pave.mjs. */\n${COMMUNITY_TOKENS}\n\n${parts.join('\n\n')}`, {parser: 'css', printWidth: 120}));
    copied.push('community.css');
  }
  if (!ONLY) {
  // Hire Pave Agent's stylesheet: its rounds' files joined in order.
  const hire = [];
  for (const file of HIRE_CSS) hire.push(`/* ── ${file} ── */\n` + (await fs.readFile(path.join(PAVE, file), 'utf8')).replace(STAMP, ''));
  await fs.writeFile(path.join(ROOT, 'src', 'hire-pave-agent.css'), `/* Hire Pave Agent, from pave-v2's hire-agent.css and its six rounds (V2 to V7), in order.\n   The page's <body> carries ha-v2 to ha-v7, so every round's rules apply. Generated by tools/sync-from-pave.mjs. */\n\n` + hire.join('\n\n'));
  copied.push('hire-pave-agent.css');
  // Product updates: the sample video and poster, read from /src/media/.
  for (const file of ['media/updates-sample.mp4', 'media/updates-sample.jpg']) {
    await fs.mkdir(path.join(ROOT, 'src', 'media'), {recursive: true});
    await fs.copyFile(path.join(PAVE, file), path.join(ROOT, 'src', file));
    copied.push(file);
  }
  // Customers: the quotes' logos and faces, read from /src/media/ (See more's load on click, so the capture never sees them).
  await fs.cp(path.join(PAVE, 'media/customer-quotes'), path.join(ROOT, 'src/media/customer-quotes'), {recursive: true});
  const quotes = path.join(ROOT, 'src', 'customers-v2.js');
  await fs.writeFile(quotes, (await fs.readFile(quotes, 'utf8')).replace(/"media\//g, '"/src/media/'));
  const upData = path.join(ROOT, 'src', 'updates-v2-data.js');
  await fs.writeFile(upData, (await fs.readFile(upData, 'utf8')).replace(/(['"])media\//g, '$1/src/media/'));
  }
  for (const page of PAGES) {
    const target = path.join(ROOT, page.out);
    await fs.mkdir(path.dirname(target), {recursive: true});
    await fs.writeFile(target, await prettier.format(finish(markup.get(page.out), page), {parser: 'html', printWidth: 120}));
  }
  const list = ALL_PAGES.map(p => `      <li><a href="/${p.out.replace(/index\.html$/, '')}">${p.name}</a></li>`).join('\n');
  await fs.writeFile(path.join(ROOT, 'index.html'), `<!doctype html>
<!-- Generated by tools/sync-from-pave.mjs. -->
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <title>Pave pages</title>
    <link rel="stylesheet" href="/src/research-v3.css" />
    <style>
      body { margin: 0; padding: 64px 24px; background: #fff; }
      main { max-width: 640px; margin: 0 auto; }
      h1 { margin: 0 0 8px; font-size: 44px; font-weight: 500; letter-spacing: -0.03em; }
      p { margin: 0 0 32px; color: var(--ink-muted); }
      ul { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--hairline); }
      li a { display: block; padding: 14px 0; border-bottom: 1px solid var(--hairline); color: inherit; text-decoration: none; }
      li a:hover { color: var(--blue); }
    </style>
  </head>
  <body>
    <main>
      <h1>Pave pages</h1>
      <p>Coded reference for the Webflow build. See README.md for how the pages are put together.</p>
      <ul>
${list}
      </ul>
    </main>
  </body>
</html>
`);
  return copied;
}

async function verify(browser) {
  const {server, url: base} = await serve([['/', ROOT]]);
  const problems = [];
  await fs.mkdir(SHOTS, {recursive: true});
  for (const page of PAGES) {
    for (const [label, viewport] of [['desktop', {width: 1440, height: 900}], ['phone', {width: 390, height: 844}]]) {
      const tab = await browser.newPage({viewport});
      const say = text => problems.push(`${page.out} (${label}): ${text}`);
      tab.on('response', response => { const u = new URL(response.url()); if (u.origin === base && response.status() >= 400 && u.pathname !== '/favicon.ico') say(`${response.status()} ${u.pathname}`); });
      tab.on('pageerror', error => say(error.message));
      tab.on('console', message => { if (message.type() === 'error' && !/favicon|Failed to load resource/.test(message.text())) say(message.text()); });
      await tab.goto(`${base}/${page.out}`, {waitUntil: 'networkidle'});
      await tab.waitForTimeout(1500);
      const name = page.out.replace(/\//g, '-').replace(/\.html$/, '');
      await tab.screenshot({path: path.join(SHOTS, `${name}-${label}.png`)});
      await scrollThrough(tab);
      const state = await tab.evaluate(() => ({
        navs: document.querySelectorAll('nav.nav').length,
        sheet: !!document.querySelector('.nav-mobile'),
        footers: document.querySelectorAll('footer.footer').length,
        rows: document.querySelectorAll('.lg--v2 .lg-row').length,
        more: !!document.querySelector('.lg-more'),
        h1: document.querySelectorAll('h1').length,
        tiles: document.querySelectorAll('[data-list] .uc-tile').length,
        reasons: document.querySelectorAll('.ha-reason').length,
        insights: !!document.querySelector('[data-insights-root].is-ready [data-title]:not(:empty), [data-insights-root].is-ready .in-card, [data-insights-root].is-ready .lg-row'),
        dials: !!document.querySelector('.px-dials, [data-px-dials]') || !!window.__pxDials,
        wide: document.documentElement.scrollWidth > innerWidth + 1,
      }));
      if (state.navs !== 1) say(`expected one nav, found ${state.navs}`);
      if (label === 'phone' && !state.sheet) say('the phone menu did not mount');
      if (state.wide) say('the page scrolls sideways');
      if (page.out.startsWith('research/')) {
        if (state.footers !== 1) say(`expected one footer, found ${state.footers}`);
        if (state.h1 !== 1) say(`expected one h1, found ${state.h1}`);
      }
      if (page.out.startsWith('hire-pave-agent/')) {
        if (state.footers !== 1) say(`expected one footer, found ${state.footers}`);
        if (state.h1 !== 1) say(`expected one h1, found ${state.h1}`);
        if (state.reasons !== 17) say(`expected 17 reasons, found ${state.reasons}`);
        if (state.dials) say('the prototype dials are still on the page');
      }
      if (page.out.startsWith('build-vs-buy/')) {
        if (state.footers !== 1) say(`expected one footer, found ${state.footers}`);
        if (state.h1 !== 1) say(`expected one h1, found ${state.h1}`);
        if (state.dials) say('the prototype dials are still on the page');
      }
      if (page.out.startsWith('insights/')) {
        if (state.footers !== 1) say(`expected one footer, found ${state.footers}`);
        if (state.h1 !== 1) say(`expected one h1, found ${state.h1}`);
        if (!state.insights) say('the Insights content did not render');
      }
      if (page.out.startsWith('community/') && (state.footers !== 1 || state.h1 !== 1)) say(`expected one footer and one h1, found ${state.footers} and ${state.h1}`);
      if (page.out.startsWith('use-cases/') && state.footers !== 1) say(`expected one footer, found ${state.footers}`);
      if (page.out === 'use-cases/index.html' && state.tiles !== CASES.length) say(`expected ${CASES.length} use cases, found ${state.tiles}`);
      if (page.out === 'research/index.html' && state.rows !== POSTS.length) say(`expected ${POSTS.length} rows, found ${state.rows}`);
      await tab.close();
    }
  }
  server.close();
  return problems;
}

const pave = await serve([['/', PAVE]]);
const browser = await chromium.launch();
try {
  const {files, markup} = await capture(browser, pave.url);
  const copied = await write(files, markup);
  console.log(`Wrote ${PAGES.length} pages and ${copied.length} files from ${PAVE}`);
  const problems = await verify(browser);
  console.log(problems.length ? `Problems:\n  ${problems.join('\n  ')}` : `Checked every page at 1440 and 390: no missing files or errors. Screenshots: ${SHOTS}`);
  if (problems.length) process.exitCode = 1;
} finally {
  await browser.close();
  pave.server.close();
}
