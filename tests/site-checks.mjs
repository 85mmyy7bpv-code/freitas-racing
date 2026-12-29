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
for(const v of ["263581425753058","263581275077060","$20,200","media-kit.html","application/ld+json","og:title"])if(html.includes(v))ok("Homepage requirement: "+v);else fail("Homepage missing: "+v);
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
const activeDocumentHtml=html.replace(/<noscript>[\s\S]*?<\/noscript>/gi,"");
const activeStylesheetHrefs=[...activeDocumentHtml.matchAll(/<link\b(?=[^>]*\brel=["']stylesheet["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)].map(m=>m[1]);
const baseCssCount=activeStylesheetHrefs.filter(href=>href==="assets/css/site-2026-12-25.css").length;
const visualCssCount=activeStylesheetHrefs.filter(href=>href==="assets/css/site-2026-12-26.css").length;
if(baseCssCount!==1||visualCssCount!==1)fail("Homepage should load the base stylesheet and the additive 2026-12-26 visual layer exactly once each (found base: "+baseCssCount+", visual: "+visualCssCount+")");else ok("Base stylesheet and additive visual layer are both linked exactly once");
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
