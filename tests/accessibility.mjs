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
