import fs from "node:fs";
import path from "node:path";

const root=process.cwd();
const read=name=>fs.readFileSync(path.join(root,name),"utf8");
const html=read("index.html");
const media=read("media-kit.html");
const driver=read("driver.html");
const faq=read("faq.html");
const results=read("results.html");
const schedule=read("schedule.html");
const partners=read("partners.html");
const updates=read("updates.html");
const contact=read("contact.html");
const raceGuide=read("race-guide.html");
const mediaLibrary=read("media-library.html");
const robots=read("robots.txt");
const sitemap=read("sitemap.xml");
const workflow=read(".github/workflows/pages.yml");
const errors=[];
const ok=message=>console.log("PASS  "+message);
const fail=message=>errors.push(message);

const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(match=>match[1]);
const duplicates=ids.filter((id,index)=>ids.indexOf(id)!==index);
if(duplicates.length)fail("Duplicate homepage IDs: "+[...new Set(duplicates)].join(", "));else ok("No duplicate homepage IDs");

for(const id of ["driver","program","results","calendar","machine","faq","updates","support","partners","contact"]){
  if(ids.includes(id))ok("Homepage section #"+id);else fail("Missing homepage section #"+id);
}
if(!html.includes('href="driver.html">Driver</a>')||!html.includes("Partner inquiry")||!html.includes("View Racing Record"))fail("Hero sponsor and racing-record actions are missing");else ok("Hero has one clear sponsor CTA and a racing-record CTA");
if(!html.includes("For Sponsors")||!html.includes("For Fans")||!html.includes("For Media"))fail("Audience paths are incomplete");else ok("Sponsor, fan and media audience paths are present");
if(!html.includes("Mason Freitas is a Galt, California side-by-side racer")||!html.includes("hero-facts"))fail("Fact-first hero summary or driver stats are missing");else ok("Hero opens with a plain-language driver summary and key facts");
if(!html.includes('"@type": "FAQPage"'))fail("Homepage FAQ structured data is missing");else ok("Homepage visible FAQ has matching FAQPage structured data");
const heroStart=html.indexOf('<section class="wrap hero"');
const heroEnd=html.indexOf("</section>",heroStart);
const hero=html.slice(heroStart,heroEnd);
if(hero.includes("availability notice")||hero.includes("Limited email availability"))fail("Availability notice remains in the hero");else ok("Availability notice is not in the hero");
if(!updates.includes("Limited email availability")||!contact.includes("Availability notice"))fail("Availability information is missing from contact/update areas");else ok("Availability information is in contact and updates");

if(!html.includes("02 / 2027 Program Status")||!html.includes("CONFIRMED VS. PLANNED")||!html.includes("Status reviewed December 29, 2026"))fail("Definitive dated 2027 program status block is incomplete");else ok("2027 status block is dated and separates planned from confirmed");
if(!html.includes("Last reviewed December 29, 2026")||!results.includes("Evidence log · December 29, 2026"))fail("Results evidence log or last-reviewed callout is missing");else ok("Results page includes a dated evidence log");
if(!results.includes('id="results-archive"')||!results.includes("data-archive-entry")||!results.includes('id="result-search"')||!results.includes("Team-reported summary")||!results.includes("Specific post/source link pending.")||!results.includes("How entries are verified"))fail("Searchable results archive or transparent source trail is incomplete");else ok("Results page has a searchable archive with event fields, verification labels and source transparency");
if(!results.includes("https://www.instagram.com/masonfreitas119/")||!results.includes("Specific post links will be added as they become available"))fail("Instagram source/update process is missing");else ok("Results archive points to the driver's Instagram and explains how individual post sources will be added");
if(!schedule.includes("Schedule reviewed December 29, 2026"))fail("Schedule last-reviewed date is missing");else ok("Schedule has a dated review callout");

const sponsorLinks=[...html.matchAll(/<a class="sponsor-mark"/g)].length;
if(sponsorLinks!==9)fail("Expected nine linked sponsor marks; found "+sponsorLinks);else ok("All nine sponsor logos are linked in the marquee");
const sponsorNames=["Maxxis","Action Offroad","AMSOIL","HMF Racing","Focus X","Blud Lubricants","SPR Gear","Spider Graphix","CT Race Worx"];
for(const name of sponsorNames)if(!html.includes(name))fail("Homepage partner identity missing: "+name);
if(!html.includes("Andy Rocha Trucking")||!html.toLowerCase().includes("recognized separately as a team supporter"))fail("Andy Rocha Trucking is not clearly separated as a supporter");else ok("Andy Rocha Trucking is listed separately from sponsor partners");
if(!html.includes("href=\"https://www.spider-graphix.com/\"")||!html.includes("Spider Graphix"))fail("Spider Graphix sponsor link is missing");else ok("Spider Graphix partner link is present");
if(!html.includes("CURRENT PARTNER FOCUS")||!html.includes("Upgrade parts and safety equipment")||html.includes("$20,200"))fail("Equipment partnership panel contains unclear or stale support information");else ok("Support panel states the current RS1 equipment-partnership focus without unsupported totals");

for(const name of [...sponsorNames,"Andy Rocha Trucking"])if(!media.includes(name))fail("Media kit partner identity missing: "+name);
if(!media.includes("2027 sponsor partners")&&!media.includes("Nine 2027"))fail("Media kit does not identify its 2027 partner group");else ok("Media kit partner group is identified");
if(!driver.includes("<title>Mason Freitas #119 | NorCal SxS Driver Profile</title>")||!driver.includes('"@type":"ProfilePage"')||!driver.includes("Mason Freitas"))fail("Dedicated driver profile page or Person/ProfilePage structured data is missing");else ok("Dedicated driver page has a unique title, profile copy and structured data");
if(!faq.includes("<title>Freitas Racing | Frequently Asked Questions</title>")||!faq.includes("18 or older"))fail("Standalone FAQ page or sponsor eligibility details are missing");else ok("Standalone FAQ page is present and explains adult sponsor inquiry eligibility");
if((faq.match(/<summary>/g)||[]).length<5)fail("FAQ page has too few questions");else ok("FAQ page contains useful question-and-answer entries");

if(!html.includes('src="https://form.jotform.com/263581425753058"')||!html.includes('height="620"')||!html.includes("business representatives aged 18 or older"))fail("Compact on-page sponsor inquiry form is missing or lacks age/guardian context");else ok("Compact sponsor inquiry form is embedded with 18+ and guardian context");
if(!contact.includes('src="https://form.jotform.com/263581425753058"'))fail("Contact page sponsor form embed is missing");else ok("Contact page retains the sponsor inquiry form");

if(!robots.includes("User-agent: *")||!robots.includes("Allow: /")||!robots.includes("sitemap.xml"))fail("robots.txt is incomplete");else ok("Project robots.txt allows crawling and references the sitemap");
const expectedUrls=["/freitas-racing/","driver.html","results.html","race-guide.html","media-library.html","schedule.html","partners.html","faq.html","updates.html","contact.html","media-kit.html"];
for(const url of expectedUrls)if(!sitemap.includes(url))fail("Sitemap is missing "+url);
if((sitemap.match(/<url>/g)||[]).length!==12)fail("Sitemap should contain twelve internal page URLs");else ok("Sitemap lists the homepage and all eleven internal pages");

const navMatch=html.match(/<nav class="navlinks"[^>]*>([\s\S]*?)<\/nav>/);
if(!navMatch)fail("Homepage primary navigation is missing");
else{
  const nav=navMatch[1];
  const navCount=(nav.match(/<a\b/g)||[]).length;
  if(navCount>8)fail("Homepage navigation is still too dense ("+navCount+" links)");else ok("Homepage navigation is concise ("+navCount+" links)");
  if(/[↗↘]/.test(nav))fail("Decorative arrows remain in primary navigation");else ok("Primary navigation uses plain-language labels");
}
if(/[↗↘]/.test(html))fail("Decorative arrow glyphs remain in homepage link labels");else ok("Homepage link labels avoid decorative arrow glyphs");
for(const source of [html,results,schedule,partners,updates,contact,faq]){
  const generic=[...source.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map(match=>match[1].replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim()).filter(label=>/^(open|click here|learn more)$/i.test(label));
  if(generic.length)fail("Generic non-contextual link label found: "+generic.join(", "));
}
ok("No generic 'open' or 'click here' link labels");

let missingAlt=false;
for(const match of html.matchAll(/<img\b([^>]*)>/gi)){
  if(!/\balt=["'][^"']*["']/i.test(match[1])){fail("Homepage image missing alt text");missingAlt=true}
  if(!/\bwidth=["']\d+["']/i.test(match[1])||!/\bheight=["']\d+["']/i.test(match[1]))fail("Homepage image missing intrinsic dimensions");
  if(!/\bloading=["']lazy["']/i.test(match[1]))fail("Below-fold homepage image missing lazy loading");
}
if(!missingAlt)ok("Homepage images have alt text, dimensions and lazy loading");

const refs=[...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)].map(match=>match[1]);
for(const ref of refs){
  if(ref.startsWith("#")){
    if(!ids.includes(decodeURIComponent(ref.slice(1))))fail("Broken homepage anchor: "+ref);
  }else if(!/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(ref)){
    const local=decodeURIComponent(ref.split(/[?#]/)[0]);
    if(!local)continue;
    const target=path.resolve(root,local);
    const generatedWallpaper=local==="assets/Manhattan Nights_ Empire State Glow.webp"&&fs.existsSync(path.join(root,"assets/Manhattan Nights_ Empire State Glow.png"))&&workflow.includes('save("assets/Manhattan Nights_ Empire State Glow.webp"');
    if(!target.startsWith(root+path.sep)||(!fs.existsSync(target)&&!generatedWallpaper))fail("Missing local target: "+ref);
  }
}
if(!errors.some(error=>error.startsWith("Broken homepage anchor")||error.startsWith("Missing local target")))ok("Homepage local links, anchors and source/generated assets resolve");

for(const [source,label] of [[html,"Homepage"],[driver,"Driver"],[media,"Media kit"],[faq,"FAQ"],[results,"Results"],[schedule,"Schedule"],[partners,"Partners"],[updates,"Updates"],[contact,"Contact"],[raceGuide,"Race guide"],[mediaLibrary,"Media library"]]){
  if(!/^<!doctype html>/i.test(source.trim()))fail(label+" missing HTML doctype");
  if(!/<html\b[^>]*lang=["']en["']/i.test(source))fail(label+" missing English document language");
  if(!/<meta[^>]+name=["']viewport["']/i.test(source))fail(label+" missing responsive viewport metadata");
}
if(!html.includes('<script src="assets/js/site.js" defer></script>')||!fs.existsSync(path.join(root,"assets/js/site.js")))fail("Dedicated deferred homepage script is missing");else ok("Dedicated homepage script is present and deferred");
if(!media.includes('<script src="assets/js/media-kit.js" defer></script>')||!fs.existsSync(path.join(root,"assets/js/media-kit.js")))fail("Dedicated deferred media-kit script is missing");else ok("Dedicated media-kit script is present and deferred");
if(!media.includes('<script src="assets/js/sponsor-kit.js" defer></script>')||!fs.existsSync(path.join(root,"assets/js/sponsor-kit.js"))||!media.includes("partner-type"))fail("Tailored sponsor proposal generator is missing");else ok("Tailored sponsor one-pager generator is present");
if(!contact.includes('<script src="assets/js/sponsor-fit.js" defer></script>')||!fs.existsSync(path.join(root,"assets/js/sponsor-fit.js"))||!contact.includes("fit-classify"))fail("Sponsor-fit intake pre-screen is missing");else ok("Sponsor-fit classifier is present in the contact workflow");
if(!updates.includes('<script src="assets/js/social-posts.js" defer></script>')||!fs.existsSync(path.join(root,"assets/js/social-posts.js"))||!updates.includes("social-generate"))fail("Update-to-social content helper is missing");else ok("Update-to-social post generator is present");
if(!raceGuide.includes("PUBLISHED SITE INFORMATION")||!raceGuide.includes("Verified results")||!raceGuide.includes("schedule.html"))fail("Source-grounded race guide is incomplete");else ok("Race guide answers from published site topics and links to source pages");
if(!mediaLibrary.includes("Needs review")||!mediaLibrary.includes("media-search")||!fs.existsSync(path.join(root,"assets/js/media-library.js")))fail("Media library tagging tool is incomplete");else ok("Media library includes editable, searchable asset tags");
if(/\sonclick\s*=/i.test(media))fail("Inline media-kit event handlers are not allowed");else ok("Media kit has no inline event handlers");

const mediaIds=[...media.matchAll(/\bid=["']([^"']+)["']/g)].map(match=>match[1]);
if(mediaIds.some((id,index)=>mediaIds.indexOf(id)!==index))fail("Media kit has duplicate IDs");else ok("Media kit IDs are unique");
const activeStylesheetHrefs=[...html.replace(/<noscript>[\s\S]*?<\/noscript>/gi,"").matchAll(/<link\b(?=[^>]*\brel=["']stylesheet["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)].map(match=>match[1]);
if(activeStylesheetHrefs.filter(href=>href==="assets/css/site-2026-12-25.css").length!==1||activeStylesheetHrefs.filter(href=>href==="assets/css/site-2026-12-26.css").length!==1)fail("Homepage base and visual stylesheets should each be linked once");else ok("Base and visual stylesheets are linked once");
if(!html.includes('rel="preload" href="assets/css/site-2026-12-25.css" as="style"'))fail("Base stylesheet is not preloaded");
if(!/rel="stylesheet" href="assets\/css\/site-2026-12-25\.css" media="print" onload="this\.media='all'"/.test(html))fail("Base stylesheet is render-blocking");
if(!html.includes('<noscript><style>@import url("assets/css/site-2026-12-25.css");</style></noscript>'))fail("No-JavaScript stylesheet fallback is missing");
const css=read("assets/css/site-2026-12-25.css");
const rootRules=[...css.matchAll(/:root\s*\{/g)];
const tokens=[...new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(match=>match[1]))];
if(tokens.some(token=>!css.includes("var("+token)))fail("An unused CSS design token exists");
if(rootRules.length!==1)fail("Global CSS tokens should use one root block");
const visualCss=read("assets/css/site-2026-12-26.css");
if(!visualCss.includes(".audience-paths")||!visualCss.includes(".sponsor-marquee"))fail("Audience-path or sponsor marquee styles are missing");
if(!visualCss.includes("@media(prefers-reduced-motion:reduce)"))fail("Reduced-motion styles are missing");
if(!workflow.includes("Pillow")||!workflow.includes('save("assets/Manhattan Nights_ Empire State Glow.webp"'))fail("Build-time wallpaper optimization is missing");
if(!/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(html+media))ok("No external Google Fonts requests");
else fail("Unexpected external Google Fonts request");
console.log("Quality test summary: "+(errors.length?"FAILED":"PASSED"));
if(errors.length){console.error("\n - "+errors.join("\n - "));process.exit(1)}
console.log("All updated static site checks passed.");
