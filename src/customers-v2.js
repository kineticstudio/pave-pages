/* Customers V2 (Tim, Dec 1): the quotes from the "Why teams buy Pave" carousel
   become cards in the story grid, next to the video and written stories, and the
   carousel section goes. Everything else on the live page stays as it is.

   FIRST is what shows on load, MORE is what "See more" adds (the live page's second
   page of stories, plus the rest of the quotes). Quote cards: span is tall (one
   column, two rows), big (two columns, two rows) or full (the whole row); tone
   follows the carousel's colours. A quote from a company with a story links to it.
   Clio and Grammarly had the same person twice in the carousel: the shorter quote is kept. */
(function () {
  'use strict';
  var FIRST = [
  {
    "span": "video",
    "company": "Databricks",
    "title": "How Databricks Built a Scalable Global Compensation Strategy With Pave",
    "href": "https://www.pave.com/case-studies/how-databricks-built-a-scalable-global-compensation-strategy-with-pave",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aadd4c6f66782d00937f631_databricks.png",
    "alt": "Stacked red geometric shapes forming a layered cube logo.",
    "video": "mR8yDK5NEdE"
  },
  {
    "span": "quarter",
    "company": "Cockroach Labs",
    "title": "How Cockroach Labs Gives Leaders the Peer Data They Actually Want",
    "href": "https://www.pave.com/case-studies/how-cockroach-labs-streamlined-processes-for-scale-while-saving-time-with-pave",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aadd80de73a0964be6172ab_cockroachlabs-logo-icon.svg",
    "alt": "Green abstract symmetrical geometric shape resembling an insect or robot."
  },
  {
    "span": "quarter",
    "company": "Authentic Brands Group",
    "title": "Turning a Fragmented Comp Stack into One Source of Truth",
    "href": "https://www.pave.com/case-studies/authentic-brands-group",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aadd74e40de9107bb58b32b_authenticbrand-logo-icon.svg",
    "alt": "White lowercase letter 'a' on a dark blue square background.",
    "video": "BilQYVnrHM4"
  },
  {
    "span": "quarter",
    "company": "Xero",
    "title": "How Xero Turned Months of Reviews into Minutes with Pave",
    "href": "https://www.pave.com/case-studies/xero",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aadd976009c6c11aa3e3c4b_Xero_software_logo.svg.webp",
    "alt": "Xero logo with white lowercase lettering on a blue circular background."
  },
  {
    "span": "quarter",
    "company": "SharkNinja",
    "title": "Bringing Control and Transparency to Comp Cycles for 4,000+ Employees",
    "href": "https://www.pave.com/case-studies/sharkninja-video",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aadd9cbc2ecfd63b5d4d889_shark-ninja.svg",
    "alt": "Bold white uppercase letters 'SN' on a black square background, with the letter N having a 3D shadow effect.",
    "video": "Ll36uYTQ_XY"
  },
  {
    "span": "tall",
    "tone": "green",
    "quote": "Whenever we’ve asked whether Pave can handle something, like customizing reward letters, the answer has been yes. It’s a big contrast to tools where you can’t do half of what you’re paying for.",
    "company": "Heidi Health",
    "name": "Sam Gleeson",
    "role": "Head of People Enablement & Operations",
    "logo": "/src/media/customer-quotes/heidi-health-logo.png",
    "face": "/src/media/customer-quotes/heidi-health-sam-gleeson.jpg"
  },
  {
    "span": "quarter",
    "company": "Superhuman",
    "title": "Turning Equity Confusion into Compensation Confidence",
    "href": "https://www.pave.com/case-studies/superhuman",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aadda509e5f52a976c23841_superhuman-logo-icon.svg",
    "alt": "Simplified human figure icon with a round head and an inverted V-shaped body in dark color on a light purple background.",
    "video": "8lhQanWzrSI"
  },
  {
    "span": "quarter",
    "company": "Lambda",
    "title": "Ditching Spreadsheets to Build a More Credible Comp Program",
    "href": "https://www.pave.com/case-studies/lambda",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aaddad6e73a0964be61debd_lambda-logo-icon.svg",
    "alt": "White Greek letter lambda symbol inside a white square border on a black background.",
    "video": "zmnsEo8irAE"
  },
  {
    "span": "tall",
    "tone": "blue",
    "quote": "It has been night and day from building pay bands year over year. I usually spend a month on this—with Market Pricing I did it in two days.",
    "company": "SeatGeek",
    "name": "Kacy Keippela",
    "role": "Director, Compensation",
    "logo": "/src/media/customer-quotes/seatgeek-logo.svg",
    "face": "/src/media/customer-quotes/seatgeek-kacy-keippela.jpg",
    "mark": true
  },
  {
    "span": "half",
    "company": "Instacart",
    "title": "How Instacart Builds Compensation Credibility with Real-Time Data from Pave",
    "href": "https://www.pave.com/case-studies/instacart",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aadde3d85e028c95de006c2_instacart-logo-icon2.png",
    "alt": "Simple stylized carrot icon with an orange body and two green leaves on top.",
    "video": "eoK4F2uf1z0",
    "sub": "See how Instacart pairs real-time compensation and equity data from Pave with a responsive partnership to build pay programs employees trust."
  },
  {
    "span": "quarter",
    "company": "Dandy",
    "title": "How Dandy Stood Up a Compensation Cycle in Record Time With Pave",
    "href": "https://www.pave.com/case-studies/dandy",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aaddb29692ae7d15c1f5cd0_dandy-logo-icon.svg",
    "alt": "Lowercase white letter d centered on a dark green square background."
  },
  {
    "span": "quarter",
    "company": "Workato",
    "title": "On-time, Intuitive Merit Cycles with Market Pricing",
    "href": "https://www.pave.com/case-studies/how-workato-achieved-on-time-intuitive-merit-cycles-with-market-pricing",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/682b5897790f5e7de6dfb08b_Workato%20logo%20Horizontal%2C%20Regular.avif",
    "alt": "Workato company logo with a stylized turquoise 'W' symbol to the left of the word 'workato' in black lowercase letters."
  },
  {
    "span": "big",
    "tone": "purple",
    "quote": "Before Pave, configuring a cycle took about two months, relying on cross-functional support. Now with Pave, I can do it in a week. If something needs to be adjusted mid-process, I can update it in real-time. The speed is completely different.",
    "company": "Reddit",
    "name": "Hong Le",
    "role": "Lead, Global Compensation Programs",
    "logo": "/src/media/customer-quotes/reddit-logo.png",
    "face": "/src/media/customer-quotes/reddit-hong-le.jpg"
  },
  {
    "span": "half",
    "company": "Lumanity",
    "title": "Taking Control of a Complex Global Compensation Program With Pave",
    "href": "https://www.pave.com/case-studies/lumanity",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aadddf55899284d27009bc4_Lumnanity_icon.webp",
    "alt": "Yellow square with a dark blue right triangle inside, oriented with the right angle at the top left corner.",
    "sub": "Compensation Planning and Team View from Pave enabled Lumanity to create a compensation cycle that generated more positive feedback than every prior cycle combined."
  },
  {
    "span": "half",
    "company": "Ancestry",
    "title": "Why Ancestry Uses Pave for End-to-End Compensation Management",
    "href": "https://www.pave.com/case-studies/ancestry",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aaddda4def66e2e631aa358_ancestry-logo-icon.png",
    "alt": "White stylized three-leaf plant icon with a vertical stem on a green square background.",
    "video": "BR_JjbJ-c5c",
    "sub": "Discover why Ancestry, the global leader in family history and consumer genomics, relies on Pave for comprehensive, innovative solutions for compensation management."
  },
  {
    "span": "tall",
    "tone": "mint",
    "quote": "Pave has made our compensation review process easier to visualize and explain. It helps us organize the information behind our decisions and have clearer, more transparent conversations with managers.",
    "company": "Cloudinary",
    "name": "Sharon Kaye Yurista",
    "role": "Global People Operations Lead",
    "logo": "/src/media/customer-quotes/cloudinary-logo.png",
    "face": "/src/media/customer-quotes/cloudinary-sharon-kaye-yurista.jpg"
  },
  {
    "span": "tall",
    "tone": "green",
    "quote": "I can build compa-ratio guidance manually myself—I've done it for years. But Pave Agent gets that same guidance to someone earlier in their career instantly, without needing an expert in the room.",
    "company": "LaunchDarkly",
    "name": "Compensation Director",
    "role": "LaunchDarkly",
    "logo": "/src/media/customer-quotes/launchdarkly-logo.png"
  },
  {
    "span": "quarter",
    "company": "Upstart",
    "title": "Transforming an Equity Program With Pave Market Data",
    "href": "https://www.pave.com/case-studies/upstart",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aaddd155899284d27007a7f_upstart_logo-square.png",
    "alt": "Abstract geometric shape composed of overlapping rounded diamond forms in teal shades, creating a layered pattern."
  },
  {
    "span": "quarter",
    "company": "Faire",
    "title": "How Faire's Compensation Team Operates Quickly and Securely with Pave",
    "href": "https://www.pave.com/case-studies/faire",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6aaddd6c4d3807983c9f3d97_faire-logo-icon.svg",
    "alt": "White capital letter F centered inside a solid black circle.",
    "video": "JoYi4dszsWY"
  }
];
  var MORE = [
  {
    "span": "half",
    "company": "Credit Karma",
    "title": "How Pave Helped Credit Karma Save Time Operationalizing its Promotion Process",
    "href": "https://www.pave.com/case-studies/how-pave-helped-credit-karma-save-time-operationalizing-its-promotion-process",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/67cb49cf565ab5a5b2ea5ab6_650875597a5e6a1dd271e7c6_IC-Logo_Karma-Green_RGB%2520(1).avif",
    "alt": "Credit Karma logo",
    "sub": "Since implementing Pave, Credit Karma has had greater clarity around promotion cycles and has improved employee retention and engagement."
  },
  {
    "span": "tall",
    "tone": "blue",
    "quote": "As nontechnical users, we can directly configure so many different aspects of our compensation cycles and the design of the Total Rewards portal and other features.",
    "company": "Databricks",
    "name": "Josh Metzler",
    "role": "Compensation Programs Lead",
    "logo": "/src/media/customer-quotes/databricks-logo.png",
    "face": "/src/media/customer-quotes/databricks-josh-metzler.jpg",
    "href": "https://www.pave.com/case-studies/how-databricks-built-a-scalable-global-compensation-strategy-with-pave"
  },
  {
    "span": "tall",
    "tone": "purple",
    "quote": "Pave gives us access to real-time market data, enabling managers to have candid, constructive conversations with employees about pay.",
    "company": "Enveda Biosciences",
    "name": "Robert Buckley",
    "role": "Chief People Officer",
    "logo": "/src/media/customer-quotes/enveda-biosciences-logo.png",
    "face": "/src/media/customer-quotes/enveda-biosciences-robert-buckley.jpg"
  },
  {
    "span": "quarter",
    "company": "Clio",
    "title": "How Clio Leverages Market Pricing to Address Lagging Bands",
    "href": "https://www.pave.com/case-studies/how-clio-leverages-market-pricing-to-address-lagging-bands",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/67cb49cf287ebbebd2ac7aad_67180afbef813f4b10e5ba3d_Logo_Clio%2520Logo%2520Blue.avif",
    "alt": "Clio logo"
  },
  {
    "span": "quarter",
    "company": "Ro",
    "title": "Ro: Simplifying compensation planning for all",
    "href": "https://www.pave.com/case-studies/ro",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/67cb49d0a736cbc4160037a0_63b67f33aaac584df1d87175_ro.avif",
    "alt": "Ro logo"
  },
  {
    "span": "big",
    "tone": "mint",
    "quote": "Pave's platform feels built for how comp professionals actually work; it has real-time data six to twelve months ahead of survey cycles, confidence scores, variable comp segmentation, and equity benchmarking that outpaces the field. Layer in Data Lab insights and you've got a diagnostic tool that helps us turn market intelligence into competitive advantage.",
    "company": "Lemonade",
    "name": "Julio Estela",
    "role": "Director of People Infrastructure",
    "logo": "/src/media/customer-quotes/lemonade-logo.png",
    "face": "/src/media/customer-quotes/lemonade-julio-estela.jpg"
  },
  {
    "span": "half",
    "company": "HOVER",
    "title": "HOVER: A New Model for Equity Transparency",
    "href": "https://www.pave.com/case-studies/hover",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/67cb49ce9dd9add23e9dddb3_63b67f4ad4a068775f725b1d_hover.avif",
    "alt": "HOVER logo"
  },
  {
    "span": "half",
    "company": "Pipedrive",
    "title": "How Pipedrive Transformed Promotions with Monthly Compensation Planning Cycles",
    "href": "https://www.pave.com/case-studies/how-pipedrive-transformed-promotions-with-monthly-compensation-planning-cycles",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/683dd3c6b189fd752dfc924a_Pipedrive_Logo_Green.avif",
    "alt": "Pipedrive logo",
    "sub": "With Pave’s Compensation Planning, Pipedrive gains control over budgets, confidence in accurate and secure processes, and trust from leadership, managers, and employees."
  },
  {
    "span": "half",
    "company": "The Krazy Coupon Lady",
    "title": "How The Krazy Coupon Lady Built a Transparent & Data-Driven Compensation Program with Pave",
    "href": "https://www.pave.com/case-studies/the-krazy-coupon-lady",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6ab16cd1dc978a6a4ba21984_The-Krazy-Coupon-Lady.png",
    "alt": "The Krazy Coupon Lady logo"
  },
  {
    "span": "big",
    "tone": "green",
    "quote": "Pave's Compensation Planning module has been most helpful for us. When all the elements tie together and it’s set up properly, particularly permissioning, the ability to ensure the right people can see the right things is fantastic. It’s a much, much better process than anything we could do with spreadsheets—and we did try (it was not pretty).",
    "company": "Ramp",
    "name": "Jacob Wallenberg",
    "role": "VP, People & Talent",
    "logo": "/src/media/customer-quotes/ramp-logo.png",
    "face": "/src/media/customer-quotes/ramp-jacob-wallenberg.jpg"
  },
  {
    "span": "half",
    "company": "Chronosphere",
    "title": "How Chronosphere Navigates Critical Compensation Decisions With Pave",
    "href": "https://www.pave.com/case-studies/chronosphere",
    "logo": "https://cdn.prod.website-files.com/67cb497d91f1c12f57765ebb/6ab16c64dc978a6a4ba1e1ea_chronosphere.png",
    "alt": "Chronosphere logo"
  },
  {
    "span": "big",
    "tone": "blue",
    "quote": "For years, we were looking for more than just another compensation system. We wanted a platform that could bring our compensation philosophy to life and help shift how managers and employees think about total compensation. With Pave, we found both a product that matches the way we want to work—fast, innovative, and constantly evolving—and a team that feels like a true partner.",
    "company": "Wix",
    "name": "Inbal Yaary",
    "role": "Head of Compensation & Benefits",
    "logo": "/src/media/customer-quotes/wix-logo.svg",
    "face": "/src/media/customer-quotes/wix-inbal-yaary.jpg",
    "mark": true
  },
  {
    "span": "tall",
    "tone": "purple",
    "quote": "We weren’t sure Workday had the functionality and flexibility to begin with, but it certainly wasn’t something we could stand up between March and the start of the annual salary review in June.",
    "company": "Xero",
    "name": "Ben Squires",
    "role": "Principal Reward Consultant",
    "logo": "/src/media/customer-quotes/xero-logo.svg",
    "face": "/src/media/customer-quotes/xero-ben-squires.jpg",
    "mark": true,
    "href": "https://www.pave.com/case-studies/xero"
  },
  {
    "span": "tall",
    "tone": "mint",
    "quote": "I appreciate Pave’s real-time insights, along with the capability to easily filter for relevant peer data to ensure our team stays informed and agile.",
    "company": "Grammarly",
    "name": "Leah Springer",
    "role": "Director, Global Compensation",
    "logo": "/src/media/customer-quotes/grammarly-logo.png",
    "face": "/src/media/customer-quotes/grammarly-leah-springer.jpg"
  },
  {
    "span": "tall",
    "tone": "green",
    "quote": "The real-time nature of Pave’s Market Data tool, in addition to the relevancy our selected data cut, instills deep trust from Clio’s leadership team.",
    "company": "Clio",
    "name": "Yvonne Liu",
    "role": "Senior Manager, Compensation",
    "logo": "/src/media/customer-quotes/clio-logo.png",
    "face": "/src/media/customer-quotes/clio-yvonne-liu.jpg",
    "mark": true,
    "href": "https://www.pave.com/case-studies/how-clio-leverages-market-pricing-to-address-lagging-bands"
  },
  {
    "span": "tall",
    "tone": "blue",
    "quote": "Data [from traditional survey providers] isn’t that strong anymore. Pave has real-time updates, and more and more, all the companies I care about submit to Pave.",
    "company": "Handshake AI",
    "name": "Liz Thomas",
    "role": "Head of Total Rewards",
    "logo": "/src/media/customer-quotes/handshake-ai-logo.png",
    "face": "/src/media/customer-quotes/handshake-ai-liz-thomas.jpg"
  },
  {
    "span": "big",
    "tone": "purple",
    "quote": "Pave has helped us bring more transparency to compensation. The Total Rewards statements make it easier for candidates and employees to understand the full value of working here, while giving leaders better tools to make confident compensation decisions.",
    "company": "GoFundMe",
    "name": "Kaylyn Reid",
    "role": "Senior Manager, Total Rewards & Analytics",
    "logo": "/src/media/customer-quotes/gofundme-logo.png",
    "face": "/src/media/customer-quotes/gofundme-kaylyn-reid.jpg"
  },
  {
    "span": "big",
    "tone": "mint",
    "quote": "We received overwhelmingly positive feedback on Pave from our people managers in the ‘what went well’ section of our compensation cycle survey. Managers consistently highlight how intuitive and easy it is to use. It simplifies the process and supports strong, informed compensation recommendations. We even had managers describing it as a ‘rave for Pave.’ Pave has been a major success story for our team and continues to make a meaningful impact on how we run compensation.",
    "company": "Sprout Social",
    "name": "Tessa Wright",
    "role": "Manager, Global Compensation",
    "logo": "/src/media/customer-quotes/sprout-social-logo.png",
    "face": "/src/media/customer-quotes/sprout-social-tessa-wright.jpg",
    "mark": true
  },
  {
    "span": "big",
    "tone": "green",
    "quote": "Pave has streamlined our entire compensation process, enabling us to enhance transparency, drive employee engagement, and improve retention. With Pave’s data-driven approach, we’ve been able to make more strategic decisions around compensation, which has had a direct impact on our company's growth and ability to retain top talent.",
    "company": "Ancestry",
    "name": "Evan Salisbury",
    "role": "VP, Total Rewards & People Support",
    "logo": "/src/media/customer-quotes/ancestry-logo.png",
    "face": "/src/media/customer-quotes/ancestry-evan-salisbury.jpg",
    "href": "https://www.pave.com/case-studies/ancestry"
  },
  {
    "span": "full",
    "tone": "blue",
    "quote": "Ultimately, what Market Pricing from Pave enabled me to do is free up seven weeks of time to focus on pre-planning with business partners, leaders, and managers. Once the cycle started, I had very few managers take me up on office hours. There was so much done ahead of time, I was able to have key consultations finished two months earlier.",
    "company": "Workato",
    "name": "Neil Pfeiffer",
    "role": "Sr. Manager, Compensation",
    "logo": "/src/media/customer-quotes/workato-logo.png",
    "face": "/src/media/customer-quotes/workato-neil-pfeiffer.jpg",
    "mark": true,
    "href": "https://www.pave.com/case-studies/how-workato-achieved-on-time-intuitive-merit-cycles-with-market-pricing"
  }
];
  var PREVIEW = 10;        // seconds of preview, then back to the thumbnail
  var DELAY = 250;         // hover this long before the preview loads
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
  var PLAY = '<span class="cs2-play" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 2.5v11l9.5-5.5z" fill="currentColor"/></svg></span>';
  var ARROW = '<svg width="100%" viewBox="0 0 14 14" fill="none" aria-hidden="true" class="bcard-arrow2"><path d="M3.5 10.5L10.5 3.5M4.5 3.5h6v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
  var embed = function (id, start, loop) {
    return 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3' +
      (loop ? '&loop=1&playlist=' + id : '&start=' + start);
  };
  function quote(c) {
    return '<figure data-span="' + c.span + '" data-tone="' + c.tone + '" role="listitem" class="cs-card2 cs-card2--quote">' +
      '<div class="cs2-top"><img src="' + esc(c.logo) + '" alt="' + (c.mark ? '' : esc(c.company)) + '" class="' + (c.mark ? 'cs-card2-img' : 'cs2-wordmark') + '">' +
      (c.mark ? '<div class="text-weight-medium">' + esc(c.company) + '</div>' : '') + '</div>' +
      '<blockquote class="cs2-quote">' + esc(c.quote).replace(/—/g, '\u2060—') + '</blockquote>' +
      '<figcaption class="cs2-who">' + (c.face ? '<img src="' + esc(c.face) + '" alt="" width="48" height="48">' : '') +
      '<span><b>' + esc(c.name) + '</b><span>' + esc(c.role) + '</span></span></figcaption>' +
      (c.href ? ARROW + '<a href="' + esc(c.href) + '" class="cs-card-link" aria-label="' + esc('Read the ' + c.company + ' customer story') + '"></a>' : '') + '</figure>';
  }
  function card(c) {
    if (c.quote) return quote(c);
    var big = c.span === 'video', clip = !big && c.video;
    var media = big
      ? '<div class="cs2-embed"><iframe class="cs2-film" src="' + embed(c.video, 0, true) + '" title="" tabindex="-1" aria-hidden="true" allow="autoplay; encrypted-media"></iframe><div class="cs2-scrim" aria-hidden="true"></div></div>'
      : clip ? '<img class="cs2-poster" src="https://i.ytimg.com/vi/' + c.video + '/maxresdefault.jpg" alt="" loading="lazy"><div class="cs2-scrim" aria-hidden="true"></div>' : '';
    return '<div data-span="' + c.span + '" role="listitem" class="cs-card2' + (big ? ' cs-card2--video' : '') + (clip ? ' cs-card2--clip' : '') + '"' +
      (clip ? ' data-video="' + c.video + '" data-start="' + (c.start || 12) + '"' : '') + '>' + media +
      '<div class="cs2-top"><img src="' + esc(c.logo) + '" loading="lazy" alt="' + esc(c.alt) + '" class="cs-card2-img"><div class="text-weight-medium">' + esc(c.company) + '</div></div>' +
      '<div class="cs2-body"><div class="cs2-title' + (big ? ' is-white' : '') + '">' + esc(c.title) + '</div>' + (c.sub ? '<div class="cs2-sub">' + esc(c.sub) + '</div>' : '') + '</div>' +
      (c.video ? PLAY : ARROW) +
      '<a href="' + esc(c.href) + '" class="cs-card-link" aria-label="' + esc(c.company + (c.video ? ' customer story, with video' : ' customer story')) + '"></a></div>';
  }
  var grid = document.querySelector('[data-grid="cases"]');
  grid.innerHTML = FIRST.map(card).join('');

  var more = document.querySelector('[data-more]');
  more.addEventListener('click', function () {
    var n = grid.children.length;
    grid.insertAdjacentHTML('beforeend', MORE.map(card).join(''));
    more.parentNode.remove();
    var next = grid.children[n].querySelector('a');
    if (next) next.focus({ preventScroll: true });
    Array.prototype.slice.call(grid.children, n).forEach(preview);
  });

  /* The hover preview: desktop pointers only, never under reduced motion. */
  var can = matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function preview(el) {
    if (!can || !el.classList.contains('cs-card2--clip')) return;
    var wait, stop, film;
    function off() {
      clearTimeout(wait); clearTimeout(stop);
      if (!film) return;
      var f = film; film = null;
      f.classList.remove('is-on');
      setTimeout(function () { f.remove(); }, 450);
    }
    el.addEventListener('mouseenter', function () {
      wait = setTimeout(function () {
        film = document.createElement('iframe');
        film.className = 'cs2-film'; film.tabIndex = -1; film.title = '';
        film.setAttribute('aria-hidden', 'true'); film.allow = 'autoplay; encrypted-media';
        film.src = embed(el.getAttribute('data-video'), el.getAttribute('data-start'));
        el.querySelector('.cs2-poster').after(film);
        // Fade in once YouTube has started, so its loading frame never shows.
        var f = film;
        film.addEventListener('load', function () { setTimeout(function () { if (film === f) f.classList.add('is-on'); }, 1600); });
        stop = setTimeout(off, 1600 + PREVIEW * 1000);
      }, DELAY);
    });
    el.addEventListener('mouseleave', off);
  }
  Array.prototype.slice.call(grid.children).forEach(preview);
})();
