// Load only on an isolated test origin, after app.js.
;(async()=>{
 const allowed=new Set('footprint stego pteranodon trex valley puppy corgi beagle retriever beachdogs doughnut cake pancakes caramel bakery mushroom bee dragonfly dewdrops village medal visor kart trophy circuit'.split(' '));
 const expected=[...allowed];
 const errors=[],passed=[],problems=new Set();
 const initial=Date.now();
 let count=0,checks=0,idNow='home',stage='init';
 const sleep=(ms=12)=>new Promise(resolve=>setTimeout(resolve,ms));
 const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
 const match=window.matchMedia.bind(window);
 window.matchMedia=q=>q.includes('prefers-reduced-motion')?{matches:true}:match(q);
 window.addEventListener('error',e=>errors.push([idNow,stage,'windowerror',e.message,e.filename,e.lineno].join(' ')));
 window.addEventListener('unhandledrejection',e=>errors.push([idNow,stage,'promise',String(e.reason)].join(' ')));
 const origError=console.error.bind(console);
 console.error=(...items)=>{errors.push([idNow,stage,'console',...items].join(' '));origError(...items)};
 const until=async (test,why)=>{for(let n=0;n<180;n++){if(test())return;await sleep()}throw Error('timeout: '+why)};
 function click(action){let x=$('[data-do="'+action+'"]');if(!x||x.disabled)throw Error('missing or disabled '+action);x.click()}
 const verify=
async ({id,lang,count,level})=>{
 const errors=[],arabic=lang==='ar',index=arabic?1:0;
 const lesson=lessons.find(l=>l.id===id);
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
 const wait=()=>new Promise(resolve=>setTimeout(resolve,16));
 let step='start';
 const check=(ok,error)=>{checks++;if(!ok)errors.push(id+'@'+step+' '+error)};
 function geometry(){
  const rect=s=>$(s).getBoundingClientRect(),nav=rect('.navrow'),panel=rect('.directions'),text=rect('.say p'),board=rect('.board');
  check(board.width>300&&board.height>200,'canvas collapsed');
  check(board.right<=innerWidth+1&&board.left>=-1&&board.bottom<=innerHeight+1,'canvas outside viewport');
  check(nav.right<=innerWidth+1&&nav.left>=-1&&nav.bottom<=innerHeight+1,'navigation outside viewport');
  check(text.top>=panel.top-1&&text.bottom<=panel.bottom+1&&text.left>=panel.left-1&&text.right<=panel.right+1,'text outside panel');
  check(text.bottom<=nav.top+1||text.right<=nav.left+1||text.left>=nav.right-1,'text overlaps controls');
  for(let el of all('.directions,.say,.say p,.step-head,.navrow,.navrow button,.step-index,.top h1')){
   check(el.scrollWidth<=el.clientWidth+2&&el.scrollHeight<=el.clientHeight+2,el.className+' overflow '+[el.scrollWidth,el.scrollHeight,el.clientWidth,el.clientHeight].join('/'));
  }
  for(let el of all('.navrow button')){
   const b=el.getBoundingClientRect();
   check(b.width>=44&&b.height>=44,'touch target too small');
   check(el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)),'blocked '+el.dataset.do);
  }
 }
 function ids(){
  const names=all('svg [id]').map(el=>el.id);
  check(new Set(names).size===names.length,'duplicate gradient or SVG id');
  for(const el of all('svg [fill*="url(#"],svg [stroke*="url(#"],svg [clip-path*="url(#"]')){
   if(getComputedStyle(el).display==='none')continue;
   for(const att of ['fill','stroke','clip-path']){
    let key=el.getAttribute(att)?.match(/url\(#([^)]+)/)?.[1];
    if(key)check(el.ownerSVGElement.querySelector('#'+CSS.escape(key)), 'broken SVG reference '+key);
   }
  }
 }
 function visibleShapes(which){
  const outer=$('.board').getBoundingClientRect();
  const shapes=all(which+' :is(path,circle,rect,ellipse,polygon,line,polyline)').filter(shape=>{
   const style=getComputedStyle(shape),box=shape.getBoundingClientRect();
   if(style.display==='none'||style.visibility==='hidden'||+style.opacity===0||shape.closest('defs'))return false;
   if(box.width<.01&&box.height<.01)return false;
   if(box.left>=outer.right||box.right<=outer.left||box.top>=outer.bottom||box.bottom<=outer.top)return false;
   return style.stroke!=='none'||style.fill!=='none';
  });
  check(shapes.length>0,'No visible geometry in '+which);
  if(which==='.art.finished'){
   const paints=new Set(shapes.map(e=>getComputedStyle(e).fill).filter(x=>x!=='none'));
   check(paints.size>=3,'missing final colours');
  }
  return shapes.length;
 }
 function click(action){
  const el=$('[data-do="'+action+'"]');
  if(!el||el.disabled)throw Error(id+' step '+step+' missing or disabled '+action);
  el.click();
 }
 function validate(n){
  step=n;
  check($('.art').classList.contains('lines'),'line stage missing');
  const expected=lesson.steps[n-1],text=$('.say p').textContent;
  check(text===expected[index], 'text mismatch: '+text);
  check(arabic?/[؀-ۿ]/.test(text):/[a-zA-Z]/.test(text),'wrong language');
  const label=arabic?'الخطوة '+n+' من '+count:'Step '+n+' of '+count;
  check($('.step-index').textContent===label,'incorrect step counter '+$('.step-index').textContent);
  check($('.spoken-step').textContent.includes(text),'incorrect spoken text');
  check(all('.stepdots i.on').length===n,'wrong progress');
  check($('[data-do="prev"]').disabled===(n===1),'wrong back state');
  check($('[data-do="next"]').textContent===(arabic?'التالي':'Next'),'wrong next label');
  check(all('.art > .active').length===1&&all('.art > .old').length===n-1,'line groups inconsistent');
  const source=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+expected[2]+'</svg>','image/svg+xml');
  const sig=el=>Array.from(el.querySelectorAll('path,circle,rect,ellipse,polygon,line,polyline')).map(s=>['d','x','y','cx','cy','r','ry','rx','width','height','points'].map(a=>s.getAttribute(a)||'').join('/')).join(' ');
  check(!source.querySelector('parsererror')&&sig($('.art > .active'))===sig(source),'active geometry mismatch');
  check(!/undefined|NaN|Infinity/.test($('.art').innerHTML),'invalid coordinates');
  visibleShapes('.art .active');ids();geometry();
 }
 check(document.documentElement.lang===lang&&document.dir===(arabic?'rtl':'ltr'),'wrong language/direction');
 check($('.top h1').textContent===lesson.title[index],'wrong heading');
 check($('.preview-count').textContent.startsWith(String(count)),'wrong number of steps');
 check($('.preview-level').textContent.endsWith(String(level)),'wrong level');
 check($('[data-do=begin]').textContent===(arabic?'ابدأ الرسم':'Start drawing'),'wrong begin button');
 const totalShapes=visibleShapes('.art.finished');ids();geometry();
 for(let tries=0;tries<60&&$('[data-do=begin]').disabled;tries++)await wait();
 click('begin');
 for(let tries=0;tries<60&&!$('.step-index');tries++)await wait();
 validate(1);
 click('again');validate(1);
 click('steps');
 check(all('dialog[open] .jump').length===count+1,'wrong picker tile count');ids();
 click('jump:'+count);validate(count);
 click('prev');validate(count-1);
 click('steps');click('jump:1');validate(1);
 for(let n=2;n<=count;n++){click('next');validate(n)}
 click('next');step='colour';
 check($('.step-index').textContent===(arabic?'التلوين':'Colour'),'wrong colour label');
 check($('[data-do="done"]')?.textContent===(arabic?'تم':'Done'),'wrong done label');
 check($('.say p').textContent===(arabic?'لوّن رسمتك أو اضغط «تم».':'Add colour, or tap Done.'),'wrong colour instruction');
 check(visibleShapes('.art.finished')===totalShapes,'final artwork differs from preview');ids();geometry();
 click('target');check($('dialog[open] .tip').textContent===lesson.notes[index+1],'wrong tip');ids();click('close');
 click('prev');validate(count);click('next');
 click('done');
 for(let i=0;i<20&&!$('dialog[open]');i++)await wait();
 check(!!$('dialog[open] .art-preview'),'no completion preview');ids();
 if($('dialog[open]'))click('close');
 return errors;
}
;
 try {
  if(document.readyState!=='complete')await new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
  await document.fonts.ready;
  await until(()=>$('[data-do="language"]'),'home controls');
  const rows=lessons.filter(l=>allowed.has(l.id)).map(l=>({id:l.id,count:l.steps.length,level:l.level}));
  count=rows.length;
  rows.forEach(l=>{if(expected.indexOf(l.id)%5+1!==l.level)errors.push('wrong level '+l.id)});
  const missing=expected.filter(id=>!rows.find(x=>x.id===id));
  if(missing.length)errors.push('missing '+missing.join(' '));
  if(new Set(rows.map(l=>l.id)).size!==count)errors.push('duplicate lesson');
  for(const lang of ['en','ar']){
   stage=lang;
   if(document.documentElement.lang!==lang)click('language');
   if(location.hash!=='#new')click('filter:new');
   const list=all('[data-do^="open:"]').map(el=>el.dataset.do.slice(5));
   if(list.length!==count||list.some(id=>!allowed.has(id)))errors.push('new cards: '+list.join(','));
   const cardIDs=all('svg [id]').map(node=>node.id);
   if(new Set(cardIDs).size!==cardIDs.length)errors.push('reused SVG ID in catalog');
   for(const l of rows){
    idNow=l.id;
    try{
     click('open:'+l.id);
     await until(()=>$('.studio.previewing .art.finished'),'initial preview');
     await sleep(27);
     const failures=await verify({...l,lang});
     if(failures.length)failures.forEach(error=>problems.add(lang+' '+error));
     else passed.push([lang,l.id,l.count]);
    }catch(err){errors.push(lang+' '+l.id+' '+String(err));}
    if($('dialog[open]'))click('close');
    if($('.studio'))click('exit');
    await until(()=>$('[data-do="language"]'),'return to catalog');
   }
  }
 }catch(err){errors.push([stage,idNow,String(err),String(err.stack)].join(' '));}
 window.matchMedia=match; console.error=origError;
 const issues=[...new Set(errors.concat([...problems]))];
 const result={ok:issues.length===0,screen:[innerWidth,innerHeight],count,checks,passes:passed.length,steps:passed.reduce((n,row)=>n+row[2],0),errors:issues.slice(0,75),totalErrors:issues.length,ms:Date.now()-initial};
 await fetch('/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(result)});
})();
