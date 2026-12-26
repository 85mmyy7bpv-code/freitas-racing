# FREITAS RACING — BACK UP 1

Complete source-code snapshot from commit `0bdb6bf2850d39195d8f6de600b27307e1d8dfd4`.
Full repository (including binary assets and all other files) is preserved on branch `backup/full-site-2026-12-26`.



---

## index.html

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html{background:#080d13;color-scheme:dark}body{margin:0;color:#f3f7fa;background:#080d13;font:15px/1.65 Inter,"SF Pro Display",Arial,sans-serif}header{position:sticky;top:0;z-index:50;background:rgba(6,11,16,.97);border-bottom:1px solid rgba(177,207,224,.15)}.wrap{width:min(1280px,calc(100% - 64px));margin-inline:auto}.nav{min-height:82px;display:flex;align-items:center;justify-content:space-between;gap:24px}.brand{display:flex;align-items:center;gap:12px;color:#f3f7fa;text-decoration:none;font-size:12px;font-weight:900;letter-spacing:.12em}.brand-mark{display:grid;place-items:center;width:42px;height:42px;border:1px solid #42d9ff;color:#42d9ff;font-weight:900}.navlinks{display:flex;gap:22px;color:#a0afbc;font-size:10px;font-weight:800}.navlinks a,.nav-cta{color:inherit;text-decoration:none}.nav-cta{padding:12px 16px;border:1px solid #42d9ff;color:#a0efff;font-size:9px;font-weight:900}.hero{display:grid;grid-template-columns:1.02fr .98fr;align-items:center;gap:55px;min-height:700px;padding:50px 0}.hero-copy{padding:30px 0}.hero-art{min-width:0}.art-frame{position:relative;overflow:hidden;aspect-ratio:1.15/1;min-height:0}.hero-background-image{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 48%}.hero-photo-shade,.art-grid,.hero-photo-top,.hero-photo-bottom{position:absolute;inset:0}.hero-photo-shade{z-index:1;background:linear-gradient(180deg,transparent 45%,rgba(3,8,13,.8))}.art-grid{z-index:2;pointer-events:none}.hero-photo-top,.hero-photo-bottom{z-index:3;display:flex;justify-content:space-between;padding:20px;color:#fff}.hero-photo-bottom{inset:auto 0 0;display:block}@media(max-width:800px){.wrap{width:calc(100% - 40px)}.nav{display:grid;grid-template-columns:1fr auto;gap:8px 15px;padding:13px 0}.brand{grid-column:1;grid-row:1}.nav-cta{grid-column:2;grid-row:1}.navlinks{grid-column:1/-1;grid-row:2;overflow-x:auto;white-space:nowrap}.hero{grid-template-columns:1fr;min-height:0;padding:72px 0 65px;gap:32px}.art-frame{aspect-ratio:1.45/1;min-height:0}}@media(max-width:560px){.wrap{width:calc(100% - 32px)}.hero{padding:60px 0 56px}.art-frame{aspect-ratio:1.08/1;min-height:0}}</style>
<link rel="preload" href="assets/css/site-2026-12-25.css" as="style">
<link rel="stylesheet" href="assets/css/site-2026-12-25.css" media="print" onload="this.media='all'"><noscript><style>@import url("assets/css/site-2026-12-25.css");</style></noscript>
<link rel="stylesheet" href="assets/css/site-2026-12-26.css">
<meta name="theme-color" content="#080b10">
<link rel="icon" type="image/svg+xml" href="assets/logos/fr-favicon.svg">
<meta property="og:site_name" content="Freitas Racing">
<meta property="og:locale" content="en_US">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="https://85mmyy7bpv-code.github.io/freitas-racing/">
<meta property="og:type" content="website">
<meta property="og:url" content="https://85mmyy7bpv-code.github.io/freitas-racing/">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Mason Freitas, 15 | Freitas Racing #119">
<meta name="twitter:description" content="15-year-old NorCal racer building a real team, partner network and 2027 RS1 Stock program. Follow the journey.">
<meta name="description" content="Meet Mason Freitas, a 15-year-old Northern California SxS racer building Freitas Racing into a serious 2027 RS1 Stock program. The driver story, team partners and next chapter.">
<meta property="og:title" content="Mason Freitas, 15 | Freitas Racing #119">
<meta property="og:description" content="A 15-year-old racer building a real racing program, a team identity and the next chapter. Meet Mason Freitas #119.">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://85mmyy7bpv-code.github.io/freitas-racing/#organization",
      "name": "Freitas Racing",
      "url": "https://85mmyy7bpv-code.github.io/freitas-racing/",
      "email": "freitasracing.team@gmail.com",
      "sameAs": ["https://www.instagram.com/masonfreitas119/"]
    },
    {
      "@type": "Person",
      "@id": "https://85mmyy7bpv-code.github.io/freitas-racing/#driver",
      "name": "Mason Freitas",
      "url": "https://85mmyy7bpv-code.github.io/freitas-racing/",
      "description": "Northern California side-by-side racer and Freitas Racing driver #119.",
      "affiliation": {"@id": "https://85mmyy7bpv-code.github.io/freitas-racing/#organization"},
      "sameAs": ["https://www.instagram.com/masonfreitas119/"]
    },
    {
      "@type": "WebSite",
      "@id": "https://85mmyy7bpv-code.github.io/freitas-racing/#website",
      "url": "https://85mmyy7bpv-code.github.io/freitas-racing/",
      "name": "Freitas Racing",
      "publisher": {"@id": "https://85mmyy7bpv-code.github.io/freitas-racing/#organization"},
      "inLanguage": "en-US"
    }
  ]
}
</script>

<title>Mason Freitas, 15 | Freitas Racing #119 — The Next Chapter</title>

</head>
<body class="js-motion">
<div id="fr-intro" role="dialog" aria-label="Freitas Racing logo introduction" aria-modal="true">
  <button class="fr-intro-skip" id="fr-intro-skip" type="button" aria-label="SKIP INTRO">SKIP INTRO <span aria-hidden="true">↗</span></button>
  <div class="fr-intro-hud fr-intro-hud-top"><span>FREITAS RACING / EST. 2024</span><span>NORTHERN CALIFORNIA <i></i> USA</span></div>
  <div class="fr-intro-inner">
    <div class="fr-intro-overline"><span></span> THE STORY BEHIND FREITAS RACING</div>
    <div class="fr-intro-mark" aria-hidden="true"><span>FR</span><i></i></div>
    <div class="fr-intro-name">FREITAS <em>RACING</em></div>
    <div class="fr-intro-sub">MASON FREITAS <b>·</b> DRIVER 119</div>
    <div class="fr-intro-tagline">A WEBSITE BUILT BY <strong>A 15-YEAR-OLD KID.</strong></div>
    <div class="fr-intro-loading"><span></span></div>
    <div class="fr-intro-footnote">ONE KID'S IDEA · BUILT FROM THE GROUND UP</div>
  </div>
  <div class="fr-intro-hud fr-intro-hud-bottom"><span>FR—119—CA</span><span>DESIGNED & BUILT BY A 15-YEAR-OLD</span></div>
</div>
<div id="fr-progress" aria-hidden="true"></div>
<a class="skip-link" href="#top">Skip to main content</a>
<header><div class="wrap nav"><a class="brand" href="#top"><span class="brand-mark">FR</span><span>FREITAS RACING<br><small style="font-weight:500;color:#8b98a6;letter-spacing:.12em">MASON FREITAS · #119</small></span></a><nav class="navlinks" aria-label="Primary navigation" tabindex="0"><a href="#announcement">Announcement</a><a href="#driver">Driver</a><a href="#story">Story</a><a href="#program">Race HQ</a><a href="#results">Results</a><a href="#calendar">Calendar</a><a href="#updates">Announcements</a><a href="#machine">RS1 Garage</a><a href="#support">Support</a><a href="#partners">Partners</a><a href="#faq">FAQ</a></nav><a class="nav-cta" href="#contact">Contact ↗</a></div></header>
<div class="fr-ticker" aria-label="Freitas Racing team information">
  <div class="fr-ticker-track">
    <div class="fr-ticker-group"><span>FREITAS RACING</span><span>MASON FREITAS</span><span>NORTHERN CALIFORNIA</span><span>SXS RACING</span><span>RS1 STOCK · 2027</span><span>DRIVER 119</span></div>
    <div class="fr-ticker-group" aria-hidden="true"><span>FREITAS RACING</span><span>MASON FREITAS</span><span>NORTHERN CALIFORNIA</span><span>SXS RACING</span><span>RS1 STOCK · 2027</span><span>DRIVER 119</span></div>
  </div>
</div>
<section class="availability-banner" id="announcement" aria-labelledby="availability-title"><div class="wrap availability-inner"><span class="availability-tag">TEAM ANNOUNCEMENT · JAN 2027</span><div><h2 id="availability-title">Limited availability notice</h2><p>I will be unavailable from January 12 through May or June 2027. During this time, I may not check email as often, so replies could take longer than usual. Thank you for your patience.</p></div><a href="#updates" class="availability-link">Read announcement ↘</a></div></section>
<main id="top">
<section class="wrap hero"><div class="hero-copy"><div class="eyebrow">15-YEAR-OLD DRIVER · NORCAL SXS · #119</div>
<div class="future-status" aria-label="Racing program identification"><span class="future-status-dot"></span><span>PROGRAM SYSTEM / 2027</span><span class="future-status-divider"></span><strong>RS1 STOCK</strong><span class="future-status-code">FR—119—CA</span></div><h1>Mason <span>Freitas.</span></h1><p class="hero-desc">One driver. One vision. No shortcuts. At 15, Mason Freitas is building Freitas Racing from the ground up — shaping the brand, developing the program, and earning every step toward the 2027 RS1 Stock season.</p><div class="hero-actions"><a class="btn primary" href="#driver">Driver profile ↗</a><a class="btn" href="#program">Explore the program ↓</a><a class="btn" href="media-kit.html">Partner overview ↗</a></div><div class="hero-foot"><span><b>Age</b> · 15</span><span><b>Home base</b> · Galt, NorCal</span><span><b>Next chapter</b> · 2027 RS1</span></div><div class="hero-proof"><span class="proof-index">THE STORY SO FAR</span><strong>Started racing in 2024.<br>Built the team. Chasing the next level.</strong><p>Real race experience. Eight partners and supporters. One driver leading one independent racing organization.</p><a href="#story">Meet the driver behind #119 ↓</a></div></div><div class="hero-art"><div class="hero-visual" role="group" aria-label="Freitas Racing driver 119 technical identity panel"><div class="visual-topline"><span>FREITAS RACING / 119</span><span class="visual-live">PROGRAM ACTIVE</span></div><div class="visual-core"><div class="visual-orbit" aria-hidden="true"></div><div class="visual-number" aria-hidden="true">119</div><div class="visual-label">NORCAL SXS<strong>BUILT FOR THE NEXT LAP.</strong></div><div class="visual-corner">FR—CA—2027<br>RS1 STOCK / PROGRAM</div></div><div class="visual-data"><div><small>DRIVER</small><strong>M. FREITAS</strong></div><div><small>CLASS</small><strong>RS1 STOCK</strong></div><div><small>BASE</small><strong>GALT / CA</strong></div></div><div class="visual-bottomline"><span>INDEPENDENT DRIVER-LED PROGRAM</span><strong>EST. 2024</strong></div></div></div></section>
<section class="section" id="driver"><div class="wrap"><div class="section-head"><div><div class="kicker">01 / Driver profile</div><h2>Made to<br>keep moving.</h2></div><p class="section-intro">At 15, Mason is building and leading Freitas Racing as a one-driver organization through race experience, preparation, partner relationships, and a clear long-term vision. He started with NorCal SxS in 2024 and is working toward the next step in the 2027 RS1 Stock program.</p></div><div class="stats"><div class="stat"><small>Driver</small><strong>Mason Freitas · Age 15</strong></div><div class="stat"><small>Race number</small><strong>#119</strong></div><div class="stat"><small>Home base</small><strong>Galt · NorCal</strong></div></div><div class="driver-portfolio"><div class="portfolio-top"><span class="kicker">Driver / 119</span><span class="portfolio-tag">Northern California · SxS Racing</span></div><div class="portfolio-grid"><div><span class="portfolio-year">2024</span><strong>First season</strong><p>Started racing with NorCal SxS and began building race experience.</p></div><div><span class="portfolio-year">2026</span><strong>Back on track</strong><p>Returned to competition, learned from each event, and completed the season.</p></div><div><span class="portfolio-year">2027</span><strong>RS1 Stock program</strong><p>Preparing for the next chapter with a focus on readiness, consistency, and continued development.</p></div></div></div></div></section>
<section class="section" id="story"><div class="wrap"><div class="section-head"><div><div class="kicker">02 / The journey</div><h2>The story<br>keeps going.</h2></div><p class="section-intro">Freitas Racing is a one-driver-led racing organization built from the ground up by Mason Freitas. It is driven by steady progress, sportsmanship, preparation, and the determination to keep learning — with one person taking the lead on building the vision, identity, and direction.</p></div><div class="story-grid"><div class="story-main"><div class="kicker">The big picture</div><div><h3>Progress over shortcuts.</h3><p>Every race adds experience. The focus is on learning from each event, preparing carefully, and building a stronger team program season after season.</p></div></div><div class="story-side"><div><div class="kicker">The mindset</div><h3>Learn.<br>Prepare.<br>Show up.</h3><p>Improve driving decisions, consistency, and race-day readiness. Appreciate the people behind the program and represent Freitas Racing with sportsmanship.</p></div><span class="kicker">Freitas Racing · #119</span></div></div><div class="digital-feature"><div class="digital-feature-top"><span class="kicker">The ambition goes beyond the track</span><span class="digital-feature-stamp">DRIVER · TEAM · DIGITAL</span></div><div class="digital-feature-main"><div><h3>Build a racing story<br>the world can follow.</h3><p>Freitas Racing has a digital home built to bring the driver story, team partners, program updates, applications, and partner information together—because the next generation of motorsports deserves a next-generation presentation.</p></div><div class="digital-feature-side"><span>15 YEARS OLD</span><strong>BIG<br>VISION.</strong><small>One lap at a time. One team at a time.</small></div></div></div></div></section>
<section class="section" id="program"><div class="wrap"><div class="section-head"><div><div class="kicker">03 / 2027 program</div><h2>The next<br>chapter.</h2></div><p class="section-intro">Freitas Racing is preparing for the next step with a planned move to a 2018 Polaris RZR RS1 and a focus on a dependable, well-prepared race program.</p></div><div class="race-hq" aria-label="Freitas Racing 2027 race headquarters"><div class="race-hq-top"><span>FR / RACE CONTROL</span><span>2027 SEASON · VERIFIED STATUS</span></div><div class="race-hq-grid"><div class="race-hq-cell"><span>PROGRAM</span><strong>RS1 STOCK</strong><small>2027 competition plan</small></div><div class="race-hq-cell race-hq-featured"><span>NEXT ATTENDED EVENT</span><strong>JUN 04–05</strong><small>Race 2 · Prairie City SVRA</small></div><div class="race-hq-cell"><span>LAST COMPLETED SEASON</span><strong>2026</strong><small>NorCal SxS · completed</small></div><div class="race-hq-cell"><span>PROGRAM STATUS</span><strong>PREPARATION</strong><small>Milestones tracked below</small></div></div><div class="race-hq-bottom"><span>RACE 1 · NOT ATTENDING</span><span>RACE 3 · JUL 09–10</span><span>RACE 4 · SEP 17–18</span></div></div><div class="cards"><article class="card"><span class="card-top">01 / Preparation</span><div><h3>Build it right.</h3><p>Prioritize a dependable setup, appropriate safety equipment, and careful preparation before race day.</p></div></article><article class="card"><span class="card-top">02 / Progress</span><div><h3>Keep developing.</h3><p>Take lessons from the 2026 season into better decisions, consistency, and readiness.</p></div></article><article class="card"><span class="card-top">03 / Race day</span><div><h3>Represent well.</h3><p>Show sportsmanship, appreciate supporters, and keep the focus on learning and responsible competition.</p></div></article></div><div class="program-tracker"><div class="tracker-heading"><div><span class="kicker">2027 PROGRAM STATUS</span><h3>Progress, made visible.</h3></div><span class="tracker-overall"><i></i> PREPARATION PHASE</span></div><div class="tracker-grid"><article><span class="tracker-index">01</span><div><strong>Program planning</strong><p>2027 RS1 Stock direction established.</p></div><span class="tracker-state state-active">IN PREPARATION</span></article><article><span class="tracker-index">02</span><div><strong>Machine preparation</strong><p>Build and setup milestones will be posted when confirmed.</p></div><span class="tracker-state">UPCOMING</span></article><article><span class="tracker-index">03</span><div><strong>Safety and equipment review</strong><p>Final checks and equipment updates to be confirmed.</p></div><span class="tracker-state">UPCOMING</span></article><article><span class="tracker-index">04</span><div><strong>Race schedule</strong><p>Race 2, Race 3, and Race 4 dates and venue are confirmed.</p></div><span class="tracker-state state-active">CONFIRMED</span></article></div><p class="tracker-note">Statuses are updated only when a milestone is confirmed. No estimated completion percentages are displayed.</p></div></div></section>
<section class="section" id="results"><div class="wrap"><div class="section-head"><div><div class="kicker">04 / Racing results</div><h2>Every lap<br>teaches.</h2></div><p class="section-intro">A snapshot of the 2026 NorCal SxS season and the next step for Freitas Racing. Individual results will be shared when confirmed.</p></div><div class="results"><article class="result"><span class="kicker">2026 season</span><strong class="result-number">DONE</strong><div><div class="result-label">NorCal SxS season completed</div><p>A season of returning to competition, learning, and building experience.</p></div></article><article class="result"><span class="kicker">Podium record</span><strong class="result-number">01</strong><div><div class="result-label">Podium finish reported</div><p>One podium finish recorded during the racing program.</p></div></article><article class="result"><span class="kicker">Next season</span><strong class="result-number">2027</strong><div><div class="result-label">RS1 Stock program</div><p>Preparing for the next chapter with the Polaris RZR RS1.</p></div></article></div><div class="results-ledger"><div class="ledger-heading"><div><span class="kicker">TEAM RECORD / VERIFIED ENTRIES</span><h3>Race record</h3></div><span>Updated as details are confirmed</span></div><div class="ledger-scroll"><table class="race-ledger"><thead><tr><th scope="col">Season</th><th scope="col">Series / category</th><th scope="col">Record</th><th scope="col">Status</th></tr></thead><tbody><tr><td>2026</td><td>NorCal SxS</td><td>Season completed</td><td><span class="ledger-status">CONFIRMED</span></td></tr><tr><td>2026</td><td>Podium record</td><td>One podium finish reported</td><td><span class="ledger-status ledger-pending">EVENT DETAILS TO ADD</span></td></tr><tr><td>2027</td><td>RS1 Stock</td><td>Upcoming program</td><td><span class="ledger-status ledger-pending">PLANNED</span></td></tr></tbody></table></div><p class="ledger-note">Individual event names, dates, classes, and finishing positions will be added when the details are verified.</p></div></div></section>
<section class="section fr-calendar" id="calendar"><div class="wrap"><div class="section-head"><div><div class="kicker">05 / Season watch</div><h2>Next stop:<br>race day.</h2></div><p class="section-intro">The 2027 chapter is taking shape. Follow the schedule as event details are confirmed—no made-up venues, results, or announcements.</p></div><div class="calendar-feature"><div class="calendar-date"><span>RACE 1 · NOT ATTENDING</span><strong>01</strong><b>2027 SEASON</b></div><div class="calendar-info"><span class="kicker">RACE 2 · RS1 STOCK</span><h3>Next confirmed date: June 4–5.</h3><p>Freitas Racing will not attend the first race of the 2027 season. Race 2 is scheduled for June 4–5, Race 3 for July 9–10, and Race 4 for September 17–18, 2027. All four races are at Prairie City State Vehicular Recreation Area (SVRA) in Rancho Cordova, California.</p><a class="text-link" href="https://ohv.parks.ca.gov/?page_id=1221" target="_blank" rel="noopener noreferrer">Prairie City SVRA · venue information ↗</a><span class="calendar-status"><i></i> RACE 2 · JUNE 4–5, 2027</span></div><div class="calendar-side"><span class="kicker">SEASON FOCUS</span><strong>PREPARE<br>· IMPROVE<br>· COMPETE</strong></div></div><div class="roadmap race-schedule"><article><span>RACE 1 / 2027</span><h3>Not attending</h3><p>Freitas Racing will not attend the first race of the season.</p></article><article><span>RACE 2 / JUNE 4–5</span><h3>June 4–5, 2027</h3><p>Second race of the 2027 season · Prairie City SVRA, Rancho Cordova, CA.</p></article><article><span>RACE 3 / JULY 9–10</span><h3>July 9–10, 2027</h3><p>Third race of the 2027 season · Prairie City SVRA, Rancho Cordova, CA.</p></article><article><span>RACE 4 / SEPTEMBER 17–18</span><h3>September 17–18, 2027</h3><p>Fourth race of the 2027 season · Prairie City SVRA, Rancho Cordova, CA.</p></article></div></div></section>
<section class="section fr-machine" id="machine"><div class="wrap"><div class="section-head"><div><div class="kicker">06 / The race machine</div><h2>One seat.<br>One focus.</h2></div><p class="section-intro">The RS1 Garage is the build-planning hub: a clear look at the platform, the visual direction, and what is confirmed versus still being planned.</p></div><div class="machine-feature"><div class="machine-visual" aria-label="RS1 program graphic"><div class="machine-visual-grid" aria-hidden="true"></div><span class="machine-visual-kicker">FREITAS RACING / 119</span><strong>RS1</strong><span class="machine-visual-label">2027 STOCK PROGRAM · NORCAL</span></div><div class="machine-copy"><span class="kicker">GARAGE / BUILD CONCEPT · NOT A COMPLETED-PARTS LIST</span><h3>The next chapter gets a machine of its own.</h3><p>The planned platform is a 2018 Polaris RZR RS1. The visual concept is glossy black bodywork, a white frame, and lime accents. Build details will be marked confirmed only after they are actually completed.</p><div class="machine-specs"><div><small>PLATFORM</small><strong>Polaris RZR RS1</strong></div><div><small>PROGRAM</small><strong>RS1 Stock</strong></div><div><small>SEASON</small><strong>2027</strong></div><div><small>BODY CONCEPT</small><strong>Gloss black</strong></div><div><small>FRAME CONCEPT</small><strong>White</strong></div><div><small>ACCENT CONCEPT</small><strong>Lime</strong></div></div><a class="text-link" href="mailto:freitasracing.team@gmail.com?subject=Freitas%20Racing%20RS1%20program">Ask about the RS1 program ↗</a></div></div></div></section>

<section class="section fr-faq" id="faq"><div class="wrap"><div class="section-head"><div><div class="kicker">07 / Quick answers</div><h2>Know the<br>program.</h2></div><p class="section-intro">Straight answers about the driver, racing program, partnerships, and how to get in touch.</p></div><div class="faq-list"><details><summary>Who is Mason Freitas?</summary><p>Mason is a 15-year-old Northern California side-by-side racer and the driver behind Freitas Racing #119.</p></details><details><summary>What class is the team preparing for?</summary><p>The current program is focused on RS1 Stock for the 2027 season.</p></details><details><summary>What is the 2027 race schedule?</summary><p>Race 1: not attending. Race 2: June 4–5, 2027. Race 3: July 9–10, 2027. Race 4: September 17–18, 2027. All four races are at Prairie City State Vehicular Recreation Area (SVRA) in Rancho Cordova, California.</p></details><details><summary>How can a business become a partner?</summary><p>Businesses can use the sponsor application on this site. Applications are reviewed with parent/guardian involvement.</p></details><details><summary>Where can I see updates?</summary><p>Follow @masonfreitas119 on Instagram for photos and videos; this website is for verified racing-program and partner announcements.</p></details></div></div></section>
<section class="section fr-updates" id="updates"><div class="wrap"><div class="section-head"><div><div class="kicker">08 / Team announcements</div><h2>From the<br>team.</h2></div><p class="section-intro">Important notices and verified updates from Freitas Racing. New posts will be added here as the program develops.</p></div><article class="announcement-card announcement-featured"><div class="announcement-meta"><span class="announcement-pin">PINNED ANNOUNCEMENT</span><time datetime="2026-12-25">DECEMBER 25, 2026</time></div><div class="announcement-content"><span class="kicker">AVAILABILITY UPDATE · 2027</span><h3>Limited email availability</h3><p>I will be unavailable from January 12 through May or June 2027. During this period, I may not check my emails as often, so responses may be delayed. Thank you for your understanding and patience.</p><p>For partner inquiries and other messages, please allow extra time for a reply.</p></div><div class="announcement-date"><strong>JAN 12</strong><span>2027</span></div></article><p class="updates-footnote">This notice will remain posted until the availability period has passed.</p></div></section>
<section class="section" id="support"><div class="wrap"><div class="section-head"><div><div class="kicker">09 / Program support</div><h2>Help build<br>the next lap.</h2></div><p class="section-intro">A transparent starting point for community support toward Mason’s racing program. Future updates can reflect verified contributions as they are received.</p></div><div class="support-dashboard"><div class="support-copy"><div class="kicker">Freitas Racing · #119</div><h3>Every supporter<br>moves us forward.</h3><p>Support can help with race entries, preparation, equipment, and keeping the 2027 program moving. You could be next to join the journey.</p><div class="support-cta"><a class="btn" href="mailto:freitasracing.team@gmail.com?subject=Freitas%20Racing%20support%20and%20payment%20options">Email for payment options ↗</a><span class="support-method">Venmo is the only payment method currently accepted.</span></div><p class="support-disclaimer">The amount shown reflects contributions the team has confirmed. Payment arrangements are coordinated with a parent/guardian.</p></div><div class="support-counter"><span class="support-counter-label">Confirmed donations received</span><strong class="support-amount" id="supportAmount">$200</strong><span class="support-caption">Current verified total · $200 donated</span></div></div><div class="application-block"><div class="application-head"><div><div class="kicker">10 / Get involved</div><h3>Start an application.</h3></div><p>Interested in joining the Freitas Racing program or partnering with the team? Choose the application that fits.</p></div><div class="application-grid"><article class="application-card"><span class="app-index">APPLICATION 01 / PARTNERS</span><h4>Sponsor / Partner</h4><p>For businesses and organizations interested in supporting Freitas Racing and exploring a team partnership.</p><a class="btn" href="https://form.jotform.com/263581425753058" target="_blank" rel="noopener noreferrer">Open sponsor application ↗</a></article><article class="application-card"><span class="app-index">APPLICATION 02 / RACERS</span><h4>Racer application</h4><p>For racers interested in being considered. Applicants under 18 must have parent or guardian involvement and approval.</p><a class="btn" href="https://form.jotform.com/263581275077060" target="_blank" rel="noopener noreferrer">Open racer application ↗</a></article></div><p class="application-note">Submitting an application does not guarantee acceptance. Applications are reviewed by the Freitas Racing team with parent/guardian involvement where applicable.</p></div></div></section><section class="section" id="partners"><div class="wrap"><div class="section-head"><div><div class="kicker">11 / Official partners</div><h2>Built with<br>our partners.</h2></div><p class="section-intro">Freitas Racing is proud to recognize the companies and people supporting Mason and the #119 program. Thank you for being part of the journey.</p></div><div class="partner-showcase"><div><div class="partner-showcase-label">Freitas Racing · Official partner network</div><h3>One vision. Built with great partners.</h3><p>These brands and supporters are part of the #119 journey. Their support strengthens the program, while its direction and leadership remain driven by one person. Freitas Racing is proud to represent every partner with gratitude, professionalism, and commitment.</p></div><div class="partner-showcase-stat"><strong>08</strong><span>Official Sponsors</span></div></div><div class="partner-proofline"><span>PARTNERED WITH INDUSTRY BRANDS</span><span>BUILT THROUGH TRUST · EARNED THROUGH WORK</span></div><div class="partner-spotlight"><div class="spotlight-copy"><span class="kicker">PARTNER SPOTLIGHT / 01</span><h3>Built on performance.</h3><p>Thank you to Maxxis for being part of the Freitas Racing partner network. Visit the official Maxxis website to learn more about the brand.</p><a class="text-link" href="https://www.maxxis.com/us/" target="_blank" rel="noopener noreferrer">Visit Maxxis ↗</a></div><a class="spotlight-logo" href="https://www.maxxis.com/us/" target="_blank" rel="noopener noreferrer" aria-label="Visit Maxxis official website"><img src="assets/logos/maxxis.svg" alt="Maxxis logo" width="245" height="76" loading="lazy" decoding="async"></a></div><div class="sponsors">
<a class="sponsor sponsor-link" href="https://www.maxxis.com/us/" target="_blank" rel="noopener noreferrer"><span class="sponsor-num">01 / Official sponsor</span><img src="assets/logos/maxxis.svg" alt="MAXXIS" width="245" height="76" loading="lazy" decoding="async"><small>Official Freitas Racing sponsor</small></a>
<a class="sponsor sponsor-link" href="https://www.actionoffroad.com/" target="_blank" rel="noopener noreferrer"><span class="sponsor-num">02 / Official sponsor</span><img src="assets/logos/action-offroad.svg" alt="Action Offroad" width="245" height="76" loading="lazy" decoding="async"><small>Official Freitas Racing sponsor</small></a>
<a class="sponsor sponsor-link" href="https://www.amsoil.com/" target="_blank" rel="noopener noreferrer"><span class="sponsor-num">03 / Official sponsor</span><img src="assets/logos/amsoil.svg" alt="AMSOIL" width="245" height="76" loading="lazy" decoding="async"><small>Official Freitas Racing sponsor</small></a>
<a class="sponsor sponsor-link" href="https://hmfracing.com/" target="_blank" rel="noopener noreferrer"><span class="sponsor-num">04 / Official sponsor</span><img src="assets/logos/hmf-racing.svg" alt="HMF Racing" width="245" height="76" loading="lazy" decoding="async"><small>Official Freitas Racing sponsor</small></a>
<a class="sponsor sponsor-link" href="https://focusxgear.com/" target="_blank" rel="noopener noreferrer"><span class="sponsor-num">05 / Official sponsor</span><img src="assets/logos/focus-x.svg" alt="Focus X" width="245" height="76" loading="lazy" decoding="async"><small>Official Freitas Racing sponsor</small></a>
<a class="sponsor sponsor-link" href="https://www.spider-graphix.com/" target="_blank" rel="noopener noreferrer"><span class="sponsor-num">06 / Official sponsor</span><img src="assets/logos/spider-graphix.svg" alt="Spider Graphix" width="245" height="76" loading="lazy" decoding="async"><small>Official Freitas Racing sponsor</small></a>

<a class="sponsor sponsor-link sponsor-new" href="https://sprgear.us/" target="_blank" rel="noopener noreferrer"><span class="sponsor-num">07 / Official sponsor</span><img src="assets/logos/spr-rider-support.svg" alt="SPR Rider Support wordmark" width="245" height="76" loading="lazy" decoding="async"><small>Official Freitas Racing sponsor</small></a>\n<a class="sponsor sponsor-link sponsor-new" href="#contact" aria-label="Andy Rocha Trucking sponsor"><span class="sponsor-num">08 / Official sponsor</span><img src="assets/logos/andy-rocha-trucking.svg" alt="Andy Rocha Trucking logo" width="245" height="76" loading="lazy" decoding="async"><small>Official Freitas Racing sponsor</small></a>
</div><div class="partner-footer"><span class="partner-count">08 <small>OFFICIAL SPONSORS</small></span><p class="thanks">Eight sponsors. One team. Thanks for being part of the ride. — Freitas Racing #119</p><span class="partner-note">Support the journey / #119</span></div></div></section>
<section class="section" id="contact"><div class="wrap"><div class="contact-panel"><div><div class="kicker">12 / Contact the team</div><h2>Let’s connect.</h2><p>For team information, partner inquiries, or a message of support, reach Freitas Racing directly.</p></div><div class="contact-links"><p class="contact-availability">Email availability may be limited January 12 through May or June 2027. Replies may take longer than usual.</p><a href="mailto:freitasracing.team@gmail.com">freitasracing.team@gmail.com ↗</a><a href="https://www.instagram.com/masonfreitas119/" target="_blank" rel="noopener noreferrer">@masonfreitas119 on Instagram ↗</a><p>Based in Northern California, Galt, California.</p></div></div></div></section>
</main>
<footer class="wrap"><div class="footer-top"><div><div class="kicker">Freitas Racing / Driver portfolio</div><div class="footer-title">Mason Freitas #119</div></div><div class="footer-links"><a href="#top">Back to top ↑</a><a href="mailto:freitasracing.team@gmail.com">Email</a><a href="https://www.instagram.com/masonfreitas119/" target="_blank" rel="noopener noreferrer">Instagram ↗</a></div></div><div class="media-kit"><div><strong>Freitas Racing partner overview</strong><span>Driver profile, 2027 program, partner network and contact information</span></div><div class="media-kit-actions"><a href="media-kit.html">Open partner overview ↗</a><a href="assets/documents/freitas-racing-sponsor-media-kit.pdf" download>Download partner overview PDF ↓</a></div></div>
<div class="footer-dedication" aria-labelledby="footer-dedication-title">
  <span class="kicker">A MESSAGE FROM THE DRIVER</span>
  <h2 id="footer-dedication-title">Never give up on your dreams.</h2>
  <p>A lot of people have told me I’m trash. Maybe I still have a lot to learn, but that’s exactly why I keep practicing. Nobody starts out perfect. Someone once told me, <strong>“The best way to learn is to do it.”</strong> And I believe that.</p>
  <p>Every mistake is a lesson. Every setback is a reason to improve. I’m not giving up on what I believe in.</p>
  <blockquote>“I can do all things through Christ which strengtheneth me.” <cite>— Philippians 4:13 (KJV)</cite></blockquote>
  <div class="footer-hours"><strong>72 HOURS</strong><span>of work, dedication, and countless late nights poured into building this website.</span></div>
</div><a class="counter" href="https://mason192.goatcounter.com/" target="_blank" rel="noopener noreferrer">Website visitor statistics ↗</a><div class="copyright"><span>© 2026 Freitas Racing</span><span>Northern California · Side-by-side racing</span><span>Driver #119</span></div></footer>


<script data-goatcounter="https://mason192.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script src="assets/js/site.js" defer></script>
</body></html>
```


---

## media-kit.html

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#080d13">
<meta name="description" content="Freitas Racing partner overview — Mason Freitas #119, Northern California SxS racing, 2027 RS1 Stock program and team partners.">
<meta property="og:type" content="website">
<meta property="og:title" content="Mason Freitas #119 | Freitas Racing Partner Overview">
<meta property="og:description" content="Driver profile, 2027 RS1 Stock program, partner network and team contact information.">
<meta property="og:url" content="https://85mmyy7bpv-code.github.io/freitas-racing/media-kit.html">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="Mason Freitas #119 | Freitas Racing Partner Overview">
<meta name="twitter:description" content="Driver profile and 2027 RS1 Stock program.">
<link rel="canonical" href="https://85mmyy7bpv-code.github.io/freitas-racing/media-kit.html">
<link rel="icon" type="image/svg+xml" href="assets/logos/fr-favicon.svg">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "name": "Freitas Racing Partner Overview",
  "url": "https://85mmyy7bpv-code.github.io/freitas-racing/media-kit.html",
  "mainEntity": {
    "@type": "Person",
    "name": "Mason Freitas",
    "url": "https://85mmyy7bpv-code.github.io/freitas-racing/",
    "description": "Northern California side-by-side racer and Freitas Racing driver #119."
  }
}
</script>
<title>Freitas Racing | Partner Overview</title>
<style>
:root{color-scheme:dark;--bg:#05080d;--ink:#f6f9fc;--muted:#a4b3c0;--line:rgba(180,211,229,.14);--cyan:#28d9ff;--lime:#c7f36b;--ease:cubic-bezier(.2,.75,.25,1)}
*{box-sizing:border-box}
html{scroll-behavior:smooth;background:var(--bg)}
body{margin:0;min-height:100vh;color:var(--ink);background:radial-gradient(ellipse at 76% 0%,rgba(20,150,190,.13),transparent 42rem),linear-gradient(180deg,#05080d,#080e15 54%,#05080d);font:15px/1.7 Inter,"SF Pro Display",-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif;-webkit-font-smoothing:antialiased}
body:before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.035;background-image:linear-gradient(rgba(190,225,240,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(190,225,240,.12) 1px,transparent 1px);background-size:76px 76px;mask-image:linear-gradient(#000,transparent 80%)}
a{color:inherit;text-decoration:none}
.page{width:min(1160px,calc(100% - 64px));margin:0 auto;padding:30px 0 72px}
.top{position:sticky;top:0;z-index:20;display:flex;justify-content:space-between;align-items:center;gap:20px;padding:14px 0 18px;border-bottom:1px solid var(--line);background:rgba(5,8,13,.82);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px)}
.brand{display:flex;align-items:center;font-weight:900;letter-spacing:.17em;font-size:11px}
.brand span{display:inline-grid;place-items:center;width:44px;height:44px;margin-right:13px;border:1px solid rgba(40,217,255,.7);border-radius:3px;color:var(--cyan);background:linear-gradient(145deg,rgba(40,217,255,.16),transparent);box-shadow:inset 0 0 20px rgba(40,217,255,.08)}
.actions{display:flex;gap:9px;flex-wrap:wrap}
.button{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:11px 15px;border:1px solid rgba(180,211,229,.2);border-radius:3px;color:#dceaf1;background:rgba(255,255,255,.025);font-size:9px;font-weight:900;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:transform .3s var(--ease),border-color .3s,background .3s,box-shadow .3s}
.button:hover{transform:translateY(-2px);border-color:rgba(40,217,255,.6);background:rgba(40,217,255,.08);box-shadow:0 10px 25px rgba(0,0,0,.2)}
.button.primary{background:linear-gradient(110deg,#1dc8ee,#8cecff 70%,#c7f36b 150%);color:#04131b;border-color:transparent;box-shadow:0 9px 25px rgba(22,190,225,.16)}
.button.primary:hover{background:linear-gradient(110deg,#64e3ff,#c7f36b);color:#04131b}
.eyebrow{display:inline-flex;align-items:center;gap:9px;color:#8cecff;font-size:9px;font-weight:900;letter-spacing:.25em;text-transform:uppercase}
.eyebrow:before{content:"";width:7px;height:7px;border-radius:50%;background:var(--lime);box-shadow:0 0 13px rgba(199,243,107,.7)}
.hero{position:relative;isolation:isolate;overflow:hidden;padding:clamp(58px,8vw,104px) 0 52px;border-bottom:1px solid var(--line)}
.hero:after{content:"FR / 119";position:absolute;z-index:-1;right:-.02em;bottom:-.15em;color:rgba(40,217,255,.055);font-size:clamp(130px,27vw,330px);font-weight:950;letter-spacing:-.12em;line-height:.8;pointer-events:none}
.hero h1{margin:18px 0 22px;font-size:clamp(68px,11vw,132px);line-height:.82;letter-spacing:-.075em;text-transform:uppercase}
.hero h1 span{display:block;color:var(--cyan);text-shadow:0 0 35px rgba(40,217,255,.12)}
.lead{position:relative;max-width:760px;color:#bac8d2;font-size:clamp(15px,1.8vw,18px);line-height:1.85}
.facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:26px 0 54px}
.fact,.panel{position:relative;overflow:hidden;padding:23px;border:1px solid var(--line);border-radius:4px;background:linear-gradient(145deg,rgba(18,31,44,.9),rgba(6,12,19,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.035)}
.fact:after{content:"";position:absolute;left:0;bottom:0;width:38px;height:2px;background:linear-gradient(90deg,var(--cyan),var(--lime))}
.fact small{display:block;color:var(--cyan);font-size:8px;font-weight:900;letter-spacing:.18em;text-transform:uppercase}
.fact strong{display:block;margin-top:8px;font-size:clamp(15px,2vw,21px);line-height:1.2;letter-spacing:-.035em;text-transform:uppercase}
.section{margin-top:34px}
.section h2{margin:8px 0 17px;font-size:clamp(30px,4vw,46px);line-height:.98;letter-spacing:-.055em;text-transform:uppercase}
.section p,.section li{color:var(--muted);line-height:1.9}
.panel{padding:clamp(23px,4vw,38px)}
.panel p:first-child,.panel ul:first-child{margin-top:0}
.panel p:last-child{margin-bottom:0}
.partners{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}
.partner{position:relative;display:grid;place-items:center;min-height:124px;padding:18px;border:1px solid var(--line);border-radius:4px;background:linear-gradient(145deg,rgba(19,32,45,.9),rgba(5,11,18,.98));transition:transform .35s var(--ease),border-color .35s,box-shadow .35s}
.partner:hover{transform:translateY(-5px);border-color:rgba(40,217,255,.45);box-shadow:0 18px 38px rgba(0,0,0,.28),0 0 24px rgba(40,217,255,.05)}
.partner img{width:100%;max-width:190px;height:58px;object-fit:contain;filter:drop-shadow(0 5px 15px rgba(0,0,0,.25));transition:transform .35s var(--ease)}
.partner:hover img{transform:scale(1.05)}
.partner span{font-size:12px;font-weight:850;text-align:center}
.contact{display:flex;justify-content:space-between;gap:22px;align-items:center;padding:clamp(24px,4vw,38px);border:1px solid rgba(40,217,255,.32);border-radius:5px;background:linear-gradient(110deg,rgba(40,217,255,.1),rgba(12,22,32,.96) 58%,rgba(5,11,18,.98));box-shadow:0 24px 65px rgba(0,0,0,.22)}
.contact a{color:#a0efff;overflow-wrap:anywhere;transition:color .2s}
.contact a:hover{color:var(--lime)}
.fine{font-size:11px;color:#8397a6}
.footer{margin-top:42px;padding-top:22px;border-top:1px solid var(--line);color:#8397a6;font-size:11px}
:focus-visible{outline:2px solid #8cecff;outline-offset:4px}
@media(max-width:760px){.page{width:calc(100% - 40px)}.facts{grid-template-columns:repeat(2,minmax(0,1fr))}.partners{grid-template-columns:repeat(2,minmax(0,1fr))}.contact{align-items:flex-start;flex-direction:column}}
@media(max-width:560px){.page{width:calc(100% - 32px);padding-top:12px}.top{align-items:flex-start;flex-direction:column;gap:13px}.actions{width:100%}.button{flex:1}.hero{padding:54px 0 38px}.hero h1{font-size:clamp(58px,16vw,86px)}.facts{gap:8px;margin-bottom:40px}.fact{padding:17px}.fact strong{font-size:15px}.section{margin-top:27px}.partners{gap:8px}.partner{min-height:108px;padding:13px}.partner img{height:46px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important}}
@media print{@page{size:letter;margin:14mm}:root{color-scheme:light;--bg:#fff;--ink:#111;--muted:#444;--line:#cbd5dc;--cyan:#087e9b}body{background:#fff;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}.page{width:100%;padding:0}.top{position:static;background:#fff;backdrop-filter:none}.actions{display:none}.hero{padding:28px 0 18px}.hero h1{font-size:54pt}.lead,.section p,.section li{color:#333}.fact,.panel,.partner{background:#fff;break-inside:avoid}.section{margin-top:20px}.partner img{max-height:42px}.contact{background:#f2fbfd}.footer{color:#555}a{color:#075d75}}
</style>
  <script src="assets/js/media-kit.js" defer></script>
</head>
<body><div class="page">
<header class="top"><div class="brand"><span>FR</span>FREITAS RACING · #119</div><div class="actions"><a class="button" href="index.html">Back to website</a><button class="button primary" id="media-kit-print" type="button">Print / Save PDF</button></div></header>
<main>
<section class="hero"><div class="eyebrow">15-year-old driver · NorCal SxS · #119</div><h1>Mason <span>Freitas.</span></h1><p class="lead">A 15-year-old Northern California racer building a real team, earning partner trust, and preparing for the next chapter in the 2027 RS1 Stock program.</p><p class="lead"><strong>Started racing in 2024. Built the team. Chasing the next level.</strong></p></section>
<div class="facts"><div class="fact"><small>Age</small><strong>15 years old</strong></div><div class="fact"><small>Driver</small><strong>Mason Freitas</strong></div><div class="fact"><small>Race number</small><strong>#119</strong></div><div class="fact"><small>Home base</small><strong>Galt · California</strong></div></div>
<section class="section panel"><div class="eyebrow">01 / Driver overview</div><h2>Experience and direction</h2><p>Mason began racing with NorCal SxS in 2024, returned to competition in 2026, and completed the 2026 season. The program's next planned step is a 2018 Polaris RZR RS1 in the RS1 Stock class for the 2027 season.</p><p>Freitas Racing emphasizes responsible preparation, consistency, learning from each event, and representing partners with appreciation and professionalism. The program is family-supported, with parent/guardian involvement in team administration and communication.</p></section>
<section class="section"><div class="eyebrow">02 / Program</div><h2>2027 RS1 Stock</h2><div class="panel"><ul><li>Planned machine: 2018 Polaris RZR RS1.</li><li>Program focus: dependable preparation, safety equipment, consistency and driver development.</li><li>Season goal: build on lessons from 2026 and continue progressing through NorCal SxS competition.</li></ul></div></section>
<section class="section"><div class="eyebrow">03 / Competition</div><h2>Recent record</h2><div class="panel"><p><strong>2026:</strong> NorCal SxS season completed.</p><p><strong>Podium:</strong> One podium finish reported by the team.</p><p><strong>Next:</strong> Preparing for the 2027 RS1 Stock program. Individual event results will be published when confirmed.</p></div></section>
<section class="section"><div class="eyebrow">04 / Partner network</div><h2>Thank you to our partners</h2><div class="partners">
<div class="partner"><img src="assets/logos/maxxis.svg" alt="Maxxis" width="190" height="58" loading="lazy" decoding="async"></div><div class="partner"><img src="assets/logos/action-offroad.svg" alt="Action Offroad" width="190" height="58" loading="lazy" decoding="async"></div><div class="partner"><img src="assets/logos/amsoil.svg" alt="AMSOIL" width="190" height="58" loading="lazy" decoding="async"></div><div class="partner"><img src="assets/logos/hmf-racing.svg" alt="HMF Racing" width="190" height="58" loading="lazy" decoding="async"></div><div class="partner"><img src="assets/logos/focus-x.svg" alt="Focus X" width="190" height="58" loading="lazy" decoding="async"></div><div class="partner"><img src="assets/logos/spider-graphix.svg" alt="Spider Graphix" width="190" height="58" loading="lazy" decoding="async"></div><div class="partner"><img src="assets/logos/spr-rider-support.svg" alt="SPR Rider Support" width="190" height="58" loading="lazy" decoding="async"></div><div class="partner"><span>Andy Rocha Trucking<br><small>Team supporter</small></span></div>
</div><p class="fine">Official sponsors: Maxxis, Action Offroad, AMSOIL, HMF Racing, Focus X, Spider Graphix, and SPR Rider Support. Team supporter: Andy Rocha Trucking. Thank you for supporting Freitas Racing.</p></section>
<section class="section panel"><div class="eyebrow">Team announcement · 2027</div><h2>Limited availability</h2><p>Mason will be unavailable from January 12 through May or June 2027 and may not check email as often during this period. Replies may take longer than usual. Thank you for your patience.</p></section>
<section class="section"><div class="eyebrow">05 / Team and partner inquiries</div><h2>Connect with the team</h2><div class="contact"><div><strong>Freitas Racing · Mason Freitas #119</strong><p class="fine">Northern California · Galt, California</p><p><a href="mailto:freitasracing.team@gmail.com">freitasracing.team@gmail.com</a></p><p><a href="https://www.instagram.com/masonfreitas119/" target="_blank" rel="noopener noreferrer">@masonfreitas119</a></p></div><div class="eyebrow">Family-supported program</div></div></section>
</main>
<footer class="footer">Freitas Racing · Driver #119 · Partner overview prepared December 2026. Information is provided for team and partner introductions; race results are updated when confirmed.</footer>
</div></body></html>
```


---

## assets/css/site-2026-12-25.css

```css
/* Freitas Racing 2027 — premium editorial motorsport system */
:root{color-scheme:dark;--bg:#080d13;--ink:#f3f7fa;--muted:#a0afbc;--soft:#718595;--line:rgba(177,207,224,.15);--cyan:#42d9ff;--cyan2:#a0efff;--max:1280px;--shadow:0 24px 70px rgba(0,0,0,.38);--fr-void:#05080d;--fr-cyan:#00cfff;--fr-cyan-soft:rgba(0,207,255,.16);--fr-line:rgba(137,190,215,.2);}
*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:100px;background:var(--bg)}body{margin:0;color:var(--ink);background:radial-gradient(ellipse at 78% 0%,rgba(20,105,138,.14),transparent 36rem),linear-gradient(180deg,#080d13,#070b10 55%,#0a1118);font:15px/1.65 Inter,"SF Pro Display",Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}body:before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.09;background-image:linear-gradient(rgba(190,225,240,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(190,225,240,.12) 1px,transparent 1px);background-size:76px 76px;mask-image:linear-gradient(to bottom,black,transparent 72%)}a{color:inherit;text-decoration:none}img{max-width:100%}::selection{background:var(--cyan);color:#03121a}.wrap{width:min(var(--max),calc(100% - 64px));margin-inline:auto}
header{position:sticky;top:0;z-index:50;background:rgba(6,11,16,.86);border-bottom:1px solid var(--line);backdrop-filter:blur(22px) saturate(150%);-webkit-backdrop-filter:blur(22px) saturate(150%)}.nav{min-height:82px;display:flex;align-items:center;justify-content:space-between;gap:25px}.brand{display:flex;align-items:center;gap:12px;min-width:max-content;font-size:11px;font-weight:900;line-height:1.2;letter-spacing:.16em}.brand-mark{width:39px;height:39px;display:grid;place-items:center;border:1px solid var(--cyan);color:var(--cyan);font-size:13px;letter-spacing:-.04em;background:linear-gradient(145deg,rgba(66,217,255,.13),transparent);box-shadow:inset 0 0 18px rgba(66,217,255,.07)}.brand small{display:inline-block;margin-top:5px;font-size:8px;letter-spacing:.16em}.navlinks{display:flex;gap:clamp(13px,2vw,26px);align-items:center;color:#c0ccd5;font-size:9px;font-weight:700;letter-spacing:.13em;text-transform:uppercase}.navlinks a{position:relative;padding:10px 0;transition:color .2s}.navlinks a:after{content:"";position:absolute;left:0;right:100%;bottom:2px;height:1px;background:var(--cyan);transition:right .2s}.navlinks a:hover{color:var(--cyan2)}.navlinks a:hover:after{right:0}.nav-cta{padding:11px 15px;border:1px solid rgba(66,217,255,.42);color:var(--cyan2);font-size:9px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;white-space:nowrap}.nav-cta:hover{background:rgba(66,217,255,.09)}
h1,h2,h3,.footer-title,.support-copy h3,.partner-showcase h3{font-family:"Barlow Condensed","Arial Narrow",Impact,sans-serif;font-weight:800;text-transform:uppercase}.hero{position:relative;isolation:isolate;min-height:720px;display:grid;grid-template-columns:.9fr 1.1fr;align-items:center;gap:clamp(35px,5vw,72px);padding:84px 0 92px;overflow:hidden}.hero:before{content:"";position:absolute;z-index:-1;width:760px;height:760px;right:-300px;top:-100px;border-radius:50%;background:radial-gradient(circle,rgba(29,160,198,.16),transparent 68%);filter:blur(12px)}.hero-copy,.hero-art{position:relative;z-index:1}.eyebrow,.kicker{display:flex;align-items:center;gap:11px;color:var(--cyan);font-size:9px;font-weight:800;letter-spacing:.22em;text-transform:uppercase}.eyebrow:before{content:"";width:29px;height:1px;background:var(--cyan)}h1{margin:26px 0 23px;font-size:clamp(78px,9.5vw,140px);line-height:.78;letter-spacing:-.045em}h1 span{display:block;color:var(--cyan);text-shadow:0 0 32px rgba(66,217,255,.13)}.hero-desc{max-width:475px;margin:0;color:#b5c2cc;font-size:14px;line-height:1.9}.hero-actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:29px}.btn{min-height:46px;display:inline-flex;align-items:center;justify-content:center;padding:13px 18px;border:1px solid rgba(180,210,226,.26);background:rgba(15,27,38,.78);color:var(--ink);font-size:9px;font-weight:800;letter-spacing:.13em;text-transform:uppercase;transition:transform .2s,border-color .2s,background .2s,box-shadow .2s}.btn.primary,.application-card .btn,.support-cta .btn{border-color:transparent;background:linear-gradient(110deg,#40d8ff,#9aeeff);color:#04131b;box-shadow:0 8px 26px rgba(40,183,220,.13)}.btn:hover{transform:translateY(-2px);border-color:var(--cyan);box-shadow:0 9px 26px rgba(0,0,0,.25)}.btn.primary:hover,.application-card .btn:hover,.support-cta .btn:hover{background:linear-gradient(110deg,#a0efff,#49d3ff)}.hero-foot{display:flex;flex-wrap:wrap;gap:14px 20px;margin-top:34px;color:var(--soft);font-size:8px;font-weight:700;letter-spacing:.13em;text-transform:uppercase}.hero-foot span{padding-left:11px;border-left:1px solid rgba(66,217,255,.4)}.hero-foot b{color:#e7f0f5}
.art-frame{position:relative;width:100%;max-width:690px;margin-left:auto;aspect-ratio:1.22/1;overflow:hidden;border:1px solid rgba(66,217,255,.3);background:#111c26;box-shadow:var(--shadow),0 0 50px rgba(20,150,190,.1);clip-path:polygon(0 0,96% 0,100% 6%,100% 100%,5% 100%,0 94%)}.art-frame:before{content:"119";position:absolute;right:1%;top:6%;z-index:1;font-size:clamp(120px,18vw,245px);font-weight:900;line-height:1;letter-spacing:-.12em;color:rgba(255,255,255,.07);pointer-events:none}.art-frame.hero-photo{background-image:linear-gradient(180deg,rgba(3,8,13,.12),rgba(3,8,13,.03) 34%,rgba(3,8,13,.22) 58%,rgba(3,8,13,.9)),linear-gradient(90deg,rgba(3,8,13,.23),transparent 65%),none;background-size:cover;background-position:center 48%;border-color:rgba(105,224,249,.38)}.hero-photo-shade{position:absolute;inset:0;background:linear-gradient(135deg,rgba(4,12,19,.12),transparent 52%,rgba(4,12,19,.28))}.art-grid{position:absolute;inset:0;z-index:1;opacity:.18;background-image:linear-gradient(rgba(216,247,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(216,247,255,.2) 1px,transparent 1px);background-size:48px 48px;mask-image:linear-gradient(to bottom,black,transparent 78%)}.hero-photo-top,.hero-photo-bottom{position:absolute;z-index:3;left:clamp(18px,3vw,30px);right:clamp(18px,3vw,30px);display:flex}.hero-photo-top{top:clamp(18px,3vw,28px);justify-content:space-between;align-items:center;color:#e8faff;font-size:8px;font-weight:800;letter-spacing:.18em}.hero-photo-top span:first-child{padding:9px 12px;border:1px solid rgba(153,235,255,.6);background:rgba(4,13,20,.62);backdrop-filter:blur(8px)}.hero-photo-bottom{bottom:clamp(20px,3vw,32px);flex-direction:column;align-items:flex-start;gap:8px}.hero-photo-bottom strong{max-width:500px;color:#fff;font-size:clamp(33px,4.5vw,62px);line-height:.84;letter-spacing:-.015em;text-shadow:0 3px 24px rgba(0,0,0,.55)}.hero-photo-bottom span{color:#b5f0ff;font-size:8px;font-weight:800;letter-spacing:.2em}.art-line,.art-corner,.art-label{display:none}
.section{position:relative;padding:104px 0;border-top:1px solid var(--line);scroll-margin-top:100px}.section:before{content:"";position:absolute;left:max(32px,calc((100vw - var(--max))/2));top:-1px;width:68px;height:1px;background:var(--cyan);box-shadow:0 0 14px rgba(66,217,255,.45)}.section-head{display:grid;grid-template-columns:1fr .72fr;align-items:end;gap:35px;margin-bottom:44px}.section-head .kicker{margin-bottom:12px}h2{margin:0;color:#f2f7fa;font-size:clamp(50px,7vw,92px);line-height:.84;letter-spacing:-.035em}.section-intro{max-width:480px;margin:0;padding:4px 0 4px 20px;border-left:1px solid rgba(66,217,255,.34);color:var(--muted);font-size:13px;line-height:1.9}.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.stat{position:relative;min-height:130px;display:flex;flex-direction:column;justify-content:center;gap:9px;padding:24px 26px;overflow:hidden;border:1px solid var(--line);background:linear-gradient(145deg,rgba(18,32,45,.94),rgba(8,16,24,.94));transition:transform .2s,border-color .2s}.stat:after{content:"";position:absolute;right:0;bottom:0;width:44px;height:2px;background:var(--cyan);opacity:.65}.stat small{color:var(--cyan);font-size:8px;font-weight:800;letter-spacing:.18em;text-transform:uppercase}.stat strong{font-size:clamp(19px,2.4vw,28px);line-height:1.1;letter-spacing:-.04em;text-transform:uppercase}.stat:hover{transform:translateY(-3px);border-color:rgba(66,217,255,.4)}.driver-portfolio{position:relative;margin-top:14px;padding:clamp(23px,4vw,40px);overflow:hidden;border:1px solid rgba(66,217,255,.3);background:linear-gradient(110deg,rgba(25,117,145,.12),rgba(12,22,32,.94) 48%,rgba(17,31,45,.72))}.driver-portfolio:after{content:"119";position:absolute;right:1%;bottom:-34%;font-size:clamp(150px,25vw,310px);font-weight:900;letter-spacing:-.13em;color:rgba(220,245,255,.025);pointer-events:none}.portfolio-top{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;gap:16px;padding-bottom:19px;border-bottom:1px solid var(--line)}.portfolio-tag{color:var(--soft);font-size:8px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}.portfolio-grid{position:relative;z-index:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;padding-top:25px}.portfolio-grid>div{padding-right:20px;border-right:1px solid var(--line)}.portfolio-grid>div:last-child{border-right:0}.portfolio-year{display:block;margin-bottom:9px;color:var(--cyan);font-size:10px;font-weight:900;letter-spacing:.18em}.portfolio-grid strong{display:block;font-size:20px;line-height:1.1;letter-spacing:-.03em;text-transform:uppercase}.portfolio-grid p{max-width:280px;margin:10px 0 0;color:var(--muted);font-size:11px;line-height:1.8}
.story-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:14px}.story-main,.story-side{min-height:330px;padding:clamp(28px,4.8vw,58px);display:flex;flex-direction:column;justify-content:space-between}.story-main{color:#03131b;background:linear-gradient(135deg,#3bdcff,#8beaff);box-shadow:0 16px 45px rgba(23,174,213,.1)}.story-main .kicker{color:#07506a}.story-main h3{max-width:560px;margin:24px 0 17px;font-size:clamp(42px,6vw,76px);line-height:.84;letter-spacing:-.025em}.story-main p{max-width:490px;margin:0;color:#123c4b;font-size:13px;line-height:1.85}.story-side{border:1px solid var(--line);background:linear-gradient(145deg,rgba(18,31,44,.95),rgba(8,15,23,.96))}.story-side h3{margin:17px 0;font-size:clamp(35px,4.6vw,57px);line-height:.87;letter-spacing:-.025em}.story-side p{max-width:420px;margin:0;color:var(--muted);font-size:12px;line-height:1.9}
.cards,.results{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.card,.result{position:relative;min-height:245px;display:flex;flex-direction:column;justify-content:space-between;gap:20px;padding:26px;border:1px solid var(--line);background:linear-gradient(145deg,rgba(18,31,44,.92),rgba(8,15,22,.95));transition:transform .2s,border-color .2s}.card:before,.result:before{content:"";position:absolute;top:0;left:0;width:42px;height:2px;background:var(--cyan)}.card-top,.result .kicker{color:var(--cyan);font-size:8px;font-weight:800;letter-spacing:.18em;text-transform:uppercase}.card h3{margin:0 0 13px;font-size:clamp(27px,3.2vw,39px);line-height:.9;letter-spacing:-.02em}.card p,.result p{margin:0;color:var(--muted);font-size:11px;line-height:1.85}.card:hover,.result:hover{transform:translateY(-4px);border-color:rgba(66,217,255,.4)}.result-number{color:var(--cyan);font-family:"Barlow Condensed",Impact,sans-serif;font-size:clamp(53px,7vw,83px);line-height:.85;letter-spacing:-.025em}.result-label{font-size:13px;font-weight:800;line-height:1.3;text-transform:uppercase}.result p{margin-top:9px}
.support-dashboard{position:relative;display:grid;grid-template-columns:1.15fr .85fr;gap:28px;padding:clamp(26px,4.5vw,52px);overflow:hidden;border:1px solid rgba(66,217,255,.32);background:radial-gradient(ellipse at 80% 0%,rgba(66,217,255,.12),transparent 44%),linear-gradient(145deg,#111e2b,#080e15 70%);box-shadow:var(--shadow)}.support-dashboard:before{content:"FREITAS RACING / SUPPORT";position:absolute;right:20px;top:17px;color:#718b9d;font-size:8px;font-weight:800;letter-spacing:.2em}.support-copy,.support-counter{position:relative;z-index:1}.support-copy .kicker{margin-bottom:13px}.support-copy h3{margin:0;font-size:clamp(36px,5vw,61px);line-height:.86;letter-spacing:-.025em}.support-copy p{max-width:490px;margin:17px 0;color:var(--muted);font-size:12px;line-height:1.9}.support-cta{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:22px}.support-cta .support-method{color:#9bb0bf;font-size:9px}.support-disclaimer{margin-top:14px!important;color:#718696!important;font-size:9px!important}.support-counter{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:25px;border:1px solid rgba(66,217,255,.22);background:rgba(2,8,14,.48)}.support-counter-label{color:#91a9ba;font-size:8px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}.support-amount{margin:14px 0;color:var(--cyan);font-size:clamp(58px,8vw,90px);font-weight:900;line-height:1;letter-spacing:-.08em;font-variant-numeric:tabular-nums}.support-bar{width:100%;height:4px;margin:8px 0 13px;overflow:hidden;background:#1b2a36}.support-bar span{display:block;width:0;height:100%;background:var(--cyan)}.support-caption{color:#8096a7;font-size:8px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}
.application-block{margin-top:26px;padding:clamp(22px,4vw,36px);border:1px solid var(--line);background:linear-gradient(145deg,rgba(15,27,39,.96),rgba(7,13,20,.98))}.application-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:20px}.application-head h3{margin:8px 0 0;font-size:clamp(28px,3.4vw,41px);line-height:.95;letter-spacing:-.02em}.application-head p{max-width:390px;margin:0;color:var(--muted);font-size:11px;line-height:1.8}.application-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}.application-card{min-height:220px;display:flex;flex-direction:column;align-items:flex-start;gap:13px;padding:23px;border:1px solid var(--line);background:rgba(3,10,16,.65);transition:border-color .2s,transform .2s}.application-card:hover{transform:translateY(-3px);border-color:rgba(66,217,255,.4)}.app-index{color:var(--cyan);font-size:8px;font-weight:800;letter-spacing:.16em}.application-card h4{margin:0;font-size:20px;line-height:1.1;letter-spacing:-.03em;text-transform:uppercase}.application-card p{flex:1;margin:0;color:var(--muted);font-size:11px;line-height:1.8}.application-card .btn{margin-top:4px}.application-note{margin:14px 0 0;color:#7d91a1;font-size:9px;line-height:1.7}
#partners{isolation:isolate;overflow:hidden}#partners:after{content:"PARTNER NETWORK / FR119";position:absolute;z-index:-1;right:-2%;top:11%;color:rgba(210,240,250,.025);font-size:clamp(46px,9vw,120px);font-weight:900;letter-spacing:-.09em;white-space:nowrap;pointer-events:none}.partner-showcase{position:relative;display:grid;grid-template-columns:1fr auto;align-items:end;gap:26px;margin:0 0 17px;padding:clamp(24px,4vw,42px);overflow:hidden;border:1px solid rgba(66,217,255,.3);background:linear-gradient(110deg,rgba(35,160,191,.13),rgba(12,22,32,.96) 52%,rgba(16,29,43,.9))}.partner-showcase:before{content:"";position:absolute;inset:0 0 0 auto;width:40%;background:repeating-linear-gradient(135deg,transparent 0 16px,rgba(66,217,255,.045) 16px 17px);mask-image:linear-gradient(90deg,transparent,black)}.partner-showcase>*{position:relative;z-index:1}.partner-showcase-label{margin-bottom:11px;color:var(--cyan);font-size:8px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}.partner-showcase h3{max-width:650px;margin:0;font-size:clamp(31px,4.5vw,57px);line-height:.9;letter-spacing:-.02em}.partner-showcase p{max-width:530px;margin:15px 0 0;color:var(--muted);font-size:11px;line-height:1.85}.partner-showcase-stat{min-width:140px;padding-left:25px;border-left:1px solid rgba(66,217,255,.3);text-align:right}.partner-showcase-stat strong{display:block;color:var(--cyan);font-size:clamp(52px,6vw,76px);line-height:.82;letter-spacing:-.07em}.partner-showcase-stat span{display:block;margin-top:11px;color:#91a8b8;font-size:8px;font-weight:700;letter-spacing:.15em;text-transform:uppercase}.sponsors{position:relative;z-index:1;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.sponsor{position:relative;min-width:0;min-height:180px;display:grid;grid-template-rows:auto 1fr auto;gap:14px;padding:21px;border:1px solid rgba(150,190,211,.18);background:linear-gradient(155deg,rgba(19,33,48,.96),rgba(6,12,19,.98));overflow:hidden;transition:transform .22s,border-color .22s,box-shadow .22s}.sponsor:after{content:"";position:absolute;left:0;bottom:0;width:0;height:2px;background:var(--cyan);transition:width .25s}.sponsor:hover{transform:translateY(-4px);border-color:rgba(66,217,255,.6);box-shadow:0 15px 35px rgba(0,0,0,.22)}.sponsor:hover:after{width:100%}.sponsor-num{color:#8299aa;font-size:8px;font-weight:800;letter-spacing:.15em;text-transform:uppercase}.sponsor img{width:100%;max-width:230px;height:66px;align-self:center;justify-self:center;object-fit:contain;opacity:.96;transition:transform .22s}.sponsor:hover img{transform:scale(1.035)}.sponsor small{padding-top:11px;border-top:1px solid rgba(66,217,255,.12);color:#7f95a5;font-size:8px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}.partner-footer{display:flex;align-items:center;justify-content:space-between;gap:24px;margin-top:20px;padding:20px 23px;border:1px solid var(--line);background:rgba(6,13,20,.72)}.partner-count{color:var(--cyan);font-size:43px;font-weight:900;line-height:.85;letter-spacing:-.08em}.partner-count small{display:block;margin-top:8px;color:#8ca2b1;font-size:8px;letter-spacing:.16em}.partner-footer .thanks{max-width:450px;margin:0;color:#b7c5cf;font-size:11px;line-height:1.8}.partner-note{color:var(--cyan);font-size:8px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}
.contact-panel{position:relative;display:grid;grid-template-columns:1fr .8fr;align-items:center;gap:35px;padding:clamp(30px,5vw,58px);overflow:hidden;background:linear-gradient(120deg,#37d8ff,#91eaff);color:#04131b;box-shadow:0 18px 55px rgba(22,173,211,.1)}.contact-panel:after{content:"FR / 119";position:absolute;right:2%;top:-14%;color:rgba(255,255,255,.16);font-size:clamp(85px,14vw,175px);font-weight:900;letter-spacing:-.1em;pointer-events:none}.contact-panel>*{position:relative;z-index:1}.contact-panel .kicker{color:#07536b}.contact-panel h2{margin:12px 0;font-size:clamp(48px,6.8vw,86px);color:#04131b}.contact-panel p{max-width:430px;margin:0;color:#12475a;font-size:12px;line-height:1.85}.contact-links{display:flex;flex-direction:column;gap:10px}.contact-links a{width:fit-content;max-width:100%;padding:11px 13px;border:1px solid rgba(3,30,42,.28);font-size:11px;font-weight:800;overflow-wrap:anywhere;transition:background .2s}.contact-links a:hover{background:rgba(255,255,255,.2)}.contact-links p{margin-top:5px;font-size:10px}
footer{padding-top:35px;padding-bottom:24px;border-top:1px solid var(--line)}.footer-top{display:flex;justify-content:space-between;align-items:end;gap:25px;padding:20px 0 30px}.footer-title{margin-top:9px;font-size:clamp(31px,4.5vw,52px);line-height:.9;letter-spacing:-.02em}.footer-links{display:flex;gap:19px;flex-wrap:wrap;color:#9eb0bd;font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase}.footer-links a:hover,.counter:hover{color:var(--cyan)}.media-kit{display:flex;justify-content:space-between;align-items:center;gap:18px;margin:8px 0 18px;padding:18px 20px;border:1px solid var(--line);background:rgba(13,23,33,.65)}.media-kit div{display:flex;flex-direction:column;gap:4px}.media-kit strong{font-size:12px;text-transform:uppercase}.media-kit span{color:var(--muted);font-size:10px}.media-kit a{padding:10px 13px;border:1px solid rgba(66,217,255,.3);color:var(--cyan2);font-size:8px;font-weight:800;letter-spacing:.13em;text-transform:uppercase}.media-kit a:hover{background:rgba(66,217,255,.08)}.counter{display:inline-block;margin:4px 0 15px;color:#8397a6;font-size:9px;letter-spacing:.08em}.copyright{display:flex;justify-content:space-between;gap:15px;padding-top:15px;border-top:1px solid var(--line);color:#657887;font-size:8px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}:focus-visible{outline:2px solid var(--cyan2);outline-offset:4px}
@media(max-width:1050px){.wrap{width:min(var(--max),calc(100% - 48px))}.nav{gap:15px}.navlinks{gap:13px;font-size:8px}.hero{min-height:650px;gap:30px}.sponsors{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:800px){html{scroll-padding-top:124px}.wrap{width:calc(100% - 40px)}.nav{min-height:0;display:grid;grid-template-columns:1fr auto;gap:8px 15px;padding:13px 0}.brand{grid-column:1;grid-row:1}.nav-cta{grid-column:2;grid-row:1}.navlinks{grid-column:1/-1;grid-row:2;gap:22px;overflow-x:auto;white-space:nowrap;padding:5px 1px 2px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.navlinks::-webkit-scrollbar{display:none}.navlinks a{flex:0 0 auto}.hero{grid-template-columns:1fr;min-height:0;padding:72px 0 65px;gap:32px}.hero-copy{padding:0}h1{font-size:clamp(76px,14vw,116px)}.art-frame{max-width:none;aspect-ratio:1.45/1}.hero-photo-bottom strong{font-size:clamp(36px,7vw,56px)}.section{padding:82px 0}.section-head{grid-template-columns:1fr;gap:20px;margin-bottom:34px}.section-intro{max-width:620px}.story-grid{grid-template-columns:1fr}.story-main,.story-side{min-height:270px}.cards,.results{grid-template-columns:1fr 1fr}.support-dashboard{grid-template-columns:1fr}.support-counter{min-height:190px}.sponsors{grid-template-columns:repeat(2,minmax(0,1fr))}.contact-panel{grid-template-columns:1fr;gap:24px}}
@media(max-width:560px){.wrap{width:calc(100% - 32px)}.nav{padding:11px 0}.brand{font-size:10px;gap:9px}.brand-mark{width:34px;height:34px}.brand small{font-size:7px}.nav-cta{padding:9px 11px;font-size:8px}.navlinks{gap:19px;font-size:8px}.hero{padding:60px 0 56px;gap:28px}h1{font-size:clamp(66px,16vw,90px);margin:23px 0 19px}.hero-desc{font-size:13px;line-height:1.8}.hero-actions{margin-top:23px}.btn{min-height:44px;padding:12px 14px;font-size:8px}.hero-foot{gap:12px 15px;margin-top:26px;font-size:7px}.art-frame{aspect-ratio:1.08/1;clip-path:none}.hero-photo-top{font-size:7px}.hero-photo-bottom strong{font-size:clamp(32px,8vw,44px)}.hero-photo-bottom span{font-size:7px}.section{padding:68px 0}.section:before{left:16px}h2{font-size:clamp(48px,12vw,68px)}.section-intro{padding-left:15px;font-size:12px}.stats{grid-template-columns:1fr;gap:8px}.stat{min-height:90px;padding:19px 20px}.portfolio-top{align-items:flex-start;flex-direction:column}.portfolio-grid{grid-template-columns:1fr;gap:18px}.portfolio-grid>div{padding:0 0 17px;border-right:0;border-bottom:1px solid var(--line)}.portfolio-grid>div:last-child{padding-bottom:0;border-bottom:0}.story-main,.story-side{min-height:245px;padding:25px}.cards,.results{grid-template-columns:1fr}.card,.result{min-height:210px;padding:23px}.support-dashboard{padding:23px 18px;gap:20px}.support-dashboard:before{right:13px;top:10px;font-size:6px}.support-copy h3{font-size:39px}.support-cta{align-items:flex-start;flex-direction:column}.support-counter{padding:19px}.application-head{display:block}.application-head p{margin-top:10px}.application-grid{grid-template-columns:1fr}.application-card{min-height:200px;padding:20px}.partner-showcase{grid-template-columns:1fr;padding:22px}.partner-showcase-stat{min-width:0;text-align:left;border-left:0;border-top:1px solid rgba(66,217,255,.3);padding:17px 0 0}.sponsors{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.sponsor{min-height:142px;padding:14px 11px;gap:10px}.sponsor img{height:47px}.sponsor-num,.sponsor small{font-size:7px;letter-spacing:.1em}.partner-footer{align-items:flex-start;flex-direction:column;padding:18px;gap:12px}.partner-note{white-space:normal}.contact-panel{padding:27px 22px}.contact-panel h2{font-size:55px}.contact-links a{font-size:10px}.footer-top{align-items:flex-start;flex-direction:column}.footer-links{gap:14px}.media-kit{align-items:flex-start;flex-direction:column;padding:16px}.copyright{flex-direction:column;gap:7px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
/* Partner wall refinement — eight balanced, premium sponsor plates */
#partners .section-head{margin-bottom:38px}
#partners .partner-showcase{min-height:205px}
#partners .sponsors{grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}
#partners .sponsor{min-height:196px;padding:22px;background:linear-gradient(150deg,rgba(22,39,55,.98),rgba(7,14,22,.99) 72%);border-color:rgba(150,190,211,.2)}
#partners .sponsor img{height:76px;max-width:245px;padding:8px 12px}
#partners .sponsor small{letter-spacing:.12em}
#partners .sponsor-new{border-color:rgba(66,217,255,.62);background:radial-gradient(ellipse at 50% 35%,rgba(66,217,255,.12),transparent 65%),linear-gradient(150deg,rgba(20,43,59,.99),rgba(7,14,22,.99) 72%);box-shadow:inset 0 0 0 1px rgba(66,217,255,.08),0 12px 35px rgba(0,0,0,.18)}
#partners .sponsor-new:before{content:"NEW PARTNER";position:absolute;top:0;right:0;padding:6px 9px;background:var(--cyan);color:#04131b;font-size:7px;font-weight:900;letter-spacing:.13em}
#partners .sponsor-new:after{width:100%;opacity:.85}
#partners .partner-footer{min-height:96px}
@media(max-width:800px){#partners .sponsors{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){#partners .sponsors{gap:9px}#partners .sponsor{min-height:155px;padding:15px 12px}#partners .sponsor img{height:56px;padding:5px}}


/* Quality pass: keyboard entry, linked partner cards, and image stability */
.skip-link{position:fixed;left:16px;top:12px;z-index:1000;padding:12px 16px;transform:translateY(-160%);background:var(--cyan);color:#04131b;font-size:12px;font-weight:900;letter-spacing:.06em;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.skip-link:focus{transform:translateY(0);outline:3px solid #fff;outline-offset:3px}
.sponsor-link{display:grid;color:inherit;text-decoration:none;cursor:pointer}
.sponsor-link:focus-visible{outline:3px solid var(--cyan2);outline-offset:4px;border-color:var(--cyan)}
.sponsor-link:focus-visible img{transform:scale(1.025)}
.media-kit-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.media-kit-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:42px}
.media-kit-actions a:last-child{border-color:rgba(150,190,211,.2);color:#a9bac7}
img{height:auto}
@media(max-width:560px){.media-kit-actions{width:100%;flex-direction:column;align-items:stretch}.media-kit-actions a{width:100%}}

/* Spotlight feature: make the young driver / ambitious team story unmistakable */
.digital-feature{position:relative;margin-top:16px;padding:clamp(25px,4.6vw,48px);overflow:hidden;border:1px solid rgba(66,217,255,.34);background:radial-gradient(ellipse at 88% 15%,rgba(66,217,255,.13),transparent 36%),linear-gradient(115deg,rgba(17,31,44,.98),rgba(5,12,19,.98) 72%);box-shadow:0 22px 65px rgba(0,0,0,.24)}
.digital-feature:after{content:"15";position:absolute;right:7%;top:-25%;font-size:clamp(180px,28vw,340px);font-weight:900;line-height:1;color:rgba(219,245,255,.025);letter-spacing:-.12em;pointer-events:none}
.digital-feature-top{position:relative;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:15px;padding-bottom:18px;border-bottom:1px solid var(--line)}
.digital-feature-stamp{color:#8299aa;font-size:8px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.digital-feature-main{position:relative;z-index:1;display:grid;grid-template-columns:1fr auto;align-items:center;gap:35px;padding-top:30px}
.digital-feature-main h3{margin:0;font-size:clamp(39px,5.8vw,72px);line-height:.86;letter-spacing:-.03em}
.digital-feature-main p{max-width:630px;margin:18px 0 0;color:var(--muted);font-size:12px;line-height:1.9}
.digital-feature-side{min-width:190px;padding:23px;border-left:1px solid rgba(66,217,255,.34)}
.digital-feature-side span,.digital-feature-side small{display:block;color:var(--cyan);font-size:8px;font-weight:800;letter-spacing:.17em}
.digital-feature-side strong{display:block;margin:12px 0;color:#f4f9fc;font-family:"Barlow Condensed","Arial Narrow",Impact,sans-serif;font-size:clamp(45px,6vw,74px);line-height:.78;letter-spacing:-.04em}
.digital-feature-side small{color:#8ca4b4;font-size:7px;line-height:1.7}
@media(max-width:800px){.digital-feature-main{grid-template-columns:1fr;gap:23px}.digital-feature-side{min-width:0;border-left:0;border-top:1px solid rgba(66,217,255,.34);padding:18px 0 0}.digital-feature-side strong{font-size:58px}}
@media(max-width:560px){.digital-feature{padding:23px 18px}.digital-feature-top{align-items:flex-start;flex-direction:column}.digital-feature-stamp{font-size:7px}.digital-feature-main h3{font-size:43px}.digital-feature-main p{font-size:11px}}

/* Impact upgrade: stronger opening story and a clear, credible proof strip */
.hero-proof{max-width:590px;margin-top:29px;padding:20px 22px;border-left:2px solid var(--cyan);background:linear-gradient(90deg,rgba(66,217,255,.075),transparent 90%);display:grid;gap:9px}
.proof-index{color:var(--cyan);font-size:8px;font-weight:900;letter-spacing:.19em;text-transform:uppercase}
.hero-proof strong{font-family:"Barlow Condensed","Arial Narrow",Impact,sans-serif;font-size:clamp(22px,2.7vw,31px);line-height:1.04;letter-spacing:.01em;text-transform:uppercase}
.hero-proof p{margin:0;color:var(--muted);font-size:10px;line-height:1.75}
.hero-proof a{width:max-content;max-width:100%;margin-top:2px;color:var(--cyan2);font-size:9px;font-weight:800;letter-spacing:.11em;text-transform:uppercase;text-decoration:none}
.hero-proof a:hover{color:#fff}
.partner-proofline{display:flex;justify-content:space-between;gap:15px;padding:14px 2px 16px;color:#7f9aa9;font-size:7px;font-weight:900;letter-spacing:.16em;text-transform:uppercase}
@media(max-width:800px){.hero-proof{max-width:none}.partner-proofline{flex-direction:column;gap:6px}}
@media(max-width:560px){.hero-proof{padding:17px 16px;margin-top:22px}.hero-proof strong{font-size:24px}.hero-proof p{font-size:10px}.partner-proofline{font-size:6px}}

/* Lighthouse / audit fixes: mobile readability, lighter rendering, and responsive text */
@media(max-width:800px){
  body{font-size:16px;line-height:1.7}
  .eyebrow,.kicker,.navlinks,.nav-cta,.brand,.hero-foot,.hero-photo-top,.hero-photo-bottom span,.btn,.card-top,.result .kicker,.app-index,.sponsor-num,.sponsor small,.partner-showcase-label,.partner-showcase-stat span,.partner-count small,.partner-note,.support-counter-label,.support-caption,.support-cta .support-method,.support-disclaimer,.application-note,.portfolio-tag,.media-kit a,.counter,.footer-links,.copyright{font-size:11px;letter-spacing:.08em}
  .stat small,.portfolio-year,.hero-proof .proof-index,.digital-feature-stamp{font-size:11px}
  .hero-desc,.section-intro,.portfolio-grid p,.story-main p,.story-side p,.card p,.result p,.support-copy p,.application-head p,.application-card p,.partner-showcase p,.partner-footer .thanks,.contact-panel p,.contact-links p,.media-kit span{font-size:14px;line-height:1.75}
  .contact-links a,.application-card h4,.result-label{font-size:15px}
  .partner-count{font-size:38px}
  header{backdrop-filter:none;-webkit-backdrop-filter:none}
  .hero:before{filter:none}
}
@media(max-width:560px){
  .eyebrow,.kicker,.navlinks,.nav-cta,.brand,.hero-foot,.hero-photo-top,.hero-photo-bottom span,.btn,.card-top,.result .kicker,.app-index,.sponsor-num,.sponsor small,.partner-showcase-label,.partner-showcase-stat span,.partner-count small,.partner-note,.support-counter-label,.support-caption,.support-cta .support-method,.support-disclaimer,.application-note,.portfolio-tag,.media-kit a,.counter,.footer-links,.copyright{font-size:11px}
  .hero-desc,.section-intro,.portfolio-grid p,.story-main p,.story-side p,.card p,.result p,.support-copy p,.application-head p,.application-card p,.partner-showcase p,.partner-footer .thanks,.contact-panel p,.contact-links p,.media-kit span{font-size:14px}
  .hero-photo-top{letter-spacing:.06em}
}
/* Avoid expensive decorative blur/filter effects on lower-powered devices */
@media(max-width:800px){body:before{mask-image:none;opacity:.045}}

/* Performance: prioritized hero image and lighter sticky header compositing */
.art-frame.hero-photo{position:relative}
.hero-background-image{position:absolute;inset:0;width:100%;height:100%;display:block;object-fit:cover;object-position:center 48%;}
.hero-photo-shade{z-index:1}
.art-grid{z-index:2}
.hero-photo-top,.hero-photo-bottom{z-index:3}
header{backdrop-filter:none;-webkit-backdrop-filter:none;background:rgba(6,11,16,.97)}


/* === Immersive Freitas Racing experience === */
/* Freitas Racing immersive experience — logo intro, motion system, and responsive effects */

#fr-intro{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;overflow:hidden;background:#05090e;color:#f5fbff;transition:opacity .7s ease,visibility .7s ease}
#fr-intro:before,#fr-intro:after{content:"";position:absolute;inset:-30%;pointer-events:none}
#fr-intro:before{background:repeating-linear-gradient(116deg,transparent 0 78px,rgba(66,217,255,.055) 79px,transparent 81px);transform:translateX(-18%);animation:fr-lines 2.6s ease-out both}
#fr-intro:after{inset:auto;width:min(80vw,760px);height:1px;background:linear-gradient(90deg,transparent,var(--fr-cyan),#fff,var(--fr-cyan),transparent);box-shadow:0 0 24px 4px rgba(66,217,255,.45);animation:fr-sweep 1.2s .35s ease-out both}
#fr-intro.is-done{opacity:0;visibility:hidden;pointer-events:none}
.fr-intro-inner{position:relative;z-index:1;display:grid;justify-items:center;gap:17px;text-align:center}
.fr-intro-mark{display:grid;place-items:center;width:112px;height:112px;border:1px solid rgba(66,217,255,.75);color:var(--fr-cyan);font-size:54px;font-weight:1000;letter-spacing:-.12em;box-shadow:0 0 0 9px rgba(66,217,255,.035),0 0 65px rgba(66,217,255,.15);animation:fr-mark-in .75s cubic-bezier(.2,.8,.2,1) both}
.fr-intro-name{font-size:clamp(19px,4vw,30px);font-weight:950;letter-spacing:.28em;animation:fr-word-in .7s .28s both}
.fr-intro-sub{color:#8ea6b5;font-size:9px;font-weight:800;letter-spacing:.28em;text-transform:uppercase;animation:fr-word-in .7s .48s both}
#fr-progress{position:fixed;top:0;left:0;z-index:120;display:block;width:0;height:3px;background:linear-gradient(90deg,#159cc5,#42d9ff,#d8faff);box-shadow:0 0 12px rgba(66,217,255,.6);pointer-events:none}
.fr-ticker{overflow:hidden;border-top:1px solid rgba(66,217,255,.13);border-bottom:1px solid rgba(66,217,255,.2);background:#0a121a}
.fr-ticker-track{display:flex;width:max-content;animation:fr-marquee 34s linear infinite}
.fr-ticker-group{display:flex;align-items:center;gap:28px;padding:12px 14px;color:#a9c1cf;font-size:9px;font-weight:900;letter-spacing:.2em;white-space:nowrap}
.fr-ticker-group span:after{content:"✦";margin-left:28px;color:var(--fr-cyan)}
.fr-ticker:hover .fr-ticker-track{animation-play-state:paused}
.js-motion [data-reveal]{opacity:0;transform:translate3d(0,32px,0);transition:opacity .75s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
.js-motion [data-reveal].is-visible{opacity:1;transform:translate3d(0,0,0)}
.js-motion [data-reveal="left"]{transform:translate3d(-38px,0,0)}
.js-motion [data-reveal="right"]{transform:translate3d(38px,0,0)}
.js-motion [data-reveal].is-visible{transform:translate3d(0,0,0)}
.hero h1{animation:fr-hero-title .9s .12s both}
.hero-desc{animation:fr-word-in .75s .28s both}
.hero-actions{animation:fr-word-in .75s .4s both}
.hero-art{animation:fr-art-in 1s .16s cubic-bezier(.2,.8,.2,1) both}
.hero-photo{isolation:isolate}
.hero-photo:after{content:"";position:absolute;z-index:4;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 25%,rgba(66,217,255,.13) 48%,transparent 62%);transform:translateX(-120%);animation:fr-photo-glint 1.4s 1s ease-out both}
.hero-background-image{transition:transform .8s cubic-bezier(.2,.7,.2,1),filter .8s}
.hero-photo:hover .hero-background-image{transform:scale(1.045);filter:saturate(1.14)}
.section{position:relative}
.section .section-head h2{transition:color .3s}
.section .section-head h2:hover{color:var(--fr-cyan-soft)}
.card,.result,.application-card,.sponsor,.stat,.story-main,.story-side{transition:transform .35s cubic-bezier(.2,.7,.2,1),border-color .3s,box-shadow .35s}
.card:hover,.result:hover,.application-card:hover,.sponsor:hover,.stat:hover{transform:translateY(-6px);border-color:rgba(66,217,255,.58);box-shadow:0 18px 45px rgba(0,0,0,.24),0 0 24px rgba(66,217,255,.055)}
.partner-showcase-stat strong{display:inline-block;animation:fr-number-pulse 3.5s ease-in-out infinite}
.contact-panel{background-size:180% 180%;animation:fr-contact-glow 9s ease-in-out infinite}
.footer-title{background:linear-gradient(90deg,#f4f9fc 0%,#42d9ff 48%,#f4f9fc 90%);background-size:220% auto;color:transparent;background-clip:text;-webkit-background-clip:text;animation:fr-title-shine 8s linear infinite}
@keyframes fr-lines{to{transform:translateX(0)}}
@keyframes fr-sweep{0%{transform:translateX(-70vw);opacity:0}25%{opacity:1}100%{transform:translateX(70vw);opacity:0}}
@keyframes fr-mark-in{0%{opacity:0;transform:scale(.72) rotate(-9deg);filter:blur(8px)}70%{opacity:1;transform:scale(1.06) rotate(1deg);filter:blur(0)}100%{transform:scale(1) rotate(0)}}
@keyframes fr-word-in{from{opacity:0;transform:translateY(14px);letter-spacing:.42em}to{opacity:1;transform:translateY(0)}}
@keyframes fr-hero-title{from{opacity:0;transform:translateY(24px);filter:blur(5px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
@keyframes fr-art-in{from{opacity:0;transform:translate3d(35px,0,0) scale(.96);clip-path:inset(0 0 0 18%)}to{opacity:1;transform:none;clip-path:inset(0)}}
@keyframes fr-photo-glint{to{transform:translateX(120%)}}
@keyframes fr-marquee{to{transform:translateX(-50%)}}
@keyframes fr-number-pulse{0%,100%{text-shadow:0 0 0 rgba(66,217,255,0)}50%{text-shadow:0 0 22px rgba(66,217,255,.35)}}
@keyframes fr-contact-glow{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes fr-title-shine{to{background-position:220% center}}
@media(max-width:800px){.fr-ticker-group{font-size:8px;padding:10px 12px}.fr-intro-mark{width:90px;height:90px;font-size:44px}.fr-intro-name{letter-spacing:.2em}}
@media(hover:none){.card:hover,.result:hover,.application-card:hover,.sponsor:hover,.stat:hover{transform:none;box-shadow:none}.fr-ticker-track{animation-duration:46s}}
@media(prefers-reduced-motion:reduce){#fr-intro,.fr-intro-mark,.fr-intro-name,.fr-intro-sub,.fr-ticker-track,.hero h1,.hero-desc,.hero-actions,.hero-art,.hero-photo:after,.contact-panel,.footer-title,.partner-showcase-stat strong{animation:none!important;transition:none!important}#fr-intro{display:none!important}.js-motion [data-reveal]{opacity:1!important;transform:none!important;transition:none!important}}

/* Progressive enhancement: never block content when JavaScript is unavailable. */
#fr-intro{display:none}body.js-intro #fr-intro{display:grid}

/* Keep off-canvas reveal and intro motion from creating horizontal page scroll. */
html,body{overflow-x:clip}
@media(max-width:800px){.hero-art{min-width:0}}


/* === 2027 season experience: calendar, machine, media archive, and FAQ === */
.fr-calendar,.fr-machine,.fr-media,.fr-faq{position:relative}
.calendar-feature{display:grid;grid-template-columns:220px 1fr 220px;align-items:stretch;gap:28px;padding:clamp(22px,4vw,42px);border:1px solid rgba(66,217,255,.28);background:linear-gradient(120deg,rgba(13,29,41,.98),rgba(7,13,20,.96));position:relative;overflow:hidden}
.calendar-feature:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 30%,rgba(66,217,255,.07) 50%,transparent 70%);transform:translateX(-100%);animation:fr-calendar-scan 7s ease-in-out infinite}
.calendar-date{display:flex;flex-direction:column;justify-content:center;border-right:1px solid rgba(66,217,255,.24);padding-right:24px}
.calendar-date span,.calendar-date b,.calendar-status,.roadmap article>span,.machine-specs small,.media-tile figcaption span,.media-bottom>span{font-size:9px;font-weight:900;letter-spacing:.17em;color:#8fa9b9}
.calendar-date strong{font-size:clamp(70px,10vw,112px);line-height:.95;letter-spacing:-.09em;color:#42d9ff}
.calendar-date b{margin-top:8px;color:#f4fbff}
.calendar-info{align-self:center;position:relative;z-index:1}
.calendar-info h3,.machine-copy h3{font-size:clamp(26px,4vw,42px);line-height:1.08;letter-spacing:-.045em;margin:12px 0}
.calendar-info p,.machine-copy p{color:#aebdca;max-width:560px;font-size:14px;line-height:1.8}
.calendar-status{display:inline-flex;align-items:center;gap:9px;margin-top:12px;color:#a8eaff}
.calendar-status i{width:7px;height:7px;border-radius:50%;background:#42d9ff;box-shadow:0 0 13px #42d9ff}
.calendar-side{border-left:1px solid rgba(66,217,255,.2);padding-left:24px;display:flex;flex-direction:column;justify-content:center;gap:18px;position:relative;z-index:1}
.calendar-side strong{font-size:17px;line-height:1.8;letter-spacing:.08em;color:#eaf8ff}
.roadmap{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:16px}
.roadmap article{padding:22px;border:1px solid rgba(164,193,211,.16);background:rgba(13,21,29,.75);transition:transform .3s,border-color .3s}
.roadmap article:hover{transform:translateY(-5px);border-color:rgba(66,217,255,.5)}
.roadmap h3{font-size:20px;margin:17px 0 8px}
.roadmap p{font-size:13px;color:#aab9c6;line-height:1.75;margin:0}
.machine-feature{display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(24px,5vw,64px);align-items:center}
.machine-photo{position:relative;overflow:hidden;min-height:340px;background:#0b1219;border:1px solid rgba(66,217,255,.2)}
.machine-photo:after{content:"";position:absolute;inset:45% 0 0;background:linear-gradient(transparent,rgba(3,8,13,.8))}
.machine-photo img{width:100%;height:100%;min-height:340px;display:block;object-fit:cover;transition:transform .8s}
.machine-photo:hover img{transform:scale(1.045)}
.machine-photo>span{position:absolute;z-index:1;left:20px;bottom:18px;font-size:9px;letter-spacing:.2em;font-weight:900}
.machine-copy{padding:10px 0}
.machine-specs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;margin:25px 0;border-top:1px solid rgba(164,193,211,.16)}
.machine-specs>div{padding:15px 10px 15px 0;border-bottom:1px solid rgba(164,193,211,.16);display:grid;gap:6px}
.machine-specs strong{font-size:14px}
.text-link{display:inline-block;color:#a0efff;text-decoration:none;font-size:11px;font-weight:900;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid rgba(66,217,255,.45);padding-bottom:7px}
.text-link:hover{color:#fff;border-color:#fff}
.media-grid{display:grid;grid-template-columns:1.35fr 1fr 1fr;grid-template-rows:290px;gap:14px}
.media-tile{position:relative;overflow:hidden;margin:0;background:#0c131a;border:1px solid rgba(164,193,211,.16);min-width:0}
.media-tile img{width:100%;height:100%;display:block;object-fit:cover;transition:transform .7s,filter .7s;filter:saturate(.82)}
.media-tile:hover img{transform:scale(1.055);filter:saturate(1.12)}
.media-tile:after{content:"";position:absolute;inset:40% 0 0;background:linear-gradient(transparent,rgba(2,7,11,.88));pointer-events:none}
.media-tile figcaption{position:absolute;z-index:1;left:18px;right:18px;bottom:17px;display:grid;gap:6px}
.media-tile figcaption strong{font-size:20px}
.media-bottom{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:18px}
.faq-list{max-width:900px;margin-inline:auto;border-top:1px solid rgba(164,193,211,.2)}
.faq-list details{border-bottom:1px solid rgba(164,193,211,.2);padding:0 4px}
.faq-list summary{list-style:none;cursor:pointer;position:relative;padding:21px 42px 21px 4px;font-size:16px;font-weight:800}
.faq-list summary::-webkit-details-marker{display:none}
.faq-list summary:after{content:"+";position:absolute;right:8px;top:15px;font-size:25px;font-weight:400;color:#42d9ff;transition:transform .25s}
.faq-list details[open] summary:after{transform:rotate(45deg)}
.faq-list details p{margin:0;padding:0 44px 22px 4px;max-width:720px;color:#aebdca;font-size:14px;line-height:1.8}
@keyframes fr-calendar-scan{0%,35%{transform:translateX(-100%)}70%,100%{transform:translateX(100%)}}
@media(max-width:850px){.calendar-feature{grid-template-columns:160px 1fr}.calendar-side{grid-column:1/-1;border-left:0;border-top:1px solid rgba(66,217,255,.2);padding:18px 0 0;flex-direction:row;align-items:center;justify-content:space-between}.calendar-side strong{font-size:13px}.machine-feature{grid-template-columns:1fr}.machine-photo,.machine-photo img{min-height:280px}.media-grid{grid-template-columns:1fr 1fr;grid-template-rows:250px 220px}.media-tile-large{grid-column:1/-1}}
@media(max-width:560px){.calendar-feature{grid-template-columns:1fr;gap:18px}.calendar-date{border-right:0;border-bottom:1px solid rgba(66,217,255,.24);padding:0 0 17px}.calendar-date strong{font-size:76px}.calendar-side{grid-column:auto}.roadmap{grid-template-columns:1fr}.media-grid{grid-template-columns:1fr;grid-template-rows:260px 220px 220px}.media-tile-large{grid-column:auto}.media-bottom{align-items:flex-start;flex-direction:column}.machine-photo,.machine-photo img{min-height:230px}}
@media(prefers-reduced-motion:reduce){.calendar-feature:after,.machine-photo img,.media-tile img,.roadmap article,.faq-list summary:after{animation:none!important;transition:none!important}}


/* Text-led RS1 and archive panels: no added photography. */
.machine-visual{position:relative;isolation:isolate;overflow:hidden;min-height:340px;display:flex;flex-direction:column;justify-content:space-between;padding:clamp(24px,4vw,42px);border:1px solid rgba(66,217,255,.28);background:radial-gradient(ellipse at 72% 44%,rgba(66,217,255,.16),transparent 38%),linear-gradient(135deg,#101e2a,#070d13 72%);color:#f4fbff}
.machine-visual-grid{position:absolute;inset:0;z-index:-1;opacity:.28;background-image:linear-gradient(rgba(66,217,255,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(66,217,255,.14) 1px,transparent 1px);background-size:34px 34px;mask-image:linear-gradient(120deg,#000,transparent 85%)}
.machine-visual-kicker,.machine-visual-label{font-size:9px;font-weight:900;letter-spacing:.2em;color:#9cb6c5}
.machine-visual strong{font-size:clamp(100px,19vw,220px);line-height:.72;letter-spacing:-.11em;color:#42d9ff;text-shadow:0 0 45px rgba(66,217,255,.15)}
.machine-visual-label{color:#e8f7ff}
.media-archive{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.media-archive>div{min-height:190px;padding:24px;display:flex;flex-direction:column;justify-content:flex-end;border:1px solid rgba(164,193,211,.18);background:linear-gradient(145deg,rgba(19,35,48,.95),rgba(7,13,20,.98));transition:transform .3s,border-color .3s}
.media-archive>div:hover{transform:translateY(-5px);border-color:rgba(66,217,255,.5)}
.media-archive span{font-size:9px;font-weight:900;letter-spacing:.16em;color:#42d9ff}
.media-archive strong{margin-top:14px;font-size:24px;letter-spacing:-.03em}
.media-archive p{margin:8px 0 0;color:#aebdca;font-size:13px;line-height:1.7}
@media(max-width:560px){.machine-visual{min-height:250px}.media-archive{grid-template-columns:1fr}.media-archive>div{min-height:145px}}
@media(prefers-reduced-motion:reduce){.media-archive>div{transition:none!important}}


/* 2027 updates: announcement, results ledger, progress tracker and partner feature. */
.availability-banner{border-bottom:1px solid rgba(66,217,255,.24);background:linear-gradient(100deg,rgba(12,34,47,.98),rgba(7,14,21,.98))}.availability-inner{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:22px;padding:17px 0}.availability-tag,.announcement-pin{font-size:9px;font-weight:950;letter-spacing:.16em;color:#42d9ff}.availability-inner h2{font-size:15px;margin:0 0 4px}.availability-inner p{font-size:12px;color:#aebdca;margin:0;line-height:1.65}.availability-link{color:#a0efff;text-decoration:none;font-size:10px;font-weight:900;letter-spacing:.08em;white-space:nowrap}.hero-actions{flex-wrap:wrap}.program-tracker,.results-ledger{margin-top:22px;padding:clamp(20px,3vw,30px);border:1px solid rgba(66,217,255,.2);background:linear-gradient(145deg,rgba(13,26,37,.96),rgba(7,13,20,.98))}.tracker-heading,.ledger-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:20px}.tracker-heading h3,.ledger-heading h3{font-size:25px;line-height:1.1;margin:8px 0 0}.tracker-overall{display:inline-flex;align-items:center;gap:9px;color:#a0efff;font-size:9px;font-weight:900;letter-spacing:.13em}.tracker-overall i{width:7px;height:7px;border-radius:50%;background:#42d9ff;box-shadow:0 0 12px #42d9ff}.tracker-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.tracker-grid article{display:grid;grid-template-columns:34px 1fr auto;align-items:center;gap:12px;padding:16px;border:1px solid rgba(164,193,211,.14);background:rgba(4,10,16,.5)}.tracker-index{font-size:18px;font-weight:950;color:#42d9ff}.tracker-grid strong{font-size:13px}.tracker-grid p{font-size:11px;color:#9eafbc;line-height:1.6;margin:4px 0 0}.tracker-state,.ledger-status{font-size:8px;font-weight:900;letter-spacing:.1em;color:#9eafbc}.state-active,.ledger-status{color:#9deaff}.tracker-note,.ledger-note{font-size:10px;color:#8298a7;margin:16px 0 0}.ledger-heading>span{font-size:10px;color:#8fa5b3}.ledger-scroll{overflow-x:auto}.race-ledger{width:100%;border-collapse:collapse;text-align:left;min-width:590px}.race-ledger th{padding:11px 13px;color:#8fa9b9;font-size:9px;letter-spacing:.14em;text-transform:uppercase;border-bottom:1px solid rgba(66,217,255,.28)}.race-ledger td{padding:15px 13px;border-bottom:1px solid rgba(164,193,211,.13);font-size:12px;color:#d9e5ec}.ledger-pending{color:#b9c7d0}.fr-updates{padding-top:20px}.announcement-card{display:grid;grid-template-columns:1fr 150px;gap:24px;padding:clamp(22px,4vw,36px);border:1px solid rgba(66,217,255,.32);background:radial-gradient(ellipse at 90% 10%,rgba(66,217,255,.12),transparent 36%),linear-gradient(130deg,#101e2a,#070d13)}.announcement-meta{grid-column:1/-1;display:flex;justify-content:space-between;gap:15px;padding-bottom:15px;border-bottom:1px solid rgba(164,193,211,.16)}.announcement-meta time{font-size:9px;color:#8fa5b3;letter-spacing:.12em}.announcement-content h3{font-size:clamp(25px,4vw,38px);margin:9px 0}.announcement-content p{max-width:700px;color:#b3c2ce;font-size:14px;line-height:1.8}.announcement-date{align-self:center;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:130px;border-left:1px solid rgba(66,217,255,.25);color:#42d9ff}.announcement-date strong{font-size:35px;letter-spacing:-.06em}.announcement-date span{font-size:11px;font-weight:900;letter-spacing:.2em}.updates-footnote{font-size:10px;color:#8298a7;margin-top:12px}.partner-spotlight{display:grid;grid-template-columns:1fr minmax(180px,280px);gap:25px;align-items:center;margin:18px 0 22px;padding:clamp(20px,3vw,30px);border:1px solid rgba(66,217,255,.25);background:linear-gradient(110deg,rgba(13,31,44,.98),rgba(7,13,20,.98))}.spotlight-copy h3{font-size:clamp(22px,3vw,32px);margin:8px 0}.spotlight-copy p{max-width:600px;color:#aebdca;font-size:13px;line-height:1.75}.spotlight-logo{min-height:100px;display:grid;place-items:center;padding:20px;background:#f5f7f8;border-radius:3px}.spotlight-logo img{width:100%;max-width:220px;height:auto;max-height:68px;object-fit:contain}.contact-availability{max-width:360px;padding:12px;border-left:2px solid #42d9ff;background:rgba(66,217,255,.06);color:#aebdca;font-size:11px;line-height:1.65}@media(max-width:800px){.availability-inner{grid-template-columns:1fr;gap:7px;padding:14px 0}.availability-link{justify-self:start}.tracker-grid article{grid-template-columns:28px 1fr}.tracker-state{grid-column:2}.partner-spotlight{grid-template-columns:1fr}.spotlight-logo{max-width:320px;width:100%}}@media(max-width:560px){.tracker-heading,.ledger-heading{align-items:flex-start;flex-direction:column}.tracker-grid{grid-template-columns:1fr}.announcement-card{grid-template-columns:1fr}.announcement-meta{flex-direction:column}.announcement-date{align-items:flex-start;min-height:0;border-left:0;border-top:1px solid rgba(66,217,255,.25);padding-top:16px}.announcement-date strong{font-size:28px}}


/* FREITAS RACING 2130 — titanium interface design system */

html{scroll-behavior:smooth;scroll-padding-top:112px;background:var(--fr-void)}
body{
  background:
    radial-gradient(ellipse at 50% -18%,rgba(34,113,145,.14),transparent 42%),
    linear-gradient(180deg,#070c12 0%,#05080d 58%,#070d14 100%);
  color:#edf6fb;
}
body:before{
  content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.15;
  background-image:linear-gradient(rgba(111,186,215,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(111,186,215,.08) 1px,transparent 1px);
  background-size:64px 64px;
  mask-image:linear-gradient(to bottom,black,transparent 78%);
}
::selection{background:rgba(85,227,255,.28);color:#fff}
header{
  background:rgba(4,8,13,.84);
  border-bottom:1px solid rgba(85,227,255,.2);
  -webkit-backdrop-filter:blur(22px) saturate(145%);
  backdrop-filter:blur(22px) saturate(145%);
  box-shadow:0 12px 38px rgba(0,0,0,.2);
}
.brand-mark{
  border-color:rgba(85,227,255,.8);
  background:linear-gradient(145deg,rgba(85,227,255,.13),rgba(85,227,255,.015));
  box-shadow:inset 0 0 18px rgba(85,227,255,.08),0 0 22px rgba(85,227,255,.08);
}
.navlinks a{
  position:relative;transition:color .2s ease;
}
.navlinks a:after{
  content:"";position:absolute;left:0;right:100%;bottom:-9px;height:1px;
  background:var(--fr-cyan);box-shadow:0 0 10px var(--fr-cyan);transition:right .22s ease;
}
.navlinks a:hover,.navlinks a:focus-visible{color:#f4fcff}
.navlinks a:hover:after,.navlinks a:focus-visible:after{right:0}
.nav-cta,.btn{
  border-radius:2px;
  border-color:rgba(85,227,255,.55);
  background:linear-gradient(120deg,rgba(85,227,255,.09),rgba(85,227,255,.015));
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.018);
  transition:transform .22s ease,border-color .22s ease,background .22s ease,box-shadow .22s ease;
}
.nav-cta:hover,.btn:hover{
  transform:translateY(-2px);border-color:var(--fr-cyan);
  background:rgba(85,227,255,.12);box-shadow:0 8px 28px rgba(0,0,0,.22),0 0 22px rgba(85,227,255,.09);
}
.hero{
  position:relative;isolation:isolate;
  min-height:clamp(620px,78vh,850px);
}
.hero:before{
  content:"FR / SYSTEM 2130";position:absolute;top:28px;right:0;
  color:rgba(150,186,204,.38);font-size:8px;font-weight:900;letter-spacing:.24em;
}
.hero h1{
  letter-spacing:-.075em;
  text-shadow:0 8px 45px rgba(0,0,0,.32);
}
.hero h1 span{
  color:var(--fr-cyan);
  text-shadow:0 0 34px rgba(85,227,255,.2);
}
.future-status{
  display:flex;align-items:center;flex-wrap:wrap;gap:10px;
  width:max-content;max-width:100%;margin:18px 0 20px;padding:9px 12px;
  border:1px solid rgba(85,227,255,.22);
  background:linear-gradient(100deg,rgba(85,227,255,.075),rgba(10,20,29,.55));
  color:#a8bac7;font-size:8px;font-weight:900;letter-spacing:.16em;
}
.future-status-dot{
  width:6px;height:6px;border-radius:50%;background:var(--fr-cyan);
  box-shadow:0 0 12px rgba(85,227,255,.9);
}
.future-status strong{color:#e8faff}
.future-status-divider{height:12px;width:1px;background:rgba(151,190,211,.28)}
.future-status-code{color:#718b9b}
.hero-art .art-frame{
  border:1px solid rgba(85,227,255,.28);
  box-shadow:0 25px 80px rgba(0,0,0,.42),0 0 42px rgba(85,227,255,.07);
}
.hero-art .art-frame:before{
  content:"";position:absolute;z-index:4;inset:12px;border:1px solid rgba(210,239,250,.18);
  pointer-events:none;
}
.hero-photo-shade{
  background:linear-gradient(180deg,rgba(3,8,13,.05) 20%,rgba(3,8,13,.12) 45%,rgba(3,8,13,.88) 100%);
}
.hero-photo-top,.hero-photo-bottom span{
  font-size:8px;letter-spacing:.2em;font-weight:900;text-shadow:0 2px 12px #000;
}
.section{
  position:relative;
  border-top:1px solid rgba(151,190,211,.09);
}
.section .section-head h2{
  letter-spacing:-.065em;
  text-wrap:balance;
}
.section .section-head .kicker,.eyebrow,.kicker{
  color:#79e8ff;
}
.card,.result,.application-card,.sponsor,.stat,.story-main,.story-side{
  border:1px solid var(--fr-line);
  background:linear-gradient(145deg,rgba(16,29,41,.9),rgba(7,13,20,.94));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.025),0 18px 45px rgba(0,0,0,.12);
  border-radius:3px;
}
.card:hover,.result:hover,.application-card:hover,.sponsor:hover,.stat:hover{
  border-color:rgba(85,227,255,.42);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.035),0 18px 50px rgba(0,0,0,.24),0 0 26px rgba(85,227,255,.055);
}
.program-tracker,.results-ledger,.announcement-card,.partner-spotlight,.machine-visual,.media-archive>div{
  border-color:rgba(85,227,255,.23);
  border-radius:3px;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.025),0 24px 60px rgba(0,0,0,.16);
}
.availability-banner{
  background:linear-gradient(100deg,rgba(10,25,36,.98),rgba(5,10,16,.98));
  border-bottom-color:rgba(85,227,255,.28);
}
.availability-tag,.announcement-pin,.tracker-index,.tracker-overall,.state-active{
  color:var(--fr-cyan);
}
.fr-ticker{
  border-top:1px solid rgba(85,227,255,.12);
  border-bottom:1px solid rgba(85,227,255,.18);
  background:rgba(7,14,21,.92);
}
.fr-ticker-group span{color:#9db1bf}
.fr-ticker-group span:first-child{color:var(--fr-cyan)}
.machine-visual{
  background:
    radial-gradient(ellipse at 72% 44%,rgba(85,227,255,.17),transparent 38%),
    linear-gradient(135deg,#101d29,#060b11 76%);
}
.machine-visual strong{color:var(--fr-cyan);text-shadow:0 0 55px rgba(85,227,255,.2)}
#partners .sponsor{
  background:linear-gradient(145deg,rgba(18,31,43,.88),rgba(6,11,17,.98));
  border-color:rgba(151,190,211,.19);
}
#partners .sponsor:hover{border-color:rgba(85,227,255,.48)}
.contact-availability{
  border-left-color:var(--fr-cyan);
  background:linear-gradient(100deg,rgba(85,227,255,.09),rgba(85,227,255,.025));
}
footer{
  border-top:1px solid rgba(85,227,255,.18);
  background:linear-gradient(180deg,rgba(8,16,24,.96),#04070b);
}
a:focus-visible,button:focus-visible,summary:focus-visible{
  outline:2px solid var(--fr-cyan);outline-offset:4px;
}
@media(max-width:800px){
  .hero{min-height:0}
  .hero:before{top:14px;font-size:7px}
  .future-status{margin:14px 0 18px}
}
@media(max-width:560px){
  html{scroll-padding-top:145px}
  .future-status{gap:7px;padding:8px 9px;font-size:7px;letter-spacing:.12em}
  .future-status-code{width:100%;padding-left:13px}
  .hero-art .art-frame:before{inset:8px}
}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .navlinks a,.navlinks a:after,.nav-cta,.btn{transition:none!important}
}


/* Four confirmed 2027 schedule cards: balanced at every breakpoint. */
.roadmap.race-schedule{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:850px){.roadmap.race-schedule{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.roadmap.race-schedule{grid-template-columns:1fr}}


/* ELECTRIC VENOM palette refresh — color-only; preserve all existing layout and sizing. */

::selection{background:#00cfff;color:#031018}
body{
  background:
    radial-gradient(ellipse at 82% 4%,rgba(0,207,255,.11),transparent 34rem),
    radial-gradient(ellipse at 12% 48%,rgba(8,126,171,.10),transparent 42rem),
    linear-gradient(180deg,#05070d 0%,#070d16 56%,#05080e 100%);
}
.brand-mark{color:#00cfff;border-color:#00cfff;box-shadow:inset 0 0 18px rgba(0,207,255,.12),0 0 20px rgba(0,207,255,.10)}
.navlinks a:hover,.navlinks a:focus-visible,.footer-links a:hover,.counter:hover{color:#8be9ff}
.nav-cta{border-color:rgba(0,207,255,.62);color:#8be9ff}
.hero h1 span{color:#00cfff;text-shadow:0 0 12px rgba(0,207,255,.28),0 0 38px rgba(8,126,171,.24)}
.hero:before{background:radial-gradient(circle,rgba(0,207,255,.18),transparent 69%);filter:blur(14px)}
.art-frame,.hero-art .art-frame{border-color:rgba(0,207,255,.48);box-shadow:0 25px 80px rgba(0,0,0,.42),0 0 42px rgba(0,207,255,.11)}
.eyebrow,.kicker,.section .section-head .kicker{color:#8be9ff}
.section:before{background:linear-gradient(90deg,#00cfff,#087eab);box-shadow:0 0 16px rgba(0,207,255,.5)}
.btn.primary,.application-card .btn,.support-cta .btn{
  background:linear-gradient(110deg,#00cfff 0%,#8be9ff 58%,#087eab 100%);
  color:#031018;
  box-shadow:0 8px 28px rgba(0,174,220,.2);
}
.btn.primary:hover,.application-card .btn:hover,.support-cta .btn:hover{background:linear-gradient(110deg,#8be9ff,#00cfff 58%,#087eab)}
.story-main,.contact-panel{
  background:linear-gradient(120deg,#00cfff 0%,#8be9ff 48%,#087eab 100%);
  color:#031018;
  box-shadow:0 18px 55px rgba(0,174,220,.14);
}
.story-main .kicker,.contact-panel .kicker{color:#06445a}
.story-main p,.contact-panel p{color:#123b4c}
.card:before,.result:before,.stat:after{background:linear-gradient(90deg,#00cfff,#087eab)}
.card:hover,.result:hover,.application-card:hover,.sponsor:hover,.stat:hover{border-color:rgba(0,207,255,.58)}
.support-dashboard,.partner-showcase,.calendar-feature,.announcement-card,.partner-spotlight{
  border-color:rgba(0,207,255,.32);
  background-color:#08131e;
}
.support-amount,.result-number,.calendar-date strong,.machine-visual strong,.partner-showcase-stat strong{color:#00cfff}
.machine-visual{
  background:
    radial-gradient(ellipse at 72% 44%,rgba(0,207,255,.2),transparent 38%),
    radial-gradient(ellipse at 20% 90%,rgba(8,126,171,.15),transparent 42%),
    linear-gradient(135deg,#101d29,#050a12 76%);
}
.text-link,.availability-link,.nav-cta,.media-kit a{color:#8be9ff}
.fr-ticker{border-color:rgba(0,207,255,.22);background:rgba(5,12,20,.94)}
.fr-ticker-group span:first-child,.availability-tag,.announcement-pin,.tracker-index{color:#00cfff}
.calendar-status i,.tracker-overall i,.future-status-dot{background:#00cfff;box-shadow:0 0 13px #00cfff}
footer{border-top-color:rgba(0,207,255,.24)}

```


---

## assets/css/site-2026-12-26.css

```css
/* FREITAS RACING — TITANIUM / CYAN DESIGN SYSTEM · 2026-12-26
   Additive visual layer: original page content, assets and interactions remain intact. */
:root{
  --bg:#05090e;--ink:#f5f8fb;--muted:#a4b2bf;--soft:#738596;
  --cyan:#00cfff;--cyan2:#8be9ff;--line:rgba(161,198,218,.16);
  --fr-void:#03070b;--fr-cyan:#00cfff;--fr-cyan-soft:rgba(0,207,255,.14);
  --fr-line:rgba(139,233,255,.2);--shadow:0 28px 90px rgba(0,0,0,.48);
}
html{background:#05090e;scroll-padding-top:108px}
body{
 background:
  radial-gradient(ellipse at 86% 4%,rgba(0,145,190,.13),transparent 34rem),
  radial-gradient(ellipse at 0% 38%,rgba(0,207,255,.045),transparent 28rem),
  linear-gradient(180deg,#05090e 0%,#080e15 52%,#05090e 100%);
}
body:before{opacity:.055;background-size:92px 92px}
header{background:rgba(4,8,13,.82);border-bottom-color:rgba(139,233,255,.16);box-shadow:0 12px 35px rgba(0,0,0,.18)}
.nav{min-height:88px}
.brand-mark{width:44px;height:44px;border-color:rgba(0,207,255,.75);background:linear-gradient(145deg,rgba(0,207,255,.18),rgba(255,255,255,.015));box-shadow:inset 0 0 22px rgba(0,207,255,.1),0 0 22px rgba(0,207,255,.07)}
.navlinks{gap:clamp(10px,1.55vw,21px);font-size:8px;letter-spacing:.12em}
.nav-cta{padding:13px 18px;border-color:rgba(0,207,255,.6);background:linear-gradient(135deg,rgba(0,207,255,.12),rgba(0,207,255,.025));box-shadow:inset 0 0 18px rgba(0,207,255,.04)}
.hero{min-height:760px;grid-template-columns:.88fr 1.12fr;gap:clamp(32px,5.4vw,84px);padding-top:92px;padding-bottom:104px}
.hero:before{width:900px;height:900px;right:-390px;top:-150px;background:radial-gradient(circle,rgba(0,207,255,.17),transparent 67%)}
.eyebrow,.kicker{letter-spacing:.24em}
h1{font-size:clamp(84px,10.5vw,154px);letter-spacing:-.055em}
h1 span{color:#f6fbff;text-shadow:3px 3px 0 rgba(0,207,255,.52),0 0 38px rgba(0,207,255,.18)}
.hero-desc{max-width:500px;font-size:14px;color:#b9c6d0}
.future-status{border:1px solid rgba(0,207,255,.22);background:linear-gradient(90deg,rgba(0,207,255,.08),rgba(255,255,255,.018));box-shadow:inset 3px 0 0 var(--cyan)}
.btn{border-radius:2px;min-height:49px;letter-spacing:.15em}
.btn.primary{background:linear-gradient(110deg,#00bde9,#9af0ff);box-shadow:0 10px 30px rgba(0,180,220,.18)}
.art-frame{max-width:760px;aspect-ratio:1.16/1;border:1px solid rgba(139,233,255,.4);box-shadow:0 32px 90px rgba(0,0,0,.55),0 0 0 8px rgba(255,255,255,.018),0 0 65px rgba(0,174,220,.12);clip-path:polygon(0 0,96% 0,100% 5%,100% 100%,4% 100%,0 95%)}
.art-frame:after{content:"";position:absolute;z-index:2;inset:12px;border:1px solid rgba(255,255,255,.14);pointer-events:none}
.art-frame:before{color:rgba(255,255,255,.09);text-shadow:0 5px 28px rgba(0,0,0,.5)}
.hero-photo-bottom strong{font-size:clamp(38px,5vw,70px);text-shadow:0 4px 30px rgba(0,0,0,.8)}
.hero-photo-top span:first-child{border-color:rgba(139,233,255,.55);background:rgba(2,9,15,.72)}
.hero-foot{gap:13px 23px}
.hero-proof{border-top-color:rgba(0,207,255,.25)}
.section{padding:116px 0;border-top-color:rgba(161,198,218,.12)}
.section:before{width:96px;height:2px;box-shadow:0 0 20px rgba(0,207,255,.55)}
.section-head{margin-bottom:50px}
h2{font-size:clamp(56px,7.6vw,102px);letter-spacing:-.045em}
.section-intro{border-left:2px solid rgba(0,207,255,.45);color:#aebdca}
.stat,.card,.result,.story-side,.application-block,.application-card{
 background:linear-gradient(145deg,rgba(19,31,43,.88),rgba(6,12,19,.96));
 border-color:rgba(161,198,218,.15);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.025);
}
.stat{min-height:145px}
.stat:after{width:58px;height:2px;box-shadow:0 0 14px rgba(0,207,255,.4)}
.driver-portfolio,.program-tracker,.results-ledger,.calendar-feature,.contact-panel{
 border-color:rgba(0,207,255,.24);
 background:linear-gradient(135deg,rgba(12,30,42,.94),rgba(5,11,18,.98) 65%,rgba(9,22,32,.96));
 box-shadow:0 22px 70px rgba(0,0,0,.2),inset 0 1px 0 rgba(255,255,255,.035);
}
.story-main{background:linear-gradient(135deg,#00bfe9,#a1efff);box-shadow:0 22px 60px rgba(0,177,220,.12)}
.story-side{background:linear-gradient(145deg,#111e2a,#070d14)}
.digital-feature{border-color:rgba(0,207,255,.25);background:linear-gradient(110deg,rgba(0,207,255,.08),rgba(7,14,22,.96) 60%)}
.card,.result{min-height:260px}
.card:before,.result:before{width:58px;height:2px;box-shadow:0 0 14px rgba(0,207,255,.4)}
.card:hover,.result:hover,.stat:hover,.application-card:hover{border-color:rgba(0,207,255,.48);box-shadow:0 18px 42px rgba(0,0,0,.24),0 0 25px rgba(0,207,255,.045)}
.program-tracker,.results-ledger{margin-top:18px}
.calendar-feature{gap:0}
.calendar-date{background:linear-gradient(145deg,#0c2431,#07121c);border-right:1px solid rgba(0,207,255,.2)}
.calendar-date strong{color:var(--cyan);text-shadow:0 0 32px rgba(0,207,255,.15)}
.calendar-info{padding:clamp(24px,4vw,48px)}
.calendar-side{background:linear-gradient(145deg,rgba(0,207,255,.1),rgba(5,12,19,.6))}
.partner-showcase{border-color:rgba(0,207,255,.3);background:linear-gradient(110deg,rgba(0,207,255,.1),rgba(9,18,27,.97) 55%,rgba(15,29,42,.9))}
.sponsor{background:linear-gradient(145deg,rgba(22,34,46,.82),rgba(6,12,19,.95));border-color:rgba(161,198,218,.14);transition:transform .25s,border-color .25s,box-shadow .25s}
.sponsor:hover{transform:translateY(-4px);border-color:rgba(0,207,255,.42);box-shadow:0 18px 42px rgba(0,0,0,.3),0 0 24px rgba(0,207,255,.05)}
.sponsor img{filter:drop-shadow(0 5px 15px rgba(0,0,0,.22))}
.partner-footer{border-color:rgba(0,207,255,.2)}
.contact-panel{padding:clamp(28px,5vw,60px)}
.contact-links a{color:#9cecff}
footer{border-top-color:rgba(0,207,255,.22)}
.footer-title{letter-spacing:-.04em}
.footer-links a:hover,.text-link:hover{color:var(--cyan2)}
#fr-progress{background:linear-gradient(90deg,#00a9d4,#a1efff);box-shadow:0 0 12px rgba(0,207,255,.45)}
#fr-intro{background:radial-gradient(ellipse at 50% 42%,rgba(0,207,255,.12),transparent 32rem),#04080d}
.fr-intro-mark{border-color:rgba(0,207,255,.75);box-shadow:0 0 45px rgba(0,207,255,.1)}
.fr-ticker{border-block-color:rgba(0,207,255,.15);background:#050a10}
.availability-banner{border-bottom-color:rgba(0,207,255,.2);background:linear-gradient(90deg,rgba(0,207,255,.06),rgba(8,15,23,.92))}
::selection{background:#00cfff;color:#031019}
@media(max-width:1000px){
 .nav{min-height:82px}.navlinks{gap:14px}.hero{min-height:0;padding:80px 0 88px}
}
@media(max-width:800px){
 .hero{padding:70px 0 76px;gap:36px}
 .section{padding:82px 0}
 .section-head{margin-bottom:32px}
}
@media(max-width:560px){
 .hero{padding:58px 0 62px}
 h1{font-size:clamp(76px,18vw,108px)}
 .section{padding:70px 0}
 .stat{min-height:116px;padding:18px}
 .driver-portfolio{padding:22px}
 .hero-photo-top,.hero-photo-bottom{left:17px;right:17px}
}
@media(prefers-reduced-motion:reduce){
 *,*::before,*::after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
}
/* Driver dedication / closing footer message */
.footer-dedication{
  position:relative;isolation:isolate;overflow:hidden;
  margin:42px 0 34px;padding:clamp(28px,5vw,58px);
  border:1px solid rgba(0,207,255,.27);
  background:radial-gradient(ellipse at 92% 0%,rgba(0,207,255,.12),transparent 34rem),linear-gradient(145deg,rgba(14,29,41,.96),rgba(5,10,16,.98));
  box-shadow:0 24px 70px rgba(0,0,0,.28),inset 0 1px 0 rgba(255,255,255,.035);
}
.footer-dedication:before{content:"FR / 119";position:absolute;right:clamp(20px,4vw,48px);top:18px;color:rgba(139,233,255,.12);font-size:clamp(34px,7vw,76px);font-weight:900;letter-spacing:-.06em;pointer-events:none}
.footer-dedication .kicker{color:#80e7ff;font-size:9px;letter-spacing:.24em}
.footer-dedication h2{position:relative;max-width:760px;margin:16px 0 22px;font-size:clamp(38px,6vw,68px);line-height:.98;letter-spacing:-.045em}
.footer-dedication>p{position:relative;max-width:760px;color:#b7c5d0;font-size:14px;line-height:1.85}
.footer-dedication>p strong{color:#f4fbff}
.footer-dedication blockquote{position:relative;margin:28px 0 0;padding:18px 22px;border-left:2px solid #00cfff;background:rgba(0,207,255,.055);color:#eafaff;font-size:clamp(16px,2.3vw,21px);font-weight:700}
.footer-dedication blockquote cite{display:block;margin-top:9px;color:#8deaff;font-size:10px;font-style:normal;letter-spacing:.12em;text-transform:uppercase}
.footer-hours{position:relative;display:flex;align-items:center;gap:18px;margin-top:30px;padding-top:22px;border-top:1px solid rgba(139,233,255,.16)}
.footer-hours strong{flex:none;color:#00cfff;font-size:clamp(25px,4vw,38px);letter-spacing:-.04em}
.footer-hours span{max-width:440px;color:#9eafbc;font-size:11px;line-height:1.7;letter-spacing:.08em;text-transform:uppercase}
@media(max-width:560px){.footer-dedication{margin:30px 0 26px;padding:25px 21px}.footer-hours{align-items:flex-start;flex-direction:column;gap:6px}}


/* Cinematic FR entrance sequence */
#fr-intro{background:radial-gradient(ellipse at 50% 48%,rgba(0,207,255,.16),transparent 26rem),linear-gradient(145deg,#03070b 0%,#07121b 52%,#020509 100%)}
#fr-intro:before{inset:-35%;opacity:.8;background:linear-gradient(90deg,transparent 49.8%,rgba(0,207,255,.11) 50%,transparent 50.2%),linear-gradient(rgba(0,207,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(0,207,255,.045) 1px,transparent 1px);background-size:auto,58px 58px,58px 58px;mask-image:radial-gradient(ellipse at center,#000 8%,transparent 72%);transform:perspective(500px) rotateX(58deg) scale(1.8);animation:fr-intro-grid 3.1s ease-out both}
#fr-intro:after{height:2px;animation:fr-sweep 1.5s .35s ease-out both}
.fr-intro-inner{gap:13px;width:min(90vw,620px)}
.fr-intro-hud{position:absolute;left:clamp(18px,4vw,54px);right:clamp(18px,4vw,54px);display:flex;justify-content:space-between;gap:16px;color:rgba(169,215,231,.48);font-size:9px;font-weight:850;letter-spacing:.2em}
.fr-intro-hud-top{top:clamp(20px,4vw,48px)}
.fr-intro-hud-bottom{bottom:clamp(22px,4vw,48px);color:rgba(0,207,255,.68)}
.fr-intro-hud i,.fr-intro-overline span{display:inline-block;width:6px;height:6px;margin:0 7px 1px;border-radius:50%;background:#00cfff;box-shadow:0 0 12px #00cfff}
.fr-intro-overline{color:#85eaff;font-size:9px;font-weight:900;letter-spacing:.3em;animation:fr-word-in .6s .1s both}
.fr-intro-mark{position:relative;width:clamp(108px,17vw,142px);height:clamp(108px,17vw,142px);border:1px solid rgba(0,207,255,.8);background:linear-gradient(145deg,rgba(0,207,255,.12),rgba(255,255,255,.015));clip-path:polygon(0 0,78% 0,100% 22%,100% 100%,22% 100%,0 78%);box-shadow:0 0 0 8px rgba(0,207,255,.035),0 0 80px rgba(0,207,255,.2);animation:fr-mark-in .85s cubic-bezier(.2,.8,.2,1) both}
.fr-intro-mark span{font-size:clamp(52px,8vw,70px);font-style:italic;letter-spacing:-.15em;text-shadow:0 0 26px rgba(0,207,255,.3)}
.fr-intro-mark i{position:absolute;inset:9px;border:1px solid rgba(255,255,255,.1);clip-path:inherit}
.fr-intro-name{font-size:clamp(25px,5vw,43px);letter-spacing:.22em;animation:fr-word-in .65s .28s both}
.fr-intro-name em{color:#00cfff;font-style:normal}
.fr-intro-sub{color:#9ab0bf;font-size:10px;letter-spacing:.32em;animation:fr-word-in .65s .42s both}
.fr-intro-sub b{color:#00cfff}
.fr-intro-tagline{margin-top:10px;color:#dcebf2;font-size:10px;font-weight:900;letter-spacing:.2em;animation:fr-word-in .65s .58s both}
.fr-intro-tagline strong{color:#00cfff}
.fr-intro-loading{width:min(270px,65vw);height:2px;margin-top:9px;overflow:hidden;background:rgba(157,205,222,.15)}
.fr-intro-loading span{display:block;width:100%;height:100%;background:linear-gradient(90deg,transparent,#00cfff,#e6fbff);transform:scaleX(0);transform-origin:left;animation:fr-intro-load 2.65s .12s cubic-bezier(.3,.6,.2,1) forwards}
.fr-intro-footnote{color:rgba(160,193,208,.55);font-size:8px;font-weight:800;letter-spacing:.22em;animation:fr-word-in .65s .72s both}
.fr-intro-footnote b{color:#00cfff}
@keyframes fr-intro-grid{from{opacity:0;transform:perspective(500px) rotateX(58deg) scale(2.2)}to{opacity:.8;transform:perspective(500px) rotateX(58deg) scale(1.8)}}
@keyframes fr-intro-load{to{transform:scaleX(1)}}
@media(max-width:560px){.fr-intro-hud{font-size:7px;letter-spacing:.12em}.fr-intro-name{letter-spacing:.15em}.fr-intro-sub{letter-spacing:.22em}.fr-intro-tagline{font-size:8px;letter-spacing:.13em}.fr-intro-footnote{font-size:7px;letter-spacing:.13em}}
@media(prefers-reduced-motion:reduce){#fr-intro:before,.fr-intro-overline,.fr-intro-mark,.fr-intro-name,.fr-intro-sub,.fr-intro-tagline,.fr-intro-footnote,.fr-intro-loading span{animation:none!important}.fr-intro-loading span{transform:scaleX(1)}}

/* FR entrance polish: cinematic, finite, and deliberately paced */
#fr-intro{isolation:isolate}
#fr-intro:before{animation:fr-intro-grid 4.2s cubic-bezier(.16,.75,.25,1) both}
#fr-intro:after{animation:fr-sweep 2.1s .55s cubic-bezier(.2,.7,.2,1) both}
#fr-intro .fr-intro-inner{position:relative;z-index:2}
.fr-intro-hud{z-index:2;animation:fr-hud-in .7s .35s both}
.fr-intro-mark{animation:fr-mark-in 1.05s cubic-bezier(.16,.85,.24,1) .25s both}
.fr-intro-mark:before{content:"";position:absolute;inset:-13px;border:1px solid rgba(0,207,255,.34);clip-path:inherit;opacity:0;animation:fr-mark-frame .9s .65s ease-out both}
.fr-intro-mark:after{content:"";position:absolute;inset:-26px;border:1px solid rgba(0,207,255,.13);clip-path:inherit;opacity:0;animation:fr-mark-frame 1.1s .82s ease-out both}
.fr-intro-name{animation:fr-word-in .72s .65s both}
.fr-intro-sub{animation:fr-word-in .72s .88s both}
.fr-intro-tagline{animation:fr-word-in .72s 1.12s both}
.fr-intro-footnote{animation:fr-word-in .72s 1.38s both}
.fr-intro-loading span{animation:fr-intro-load 3.55s .35s cubic-bezier(.18,.65,.22,1) forwards}
#fr-intro.is-done{transition:opacity .85s cubic-bezier(.65,0,.35,1),visibility .85s}
@keyframes fr-hud-in{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
@keyframes fr-mark-frame{0%{opacity:0;transform:scale(.82)}45%{opacity:.9}100%{opacity:0;transform:scale(1.14)}}
@media(prefers-reduced-motion:reduce){
 #fr-intro:before,#fr-intro:after,.fr-intro-hud,.fr-intro-mark:before,.fr-intro-mark:after{animation:none!important}
}

/* 15-second entrance: reveal pacing is 1.2x faster; all animations remain finite. */
#fr-intro:before{animation:fr-intro-grid 12.5s cubic-bezier(.16,.75,.25,1) both}
#fr-intro:after{animation:fr-sweep 4.33s 1.67s cubic-bezier(.2,.7,.2,1) both}
.fr-intro-hud{animation:fr-hud-in 1.5s .67s both}
.fr-intro-mark{animation:fr-mark-in 2.33s 1.5s cubic-bezier(.16,.85,.24,1) both}
.fr-intro-mark:before{animation:fr-mark-frame 2s 2.67s ease-out both}
.fr-intro-mark:after{animation:fr-mark-frame 2.33s 3.17s ease-out both}
.fr-intro-overline{animation:fr-word-in 1.5s .67s both}
.fr-intro-name{animation:fr-word-in 1.67s 4.33s both}
.fr-intro-sub{animation:fr-word-in 1.67s 6.5s both}
.fr-intro-tagline{animation:fr-word-in 1.83s 8.67s both}
.fr-intro-footnote{animation:fr-word-in 1.67s 11.67s both}
.fr-intro-loading span{animation:fr-intro-load 12.8s 1.83s cubic-bezier(.18,.65,.22,1) forwards}
@keyframes fr-intro-load{0%{transform:scaleX(0)}12%{transform:scaleX(.08)}35%{transform:scaleX(.32)}62%{transform:scaleX(.64)}84%{transform:scaleX(.88)}100%{transform:scaleX(1)}}
@media(prefers-reduced-motion:reduce){
 #fr-intro:before,#fr-intro:after,.fr-intro-hud,.fr-intro-mark,.fr-intro-mark:before,.fr-intro-mark:after,.fr-intro-overline,.fr-intro-name,.fr-intro-sub,.fr-intro-tagline,.fr-intro-footnote,.fr-intro-loading span{animation:none!important}
 .fr-intro-loading span{transform:scaleX(1)}
}

/* Race HQ: compact, high-contrast command dashboard. */
.race-hq{position:relative;overflow:hidden;margin:0 0 28px;padding:22px;border:1px solid rgba(0,207,255,.28);background:linear-gradient(130deg,rgba(13,28,40,.98),rgba(5,10,16,.98));box-shadow:0 22px 70px rgba(0,0,0,.22)}
.race-hq:before{content:"";position:absolute;inset:0 auto 0 0;width:2px;background:linear-gradient(180deg,transparent,var(--fr-cyan),transparent)}
.race-hq-top,.race-hq-bottom{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;color:#8fa9b9;font-size:9px;font-weight:900;letter-spacing:.16em}
.race-hq-top{padding-bottom:16px;border-bottom:1px solid rgba(164,193,211,.13)}
.race-hq-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0}
.race-hq-cell{min-width:0;padding:22px 18px 20px;border-right:1px solid rgba(164,193,211,.13)}
.race-hq-cell:first-child{padding-left:0}
.race-hq-cell:last-child{border-right:0}
.race-hq-cell>span{display:block;color:#8fa9b9;font-size:9px;font-weight:900;letter-spacing:.14em}
.race-hq-cell strong{display:block;margin:10px 0 5px;color:#f3f7fa;font-size:clamp(18px,2vw,27px);line-height:1;letter-spacing:-.04em}
.race-hq-cell small{color:#9eafbc;font-size:11px}
.race-hq-featured strong{color:var(--fr-cyan)}
.race-hq-bottom{padding-top:15px;border-top:1px solid rgba(164,193,211,.13)}
.race-hq-bottom span:first-child{color:#d5e1e9}
@media(max-width:760px){.race-hq-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.race-hq-cell:nth-child(2){border-right:0}.race-hq-cell:nth-child(3){padding-left:0;border-top:1px solid rgba(164,193,211,.13)}.race-hq-cell:nth-child(4){border-top:1px solid rgba(164,193,211,.13)}}
@media(max-width:480px){.race-hq{padding:16px}.race-hq-cell{padding:17px 11px}.race-hq-cell strong{font-size:19px}.race-hq-top,.race-hq-bottom{font-size:8px}}
@media(prefers-reduced-motion:reduce){.race-hq{scroll-behavior:auto}}


/* ==========================================================
   FREITAS RACING — SIGNATURE INTERFACE OVERHAUL
   Precision motorsport / titanium / electric cyan / restrained lime
   ========================================================== */
:root{
  --fr-bg:#05080d;
  --fr-panel:#0b121b;
  --fr-panel-2:#101b27;
  --fr-white:#f6f9fc;
  --fr-muted:#a4b3c0;
  --fr-cyan:#28d9ff;
  --fr-cyan-bright:#8cecff;
  --fr-lime:#c7f36b;
  --fr-stroke:rgba(180,211,229,.14);
  --fr-stroke-hot:rgba(40,217,255,.38);
  --fr-ease:cubic-bezier(.2,.75,.25,1);
}
html{scroll-behavior:smooth;scroll-padding-top:112px}
body{
  background:
    radial-gradient(ellipse at 72% 0%,rgba(20,150,190,.12),transparent 42rem),
    radial-gradient(ellipse at 4% 54%,rgba(40,217,255,.045),transparent 35rem),
    linear-gradient(180deg,#05080d 0%,#080e15 48%,#05080d 100%);
  letter-spacing:.005em;
}
body:before{
  opacity:.035;background-size:84px 84px;
  mask-image:linear-gradient(180deg,#000 0%,transparent 78%);
}
::selection{background:var(--fr-cyan);color:#031017}
.wrap{width:min(1320px,calc(100% - 72px))}
header{
  background:rgba(4,8,13,.76);
  border-bottom:1px solid rgba(166,218,237,.13);
  box-shadow:0 14px 45px rgba(0,0,0,.24);
  backdrop-filter:blur(24px) saturate(165%);
  -webkit-backdrop-filter:blur(24px) saturate(165%);
}
.nav{min-height:86px;gap:26px}
.brand{gap:14px;font-size:11px;letter-spacing:.19em}
.brand-mark{
  width:46px;height:46px;border-radius:3px;
  border:1px solid rgba(40,217,255,.72);
  background:linear-gradient(145deg,rgba(40,217,255,.2),rgba(255,255,255,.015) 62%);
  box-shadow:inset 0 0 24px rgba(40,217,255,.09),0 0 28px rgba(40,217,255,.08);
  transition:transform .45s var(--fr-ease),box-shadow .45s var(--fr-ease);
}
.brand:hover .brand-mark{transform:rotate(-6deg) scale(1.04);box-shadow:inset 0 0 28px rgba(40,217,255,.16),0 0 34px rgba(40,217,255,.16)}
.navlinks{gap:clamp(9px,1.25vw,19px);font-size:8px;letter-spacing:.12em}
.navlinks a{padding:12px 0;color:#aebdca;transition:color .25s var(--fr-ease)}
.navlinks a:after{height:2px;right:100%;background:linear-gradient(90deg,var(--fr-cyan),var(--fr-lime));transition:right .35s var(--fr-ease)}
.navlinks a:hover,.navlinks a.is-active{color:#f5fbff}
.navlinks a:hover:after,.navlinks a.is-active:after{right:0}
.nav-cta{
  position:relative;overflow:hidden;border-radius:3px;padding:13px 18px;
  border:1px solid rgba(40,217,255,.56);color:#c8f7ff;
  background:linear-gradient(135deg,rgba(40,217,255,.13),rgba(40,217,255,.025));
  transition:transform .3s var(--fr-ease),border-color .3s,box-shadow .3s,background .3s;
}
.nav-cta:hover{transform:translateY(-2px);border-color:var(--fr-cyan);box-shadow:0 10px 30px rgba(40,217,255,.12);background:rgba(40,217,255,.12)}
.fr-ticker{border-block-color:rgba(40,217,255,.14);background:rgba(4,9,14,.82)}
.fr-ticker-group span{color:#9aafbd}
.availability-banner{background:linear-gradient(100deg,rgba(40,217,255,.07),rgba(8,15,23,.96) 55%,rgba(8,15,23,.86));border-bottom-color:rgba(40,217,255,.2)}
.availability-tag{color:var(--fr-cyan-bright)}
.availability-link{transition:color .25s,transform .25s}
.availability-link:hover{color:#fff;transform:translateX(4px)}
.hero{
  position:relative;isolation:isolate;
  min-height:clamp(660px,calc(100svh - 120px),880px);
  grid-template-columns:minmax(0,.94fr) minmax(420px,1.06fr);
  gap:clamp(38px,5.6vw,90px);
  padding-top:clamp(68px,8vw,112px);padding-bottom:clamp(72px,8vw,112px);
}
.hero:before{
  content:"";position:absolute;z-index:-1;right:-18%;top:-9%;
  width:min(78vw,1000px);aspect-ratio:1;border-radius:50%;
  background:radial-gradient(circle,rgba(40,217,255,.105),rgba(40,217,255,.025) 42%,transparent 68%);
  pointer-events:none;
}
.hero-copy{position:relative;z-index:2;padding:0}
.eyebrow{color:#9cb2c1;font-size:9px;letter-spacing:.28em}
.future-status{
  display:inline-flex;align-items:center;gap:11px;flex-wrap:wrap;
  margin-top:25px;padding:11px 14px;border:1px solid rgba(40,217,255,.23);
  border-radius:3px;background:linear-gradient(90deg,rgba(40,217,255,.1),rgba(255,255,255,.018));
  box-shadow:inset 3px 0 0 var(--fr-cyan),0 12px 32px rgba(0,0,0,.12);
}
.future-status-dot{width:7px;height:7px;background:var(--fr-lime);border-radius:50%;box-shadow:0 0 14px rgba(199,243,107,.65)}
h1{font-size:clamp(78px,9.2vw,142px);line-height:.82;letter-spacing:-.075em;margin:30px 0 26px}
h1 span{color:#f6fbff;text-shadow:2px 2px 0 rgba(40,217,255,.46),0 0 42px rgba(40,217,255,.14)}
.hero-desc{max-width:570px;font-size:15px;line-height:1.9;color:#b7c6d1}
.hero-actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:32px}
.btn{
  position:relative;isolation:isolate;overflow:hidden;
  display:inline-flex;align-items:center;justify-content:center;gap:9px;
  min-height:52px;padding:14px 19px;border-radius:3px;
  border:1px solid rgba(176,208,225,.2);
  background:linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.012));
  color:#e8f2f7;font-size:9px;font-weight:900;letter-spacing:.13em;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.045);
  transition:transform .32s var(--fr-ease),border-color .32s,background .32s,box-shadow .32s,color .32s;
}
.btn:before{
  content:"";position:absolute;z-index:-1;inset:0;
  background:linear-gradient(110deg,transparent 20%,rgba(255,255,255,.13) 50%,transparent 80%);
  transform:translateX(-120%);transition:transform .7s var(--fr-ease);
}
.btn:hover{transform:translateY(-3px);border-color:rgba(40,217,255,.55);background:rgba(40,217,255,.075);box-shadow:0 13px 32px rgba(0,0,0,.24),0 0 24px rgba(40,217,255,.06);color:#fff}
.btn:hover:before{transform:translateX(120%)}
.btn.primary{
  border-color:transparent;color:#04131b;
  background:linear-gradient(110deg,#1dc8ee 0%,#8cecff 58%,#c7f36b 140%);
  box-shadow:0 12px 34px rgba(22,190,225,.19),inset 0 1px 0 rgba(255,255,255,.42);
}
.btn.primary:hover{background:linear-gradient(110deg,#64e3ff,#c7f36b);box-shadow:0 16px 38px rgba(22,190,225,.25);color:#04131b}
.hero-foot{gap:14px 28px;margin-top:28px;color:#91a4b3;font-size:9px}
.hero-foot span{padding-left:12px;border-left:1px solid rgba(40,217,255,.34)}
.hero-foot b{color:#e5f1f6}
.hero-proof{max-width:550px;margin-top:34px;padding-top:20px;border-top:1px solid rgba(40,217,255,.2)}
.hero-proof .proof-index{color:var(--fr-cyan-bright);letter-spacing:.2em}
.hero-proof strong{font-size:15px;line-height:1.55}
.hero-proof p{color:#8fa3b2;font-size:11px}
.hero-proof a{color:#9deeff;font-size:10px;font-weight:800;letter-spacing:.1em;transition:color .2s}
.hero-proof a:hover{color:var(--fr-lime)}
/* Bespoke CSS-only hero instrument panel — no stock imagery or media. */
.hero-art{min-width:0;align-self:center}
.hero-visual{
  --line:rgba(157,208,229,.16);
  position:relative;isolation:isolate;overflow:hidden;
  min-height:560px;aspect-ratio:1.04/1;
  padding:clamp(20px,3vw,38px);
  border:1px solid rgba(115,221,247,.34);border-radius:5px;
  background:
    radial-gradient(ellipse at 68% 35%,rgba(40,217,255,.17),transparent 42%),
    linear-gradient(145deg,rgba(16,31,44,.98),rgba(5,10,17,.99) 62%,rgba(10,20,29,.98));
  box-shadow:0 38px 100px rgba(0,0,0,.48),0 0 0 8px rgba(255,255,255,.018),0 0 70px rgba(40,217,255,.08),inset 0 1px 0 rgba(255,255,255,.08);
}
.hero-visual:before{
  content:"";position:absolute;z-index:-1;inset:0;
  background-image:linear-gradient(rgba(155,216,236,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(155,216,236,.06) 1px,transparent 1px);
  background-size:36px 36px;mask-image:linear-gradient(145deg,#000,transparent 82%);
}
.hero-visual:after{
  content:"";position:absolute;z-index:-1;right:-20%;top:8%;
  width:80%;aspect-ratio:1;border:1px solid rgba(40,217,255,.13);border-radius:50%;
  box-shadow:0 0 0 28px rgba(40,217,255,.018),0 0 0 56px rgba(40,217,255,.012);
}
.visual-topline,.visual-bottomline{display:flex;align-items:center;justify-content:space-between;gap:12px;color:#8ba5b5;font-size:8px;font-weight:900;letter-spacing:.2em}
.visual-live{display:inline-flex;align-items:center;gap:8px;color:#c8f7ff}
.visual-live:before{content:"";width:6px;height:6px;border-radius:50%;background:var(--fr-lime);box-shadow:0 0 13px rgba(199,243,107,.7)}
.visual-core{position:relative;display:grid;place-items:center;min-height:350px;margin:12px 0 4px}
.visual-orbit{position:absolute;width:min(82%,390px);aspect-ratio:1;border:1px solid rgba(40,217,255,.23);border-radius:50%;transform:rotate(-24deg) scaleY(.72);box-shadow:0 0 45px rgba(40,217,255,.04)}
.visual-orbit:before,.visual-orbit:after{content:"";position:absolute;border:1px solid rgba(40,217,255,.13);border-radius:50%;inset:12% -10%;transform:rotate(58deg)}
.visual-orbit:after{inset:23% -19%;transform:rotate(-58deg)}
.visual-number{
  position:relative;color:#f5fbff;font-size:clamp(150px,20vw,260px);font-weight:950;line-height:.78;
  letter-spacing:-.12em;text-shadow:0 0 50px rgba(40,217,255,.17),4px 4px 0 rgba(40,217,255,.24);
}
.visual-number:after{content:"";position:absolute;right:-.12em;top:-.1em;width:8px;height:8px;background:var(--fr-lime);border-radius:50%;box-shadow:0 0 20px rgba(199,243,107,.8)}
.visual-label{position:absolute;left:0;bottom:14px;color:#9ab2c0;font-size:9px;font-weight:900;letter-spacing:.28em}
.visual-label strong{display:block;margin-top:7px;color:#f4fbff;font-size:clamp(22px,3vw,34px);letter-spacing:.03em}
.visual-corner{position:absolute;right:0;bottom:15px;text-align:right;color:#7e98a8;font-size:8px;line-height:1.8;letter-spacing:.14em}
.visual-data{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--line);background:rgba(3,9,15,.56)}
.visual-data>div{padding:15px 13px;border-right:1px solid var(--line)}
.visual-data>div:last-child{border-right:0}
.visual-data small{display:block;color:#7f9aaa;font-size:7px;font-weight:900;letter-spacing:.16em}
.visual-data strong{display:block;margin-top:6px;color:#effaff;font-size:12px;letter-spacing:.04em}
.visual-bottomline{margin-top:17px;color:#7793a4;font-size:7px}
.visual-bottomline strong{color:var(--fr-cyan-bright)}
/* Editorial rhythm and section architecture */
.section{position:relative;padding:clamp(88px,9vw,138px) 0;border-top-color:rgba(163,201,219,.11)}
.section:before{left:max(36px,calc((100vw - 1320px)/2));width:72px;background:linear-gradient(90deg,var(--fr-cyan),var(--fr-lime));box-shadow:0 0 20px rgba(40,217,255,.28)}
.section-head{grid-template-columns:minmax(0,.9fr) minmax(280px,.65fr);align-items:end;gap:clamp(28px,6vw,90px);margin-bottom:clamp(36px,5vw,62px)}
.kicker{color:#83dff3;font-size:9px;letter-spacing:.24em}
h2{font-size:clamp(54px,7.5vw,108px);line-height:.88;letter-spacing:-.065em}
.section-intro{max-width:570px;padding:6px 0 6px 22px;border-left:2px solid rgba(40,217,255,.48);font-size:13px;line-height:1.95;color:#aebdca}
.stats{gap:12px}
.stat,.card,.result,.story-side,.application-card{
  position:relative;overflow:hidden;border-radius:4px;
  background:linear-gradient(145deg,rgba(17,30,43,.88),rgba(6,12,19,.97));
  border:1px solid rgba(163,201,219,.15);
  box-shadow:0 12px 35px rgba(0,0,0,.13),inset 0 1px 0 rgba(255,255,255,.035);
  transition:transform .38s var(--fr-ease),border-color .38s,box-shadow .38s,background .38s;
}
.stat:hover,.card:hover,.result:hover,.story-side:hover,.application-card:hover{
  transform:translateY(-6px);border-color:rgba(40,217,255,.45);
  box-shadow:0 24px 55px rgba(0,0,0,.28),0 0 30px rgba(40,217,255,.055);
}
.stat{padding:clamp(22px,3vw,34px);min-height:150px}
.stat:after,.card:before,.result:before{background:linear-gradient(90deg,var(--fr-cyan),var(--fr-lime))}
.driver-portfolio,.program-tracker,.results-ledger,.calendar-feature,.contact-panel,.partner-showcase{
  border-radius:5px;border-color:rgba(40,217,255,.24);
  background:linear-gradient(135deg,rgba(12,27,39,.96),rgba(5,10,17,.99) 66%,rgba(9,20,30,.96));
  box-shadow:0 24px 75px rgba(0,0,0,.22),inset 0 1px 0 rgba(255,255,255,.045);
}
.portfolio-grid>div{transition:transform .3s var(--fr-ease)}
.portfolio-grid>div:hover{transform:translateY(-3px)}
.story-main{border-radius:4px;background:linear-gradient(135deg,#19c4e8,#8cecff 72%,#c7f36b 150%);color:#03131a}
.story-main p,.story-main .kicker{color:rgba(3,19,26,.75)}
.story-side{border-radius:4px}
.digital-feature{border-radius:4px;border-color:rgba(40,217,255,.24)}
.cards,.results{gap:14px}
.card,.result{min-height:270px;padding:clamp(23px,3vw,34px);border-radius:4px}
.card h3,.result-label{letter-spacing:-.035em}
.card p,.result p{color:#9eafbc;line-height:1.85}
.program-tracker,.results-ledger{padding:clamp(22px,3vw,34px)}
.tracker-grid article{transition:background .25s,border-color .25s}
.tracker-grid article:hover{background:rgba(40,217,255,.045);border-color:rgba(40,217,255,.2)}
.calendar-feature{overflow:hidden;border-radius:5px}
.calendar-date{background:linear-gradient(145deg,#0d2633,#07121c);border-right-color:rgba(40,217,255,.2)}
.calendar-date strong{color:var(--fr-cyan);text-shadow:0 0 34px rgba(40,217,255,.17)}
.calendar-info{padding:clamp(26px,4vw,54px)}
.calendar-side{background:linear-gradient(145deg,rgba(40,217,255,.09),rgba(5,12,19,.7))}
.race-hq{border-radius:5px;box-shadow:0 24px 70px rgba(0,0,0,.24),inset 0 1px 0 rgba(255,255,255,.045)}
.race-hq-cell strong{letter-spacing:-.055em}
.partner-showcase{border-radius:5px}
.partner-showcase-stat strong{color:var(--fr-cyan)}
.partner-proofline{color:#8da5b4}
.partner-spotlight{border-radius:4px;border-color:rgba(40,217,255,.2);background:linear-gradient(110deg,rgba(40,217,255,.08),rgba(9,18,27,.98) 56%,rgba(15,29,42,.9))}
.sponsors{gap:13px}
.sponsor{
  position:relative;overflow:hidden;min-height:190px;border-radius:4px;
  background:linear-gradient(145deg,rgba(19,32,45,.92),rgba(5,11,18,.98));
  border-color:rgba(163,201,219,.14);
  box-shadow:0 12px 32px rgba(0,0,0,.15),inset 0 1px 0 rgba(255,255,255,.035);
  transition:transform .38s var(--fr-ease),border-color .38s,box-shadow .38s,background .38s;
}
.sponsor:before{content:"";position:absolute;inset:0;background:linear-gradient(130deg,rgba(40,217,255,.075),transparent 42%);opacity:0;transition:opacity .35s}
.sponsor:hover{transform:translateY(-7px) scale(1.012);border-color:rgba(40,217,255,.5);box-shadow:0 24px 50px rgba(0,0,0,.32),0 0 32px rgba(40,217,255,.07)}
.sponsor:hover:before{opacity:1}
.sponsor img{position:relative;z-index:1;filter:drop-shadow(0 8px 20px rgba(0,0,0,.28));transition:transform .4s var(--fr-ease),filter .4s}
.sponsor:hover img{transform:scale(1.055);filter:drop-shadow(0 9px 24px rgba(40,217,255,.14))}
.partner-footer{border-radius:4px}
.support-dashboard{border-radius:5px;border-color:rgba(40,217,255,.24);background:linear-gradient(120deg,rgba(11,27,39,.98),rgba(5,11,18,.98))}
.support-counter{border-radius:4px;background:linear-gradient(145deg,rgba(40,217,255,.13),rgba(5,13,20,.92))}
.support-amount{color:#f5fbff;text-shadow:0 0 30px rgba(40,217,255,.18)}
.application-block{border-radius:5px;border-color:rgba(163,201,219,.14)}
.application-card{border-radius:4px}
.contact-panel{border-radius:5px;padding:clamp(28px,5vw,66px)}
.contact-links a{display:inline-flex;transition:color .25s,transform .25s}
.contact-links a:hover{color:var(--fr-lime);transform:translateX(5px)}
footer{padding-top:55px}
.footer-top{padding-bottom:26px}
.footer-title{font-size:clamp(30px,4vw,48px);letter-spacing:-.055em}
.footer-links a{transition:color .2s,transform .2s}
.footer-links a:hover{color:var(--fr-cyan);transform:translateY(-2px)}
.footer-dedication{border-radius:5px}
.footer-dedication blockquote{border-left-color:var(--fr-lime);background:rgba(40,217,255,.055);border-radius:0 3px 3px 0}
.media-kit{border-radius:4px;background:linear-gradient(110deg,rgba(16,29,42,.8),rgba(5,11,18,.92))}
#fr-progress{height:3px;background:linear-gradient(90deg,#18bde8,#8cecff,var(--fr-lime));box-shadow:0 0 15px rgba(40,217,255,.42)}
/* Smoother reveal, without hiding content if scripting is unavailable. */
[data-reveal]{transition:opacity .8s var(--fr-ease),transform .8s var(--fr-ease)}
[data-reveal="up"]{transform:translateY(24px)}
[data-reveal="left"]{transform:translateX(-22px)}
[data-reveal="right"]{transform:translateX(22px)}
[data-reveal].is-visible{transform:translate3d(0,0,0)}
:focus-visible{outline:2px solid var(--fr-cyan-bright);outline-offset:4px;border-radius:3px}
@media(max-width:1120px){
  .wrap{width:calc(100% - 52px)}
  .nav{gap:14px}.navlinks{gap:10px;font-size:7px}
  .hero{grid-template-columns:minmax(0,.9fr) minmax(360px,1.1fr);gap:32px}
  h1{font-size:clamp(76px,9vw,118px)}
}
@media(max-width:900px){
  .nav{min-height:78px}
  .navlinks{gap:18px;font-size:8px}
  .hero{grid-template-columns:1fr;min-height:0;padding:68px 0 78px;gap:38px}
  .hero-copy{max-width:760px}
  .hero-visual{min-height:480px;aspect-ratio:1.35/1}
  .visual-core{min-height:300px}
  .visual-number{font-size:clamp(160px,25vw,250px)}
  .section-head{grid-template-columns:1fr;gap:22px}
}
@media(max-width:800px){
  .wrap{width:calc(100% - 40px)}
  .nav{display:grid;grid-template-columns:1fr auto;gap:8px 15px;padding:12px 0}
  .brand{grid-column:1;grid-row:1}
  .nav-cta{grid-column:2;grid-row:1}
  .navlinks{grid-column:1/-1;grid-row:2;overflow-x:auto;white-space:nowrap;padding:5px 1px 3px}
  .hero{padding:58px 0 70px}
  .section{padding:82px 0}
  .section-head{margin-bottom:36px}
  .cards,.results{grid-template-columns:repeat(2,minmax(0,1fr))}
  .sponsors{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:560px){
  .wrap{width:calc(100% - 32px)}
  .nav{padding:10px 0}
  .brand{font-size:9px;gap:9px}
  .brand-mark{width:36px;height:36px}
  .brand small{font-size:7px}
  .nav-cta{padding:10px 12px;font-size:8px}
  .navlinks{gap:17px;font-size:7px}
  .hero{padding:50px 0 58px;gap:28px}
  h1{font-size:clamp(68px,16vw,92px);margin:25px 0 20px}
  .hero-desc{font-size:13px;line-height:1.85}
  .hero-actions{gap:8px}
  .btn{min-height:46px;padding:12px 13px;font-size:8px}
  .hero-foot{gap:11px 13px;font-size:7px}
  .hero-visual{min-height:430px;aspect-ratio:auto;padding:19px}
  .visual-core{min-height:250px}
  .visual-number{font-size:clamp(145px,44vw,205px)}
  .visual-label strong{font-size:22px}
  .visual-data>div{padding:12px 8px}
  .visual-data strong{font-size:10px}
  .visual-data small{font-size:6px}
  .section{padding:70px 0}
  .section:before{left:16px}
  h2{font-size:clamp(48px,12vw,68px)}
  .section-intro{font-size:12px;padding-left:15px}
  .stats{grid-template-columns:1fr}
  .stat{min-height:100px;padding:20px}
  .cards,.results{grid-template-columns:1fr}
  .card,.result{min-height:220px}
  .sponsors{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
  .sponsor{min-height:145px;padding:15px 12px}
  .sponsor img{height:48px}
  .contact-panel{padding:26px 20px}
  .footer-top{align-items:flex-start;flex-direction:column;gap:18px}
}
@media(prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}
  [data-reveal]{opacity:1!important;transform:none!important}
}


/* Intro skip control — discreet, keyboard accessible, and visible on every viewport. */
.fr-intro-skip{
  position:absolute;z-index:5;top:clamp(18px,3vw,34px);right:clamp(18px,4vw,48px);
  display:inline-flex;align-items:center;gap:13px;min-height:42px;padding:0 16px;
  border:1px solid rgba(140,236,255,.42);border-radius:3px;
  color:#dffaff;background:rgba(5,15,23,.72);
  font:900 9px/1 Inter,"SF Pro Display",Arial,sans-serif;letter-spacing:.18em;
  cursor:pointer;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);
  transition:transform .28s cubic-bezier(.2,.75,.25,1),border-color .28s,background .28s,box-shadow .28s;
}
.fr-intro-skip span{color:#8cecff;font-size:15px;transition:transform .28s}
.fr-intro-skip:hover{transform:translateY(-2px);border-color:#8cecff;background:rgba(40,217,255,.13);box-shadow:0 9px 28px rgba(0,207,255,.12)}
.fr-intro-skip:hover span{transform:translate(2px,-2px)}
.fr-intro-skip:focus-visible{outline:2px solid #c7f36b;outline-offset:4px}
@media(max-width:560px){.fr-intro-skip{top:14px;right:14px;min-height:38px;padding:0 12px;font-size:8px;gap:9px}}
@media(prefers-reduced-motion:reduce){.fr-intro-skip,.fr-intro-skip span{transition:none}}


/* FREITAS RACING — TITANIUM SERIES
   Restrained industrial monochrome: no rainbow gradients or multicolor accents. */
:root {
  --fr-bg: #080a0d;
  --fr-surface: #171b20;
  --fr-surface-raised: #222830;
  --fr-gunmetal: #343a42;
  --fr-titanium: #aeb7c1;
  --fr-silver: #d8dee5;
  --fr-white: #edf1f5;
  --fr-accent: #28d9ff;
}
html { color-scheme: dark; }
body {
  background-color: #080a0d;
  color: #edf1f5;
}
:where(section, article, .card, .panel, .surface, .stat-card, .race-card, .partner-card) {
  border-color: rgba(174,183,193,.2);
}
:where(.card, .panel, .surface, .stat-card, .race-card, .partner-card, .dashboard-card) {
  background-color: #171b20;
}
:where(h1, h2, h3, h4, .section-title, .page-title) { color: #edf1f5; }
:where(p, .muted, .eyebrow, .section-kicker, small) { color: #aeb7c1; }
:where(a:not(.button):not(.btn), .active, [aria-current="page"]) { 
  text-decoration-color: rgba(40,217,255,.45);
}
:where(button, .button, .btn, .cta) {
  border-color: rgba(174,183,193,.42);
}
:where(.button-primary, .btn-primary, .cta-primary, button[type="submit"]) {
  background: linear-gradient(180deg, #d8dee5 0%, #aeb7c1 100%);
  color: #080a0d;
  border-color: #d8dee5;
}
:where(.button-primary:hover, .btn-primary:hover, .cta-primary:hover, button[type="submit"]:hover) {
  background: #edf1f5;
  color: #080a0d;
}
:where(.accent, .highlight, .active-indicator, .nav-link.active)::after {
  background-color: #28d9ff;
}
/* One cold-metal highlight only; no rainbow, multicolor, or neon gradients. */
::selection { background: rgba(40,217,255,.28); color: #edf1f5; }


/* TITANIUM SERIES — FINAL PALETTE OVERRIDE
   Color-only correction: keep layout, motion, content and interactions unchanged. */
:root{
  --fr-cyan:#28d9ff;
  --fr-cyan-bright:#8be7f8;
  --fr-cyan-soft:rgba(40,217,255,.10);
  --fr-lime:#aeb7c1;
  --fr-ease:cubic-bezier(.2,.75,.25,1);
  --bg:#080a0d;--ink:#edf1f5;--muted:#aeb7c1;--soft:#7d8792;
}
html,body{background-color:#080a0d!important;color:#edf1f5!important}
body{
 background-image:
  radial-gradient(ellipse at 86% 4%,rgba(174,183,193,.055),transparent 34rem),
  linear-gradient(180deg,#080a0d 0%,#0b0e12 52%,#080a0d 100%)!important;
}
header,.fr-ticker{background:rgba(8,10,13,.96)!important;border-color:rgba(174,183,193,.18)!important}
.brand-mark{border-color:#aeb7c1!important;color:#edf1f5!important;background:#171b20!important;box-shadow:none!important}
.nav-cta,.future-status,.hero-proof,.section-intro,.driver-portfolio,.program-tracker,.results-ledger,.calendar-feature,.contact-panel,.partner-showcase,.partner-spotlight,.support-dashboard,.application-block,.media-kit{
 border-color:rgba(174,183,193,.24)!important;
}
.nav-cta{color:#d8dee5!important;background:#171b20!important;box-shadow:none!important}
.navlinks a,.fr-ticker-group span,.hero-desc,.section-intro,.hero-foot,.hero-proof p,.card p,.result p{color:#aeb7c1!important}
h1,h2,h3,h4,.visual-number,.visual-label strong,.visual-data strong,.hero-proof strong{color:#edf1f5!important;text-shadow:none!important}
h1 span{color:#d8dee5!important;text-shadow:1px 1px 0 rgba(40,217,255,.12)!important}
.future-status,.driver-portfolio,.program-tracker,.results-ledger,.calendar-feature,.contact-panel,.partner-showcase,.partner-spotlight,.support-dashboard,.media-kit{
 background:linear-gradient(145deg,#171b20,#080a0d 78%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.025)!important;
}
.hero:before,.hero-visual:after{background:radial-gradient(circle,rgba(174,183,193,.07),transparent 68%)!important}
.hero-visual{background:linear-gradient(145deg,#222830,#080a0d 68%,#171b20)!important;border-color:rgba(174,183,193,.3)!important;box-shadow:0 30px 80px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.06)!important}
.hero-visual:before{background-image:linear-gradient(rgba(174,183,193,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(174,183,193,.045) 1px,transparent 1px)!important}
.visual-orbit,.visual-orbit:before,.visual-orbit:after{border-color:rgba(174,183,193,.18)!important;box-shadow:none!important}
.visual-number{text-shadow:2px 2px 0 rgba(40,217,255,.12)!important}
.visual-number:after,.future-status-dot,.visual-live:before{background:#aeb7c1!important;box-shadow:none!important}
.visual-live,.visual-bottomline strong,.calendar-date strong,.partner-showcase-stat strong,.support-counter,.contact-links a{color:#d8dee5!important}
.btn.primary{background:linear-gradient(180deg,#d8dee5,#aeb7c1)!important;color:#080a0d!important;box-shadow:0 8px 24px rgba(174,183,193,.08)!important}
.btn.primary:hover{background:#edf1f5!important;color:#080a0d!important}
.story-main{background:linear-gradient(135deg,#343a42,#222830)!important;color:#edf1f5!important;box-shadow:none!important}
.story-main p,.story-main .kicker{color:#aeb7c1!important}
.story-side,.stat,.card,.result,.application-card,.sponsor{background:linear-gradient(145deg,#222830,#111519)!important;border-color:rgba(174,183,193,.18)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.025)!important}
.stat:after,.card:before,.result:before,.section:before{background:#aeb7c1!important;box-shadow:none!important}
.card:hover,.result:hover,.stat:hover,.application-card:hover,.sponsor:hover{border-color:rgba(174,183,193,.42)!important;box-shadow:0 18px 42px rgba(0,0,0,.28)!important}
.calendar-date,.calendar-side{background:linear-gradient(145deg,#343a42,#171b20)!important}
.sponsor:before{background:linear-gradient(130deg,rgba(174,183,193,.06),transparent 42%)!important}
.sponsor:hover img{filter:drop-shadow(0 8px 18px rgba(174,183,193,.08))!important}
.partner-footer,footer{border-color:rgba(174,183,193,.2)!important}
.footer-links a:hover,.text-link:hover,.contact-links a:hover{color:#edf1f5!important}
#fr-progress{background:linear-gradient(90deg,#343a42,#aeb7c1,#d8dee5)!important;box-shadow:none!important}
#fr-intro{background:radial-gradient(ellipse at 50% 42%,rgba(174,183,193,.08),transparent 45%),#080a0d!important}
.fr-intro-mark span,.fr-intro-name em,.fr-intro-loading span{color:#d8dee5!important;border-color:#aeb7c1!important;background-color:#aeb7c1!important}
.fr-intro-skip{border-color:rgba(174,183,193,.4)!important;color:#edf1f5!important;background:rgba(23,27,32,.88)!important}
.fr-intro-skip span,.fr-intro-skip:hover{color:#d8dee5!important;border-color:#d8dee5!important}
::selection{background:rgba(174,183,193,.28)!important;color:#edf1f5!important}


/* PREMIUM SECTION FLOW — cinematic seams, layered depth, and smoother reveals */
html{scroll-behavior:smooth}
main>.section{
  position:relative;isolation:isolate;overflow:clip;
  border-top:0;
  background:
    radial-gradient(ellipse at 92% 12%,rgba(174,183,193,.035),transparent 34rem),
    linear-gradient(180deg,rgba(17,21,26,.18),transparent 22%,rgba(3,5,8,.22));
}
main>.section:nth-of-type(even){
  background:
    radial-gradient(ellipse at 8% 48%,rgba(40,217,255,.025),transparent 36rem),
    linear-gradient(180deg,#090c10 0%,#0d1116 48%,#080a0d 100%);
}
main>.section:before{
  content:"";position:absolute;z-index:-1;top:0;left:0;right:0;width:auto;height:1px;
  background:linear-gradient(90deg,transparent 0%,rgba(174,183,193,.08) 12%,rgba(174,183,193,.28) 50%,rgba(40,217,255,.16) 76%,transparent 100%);
  box-shadow:0 0 28px rgba(174,183,193,.045);
}
main>.section:after{
  content:"";position:absolute;z-index:-1;top:0;left:50%;width:min(1180px,calc(100% - 48px));height:100%;
  transform:translateX(-50%);pointer-events:none;
  background:linear-gradient(90deg,rgba(255,255,255,.012),transparent 12%,transparent 88%,rgba(255,255,255,.012));
  mask-image:linear-gradient(180deg,transparent,black 10%,black 90%,transparent);
}
.section-head{position:relative;align-items:end;gap:clamp(26px,5vw,76px);margin-bottom:clamp(38px,5vw,68px)}
.section-head>div:first-child{position:relative}
.section-head .kicker{display:inline-flex;align-items:center;gap:12px;margin-bottom:18px;color:#aeb7c1}
.section-head .kicker:before{content:"";display:inline-block;width:26px;height:1px;background:#aeb7c1;box-shadow:0 0 12px rgba(174,183,193,.18)}
.section-head h2{max-width:720px;text-wrap:balance}
.section-intro{position:relative;max-width:530px;padding:20px 0 20px 24px;border-left:1px solid rgba(174,183,193,.3);background:linear-gradient(90deg,rgba(174,183,193,.035),transparent);font-size:clamp(13px,1.1vw,15px);line-height:1.9}
.section-intro:before{content:"BRIEF / FR—119";position:absolute;top:-9px;left:24px;color:#7d8792;font-size:8px;font-weight:900;letter-spacing:.2em}
.stat,.card,.result,.application-card,.sponsor,.story-side{
  position:relative;overflow:hidden;transition:transform .55s cubic-bezier(.2,.75,.25,1),border-color .4s,box-shadow .45s,background .45s;
}
.stat:before,.card:after,.result:after,.application-card:before,.sponsor:after{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(125deg,rgba(255,255,255,.055),transparent 28%,transparent 72%,rgba(40,217,255,.025));
  opacity:.7;
}
.card:hover,.result:hover,.application-card:hover,.sponsor:hover{transform:translateY(-6px)}
.driver-portfolio,.program-tracker,.results-ledger,.calendar-feature,.contact-panel,.partner-showcase,.partner-spotlight,.support-dashboard,.application-block{
  position:relative;overflow:hidden;
}
.driver-portfolio:before,.program-tracker:before,.results-ledger:before,.calendar-feature:before,.contact-panel:before,.partner-showcase:before,.partner-spotlight:before,.support-dashboard:before,.application-block:before{
  content:"";position:absolute;top:0;left:0;width:100%;height:1px;
  background:linear-gradient(90deg,transparent,rgba(174,183,193,.48),rgba(40,217,255,.24),transparent);
}
.driver-portfolio,.program-tracker,.results-ledger,.calendar-feature,.partner-showcase,.support-dashboard,.application-block{
  box-shadow:0 28px 85px rgba(0,0,0,.26),inset 0 1px 0 rgba(255,255,255,.035);
}
.story-grid{gap:clamp(16px,2vw,28px)}
.story-main,.story-side,.digital-feature{border:1px solid rgba(174,183,193,.18);overflow:hidden}
.story-main{position:relative}
.story-main:after,.story-side:after,.digital-feature:after{
  content:"";position:absolute;right:-90px;bottom:-120px;width:280px;height:280px;border:1px solid rgba(255,255,255,.08);border-radius:50%;box-shadow:0 0 0 32px rgba(255,255,255,.012),0 0 0 64px rgba(255,255,255,.01);pointer-events:none
}
.digital-feature{position:relative;box-shadow:0 26px 80px rgba(0,0,0,.24),inset 0 1px 0 rgba(255,255,255,.04)}
.digital-feature-main{position:relative;z-index:1}
.race-hq,.results-ledger,.calendar-feature,.partner-showcase,.support-dashboard{border-radius:3px}
.race-hq{position:relative;overflow:hidden;border:1px solid rgba(174,183,193,.22);background:linear-gradient(145deg,#171b20,#080a0d);box-shadow:0 30px 90px rgba(0,0,0,.3)}
.race-hq:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(120deg,rgba(255,255,255,.04),transparent 30%,transparent 70%,rgba(40,217,255,.035))}
.race-hq-grid,.race-hq-top,.race-hq-bottom{position:relative;z-index:1}
.race-hq-cell{transition:background .35s}
.race-hq-cell:hover{background:rgba(174,183,193,.045)}
.results-ledger table{border-collapse:separate;border-spacing:0}
.results-ledger tbody tr{transition:background .25s}
.results-ledger tbody tr:hover{background:rgba(174,183,193,.04)}
.calendar-feature{position:relative;box-shadow:0 28px 80px rgba(0,0,0,.3)}
.calendar-date,.calendar-side{position:relative;overflow:hidden}
.calendar-date:after,.calendar-side:after{content:"";position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,.055),transparent 45%);pointer-events:none}
.partner-showcase-stat{position:relative}
.partner-showcase-stat:before{content:"";position:absolute;inset:-20%;background:radial-gradient(circle,rgba(174,183,193,.08),transparent 60%);pointer-events:none}
.contact-panel{box-shadow:0 30px 90px rgba(0,0,0,.3)}
.contact-links a{transition:color .25s,transform .3s}
.contact-links a:hover{transform:translateX(4px)}
[data-reveal]{transition:opacity .9s cubic-bezier(.2,.75,.25,1),transform 1s cubic-bezier(.2,.75,.25,1),filter .9s cubic-bezier(.2,.75,.25,1)}
[data-reveal]:not(.is-visible){filter:blur(3px)}
[data-reveal].is-visible{filter:blur(0)}
@media(prefers-reduced-motion:reduce){
 html{scroll-behavior:auto}
 [data-reveal],[data-reveal].is-visible,.stat,.card,.result,.application-card,.sponsor,.contact-links a{transition:none!important;filter:none!important;transform:none!important}
}
@media(max-width:800px){
 main>.section:after{width:calc(100% - 24px)}
 .section-head{align-items:start;gap:24px}
 .section-intro{padding:17px 0 17px 18px}
 .section-intro:before{left:18px}
}


/* FREITAS RACING — TITANIUM SERIES PREMIUM HOMEPAGE + PARTNER WALL */
:root{
 --fr-black:#080A0D;
 --fr-charcoal:#20252B;
 --fr-gunmetal:#343A42;
 --fr-steel:#626B75;
 --fr-titanium:#AEB7C1;
 --fr-white:#EDF1F5;
 --fr-cyan:#28D9FF;
 --fr-flow:cubic-bezier(.16,.76,.24,1);
}
html{background:var(--fr-black);scroll-behavior:smooth;scroll-padding-top:110px}
body{
 color:var(--fr-white);
 background:
  radial-gradient(ellipse at 78% 2%,rgba(98,107,117,.16),transparent 42rem),
  linear-gradient(180deg,var(--fr-black),#0c1015 38%,var(--fr-black) 100%);
}
header{background:rgba(8,10,13,.82)!important;border-bottom:1px solid rgba(174,183,193,.2)!important;backdrop-filter:blur(22px) saturate(150%);-webkit-backdrop-filter:blur(22px) saturate(150%)}
.brand-mark{background:linear-gradient(145deg,var(--fr-charcoal),var(--fr-black))!important;border-color:var(--fr-titanium)!important;color:var(--fr-white)!important}
.nav-cta{border-color:rgba(174,183,193,.5)!important;background:linear-gradient(145deg,var(--fr-charcoal),var(--fr-black))!important;color:var(--fr-white)!important}
.navlinks a{transition:color .3s var(--fr-flow),transform .3s var(--fr-flow)}
.navlinks a:hover,.navlinks a.is-active{color:var(--fr-white)!important}
.navlinks a:after{background:linear-gradient(90deg,var(--fr-titanium),var(--fr-cyan))!important}
.hero{position:relative}
.hero-copy{animation:fr-home-copy-in 1.1s var(--fr-flow) both}
.hero-art{animation:fr-home-art-in 1.35s .12s var(--fr-flow) both}
.hero-visual{border-color:rgba(174,183,193,.34)!important;background:linear-gradient(145deg,#20252B,#080A0D 70%,#343A42)!important;box-shadow:0 35px 100px rgba(0,0,0,.52),inset 0 1px 0 rgba(237,241,245,.08)!important}
.visual-number{color:#EDF1F5!important;text-shadow:2px 2px 0 rgba(40,217,255,.12)!important}
.visual-orbit,.visual-orbit:before,.visual-orbit:after{border-color:rgba(174,183,193,.2)!important}
.future-status,.hero-proof{border-color:rgba(174,183,193,.26)!important;background:linear-gradient(110deg,rgba(32,37,43,.72),rgba(8,10,13,.6))!important}
.btn.primary{background:linear-gradient(180deg,#EDF1F5,#AEB7C1)!important;color:#080A0D!important;border-color:#EDF1F5!important}
.btn:not(.primary){border-color:rgba(174,183,193,.38)!important;background:rgba(32,37,43,.52)!important}
.section{position:relative;isolation:isolate;overflow:clip;border-top:0!important;background:linear-gradient(180deg,rgba(32,37,43,.12),transparent 24%,rgba(8,10,13,.2))!important}
main>.section:nth-of-type(even){background:linear-gradient(180deg,#0b0e12 0%,#11161c 48%,#080a0d 100%)!important}
.section:before{content:"";position:absolute;z-index:-1;top:0;left:0;right:0;width:auto;height:1px;background:linear-gradient(90deg,transparent,rgba(174,183,193,.08) 10%,rgba(174,183,193,.36) 50%,rgba(40,217,255,.18) 78%,transparent)!important;box-shadow:0 0 24px rgba(174,183,193,.05)!important}
.section:after{content:"";position:absolute;z-index:-1;inset:0 auto 0 50%;width:min(1280px,calc(100% - 36px));transform:translateX(-50%);pointer-events:none;background:linear-gradient(90deg,rgba(237,241,245,.018),transparent 12%,transparent 88%,rgba(237,241,245,.018));mask-image:linear-gradient(180deg,transparent,black 9%,black 91%,transparent)}
.section-head{position:relative;gap:clamp(28px,5vw,78px);margin-bottom:clamp(42px,5.5vw,72px)}
.section-head .kicker{color:var(--fr-titanium)!important;display:inline-flex;align-items:center;gap:11px}
.section-head .kicker:before{content:"";width:24px;height:1px;background:var(--fr-steel)}
.section-intro{border-left-color:rgba(174,183,193,.32)!important;background:linear-gradient(90deg,rgba(174,183,193,.035),transparent)!important;color:#AEB7C1!important}
.stat,.card,.result,.application-card,.story-side,.sponsor{border-color:rgba(174,183,193,.2)!important;background:linear-gradient(145deg,#20252B,#101419)!important;box-shadow:0 16px 42px rgba(0,0,0,.18),inset 0 1px 0 rgba(237,241,245,.035)!important}
.stat,.card,.result,.application-card,.sponsor{transition:transform .45s var(--fr-flow),border-color .35s,box-shadow .4s!important}
.card:hover,.result:hover,.application-card:hover,.sponsor:hover,.stat:hover{transform:translateY(-5px)!important;border-color:rgba(174,183,193,.5)!important;box-shadow:0 24px 54px rgba(0,0,0,.34),0 0 22px rgba(40,217,255,.035)!important}
.driver-portfolio,.program-tracker,.results-ledger,.calendar-feature,.contact-panel,.partner-showcase,.partner-spotlight,.support-dashboard,.application-block{border-color:rgba(174,183,193,.24)!important;background:linear-gradient(145deg,#20252B,#080A0D 78%)!important;box-shadow:0 28px 80px rgba(0,0,0,.27),inset 0 1px 0 rgba(237,241,245,.04)!important}
.story-main{background:linear-gradient(135deg,#343A42,#20252B)!important;color:#EDF1F5!important}
.story-main p,.story-main .kicker{color:#AEB7C1!important}
.race-hq{border-color:rgba(174,183,193,.28)!important;background:linear-gradient(145deg,#20252B,#080A0D)!important}
.race-hq-cell strong,.calendar-date strong,.partner-showcase-stat strong{color:#EDF1F5!important}
.race-hq-featured strong,.calendar-status,.tracker-state.state-active{color:var(--fr-cyan)!important}
.calendar-date,.calendar-side{background:linear-gradient(145deg,#343A42,#20252B)!important}
#partners{padding-top:clamp(120px,12vw,180px);padding-bottom:clamp(120px,12vw,180px)}
#partners .section-head h2{max-width:620px}
.partner-showcase{position:relative;overflow:hidden;border:1px solid rgba(174,183,193,.26)!important;background:radial-gradient(ellipse at 85% 15%,rgba(98,107,117,.18),transparent 32rem),linear-gradient(120deg,#20252B,#080A0D 72%)!important}
.partner-showcase:after{content:"FR / PARTNER NETWORK";position:absolute;right:clamp(18px,4vw,46px);bottom:-.12em;font-size:clamp(28px,6vw,76px);font-weight:950;letter-spacing:-.06em;color:rgba(174,183,193,.045);pointer-events:none}
.partner-showcase-stat strong{font-size:clamp(60px,9vw,118px)!important;line-height:.85;letter-spacing:-.08em;text-shadow:0 0 36px rgba(40,217,255,.07)}
.partner-showcase-stat span{color:#AEB7C1!important;letter-spacing:.16em}
.partner-proofline{border-block-color:rgba(174,183,193,.18)!important;color:#626B75!important}
.sponsors{gap:clamp(10px,1.4vw,18px)!important;grid-template-columns:repeat(4,minmax(0,1fr))!important}
.sponsor{min-height:clamp(175px,17vw,235px)!important;padding:clamp(18px,2vw,28px)!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;border-radius:3px!important;background:linear-gradient(145deg,#20252B 0%,#15191e 55%,#080A0D 100%)!important}
.sponsor:before{content:"";position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(174,183,193,.48),rgba(40,217,255,.2),transparent);opacity:1!important}
.sponsor-num{align-self:flex-start;color:#626B75!important;font-size:8px!important;letter-spacing:.18em!important}
.sponsor img{width:min(100%,230px)!important;max-height:68px!important;object-fit:contain!important;filter:grayscale(1) brightness(1.35) drop-shadow(0 8px 18px rgba(0,0,0,.25))!important;transition:filter .4s var(--fr-flow),transform .4s var(--fr-flow)!important}
.sponsor:hover img{filter:grayscale(.15) brightness(1.12) drop-shadow(0 8px 22px rgba(40,217,255,.09))!important;transform:scale(1.045)!important}
.sponsor small{color:#AEB7C1!important;font-size:9px!important;letter-spacing:.08em!important;text-align:center}
.partner-footer{border-color:rgba(174,183,193,.24)!important}
.partner-count{color:#EDF1F5!important}
.partner-count small,.partner-note{color:#626B75!important}
.contact-panel{background:radial-gradient(ellipse at 90% 0%,rgba(98,107,117,.15),transparent 32rem),linear-gradient(145deg,#20252B,#080A0D)!important}
.contact-links a{color:#AEB7C1!important}
.contact-links a:hover,.text-link:hover{color:#28D9FF!important}
#fr-progress{background:linear-gradient(90deg,#626B75,#AEB7C1,#EDF1F5,#28D9FF)!important;box-shadow:0 0 12px rgba(40,217,255,.15)!important}
[data-reveal]{transition:opacity .85s var(--fr-flow),transform 1s var(--fr-flow),filter .85s var(--fr-flow)!important}
[data-reveal="up"]{transform:translate3d(0,32px,0)}
[data-reveal="left"]{transform:translate3d(-26px,0,0)}
[data-reveal="right"]{transform:translate3d(26px,0,0)}
[data-reveal]:not(.is-visible){filter:blur(2px)}
[data-reveal].is-visible{filter:blur(0);transform:translate3d(0,0,0)}
@keyframes fr-home-copy-in{from{opacity:0;transform:translateY(22px);filter:blur(4px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
@keyframes fr-home-art-in{from{opacity:0;transform:translateX(24px) scale(.985);filter:blur(5px)}to{opacity:1;transform:translateX(0) scale(1);filter:blur(0)}}
@media(max-width:800px){.sponsors{grid-template-columns:repeat(2,minmax(0,1fr))!important}#partners{padding-top:90px;padding-bottom:90px}.section:after{width:calc(100% - 20px)}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto} [data-reveal],.hero-copy,.hero-art,.sponsor,.stat,.card,.result,.application-card{animation:none!important;transition:none!important;filter:none!important;transform:none!important}}

/* TITANIUM PARTNER WALL — cleaner authentic logo presentation */
#partners .partner-showcase{margin-bottom:clamp(28px,4vw,54px)}
#partners .sponsors{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:clamp(14px,2vw,24px)!important}
#partners .sponsor{position:relative;min-height:clamp(190px,20vw,260px)!important;padding:clamp(22px,3vw,38px)!important;overflow:hidden;border:1px solid rgba(174,183,193,.2)!important;border-radius:8px!important;background:linear-gradient(155deg,#20252B 0%,#171b20 48%,#0b0e12 100%)!important;box-shadow:inset 0 1px 0 rgba(237,241,245,.055),0 18px 44px rgba(0,0,0,.22)!important}
#partners .sponsor:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 28%,rgba(237,241,245,.025) 50%,transparent 72%);pointer-events:none}
#partners .sponsor img{width:min(100%,250px)!important;max-height:82px!important;filter:grayscale(0)!important;brightness:1!important;drop-shadow:none!important;object-fit:contain!important}
#partners .sponsor:hover img{filter:brightness(1.06)!important;transform:translateY(-2px)!important}
#partners .sponsor-num{letter-spacing:.14em!important;font-size:9px!important;color:#AEB7C1!important}
#partners .sponsor small{font-size:10px!important;color:#626B75!important;letter-spacing:.07em!important}
@media(max-width:800px){#partners .sponsors{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
@media(max-width:480px){#partners .sponsors{grid-template-columns:1fr!important}#partners .sponsor{min-height:170px!important}}

```


---

## assets/js/site.js

```javascript
(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const intro = document.getElementById('fr-intro');
  const mainContent = document.querySelector('main');
  const backgroundRegions = [
    document.querySelector('header'),
    document.querySelector('.availability-banner'),
    document.querySelector('.fr-ticker'),
    mainContent
  ].filter(Boolean);

  // The intro is a one-shot sequence: it runs once per tab session, then is removed.
  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem('fr-logo-intro-seen') === '1'; } catch (_) {}

  if (intro && !reduced && !alreadySeen) {
    let introOpen = true;
    document.body.classList.add('js-intro');
    backgroundRegions.forEach(region => region.setAttribute('inert', ''));
    try { sessionStorage.setItem('fr-logo-intro-seen', '1'); } catch (_) {}

    const closeIntro = () => {
      if (!introOpen) return;
      introOpen = false;
      intro.classList.add('is-done');
      backgroundRegions.forEach(region => region.removeAttribute('inert'));
      window.setTimeout(() => {
        intro.remove();
        if (mainContent) {
          mainContent.setAttribute('tabindex', '-1');
          mainContent.focus({ preventScroll: true });
          mainContent.addEventListener('blur', () => mainContent.removeAttribute('tabindex'), { once: true });
        }
      }, 800);
    };

    // Skip control uses the same one-shot close path as the timed finish.
    const skipButton = document.getElementById('fr-intro-skip');
    if (skipButton) skipButton.addEventListener('click', closeIntro, { once: true });

    // One finite entrance sequence. It closes once; no interval, recursive timer, or replay loop.
    window.setTimeout(closeIntro, 15000);
  } else if (intro) {
    intro.remove();
  }

  const revealItems = document.querySelectorAll('.section-head,.stats,.driver-portfolio,.story-grid,.digital-feature,.race-hq,.cards,.results,.results-ledger,.program-tracker,.calendar-feature,.announcement-card,.partner-spotlight,.support-dashboard,.application-block,.partner-showcase,.sponsors,.partner-footer,.contact-panel,.media-kit');
  revealItems.forEach((item, index) => {
    item.setAttribute('data-reveal', index % 4 === 1 ? 'left' : index % 4 === 3 ? 'right' : 'up');
    if (item.matches('.section-head,.partner-showcase,.contact-panel')) item.setAttribute('data-reveal','up');
  });
  if ('IntersectionObserver' in window && !reduced) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Keep the primary navigation in sync with the section currently in view.
  const navLinks = [...document.querySelectorAll('.navlinks a[href^="#"]')];
  const navSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && navSections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('is-active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-28% 0px -62% 0px', threshold: 0 });
    navSections.forEach(section => navObserver.observe(section));
  }

  const progress = document.getElementById('fr-progress');
  let ticking = false;
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const amount = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = amount.toFixed(2) + '%';
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();
})();

```


---

## assets/js/media-kit.js

```javascript
(() => {
  const printButton = document.getElementById('media-kit-print');
  if (!printButton) return;
  printButton.addEventListener('click', () => window.print());
})();

```


---

## tests/accessibility.mjs

```javascript
import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";

const browser=await chromium.launch({headless:true});
const failures=[];
try{
  for(const route of ["/","/media-kit.html"]){
    for(const viewport of [{name:"mobile",width:375,height:812},{name:"tablet",width:768,height:1024},{name:"desktop",width:1440,height:1000}]){
      const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height}});
      const page=await context.newPage();
      const pageErrors=[];
      page.on("pageerror",error=>pageErrors.push(error.message));
      const response=await page.goto("http://127.0.0.1:4173"+route,{waitUntil:"networkidle"});
      if(!response||!response.ok())failures.push(route+" "+viewport.name+": page did not return HTTP success");
      const metrics=await page.evaluate(()=>({
        viewport:document.documentElement.clientWidth,
        document:document.documentElement.scrollWidth,
        title:document.title,
        h1:document.querySelectorAll("h1").length,
        main:document.querySelectorAll("main").length,
        missingAlt:[...document.querySelectorAll("img")].filter(img=>!img.hasAttribute("alt")).length,
        brokenImages:[...document.images].filter(img=>img.complete&&img.naturalWidth===0).map(img=>img.src),
        structuredData:[...document.querySelectorAll('script[type="application/ld+json"]')].map(s=>{try{return JSON.parse(s.textContent)}catch{return null}}),
        siteScriptLoaded:performance.getEntriesByType("resource").some(entry=>new URL(entry.name).pathname.endsWith("/assets/js/site.js")),
        mediaKitScriptLoaded:performance.getEntriesByType("resource").some(entry=>new URL(entry.name).pathname.endsWith("/assets/js/media-kit.js")),
        printButton:!!document.querySelector("#media-kit-print"),
        revealElements:document.querySelectorAll("[data-reveal]").length
      }));
      if(metrics.document>metrics.viewport)failures.push(route+" "+viewport.name+": horizontal overflow");
      if(!metrics.title||metrics.h1!==1||metrics.main!==1)failures.push(route+" "+viewport.name+": title, H1, or main landmark issue");
      if(metrics.missingAlt)failures.push(route+" "+viewport.name+": images missing alt attributes");
      if(metrics.brokenImages.length)failures.push(route+" "+viewport.name+": broken images "+metrics.brokenImages.join(", "));
      if(metrics.structuredData.some(x=>x===null))failures.push(route+" "+viewport.name+": invalid JSON-LD");
      if(route==="/"&&!metrics.siteScriptLoaded)failures.push(route+" "+viewport.name+": homepage script failed to load");
      if(route==="/media-kit.html"&&(!metrics.mediaKitScriptLoaded||!metrics.printButton))failures.push(route+" "+viewport.name+": media kit print control or script failed to load");
      if(route==="/media-kit.html"){
        await page.evaluate(()=>{window.__frPrintCalled=false;window.print=()=>{window.__frPrintCalled=true}});
        await page.locator("#media-kit-print").click();
        if(!await page.evaluate(()=>window.__frPrintCalled))failures.push(route+" "+viewport.name+": print button did not invoke the browser print action");
      }
      if(route==="/"&&!metrics.revealElements)failures.push(route+" "+viewport.name+": reveal behavior did not initialize");
      if(pageErrors.length)failures.push(route+" "+viewport.name+": browser errors "+pageErrors.join("; "));
      console.log("PASS responsive smoke test "+route+" / "+viewport.name+" ("+metrics.viewport+"px)");
      const axe=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
      console.log("Accessibility audit "+route+" / "+viewport.name+": "+axe.passes.length+" rules passed; "+axe.violations.length+" violation types.");
      for(const v of axe.violations)failures.push(route+" "+viewport.name+": "+v.id+" ("+v.impact+") — "+v.help+"; "+v.nodes.length+" affected nodes");
      await context.close();
    }
  }
}finally{
  await browser.close();
}
if(failures.length){
  console.error("\nBROWSER QUALITY FAILURES:\n - "+failures.join("\n - "));
  process.exit(1);
}
console.log("\nAll responsive, browser, and WCAG 2.1 AA automated checks passed.");

```


---

## tests/site-checks.mjs

```javascript
import fs from "node:fs";
import path from "node:path";
const root=process.cwd(), html=fs.readFileSync(path.join(root,"index.html"),"utf8"), media=fs.readFileSync(path.join(root,"media-kit.html"),"utf8"), errors=[];
const ok=m=>console.log("PASS  "+m), fail=m=>errors.push(m);
const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);
const dup=ids.filter((id,i)=>ids.indexOf(id)!==i);
if(dup.length)fail("Duplicate IDs: "+[...new Set(dup)].join(", "));else ok("No duplicate IDs");
for(const id of ["driver","story","program","results","support","partners","contact","updates"])if(ids.includes(id))ok("Section #"+id);else fail("Missing section #"+id);
const sponsors=(html.match(/class="sponsor(?:\s|")/g)||[]).length;
if(sponsors===8)ok("Exactly eight sponsor/supporter cards");else fail("Expected 8 sponsor cards; found "+sponsors);
for(const v of ["263581425753058","263581275077060","$200","media-kit.html","application/ld+json","og:title"])if(html.includes(v))ok("Homepage requirement: "+v);else fail("Homepage missing: "+v);
for(const v of ["application/ld+json","og:title","twitter:card","freitasracing.team@gmail.com","fr-favicon.svg","Spider Graphix","Official sponsors:","Andy Rocha Trucking"])if(media.includes(v))ok("Media kit requirement: "+v);else fail("Media kit missing: "+v);
if(!html.includes("The amount shown reflects contributions the team has confirmed.")||html.includes("No contribution total is published until it can be verified."))fail("Donation tracker wording is contradictory or unclear");else ok("Donation tracker wording is consistent");
if(!html.includes("Andy Rocha Trucking")||!html.includes("SPR Rider Support")||!html.includes("Spider Graphix"))fail("Partner identities missing");else ok("All sponsor and supporter identities present");
const spiderStart=html.indexOf('href="https://www.spider-graphix.com/"');
const spiderEnd=spiderStart>=0?html.indexOf("</a>",spiderStart):-1;
const spiderCard=spiderEnd>=0?html.slice(spiderStart,spiderEnd+4):"";
if(!spiderCard||!spiderCard.includes("Official Freitas Racing sponsor"))fail("Spider Graphix is not clearly identified as an official sponsor");else ok("Spider Graphix is clearly identified as an official sponsor");

for(const id of ["calendar","machine","faq","announcement"])if(ids.includes(id))ok("New experience section #"+id);else fail("Missing new section #"+id);
if(html.includes('id="media"')||html.includes('href="#media"'))fail("Instagram is the home for photos and videos; the website should not include a media archive");else ok("No on-site media archive or media navigation remains");
for(const label of ["FR / RACE CONTROL","NEXT ATTENDED EVENT","JUN 04–05","RACE 3 · JUL 09–10","RACE 4 · SEP 17–18","Gloss black","FRAME CONCEPT","CONFIRMED"])if(!html.includes(label))fail("Race HQ / garage detail missing: "+label);else ok("Race HQ / garage detail: "+label);
for(const label of ["RACE 1 · NOT ATTENDING","RACE 2 · RS1 STOCK","June 4–5, 2027","July 9–10, 2027","September 17–18, 2027","Prairie City State Vehicular Recreation Area (SVRA)","Polaris RZR RS1","Race day","Quick answers","Limited availability notice","January 12 through May or June 2027","Race record","PREPARATION PHASE","PARTNER SPOTLIGHT"])if(html.includes(label))ok("Current section content: "+label);else fail("Missing current section content: "+label);
for(const stale of ["PLANNED FIRST RACE","APR · 2027","EVENT DETAILS PENDING"])if(html.includes(stale))fail("Stale calendar copy remains: "+stale);else ok("No stale calendar copy: "+stale);

let imageAltMissing=false;
for(const m of html.matchAll(/<img\b([^>]*)>/gi))if(!/\balt=["'][^"']*["']/i.test(m[1])){fail("Image without alt text: "+m[0].slice(0,100));imageAltMissing=true}
if(!imageAltMissing)ok("All homepage images have alt text");
const refs=[...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)].map(m=>m[1]);
for(const ref of refs){if(ref.startsWith("#")){if(!ids.includes(decodeURIComponent(ref.slice(1))))fail("Broken in-page anchor: "+ref)}else if(!/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(ref)){const local=decodeURIComponent(ref.split(/[?#]/)[0]);if(local){const target=path.resolve(root,local);if(!target.startsWith(root+path.sep)||!fs.existsSync(target))fail("Missing local target: "+ref)}}}
if(!errors.some(e=>e.startsWith("Broken in-page")||e.startsWith("Missing local")))ok("All local links, assets and anchors resolve");
const customScriptTag='<script src="assets/js/site.js" defer></script>';
if(!html.includes(customScriptTag))fail("Homepage must load the dedicated deferred site script");else ok("Dedicated homepage script is loaded with defer");
if(!fs.existsSync(path.join(root,"assets/js/site.js")))fail("Dedicated homepage JavaScript file is missing");else ok("Dedicated homepage JavaScript file exists");
if(!media.includes('<script src="assets/js/media-kit.js" defer></script>'))fail("Media kit must load its dedicated deferred script");else ok("Media kit script is loaded with defer");
if(!fs.existsSync(path.join(root,"assets/js/media-kit.js")))fail("Dedicated media kit JavaScript file is missing");else ok("Dedicated media kit JavaScript file exists");
if(/\sonclick\s*=/i.test(media))fail("Inline event handlers are not allowed in the media kit");else ok("Media kit has no inline event handlers");
const inlineExecutable=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(m=>!/type=["']application\/ld\+json["']/i.test(m[1])&&!/\bsrc=/i.test(m[1])&&m[2].trim());
if(inlineExecutable.length)fail("Unexpected inline executable JavaScript remains on homepage");else ok("No duplicate inline homepage JavaScript remains");

// Additional regression guards for the media kit and performance hygiene.
const mediaIds=[...media.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);
const mediaDup=mediaIds.filter((id,i)=>mediaIds.indexOf(id)!==i);
if(mediaDup.length)fail("Media kit duplicate IDs: "+[...new Set(mediaDup)].join(", "));else ok("Media kit has no duplicate IDs");
for(const ref of [...media.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)].map(m=>m[1])){
  if(ref.startsWith("#")){if(!mediaIds.includes(decodeURIComponent(ref.slice(1))))fail("Media kit broken in-page anchor: "+ref)}
  else if(!/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(ref)){
    const local=decodeURIComponent(ref.split(/[?#]/)[0]);
    if(local){const target=path.resolve(root,local);if(!target.startsWith(root+path.sep)||!fs.existsSync(target))fail("Media kit missing local target: "+ref)}
  }
}
const stylesheetLinks=[...html.matchAll(/<link\b[^>]*>/gi)].filter(m=>/\brel=["']stylesheet["']/i.test(m[0]));
const externalCss=stylesheetLinks.map(m=>m[0].match(/\bhref=["']([^"']+)["']/i)?.[1]).filter(Boolean);
if(stylesheetLinks.length!==2||externalCss.length!==2||!externalCss.includes("assets/css/site-2026-12-25.css")||!externalCss.includes("assets/css/site-2026-12-26.css"))fail("Homepage should load the base stylesheet and the additive 2026-12-26 visual layer exactly once each");else ok("Base stylesheet and additive visual layer are both linked exactly once");
if(!html.includes('rel="preload" href="assets/css/site-2026-12-25.css" as="style"'))fail("Homepage stylesheet is not preloaded");else ok("Main stylesheet is preloaded");
if(!/rel="stylesheet" href="assets\/css\/site-2026-12-25\.css" media="print" onload="this\.media='all'"/.test(html))fail("Main stylesheet is still render-blocking");else ok("Main stylesheet is applied asynchronously after preload");
if(!html.includes('<noscript><style>@import url("assets/css/site-2026-12-25.css");</style></noscript>'))fail("No-JavaScript stylesheet fallback is missing");else ok("No-JavaScript stylesheet fallback is present");
const css=fs.readFileSync(path.join(root,"assets/css/site-2026-12-25.css"),"utf8");
const rootRules=[...css.matchAll(/:root\s*\{/g)];
const cssTokens=[...new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(match=>match[1]))];
const unusedCssTokens=cssTokens.filter(token=>!css.includes("var("+token));
if(unusedCssTokens.length)fail("Unused CSS design tokens: "+unusedCssTokens.join(", "));else ok("Every declared CSS design token is used");
if(rootRules.length!==1)fail("Global CSS tokens should be defined in one root block; found "+rootRules.length);else ok("Global CSS tokens are consolidated into one root block");
for(const token of ["--fr-cyan:#00cfff","--fr-void:#05080d","--fr-cyan-soft:rgba(0,207,255,.16)"])if(!css.includes(token))fail("Missing final design token "+token);
if(!css.includes(".roadmap.race-schedule{grid-template-columns:repeat(4,minmax(0,1fr))}")||!css.includes(".roadmap.race-schedule{grid-template-columns:repeat(2,minmax(0,1fr))}")||!css.includes(".roadmap.race-schedule{grid-template-columns:1fr}"))fail("Four-race calendar grid is missing responsive desktop, tablet, or mobile layouts");else ok("Four-race calendar grid has desktop, tablet, and mobile layouts");
const mobileLhci=JSON.parse(fs.readFileSync(path.join(root,".lighthouserc.mobile.json"),"utf8"));
if(mobileLhci.ci?.collect?.settings?.formFactor!=="mobile")fail("Mobile Lighthouse config is not using the mobile preset");else ok("Dedicated mobile Lighthouse configuration is present");
if(/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(html+media))fail("Unexpected external Google Fonts request");else ok("No external Google Fonts requests");
if(html.includes("assets/css/2027.css")||media.includes("assets/css/2027.css"))fail("Unexpected reference to retired unused stylesheet");else ok("Retired unused stylesheet is not referenced");
for(const [source,label] of [[html,"Homepage"],[media,"Media kit"]]){
  if(!/^<!doctype html>/i.test(source.trim()))fail(label+" missing HTML doctype");
  if(!/<html\b[^>]*lang=["']en["']/i.test(source))fail(label+" missing English document language");
  if(!/<meta[^>]+name=["']viewport["']/i.test(source))fail(label+" missing responsive viewport metadata");
}

for(const [source,label] of [[html,"Homepage"],[media,"Media kit"]]){
  for(const image of source.matchAll(/<img\b([^>]*)>/gi)){
    if(!/\balt=["'][^"']*["']/i.test(image[1]))fail(label+" image missing alt text");
    if(!/\bwidth=["']\d+["']/i.test(image[1])||!/\bheight=["']\d+["']/i.test(image[1]))fail(label+" image missing intrinsic dimensions");
  }
}
if(errors.length){console.error("\nQUALITY CHECKS FAILED:\n - "+errors.join("\n - "));process.exit(1)}
console.log("\nAll static site checks passed.");

```


---

## Additional original file: `.github/workflows/lighthouse.yml`

```yaml
name: Lighthouse performance audit
on:
  push:
    branches: [main]
  workflow_dispatch:
  schedule:
    - cron: "23 8 * * 1"
permissions:
  contents: read
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - name: Check out repository
        uses: actions/checkout@v4
      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: 24
      - name: Start static site
        run: |
          python3 -m http.server 4173 --bind 127.0.0.1 > /tmp/freitas-site.log 2>&1 &
          echo $! > /tmp/freitas-site.pid
          for i in {1..20}; do
            if curl -fsS http://127.0.0.1:4173/ >/dev/null; then break; fi
            sleep 1
          done
          curl -fsS http://127.0.0.1:4173/ >/dev/null || { cat /tmp/freitas-site.log; exit 1; }
      - name: Run Lighthouse CI
        run: |
          npm install --no-save @lhci/cli
          npx lhci autorun --config=.lighthouserc.json
          npx lhci autorun --config=.lighthouserc.mobile.json
      - name: Stop static site
        if: always()
        run: |
          if [ -f /tmp/freitas-site.pid ]; then kill "$(cat /tmp/freitas-site.pid)" 2>/dev/null || true; fi

```


---

## Additional original file: `.github/workflows/site-quality.yml`

```yaml
name: Website quality checks
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - name: Check out repository
        uses: actions/checkout@v4
      - name: Set up Node
        uses: actions/setup-node@v4
        with:
          node-version: 24
      - name: Install browser test dependencies
        run: |
          npm install --no-save playwright @axe-core/playwright
          npx playwright install --with-deps chromium
      - name: Run static site checks
        run: node --check assets/js/site.js && node --check assets/js/media-kit.js && node tests/site-checks.mjs
      - name: Run axe accessibility scans
        run: |
          python3 -m http.server 4173 --bind 127.0.0.1 > /tmp/freitas-site.log 2>&1 &
          server_pid=$!
          trap 'kill "$server_pid" 2>/dev/null || true' EXIT
          for i in {1..20}; do
            if curl -fsS http://127.0.0.1:4173/ >/dev/null; then break; fi
            sleep 1
          done
          curl -fsS http://127.0.0.1:4173/ >/dev/null || { cat /tmp/freitas-site.log; exit 1; }
          node tests/accessibility.mjs

```


---

## Additional original file: `.lighthouserc.json`

```json
{
  "ci": {
    "collect": {
      "url": [
        "http://127.0.0.1:4173/",
        "http://127.0.0.1:4173/media-kit.html"
      ],
      "numberOfRuns": 2,
      "settings": {
        "preset": "desktop"
      }
    },
    "assert": {
      "assertions": {
        "categories:performance": ["warn", { "minScore": 0.75 }],
        "categories:accessibility": ["warn", { "minScore": 0.9 }],
        "categories:best-practices": ["warn", { "minScore": 0.85 }],
        "categories:seo": ["warn", { "minScore": 0.9 }]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}

```


---

## Additional original file: `.lighthouserc.mobile.json`

```json
{
  "ci": {
    "collect": {
      "url": [
        "http://127.0.0.1:4173/",
        "http://127.0.0.1:4173/media-kit.html"
      ],
      "numberOfRuns": 2,
      "settings": {
        "formFactor": "mobile",
        "screenEmulation": {
          "mobile": true,
          "width": 390,
          "height": 844,
          "deviceScaleFactor": 2
        }
      }
    },
    "assert": {
      "assertions": {
        "categories:performance": [
          "warn",
          {
            "minScore": 0.75
          }
        ],
        "categories:accessibility": [
          "warn",
          {
            "minScore": 0.9
          }
        ],
        "categories:best-practices": [
          "warn",
          {
            "minScore": 0.85
          }
        ],
        "categories:seo": [
          "warn",
          {
            "minScore": 0.9
          }
        ]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}

```


---

## Additional original file: `README.md`

```text
# Freitas Racing

Official website and driver portfolio for Mason Freitas #119, a Northern California side-by-side racer.

## Website
- Live: https://85mmyy7bpv-code.github.io/freitas-racing/
- Media kit: https://85mmyy7bpv-code.github.io/freitas-racing/media-kit.html
- Instagram: https://www.instagram.com/masonfreitas119/
- Team contact: freitasracing.team@gmail.com

## Project structure
- `index.html` — public team website.
- `media-kit.html` — printable, responsive team media kit (use Print / Save PDF).
- The homepage keeps a small critical-style block inline and loads its main stylesheet from `assets/css/`.
- Homepage and media-kit interactions are maintained as deferred scripts in `assets/js/`.
- The media kit keeps its presentation CSS inline so its print layout remains self-contained.
- `assets/logos/` — partner logo/wordmark assets.
- `assets/documents/` — archived PDF media kit.
- `assets/images/` — existing photo assets retained in the repository.

## Quality checks
GitHub Actions runs on pushes and pull requests. Static checks cover local links/assets, section anchors, required application links, sponsor count, duplicate IDs, image alt text, metadata, external font dependencies, and the retired stylesheet. Playwright + axe scans the homepage and media kit at mobile, tablet, and desktop widths. A separate scheduled/manual Lighthouse workflow tracks performance, accessibility, best practices, and SEO.

Run static checks locally with:
```bash
node --check assets/js/site.js
node --check assets/js/media-kit.js
node tests/site-checks.mjs
```

## Publishing
GitHub Pages publishes the default branch. No paid hosting or domain is required.

```


---

## Additional original file: `_headers`

```text
# Cloudflare Pages cache policy
# These rules take effect only when deployed on a host that supports _headers,
# such as Cloudflare Pages. GitHub Pages ignores this file as HTTP header config.

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/*.css
  Cache-Control: public, max-age=31536000, immutable

/*.js
  Cache-Control: public, max-age=31536000, immutable

/*.html
  Cache-Control: public, max-age=0, must-revalidate

```


---

## Additional original file: `assets/logos/action-offroad.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 150" role="img" aria-labelledby="t"><title>Action Offroad</title><path d="M22 22H578L550 130H50Z" fill="#101820"/><text x="300" y="94" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="72" font-weight="900" font-style="italic" letter-spacing="-3" fill="#fff">ACTION</text><path d="M80 110H520" stroke="#F04432" stroke-width="8"/><text x="300" y="136" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="25" font-weight="800" letter-spacing="10" fill="#F04432">OFFROAD</text></svg>
```


---

## Additional original file: `assets/logos/amsoil.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 150" role="img" aria-labelledby="t"><title>AMSOIL</title><text x="300" y="105" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="104" font-weight="900" font-style="italic" letter-spacing="-8" fill="#EC2224" stroke="#093B66" stroke-width="5" paint-order="stroke">AMSOIL</text><path d="M76 119H524" stroke="#093B66" stroke-width="5"/><text x="300" y="145" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="700" letter-spacing="3" fill="#093B66">PROTECTION · PERFORMANCE</text></svg>
```


---

## Additional original file: `assets/logos/andy-rocha-trucking.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 150" role="img" aria-labelledby="t"><title>Andy Rocha Trucking</title><rect width="600" height="150" fill="#101820"/><path d="M24 25H576V125H24Z" fill="none" stroke="#E04436" stroke-width="5"/><text x="300" y="82" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="52" font-weight="900" letter-spacing="-2" fill="#fff">ANDY ROCHA</text><text x="300" y="124" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="31" font-weight="800" letter-spacing="7" fill="#E04436">TRUCKING</text></svg>
```


---

## Additional original file: `assets/logos/focus-x.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 150" role="img" aria-labelledby="t"><title>Focus X</title><path d="M20 24H580L540 126H60Z" fill="#0b1118"/><text x="35" y="108" font-family="Arial,Helvetica,sans-serif" font-size="86" font-weight="900" font-style="italic" letter-spacing="-5" fill="#fff">FOCUS</text><text x="405" y="112" font-family="Arial,Helvetica,sans-serif" font-size="110" font-weight="900" font-style="italic" fill="#28D9FF">X</text><path d="M70 124H535" stroke="#28D9FF" stroke-width="4"/></svg>
```


---

## Additional original file: `assets/logos/fr-favicon.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#080d13"/><path d="M8 8h48v48H8z" fill="none" stroke="#42d9ff" stroke-width="2"/><path d="M16 44V20h7l9 13 9-13h7v24h-7V31l-9 12-9-12v13z" fill="#42d9ff"/><path d="M15 51h34" stroke="#f3f7fa" stroke-width="2"/></svg>
```


---

## Additional original file: `assets/logos/hmf-racing.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 150" role="img" aria-labelledby="t"><title>HMF Racing</title><path d="M22 77C45 18 210 8 355 20S564 44 578 70 518 126 350 132 65 127 22 77Z" fill="#0D5AA7" stroke="#fff" stroke-width="5"/><text x="300" y="104" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="105" font-weight="900" font-style="italic" letter-spacing="-8" fill="#fff" stroke="#07111b" stroke-width="2" paint-order="stroke">HMF</text><text x="495" y="132" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="900" letter-spacing="3" fill="#fff">RACING</text></svg>
```


---

## Additional original file: `assets/logos/maxxis.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 150" role="img" aria-labelledby="t"><title>MAXXIS brand wordmark</title><g fill="#FD4703"><path d="M24 31 72 31 99 68 126 31 174 31 133 81 174 119 124 119 99 94 74 119 24 119 65 81Z"/><text x="195" y="112" font-family="Arial,Helvetica,sans-serif" font-size="100" font-weight="900" font-style="italic" letter-spacing="-7">MAXXIS</text></g></svg>
```


---

## Additional original file: `assets/logos/spider-graphix.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 150" role="img" aria-labelledby="t"><title>Spider Graphix</title><path d="M20 25H580V125H20Z" fill="#101820"/><path d="M35 35 565 115M565 35 35 115" stroke="#E83B31" stroke-width="3" opacity=".45"/><text x="300" y="91" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="77" font-weight="900" font-style="italic" letter-spacing="-4" fill="#fff">SPIDER</text><text x="300" y="137" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="29" font-weight="900" letter-spacing="7" fill="#E83B31">GRAPHIX</text></svg>
```


---

## Additional original file: `assets/logos/spr-rider-support.svg`

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 220" role="img" aria-labelledby="t"><title>SPR Rider Support</title><rect width="720" height="220" fill="#fff"/><text x="360" y="140" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="150" font-weight="900" font-style="italic" letter-spacing="-10" fill="#111">SPR</text><text x="360" y="190" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="28" font-weight="800" letter-spacing="8" fill="#111">RIDER SUPPORT</text></svg>
```


---

## Additional original file: `robots.txt`

```text
User-agent: *
Allow: /

Sitemap: https://85mmyy7bpv-code.github.io/freitas-racing/sitemap.xml

```


---

## Additional original file: `sitemap.xml`

```text
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://85mmyy7bpv-code.github.io/freitas-racing/</loc></url>
  <url><loc>https://85mmyy7bpv-code.github.io/freitas-racing/media-kit.html</loc></url>
</urlset>

```
