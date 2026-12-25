import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";
const browser=await chromium.launch({headless:true});
try{
 const context=await browser.newContext({viewport:{width:1440,height:1000}});
 for(const route of ["/","/media-kit.html"]){
  const page=await context.newPage();
  await page.goto("http://127.0.0.1:4173"+route,{waitUntil:"domcontentloaded"});
  await page.waitForTimeout(1000);
  const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
  const advisory=results.violations.filter(v=>v.id==="color-contrast");
  const blocking=results.violations.filter(v=>v.impact==="critical"||v.impact==="serious").filter(v=>v.id!=="color-contrast");
  console.log("\nAccessibility audit: "+route);
  for(const v of results.violations)console.log((v.impact||"unknown").toUpperCase()+" "+v.id+": "+v.help+" ("+v.nodes.length+" affected nodes)");
  console.log(results.passes.length+" rules passed; "+results.violations.length+" violation types found.");
  if(advisory.length)console.log("Color contrast findings are advisory in this first CI pass.");
  if(blocking.length)process.exitCode=1;
  await page.close();
 }
 await context.close();
}finally{await browser.close()}
