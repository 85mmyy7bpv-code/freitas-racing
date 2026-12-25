import fs from "node:fs";
import path from "node:path";
const root=process.cwd(), html=fs.readFileSync(path.join(root,"index.html"),"utf8"), media=fs.readFileSync(path.join(root,"media-kit.html"),"utf8"), errors=[];
const ok=m=>console.log("PASS  "+m), fail=m=>errors.push(m);
const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);
const dup=ids.filter((id,i)=>ids.indexOf(id)!==i);
if(dup.length)fail("Duplicate IDs: "+[...new Set(dup)].join(", "));else ok("No duplicate IDs");
for(const id of ["driver","story","program","results","support","partners","contact"])if(ids.includes(id))ok("Section #"+id);else fail("Missing section #"+id);
const sponsors=(html.match(/class="sponsor(?:\s|")/g)||[]).length;
if(sponsors===8)ok("Exactly eight sponsor/supporter cards");else fail("Expected 8 sponsor cards; found "+sponsors);
for(const v of ["263581425753058","263581275077060","$200","media-kit.html","application/ld+json","og:title"])if(html.includes(v))ok("Homepage requirement: "+v);else fail("Homepage missing: "+v);
for(const v of ["application/ld+json","og:title","twitter:card","freitasracing.team@gmail.com"])if(media.includes(v))ok("Media kit requirement: "+v);else fail("Media kit missing: "+v);
if(!html.includes("The amount shown reflects contributions the team has confirmed.")||html.includes("No contribution total is published until it can be verified."))fail("Donation tracker wording is contradictory or unclear");else ok("Donation tracker wording is consistent");
if(!html.includes("Andy Rocha Trucking")||!html.includes("SPR Rider Support"))fail("Partner identities missing");else ok("Partner identities present");
let imageAltMissing=false;
for(const m of html.matchAll(/<img\b([^>]*)>/gi))if(!/\balt=["'][^"']*["']/i.test(m[1])){fail("Image without alt text: "+m[0].slice(0,100));imageAltMissing=true}
if(!imageAltMissing)ok("All homepage images have alt text");
const refs=[...html.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)].map(m=>m[1]);
for(const ref of refs){if(ref.startsWith("#")){if(!ids.includes(decodeURIComponent(ref.slice(1))))fail("Broken in-page anchor: "+ref)}else if(!/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(ref)){const local=decodeURIComponent(ref.split(/[?#]/)[0]);if(local){const target=path.resolve(root,local);if(!target.startsWith(root+path.sep)||!fs.existsSync(target))fail("Missing local target: "+ref)}}}
if(!errors.some(e=>e.startsWith("Broken in-page")||e.startsWith("Missing local")))ok("All local links, assets and anchors resolve");
if(/<script\b(?![^>]*gc\.zgo\.at)[^>]*src=/i.test(html))fail("Unexpected external/local script on homepage");else ok("No obsolete site scripts loaded");
if(errors.length){console.error("\nQUALITY CHECKS FAILED:\n - "+errors.join("\n - "));process.exit(1)}
console.log("\nAll static site checks passed.");
