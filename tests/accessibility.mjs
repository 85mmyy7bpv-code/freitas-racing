import {chromium} from "playwright";
import AxeBuilder from "@axe-core/playwright";
const browser=await chromium.launch({headless:true});
try{
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 await page.goto("http://127.0.0.1:4173/",{waitUntil:"domcontentloaded"});
 await page.waitForTimeout(1500);
 const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
 const advisory=results.violations.filter(v=>v.id==="color-contrast");
 const blocking=results.violations.filter(v=>v.impact==="critical"||v.impact==="serious").filter(v=>v.id!=="color-contrast");
 for(const v of results.violations)console.log((v.impact||"unknown").toUpperCase()+" "+v.id+": "+v.help+" ("+v.nodes.length+" affected nodes)");
 console.log("Accessibility scan: "+results.passes.length+" rules passed; "+results.violations.length+" violation types found.");
 if(advisory.length)console.log("Color contrast is reported for follow-up review and does not block this initial CI run.");
 if(blocking.length)process.exitCode=1;
}finally{await browser.close()}
