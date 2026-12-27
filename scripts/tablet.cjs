const {chromium}=require('playwright-core');
const fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true});
 try{
 const base='http://127.0.0.1:8765/draw/';
 if(process.env.PANEL==='820x1180')for(const lang of ['en','ar']){
  const context=await browser.newContext({viewport:{width:820,height:1180},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
  const p=await context.newPage();
  p.setDefaultTimeout(6000);
  await p.addInitScript(()=>{
    const read=IDBObjectStore.prototype.get;
    IDBObjectStore.prototype.get=function(key){
     const request=read.call(this,key);
     if(!String(key).startsWith('ink:'))return request;
     const delayed={};
     request.onsuccess=()=>{delayed.result=request.result;setTimeout(()=>delayed.onsuccess(),550)};
     request.onerror=()=>delayed.onerror();
     return delayed;
    }
  });
  await p.goto(base+'#new');
  const tap=async action=>p.locator('[data-do="'+action+'"]').first().tap();
  if(lang==='ar')await tap('language');
  await tap('open:puppy');
  await tap('begin');
  await p.waitForSelector('[data-do=begin][aria-busy=true]');
  await tap('exit');
  await tap('open:doughnut');
  await p.locator('[data-do=begin]').evaluate(b=>{b.click();b.click()});
  await p.waitForSelector('.step-index');
  assert.equal(await p.locator('.stepdots i.on').count(),1);
  await p.waitForSelector('.art .active');
  const r=await p.locator('.board').boundingBox();
  await p.mouse.move(r.x+200,r.y+240);await p.mouse.down();await p.mouse.move(r.x+310,r.y+240,{steps:12});await p.mouse.up();
  await p.waitForSelector('.ink path',{state:'attached'});
  await tap('steps');await tap('jump:8');
  await p.waitForSelector('.art.finished.hidden-guide',{state:'attached'});
  await p.reload();await tap('begin');await p.waitForSelector('[data-do=begin][aria-busy=true]');
  await p.waitForSelector('.art.finished.hidden-guide',{state:'attached'});
  await p.waitForSelector('.ink path',{state:'attached'});
  await tap('done');await p.waitForSelector('dialog[open] .art-preview');
  console.log('Delayed storage, rapid start, early exit, saved colour and completion passed',lang);
  await context.close();
 }
 for(const [width,height] of [process.env.PANEL.split("x").map(Number)]){
  const context=await browser.newContext({viewport:{width,height},isMobile:true,hasTouch:true});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon'))errors.push(m.text())});
  let done;
  const result=new Promise(res=>done=res);
  await page.route('**/report',async route=>{done(route.request().postDataJSON());await route.fulfill({status:200,body:'ok'})});
  await page.goto(base+'#new');
  assert.equal(await page.locator('.lesson-card').count(),25,errors.join(', '));
  await page.addScriptTag({path:'scripts/lessons.js'});
  const fail=setTimeout(()=>done({ok:false,problem:'timeout'}),200000);
  const report=await result;
  clearTimeout(fail);
  console.log('Tablet check',width,height,JSON.stringify(report),JSON.stringify([...new Set(errors)].slice(0,6)));
  if(!report.ok||errors.length)process.exitCode=1;
  await context.close();
 }
 if(process.env.PANEL!=='820x1180')return;
 const context=await browser.newContext({viewport:{width:820,height:1180},hasTouch:true,isMobile:true});
 const p=await context.newPage();
 await p.goto(base+'#new');
 const tap=async action=>p.locator('[data-do="'+action+'"]').first().tap();
 await tap('open:doughnut');await tap('begin');await p.waitForSelector('.art .active');
 await p.waitForSelector('.tip-dot');await tap('next');
 const r=await p.locator('.board').boundingBox();
 await p.mouse.move(r.x+230,r.y+240);await p.mouse.down();await p.mouse.move(r.x+310,r.y+240,{steps:14});await p.mouse.up();
 await p.waitForSelector('.ink path',{state:'attached'});await tap('exit');await p.waitForSelector('.lesson-card');
 await tap('open:doughnut');await p.getByText('Continue',{exact:true}).waitFor();await tap('begin');await p.waitForSelector('.ink path',{state:'attached'});
 await p.getByText('Step 2 of 7',{exact:true}).waitFor();
 await p.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');await navigator.serviceWorker.ready;});
 await p.waitForFunction(()=>navigator.serviceWorker.controller!=null);
 await context.setOffline(true);
 await p.goto(base+'#new');await p.reload();await p.waitForSelector('.lesson-card');
 assert.equal(await p.locator('.lesson-card').count(),25);
 await tap('open:circuit');await tap('begin');await p.waitForSelector('.art .active');
 console.log('Animations, saved strokes, resume, offline reload and offline lesson passed');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
