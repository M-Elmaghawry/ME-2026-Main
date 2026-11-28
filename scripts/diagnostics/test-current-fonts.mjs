// Preserved D fonts/hydration-only probe; does not clear the separate immediate reduced-motion visibility finding.
﻿import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { serve, metrics } from '../ssg-browser-utils.mjs';
assert.ok(process.env.CHROME_PATH, 'Set CHROME_PATH to an installed Chromium executable or container wrapper');
const output=process.env.ME_FONT_REPORT || path.resolve('dist-ssr/phase5c4-checkpoint/current-fonts.json');
fs.mkdirSync(path.dirname(output),{recursive:true});
const site=await serve('dist-ssr/candidate/repo/site','/ME-2026-Main/',true);
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,chromiumSandbox:true});
const result={browser:await browser.version(),cases:[],failures:[],policy:'Current fonts/hydration probe; immediate visibility remains a separate Phase C observation; all external requests aborted; no submissions or historical visual comparison.'};
try{for(const language of ['ar','en'])for(const width of [390,1440])for(const reducedMotion of ['no-preference','reduce'])for(const route of ['', 'services/bim-training/','courses/revit-structure-workshop-03/','contact/']){
 const label={language,width,reducedMotion,route};const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion});await ctx.route('**/*',r=>new URL(r.request().url()).origin===site.origin?r.continue():r.abort());const page=await ctx.newPage();const failed=[];page.on('response',r=>{if(/\.woff2(?:\?|$)/.test(r.url())&&r.status()>=400)failed.push(r.url())});
 try{const response=await page.goto(site.origin+'/ME-2026-Main/'+(language==='en'?'en/':'')+route);assert.equal(response.status(),200);await page.waitForFunction(()=>window.__SSG_EVIDENCE__?.hydrated===true);await page.evaluate(()=>document.fonts.ready);const evidence=await metrics(page);assert.deepEqual(evidence.recoverableErrors,[]);assert.equal(evidence.bootstrapError,undefined);assert.equal(evidence.rootPreserved,true);assert.equal(evidence.lang,language);assert.deepEqual(failed,[]);
 const cdp=await ctx.newCDPSession(page);await cdp.send('DOM.enable');await cdp.send('CSS.enable');const {root}=await cdp.send('DOM.getDocument');const {nodeId}=await cdp.send('DOM.querySelector',{nodeId:root.nodeId,selector:'h1'});const {fonts}=await cdp.send('CSS.getPlatformFontsForNode',{nodeId});const families=fonts.filter(f=>f.glyphCount>0).map(f=>f.familyName);assert.ok(families.some(f=>language==='ar'?/Noto Sans Arabic/.test(f):/Inter/.test(f)),JSON.stringify(families));assert.ok(fonts.filter(f=>f.glyphCount>0).every(f=>f.isCustomFont));
 result.cases.push({...label,status:'passed',fonts,rootPreserved:evidence.rootPreserved,overflow:evidence.overflow});
 }catch(e){result.failures.push({...label,error:e.stack});result.cases.push({...label,status:'failed',error:e.message});}finally{await ctx.close();}
}}finally{await browser.close();await site.close();fs.writeFileSync(output,JSON.stringify(result,null,2));}
console.log(JSON.stringify({cases:result.cases.length,failures:result.failures}));if(result.failures.length)process.exitCode=1;
