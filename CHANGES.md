# Changes

Newest first. Each entry says what changed since the one below it, so you
only need to update what's listed. (This file was CHANGELOG.md until
November 16.)

## December 24, 2026: See the plan lands below the nav (since December 23, the AMI video)

- **Changed: `src/ami-video.js`**, only the second listener ("See the plan"). On the live pricing
  page the button scrolled the Agentic Market Intelligence card to the very top, so the nav covered
  its name. It now stops 120px lower. Replace that listener; the play click is the same.
- **Unchanged:** the Pave Agent page, the CSS, the poster and every other file.

## December 23, 2026: the AMI video on the Pave Agent page and pricing (since December 3 (3), the value calculator V3)

Approved by Pave (Katie, with Sasha) on December 23, for the live site.

- **New: `ami-video/agent.html`**, the live Pave Agent page with a new video section before
  "Control. Credibility. Confidence."
- **New: `ami-video/pricing.html`**, the live pricing page with a new video section after the
  plans, before the quotes.
- **New: `src/ami-video.css`, `src/ami-video.js`, `src/media/ami/ami-poster.jpg`.**
- **Unchanged:** every other page and file. The README's "AMI video" section has the details.

## December 3, 2026 (3): the value calculator, V3 (since October 20, V2)

Approved by Pave (Teresa and Tim) on December 3. It updates the V2 page that's in
draft in Webflow. Keep it in draft: nothing is published until Pave's last look
and Hunter's go.

- **Changed: `calculator/index.html`.** The questions are numbered 1 to 4, the CFO
  talk track sits closed under the sliders, and "Your results" (the total and its
  breakdown) is above "Get a tailored estimate".
- **Removed from the page:** the line above question 2 (`cq-lead`) and the product
  tags on questions 2, 3 and 4 (`cchips`).
- **New: `src/calculator-questions-v3.css`**, loaded after `calculator-v21.css`.
- **Changed: `src/calculator-data.json`**, 3 lines of copy: `page.title`,
  `page.cta.title` and `page.lead` (no longer shown). No number changed.
- **Unchanged:** `src/calculator-v21.js`, `src/calculator-ui.js`,
  `src/calculator-v21.css`, the share image and video, and every other page. The
  nav in `calculator/index.html` is now the one that's live, so leave the site's as it is.
- The README's "The value calculator" section lists each change and the numbers
  to check.

## December 3, 2026 (2): a link for each Articles category (since December 3, Community staging check)

Pave's engineers are starting a blog, and Sasha needs a link that opens Articles
on one category, like `/insights/articles?category=eng-blog`.

- **New: `webflow/articles-categories.js`**, a drop-in for the live Articles page.
  It replaces the whole `articles()` function in that page's script. The README's
  "Category links" section has the 2 edits.
- **What it does:** a category link opens at the list with that category picked,
  and picking a category updates the address so it can be copied. An unknown
  category shows All. Any category Pave adds gets a link by itself.
- **Also fixed:** the featured article was missing from its own category. It now
  only sits out of All, where it's already at the top.
- **Changed to match:** `src/insights.js` (`articlesV2()`) and
  `insights/articles/index.html`.
- **Unchanged:** how the page looks, the CMS, and every other page.

## December 3, 2026: Community, after the staging check (since December 2, Community)

- **New: `og/community-og.jpg`**, the page's link preview (1200x630). Upload it as
  the Open Graph image in the page's settings. There's no video.
- **Changed: `src/community.css`**, 1 rule at the end: `.cm-sub` has
  `scroll-margin-top: 86px`, so the Industry events link at the top of the page
  stops with room above the heading, like the other 4.
- **To match on staging, already in the reference:** the hero has 80 to 124px
  under the photos (`clamp(80px, 8vw, 124px)`, 115px at 1440; staging has 36px),
  and on phones "Send request" is full width like the other 2 form buttons.
- **Unchanged:** the markup, the copy, the links and every other page.

## December 2, 2026 (2): Community (since December 2, Customers quotes as cards)

- **New: Community** (`community/index.html`), approved for dev by Teresa on
  December 2. Build it on a Webflow branch and keep it unpublished until
  Hunter's go. It uses the live Insights pages' hero, rows and bands, plus one new
  stylesheet, `src/community.css`, and 4 photos in `src/media/community/`. The
  README's "Community" section walks through it.
- **One link differs from the first design:** Consero took down its Total Rewards
  Forum page, so that card goes to Consero's events page.
- **Waiting on Pave:** 3 Marketo forms. The README lists each form's fields, so
  the form cards can be built now and connected later.
- **Unchanged:** every other page and file. The new stylesheet carries its own
  colour tokens, so it has no undefined variables on the Webflow site.

## December 2, 2026: Customers quotes as cards, Build vs Buy in the nav (since November 30, Build vs Buy)

Both are for pave.com by the morning of December 3.

- **Changed: Customers** (`customers/index.html`) is now V2, approved by Tim on
  December 2. The quotes from the "Why teams buy Pave." carousel are cards in
  the story grid, and the carousel section goes. 5 quotes show on load; See more
  adds the other 13 with the older stories. New files: `src/customers-v2.js`
  (the content, in order, and the card markup in `quote()`),
  `src/customers-v2.css` (the quote card, its sizes and colours) and
  `src/media/customer-quotes/` (logos and photos). `src/customers-v2.js`
  replaces `src/customers-video.js`. The README's "Customers" section has the
  details and one way to build it with your two collections.
- **New: a Build vs Buy button in the nav**, in the Product menu's Pave Agent
  panel, right of Hire Pave Agent, linking to `/build-vs-buy`. It isn't in the
  reference nav; the README's "Build vs Buy" section describes it.
- **Build vs Buy can go live with its 3 placeholders hidden:** the "as of [date
  and list year...]" line, the bracketed part of the survey source, and the 2
  "Pave's answer to come." lines.
- **Unchanged:** the video cards, the rest of the live Customers page, and every
  other page here.

## November 30, 2026: Build vs Buy (since November 19, Product updates body styles)

- **New: Build vs Buy** (`build-vs-buy/index.html`), V2, approved for dev by
  Teresa on November 30. Build it on a Webflow branch and keep it unpublished
  until Hunter's go. It reuses Hire Pave Agent's hero, chapter heads and
  reason rows (`src/hire-pave-agent.css`, `src/home-hero.*`,
  `src/hire-agent.js`), plus three new files: `src/build-vs-buy.css`,
  `src/build-vs-buy-v2.css` and `src/build-vs-buy.js` (the dots and the "who
  handles it" switch). The README's "Build vs Buy" section walks through it,
  with the three bits of placeholder copy Pave still has to supply.
- **Unchanged:** every other page and file.

## November 19, 2026: Product updates body styles (since November 18, Nav V5)

- **Changed: Product updates, the update body** (`src/updates-v2.css`, the
  `.up2-prose` rules). Sasha's first real updates use H3s, bulleted lists,
  bold and links, which the placeholder copy never did, so on staging the
  H3s run into the text, the lists have no bullets and the links look like
  plain grey text. The new rules: H3s at 22px in the ink colour with 32px
  above, lists with blue bullets and 8px between items, bold in the ink
  colour, and links in Pave blue (#235CF3) with an underline. On staging the
  rich text element is `.updates_up2-prose`, so the same rules go on that
  class.
- **Also:** most updates end with an empty paragraph from the CMS (it holds a
  zero-width character, so CSS can't hide it). Either trim it on the page,
  for example
  `document.querySelectorAll('.updates_up2-prose > p').forEach(p => { if (!p.textContent.replace(/[\u200d\s]/g, '') && !p.querySelector('img')) p.remove(); });`,
  or Sasha can delete the blank line at the end of each Body.
- **Unchanged:** everything else, including the Nav V5 entry below.

## November 18, 2026: Navigation V5 (since November 16)

- **Changed: the navigation** (`nav/index.html`) is now V5, approved by
  Teresa on November 18 to launch site-wide. Against the nav you have:
  - no AI Technology tab, and nothing that links to a page that doesn't exist
    yet (Enterprise Controls and Observability, By role, By company stage,
    Pave community are gone);
  - Customers is two tiles, Customer stories and Use cases;
  - Resources is one column of plain links (All insights, Articles, Guides &
    Reports, Events & Webinars, Case studies, Hot Jobs Index, Pave Data Lab)
    next to the Pave Data Lab tile;
  - the Pave Agent tile in Product uses the real Pave mark.
  The markup and classes are in `nav/index.html`; `src/nav-v2.css` already
  carries the styles (`.nav-card--resources-v4`, `.nva-mark--pave`) and
  `src/nav-v2.js` the data. See README.md, "The navigation".
- **Sync:** `tools/sync-from-pave.mjs` builds the nav page from V5.
- **Unchanged:** every other page. Build the nav on a Webflow branch and
  don't publish until Hunter gives the go.

## November 16, 2026: video story cards and product updates (since November 12, Insights)

- **New: Customers video story cards** (`customers/index.html`), approved by
  Teresa on November 16. The live Customers page with one change: stories that
  have a video get a video card (thumbnail, play button in the arrow's corner,
  and a short muted preview on hover with a mouse). Built from
  `src/customers-video.js` (card markup, hover preview, and the seven video
  IDs) and `src/customers-video.css`. New optional Case Studies fields: Video,
  Preview clip, Thumbnail, Preview start. See README.md, "Customers: video
  story cards".
- **New: Product updates** (`product-updates/index.html` and one
  `product-updates/<id>.html` per update), round three, design approved for
  dev on November 16. Content is lorem ipsum until Pave sends the real
  updates. `src/updates-v2.js` writes the feed and each update from
  `src/updates-v2-data.js`; styles are `src/updates.css`, `src/updates-v2.css`
  and `src/updates-v3.css` (round three's simpler side menu). The sample video
  is `src/media/updates-sample.mp4` with its poster. New CMS collection,
  Product Updates; fields in README.md, "Product updates".
- **Changed:** `src/updates-v2.js` reads its addresses from the page
  (`data-up-href`, `data-up-index`, `data-up-id` on the body), so the
  reference pages link to each other here.
- **Sync:** `tools/sync-from-pave.mjs` builds the two new pages.
- **Not for building yet:** `src/nav-v2.js` and `src/nav-v2.css` now also carry
  a newer nav (V4, only behind `data-nav="launch-v4"`) that Pave is still
  reviewing. `nav/index.html` didn't change; keep building the nav you have.
- **Unchanged:** the navigation, research, calculator, use cases, Hire Pave
  Agent and Insights. Build both new pages on a Webflow branch and don't
  publish until Hunter gives the go.

## November 12, 2026: Insights

- **New:** the Insights refresh, approved November 4: `insights/index.html`,
  `insights/articles/index.html`, `insights/guides-and-reports/index.html`
  and `insights/events-and-webinars/index.html` (Glow V2), every article at
  `insights/articles/<slug>.html` and every customer story at
  `insights/customer-stories/<slug>.html`. They run live from
  `src/insights-data.json` with `src/insights.js`, `src/insights.css` and
  `src/insights-v2.css`; the Glow V2 gradient is `inGlow2` in
  `src/research-v3-animations.js` (the other three Insights meshes came along
  but aren't used). Link previews use `og/insights-og.jpg`. See README.md,
  "Insights". Build it on a Webflow branch and don't publish until Hunter
  gives the go.
- **Unchanged:** every other page.

## November 6, 2026: Hire Pave Agent

- **New:** `hire-pave-agent/index.html`, approved by Tim on November 6 (V6,
  with Teresa's notes as V7), with `src/hire-pave-agent.css`, the homepage
  hero's `src/home-hero.js` and `.css`, and `src/hire-agent.js`,
  `src/hire-agent-v3.js` and `src/hire-agent-v7.js`. Link previews in
  `og/hire-pave-agent-og.jpg` and `.mp4`. See README.md, "Hire Pave Agent".
  Build it on a Webflow branch and don't publish until Hunter gives the go.
- **Sync:** the prototype's dials and unused Pave Agent scripts stay out of
  the pages.

## October 28, 2026: Pave Agent use cases

- **New:** `use-cases/index.html` (Grid V2) and `use-cases/<id>.html` (Detail
  V2, one per use case), approved October 28. They run live from
  `src/use-cases-data.json` with `src/use-cases.js` and `src/use-cases.css`.
  See README.md, "The use cases".

## October 28, 2026: page spacing under the fixed nav

- **New:** `webflow/header-space.html`, site-wide head code that gives pages
  built for the old nav their space back under the fixed nav and bar, and
  fixes the Hot Jobs Index tab menu sitting on its title. See README.md, "The
  fixed nav and page spacing".

## October 28, 2026: link previews

- **New:** `og/`, a 1200x630 preview still for research, the calculator, use
  cases and Insights, and a short MP4 loop of the hero's motion for research
  (the shapes) and the calculator (the total counting). The tags are in
  `research/index.html` and `calculator/index.html`. See README.md, "Open
  Graph (link previews)".

## October 20, 2026: the value calculator

- **New:** the value calculator, Four Questions V2, approved by Pave
  (Teresa and Tim) on October 20: `calculator/index.html`, run by
  `src/calculator-ui.js` and `src/calculator-v21.js` from
  `src/calculator-data.json`. See README.md, "The value calculator".
- V2 has Teresa's three comments: the header's columns align at the top, the
  sliders use Pave's purples (#A46FEF, #461F7A, #1C0042), and the running
  total bar leaves at the end of the calculator.

## October 20, 2026: Pave's changes to the research pages

Toqir's build (pave-v2.webflow.io/research) is in; these are Pave's changes
from their sheet, Kinetic Studio: Edits and Bugs (Research pages tab), plus
one from Hunter. The pages here now follow **Ruled V4** and **Split Header
V3**; Ruled V3 and Split Header V2 stay on the review site as approved.

- **Header shapes:** less pink in the gradient. A little lilac stays (Teresa:
  "there can be a little but it's not officially a brand color"). The shapes
  use a new `violet` mesh in `src/research-v3-animations.js`
  (`data-mesh-tone="violet"` on `.gs--mesh`).
- **Featured post:** the stat sits in a white card the height of the post
  (`.lt-figure--card`), and "Read the post" is a button under the title,
  left aligned (`.lt-feature-button`).
- **Background:** Pave's light blue `#F3F8FF` (`--blue-ultra-light`) for the
  bands on the index and for the post's header and bands, not the grey tint.
- **No author name or date anywhere:** gone from the featured post, the
  index rows (no Author column; `.lg--anon`), the post header (Author and
  Published) and the author card at the end of a post.

## October 16, 2026: the navigation and research pages

- **First handoff,** everything Pave approved on October 15:
  - **Navigation:** the Agent Panel version (`nav/index.html`). It replaces
    the site-wide navbar.
  - **Research index:** Ruled V3 (`research/index.html`), with Pave's
    October 15 hiring line.
  - **Research post template:** Split Header V2, shown with Pave's four posts
    (`research/<slug>.html`) and as a post with no number or image
    (`research/text-only.html`).
- The research pages carry the approved nav here; on the review site they
  still show the one they were reviewed with.
- Still to confirm with Pave: where the nav's not-yet-built items go, and the
  research page's address (README, "Still to confirm").
