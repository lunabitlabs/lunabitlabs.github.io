'use strict';
(()=>{
const $=q=>document.querySelector(q);
const root=$('#app'), modal=$('#modal'), notice=$('#notice');
const ns='http://www.w3.org/2000/svg';
const escape=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const artTag=(content,cls='',label='')=>`<svg xmlns="${ns}" viewBox="0 0 520 464" class="${cls}" ${label?'role="img" aria-label="'+escape(label)+'"':'aria-hidden="true"'} fill="none" stroke="#352942" stroke-linecap="round" stroke-linejoin="round" stroke-width="6">${content}</svg>`;
const logos=`<path d="M8 19Q4 4 9 4L20 10Q26 8 32 10L43 4Q47 5 44 20C57 52 -7 53 8 19Z" fill="#ffb047" stroke="#302c48" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 12l3 6 2-7m4 0 2 7 3-6" fill="#d16929"/><g fill="#302c48"><ellipse cx="17" cy="25" rx="2.6" ry="3.3"/><ellipse cx="35" cy="25" rx="2.6" ry="3.3"/><path d="M23 29q3-2 6 0l-3 3z"/></g><path d="M20 32q3 4 6 0 3 4 6 0M11 30l-9-2m9 6-8 2m38-6 9-2m-9 6 8 2" fill="none" stroke="#302c48" stroke-linecap="round" stroke-width="2.4"/>`;
const logo=`<svg aria-hidden="true" viewBox="0 0 52 48">${logos}</svg>`;
const icons={
 pencil:'M4 16L16 4Q18 2 20 4Q22 6 20 8L8 20L3 21Z M14 6L18 10M4 16L8 20',
 grid:'M4 3H9Q10 3 10 4V9Q10 10 9 10H4Q3 10 3 9V4Q3 3 4 3ZM15 3H20Q21 3 21 4V9Q21 10 20 10H15Q14 10 14 9V4Q14 3 15 3ZM4 14H9Q10 14 10 15V20Q10 21 9 21H4Q3 21 3 20V15Q3 14 4 14ZM15 14H20Q21 14 21 15V20Q21 21 20 21H15Q14 21 14 20V15Q14 14 15 14Z',
 album:'M6 3H19Q21 3 21 5V15Q21 17 19 17H8Q6 17 6 15ZM2 7V18Q2 21 5 21H17 M6 14L11 10L14 13L17 10L21 14M16 7h.1',
 globe:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12ZM2 12H22M12 2C6 7 6 17 12 22C18 17 18 7 12 2Z',
 shuffle:'M3 7H6C11 7 13 17 18 17H21 M3 17H6Q8 17 10 14M14 9Q16 7 18 7H21 M18 4L21 7L18 10M18 14L21 17L18 20',
 check:'M4 13L9 18L20 6',x:'M6 6L18 18M6 18L18 6',
 undo:'M3 10H14C23 10 23 21 15 21H10M8 5L3 10L8 15',
 redo:'M21 10H10C1 10 1 21 9 21H14M16 5L21 10L16 15',
 clear:'M3 6H21M9 6V3H15V6M5 6L6 21H18L19 6M10 10V17M14 10V17',
 repeat:'M3 10A9 9 0 1 1 5 18M3 4V10H9',
 save:'M12 3V15M7 10L12 15L17 10M3 15V20Q3 21 5 21H19Q21 21 21 20V15',
 photo:'M4 6H8L10 3H14L16 6H20Q22 6 22 9V18Q22 20 20 20H4Q2 20 2 18V9Q2 6 4 6ZM16 13A4 4 0 1 1 8 13A4 4 0 1 1 16 13Z',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12Z',
 off:'M3 3L21 21M9 6Q16 4 22 12L19 16M15 18Q8 21 2 12L5 8',
 layers:'M12 3L22 8L12 13L2 8ZM2 12L12 17L22 12M2 16L12 21L22 16',
 eraser:'M4 10L12 3Q13 2 15 4L21 10L10 21H7L2 16Q1 14 4 10ZM6 9L15 17M7 21H21',
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
 back:'M14 5L7 12L14 19',next:'M10 5L17 12L10 19'
};
const icon=k=>`<svg class="icon ${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[k]}"/></svg>`;
const btn=(id,label,symbol='',cls='',hide=false,attrs='')=>`<button type="button" data-do="${id}" class="${cls}${hide?' icononly':''}" ${hide?'aria-label="'+escape(label)+'" title="'+escape(label)+'"':''} ${attrs}>${symbol?icon(symbol):''}${hide?'':'<span>'+escape(label)+'</span>'}</button>`;
const storeKey='ds:studio:3';
let temporary=false;
const defaultState=()=>({ar:false,progress:{},last:null,feature:'curious',penOnly:false});
let state=defaultState();
try{state.ar=localStorage.getItem('ds-lang')==='ar';Object.assign(state,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{temporary=true}
function persist(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{temporary=true;toast(tr('Changes will last for this session only.','ستبقى التغييرات لهذه الجلسة فقط.'))}}
const tr=(en,ar)=>state.ar?ar:en, lang=()=>Number(state.ar), title=l=>l.title[lang()];
const series=['cat','curious','sitting','portrait','window'];
const levelName=['','Simple shapes','Curves & overlap','Form & proportion','Light & shade','Scenes & perspective'];
const levelAr=['','أشكال بسيطة','المنحنيات والتداخل','الشكل والنِّسب','الضوء والظل','المشاهد والمنظور'];
const bahrain=['fateh','bab','fort','skyline','flag','pearl','finjan','chest','falcon','palm','dhow','dallah'];
const goals=[
 null,
 ['Join circles, triangles and simple lines to make a picture.','كوّن رسمة من دوائر ومثلّثات وخطوط بسيطة.'],
 ['Control the curves, repeat a pattern and stop a line where another shape covers it.','تحكّم في المنحنيات وكرّر الأشكال، وأوقف الخطّ عند اختفائه خلف شكل آخر.'],
 ['Measure one part against another. Sketch light guides to keep the proportions right.','قارن أحجام الأجزاء وارسم خطوطاً خفيفة لضبط النِّسب.'],
 ['Choose where the light comes from. Keep highlights white and build darker shadows in layers.','حدّد اتجاه الضوء. اترك اللمعات بيضاء وعمّق الظلال طبقة بعد طبقة.'],
 ['Plan the whole scene. Use perspective, scale and light to separate near and far objects.','خطّط المشهد كاملاً. استخدم المنظور والحجم والضوء لإظهار القريب والبعيد.'],
 ['Draw the same subject five ways, from a few shapes to a full harbour scene.','ارسم القطّة بخمس طرق، من أشكال بسيطة إلى مشهد كامل يطلّ على المرفأ.'],
 ['Start with the flag or a pearl, then explore the landmarks of Bahrain.','ابدأ بالعَلَم أو اللؤلؤة، ثم جرّب رسم معالم البحرين.']
];
const descriptions={
 fateh:['Shape the twin minarets and their arched galleries. Set the smaller entrance dome in front of the ribbed dome.','ارسم المئذنتين وشرفتيهما المقوّستين، ثم ضع قبّة المدخل الصغيرة أمام القبّة الكبرى المضلّعة.'],
 fort:['Follow the bridge into the fort. Use one vanishing point for the planks and rails.','اتبع الجسر إلى القلعة. استخدم نقطة تلاشي واحدة للألواح والدرابزين.'],
 bab:['Balance the two wings of the gate. Build shadow under each arch and light on the fountain.','وازن بين جناحَي البوّابة. ظلّل تحت كلّ قوس وأظهر لمعات الماء في النافورة.']
};
const levelLabel=i=>tr('Level '+i,'المستوى '+i), skill=i=>(state.ar?levelAr:levelName)[i];
const stepsLabel=n=>tr(n+' steps',n+(n<11?' خطوات':' خطوة'));
const get=id=>lessons.find(x=>x.id===id), pg=l=>state.progress[l.id]||{};
const tones=['peach','lilac','sky','mint','lemon','blush'];
// Within a level, teach a single technique before combining it with others.
const priority=[
 'chick','starfish','flower','berry','boat','flag','cat','fish','snail','house','whale','owl','bunny',
 'ladybug','jelly','icecream','butterfly','crab','finjan','pearl','penguin','rocket','sailboat','lion','dinosaur','dolphin','giraffe','turtle','elephant','balloon','camel','curious',
 'palm','manta','car','star','fanoos','teacup','castle','mosque','flamingo','sunflower','chair','chest','bicycle','sitting','falcon',
 'rose','message','fountain','dhow','oud','eye','portrait','dallah','horse','bab',
 'window','reef','lighthouse','skyline','room','street','tower','fateh','fort'
];
const rank=l=>priority.indexOf(l.id)<0?100:priority.indexOf(l.id);
lessons.sort((a,b)=>a.level-b.level||rank(a)-rank(b));
const allOrder=['starfish','jelly','manta','message','reef','chick','fateh','dolphin','cat','bab','pearl','flamingo','fort','berry','horse','skyline','finjan','falcon','boat','dallah','chest','flag','curious','rocket','dhow','rose','penguin','butterfly','street','icecream','portrait','camel','owl','fanoos','room','flower','car','sitting','window'];
const browse=Array.from(new Set([...allOrder.map(get).filter(Boolean),...lessons]));
function filteredLessons(){
 if(filter===7)return bahrain.map(get);
 if(filter===6)return series.map(get);
 return filter?lessons.filter(l=>l.level===filter):browse;
}
const group=l=>l.steps.map((s,i)=>`<g class="part" data-part="${i+1}">${s[2]}</g>`).join('');
const finalDrawing=l=>l.draw?l.draw(0):group(l)+(l.finish||'');
const thumb=(l,c='illustration')=>artTag(finalDrawing(l),c+' finished');
let timer;
function toast(msg){notice.textContent=msg;notice.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>notice.classList.remove('visible'),3400)}
let dbPromise;
const stash=new Map();
function db(){
 return dbPromise||=new Promise((resolve,reject)=>{
  const req=indexedDB.open('DoodleStepsArtwork',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('drawing');
  req.onerror=()=>reject(req.error);req.onsuccess=()=>resolve(req.result);
 });
}
async function read(id){
 if(stash.has(id))return stash.get(id);
 try{const d=await db();const value=await new Promise((res,rej)=>{const q=d.transaction('drawing').objectStore('drawing').get(id);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)});return stash.has(id)?stash.get(id):value}catch{return stash.get(id)}
}
async function write(id,value){
 stash.set(id,value);
 try{const d=await db();if(stash.get(id)!==value)return;
 await new Promise((res,rej)=>{const t=d.transaction('drawing','readwrite');const s=t.objectStore('drawing');if(value===null)s.delete(id);else s.put(value,id);t.oncomplete=res;t.onabort=t.onerror=()=>rej(t.error)});
 }catch{toast(tr('Device storage is unavailable. Save a copy before closing.','التخزين غير متاح. احفظ نسخة قبل الإغلاق.'))}
}
let filter=0, current=null, n=0, gallery=false, seq=0, scrollAt=0, prevTab='lessons', filterBefore=0;
let strokes=[],redo=[],trace=false,hidden=false,colour=0,erase=false,width=5,ready=false,draft=null;
const palette=['#302841','#365ce1','#e65952','#e99627','#179779','#9964ce'];
function header(){
 return `<header class="mainbar">
 <button class="brand" dir="ltr" data-do="home">${logo}<span>Doodle <b>Steps</b></span></button>
 <nav>${btn('home',tr('Lessons','الدروس'),'grid',!gallery?'selected':'',false,!gallery?'aria-current="page"':'')}${btn('gallery',tr('My gallery','معرضي'),'album',gallery?'selected':'',false,gallery?'aria-current="page"':'')}</nav>
 ${languageButton()}</header>`;
}
function languageButton(){return btn('language',tr('عربي','English'),'globe','language',false,'lang="'+tr('ar','en')+'"')}
function featureFor(list){
 const last=get(state.last);
 if(list.includes(last)&&pg(last).step&&!pg(last).finished)return last;
 const pick=(state.featureFilter||0)===filter?get(state.feature):null;
 if(list.includes(pick))return pick;
 return list.find(l=>!pg(l).finished)||list[0];
}
function featureHTML(list){
 const featured=featureFor(list), resume=featured.id===state.last&&pg(featured).step&&!pg(featured).finished;
 const desc=(featured.description||descriptions[featured.id])?.[lang()]||tr('Watch each stroke, then draw on paper or trace it here.','شاهد كلّ خطّ ثم ارسم على الورق أو تتبّع الخطوط هنا.');
 return `<section class="spotlight">
 <div class="hero-copy"><div class="meta">${resume?tr('Continue drawing','أكمل الرسم'):tr('Featured lesson','درس مميّز')}<i></i>${levelLabel(featured.level)}<i></i>${resume?tr('Step ','خطوة ')+pg(featured).step+'/'+featured.steps.length:stepsLabel(featured.steps.length)}</div>
 <h1>${title(featured)}</h1><p>${desc}</p>
 <div class="actions">${btn('open:'+featured.id,resume?tr('Continue','تابع'):tr('Start drawing','ابدأ الرسم'),'pencil','primary')}${btn('shuffle',tr('Surprise me','اختر لي'),'shuffle','light')}</div></div>
 <button class="hero-art" data-do="open:${featured.id}" aria-label="${title(featured)}"><span></span>${thumb(featured,'hero-image')}</button></section>`;
}
function statusFor(l){
 const s=pg(l);
 return s.finished?`<span class="complete">${icon('check')}${tr('Done','مكتمل')}</span>`:s.step?`<span class="partial">${tr('Step ','خطوة ')}${s.step}/${l.steps.length}</span>`:'';
}
function card(l,i,album){
 const s=pg(l);
 return `<button class="lesson-card" data-do="${album?'art':'open'}:${l.id}">
 <div class="picture ${tones[i%6]}" data-thumb="${l.id}">${thumb(l)}${album?'':statusFor(l)}</div>
 <strong>${title(l)}</strong>
 <small>${album?(wantsPhoto(s)?tr('On paper','على الورق'):s.savedInk?tr('My drawing','رسمتي'):tr('Lesson complete','اكتمل الدرس')):levelLabel(l.level)+'<i></i>'+stepsLabel(l.steps.length)}</small>
 </button>`;
}
function home(){
 current=null;ready=false;seq++;document.body.classList.remove('in-lesson');
 const list=gallery?lessons.filter(l=>pg(l).finished).sort((a,b)=>pg(b).finished-pg(a).finished):filteredLessons();
 const completed=lessons.filter(l=>pg(l).finished).length;
 const head=gallery?tr('My gallery','معرضي'):filter===7?tr('Draw Bahrain','ارسم البحرين'):filter===6?tr('One cat, five levels','قطّة واحدة بخمسة مستويات'):filter?skill(filter):tr('Explore lessons','استكشف الدروس');
 const progress=gallery?tr(completed+' of '+lessons.length+' complete','أنجزت '+completed+' من '+lessons.length):tr(list.length+' lessons',list.length+' '+(list.length>=3&&list.length<=10?'دروس':'درساً'));
 root.innerHTML=`<div class="wrap">${header()}<main>${gallery?'':featureHTML(list)}
 <div class="shelf-head"><h2>${head}</h2><span>${progress}</span></div>
 ${gallery?'':'<div class="filters" role="group" aria-label="'+tr('Difficulty','المستوى')+'">'+[0,1,2,3,4,5,6,7].map(i=>btn('filter:'+i,i===7?tr('Bahrain','البحرين'):i===6?tr('Cat series','سلسلة القطط'):i?levelLabel(i):tr('All','الكل'),'','filter l'+i,false,'aria-pressed="'+(i===filter)+'"')).join('')+'</div>'}
 ${!gallery&&filter?'<p class="goal">'+goals[filter][lang()]+'</p>':''}
 ${list.length?'<div class="cards">'+list.map((l,i)=>card(l,i,gallery)).join('')+'</div>':`<div class="empty">${thumb(get('cat'))}<h2>${tr('Your first drawing goes here','هنا مكان رسمتك الأولى')}</h2><p>${tr('Finish a lesson to keep your tracing or add a photo of your paper drawing.','أكمل درساً لحفظ رسمتك أو أضف صورة لما رسمته على الورق.')}</p>${btn('home',tr('Choose a lesson','اختر درساً'),'grid','primary')}</div>`}
 </main></div>`;
 document.title=gallery?tr('My gallery','معرضي')+' · Doodle Steps':'Doodle Steps';
 if(gallery)for(const l of list)fillArtwork(l,root.querySelector('[data-thumb="'+l.id+'"]'));
}
function setLanguage(){document.documentElement.dir=state.ar?'rtl':'ltr';document.documentElement.lang=tr('en','ar')}
function go(id){
 const hash=id?'#'+id:'';
 if(location.hash===hash){route();return}
 history.pushState({inside:true},'',location.href.split('#')[0]+hash);route();
}
function exitLesson(){
 if(history.state?.inside)history.back();else go(prevTab==='gallery'?'gallery':'');
}
function route(){
 if(modal.open)modal.close();finishStroke();
 const id=location.hash.slice(1);
 const l=get(id);
 if(l){
  if(!current){scrollAt=window.scrollY;prevTab=gallery?'gallery':'lessons';filterBefore=filter}
  window.scrollTo(0,0);start(l);return;
 }
 const returning=!!current;
 if(returning)filter=filterBefore;
 gallery=id==='gallery'; if(id==='bahrain')filter=7;else if(/^level-[1-6]$/.test(id))filter=+id.slice(-1);else if(!returning)filter=0;
 home();window.scrollTo(0,returning?scrollAt:0);
}
window.addEventListener('popstate',route);
if('scrollRestoration' in history)history.scrollRestoration='manual';

function saveDraft(){
 if(!current||!ready)return;
 draft=write('ink:'+current.id,strokes.slice());
}
function markProgress(){
 if(!current)return;
 const p=state.progress[current.id]||={};
 p.step=Math.min(n,current.steps.length);state.last=current.id;persist();
}
async function start(l){
 const generation=++seq;
 current=l;ready=false;trace=false;hidden=false;erase=false;colour=0;width=5;
 n=Math.min(pg(l).step||1,l.steps.length);if(pg(l).finished)n=1;
 strokes=[];redo=[];undoOps=[];renderLesson();markProgress();
 const data=await read('ink:'+l.id);if(generation!==seq)return;
 strokes=Array.isArray(data)?data:[];ready=true;tools();
}
function stepArt(l,k){
 if(l.draw)return l.draw(k);
 const hideGuides=k===l.steps.length||l.steps.slice(0,k).some(s=>/\b(erase|remove)\b/i.test(s[0]));
 return l.steps.slice(0,k).map((s,i)=>`<g class="${i===k-1?'active':hideGuides?'old clean':'old'}">${s[2]}</g>`).join('');
}
function renderLesson(animation=true){
 const l=current;document.body.classList.add('in-lesson');
 document.title=title(l)+' · Doodle Steps';
 root.innerHTML=`<div class="studio">
 <header class="top">${btn('exit',prevTab==='gallery'?tr('My gallery','معرضي'):tr('Lessons','الدروس'),prevTab==='gallery'?'album':'grid','neutral',false,'aria-label="'+(prevTab==='gallery'?tr('My gallery','معرضي'):tr('Lessons','الدروس'))+'"')}<h1>${title(l)}</h1>${languageButton()}</header>
 <main class="workspace">
 <section class="paper">
 <div class="worktools"></div>
 <div class="boardwrap">${artTag('<g class="art"></g><g class="ink" stroke="none"></g>','board',title(l))}</div>
 <div class="pens"></div>
 </section>
 <aside class="directions"></aside>
 </main></div>`;
 const board=$('.board');
 board.addEventListener('pointerdown',beginStroke,{passive:false});
 board.addEventListener('pointermove',continueStroke,{passive:false});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])board.addEventListener(ev,finishStroke);
 updateStep(animation);tools();
}
function updateStep(animate=true){
 const l=current, count=l.steps.length, end=n>count, s=l.steps[n-1];
 const label=end?tr('Colouring time','وقت التلوين'):tr('Step '+n+' of '+count,'خطوة '+n+' من '+count);
 const instruction=end?[
  null,
  ['Find the biggest shape and colour it first. Then fill the smaller shapes.','ابحث عن أكبر شكل ولوّنه أولاً، ثم لوّن الأشكال الأصغر.'],
  ['Follow a curve with your finger. Check where it disappears behind another shape, then add colour.','تتبّع منحنى بإصبعك. تأكّد من مكان اختفائه خلف الشكل الآخر، ثم أضف الألوان.'],
  ['Compare the height and width with your sketch. Adjust the proportions before adding colour.','قارن الارتفاع والعرض برسمتك. اضبط النِّسب قبل التلوين.'],
  ['Look for three tones in your drawing. Keep one area white, shade one lightly and deepen the darkest shadow.','ابحث عن ثلاث درجات في رسمتك. اترك مساحة بيضاء وظلّل أخرى برفق، ثم عمّق أشدّ الظلال عتمة.'],
  ['Check what feels closest. Sharpen its edges, soften distant details and check that the shadows agree.','حدّد أقرب عنصر. أبرز حوافّه وخفّف التفاصيل البعيدة، ثم تأكّد من اتّساق اتجاه الظلال.']
 ][l.level][lang()]:s[lang()];
 const heading=end?tr('Make it yours','لوّنها بطريقتك'):s[3+lang()];
 $('.directions').innerHTML=`<div class="reference">
 <button class="target" data-do="target" aria-label="${tr('View finished drawing','عرض الرسمة النهائية')}">${thumb(l)}${icon('eye')}</button>
 <button class="progress" data-do="steps" aria-label="${tr('Choose a step','اختر خطوة')}"><span>${levelLabel(l.level)} · ${skill(l.level)}</span><strong>${label} ${icon('layers')}</strong><span class="bars">${l.steps.map((_,i)=>'<i class="'+(i<n?'passed':'')+'"></i>').join('')}</span></button></div>
 <div class="instruction" aria-live="polite">${heading?'<h2>'+heading+'</h2>':''}<p class="${heading?'support':''}">${instruction}</p></div>
 <div class="navrow">${btn('prev',tr('Back','السابق'),'','neutral',false,n===1?'disabled':'')}${end?btn('photo',tr('Add photo','إضافة صورة'),'photo','neutral',true):btn('again',tr('Replay','إعادة'),'repeat','neutral',true)}${btn(end?'done':'next',end?tr('Finish','إنهاء'):n===count?tr('Colour','التلوين'):tr('Next','التالي'),end?'check':'','primary')}</div>`;
 const art=$('.art');art.setAttribute('class','art '+(end?'finished':l.draw?'kitten':'lines'));
 art.innerHTML=end?finalDrawing(l):stepArt(l,n);
 if(animate&&!end)play();
}
const DRAWING_RATE=0.5;
function play(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const board=$('.art');
 const elems=Array.from(board.querySelectorAll('.active :is(path,circle,rect,ellipse,line,polyline,polygon),.ks-new,.kitten path[stroke-dasharray="8 7"]')).filter(p=>getComputedStyle(p).display!=='none');
 const parts=elems.map(p=>{let len=0;try{len=p.getTotalLength()}catch{}return {p,len,duration:Math.min(1300,Math.max(190,len*2.85))}});
 let offset=0;const factor=Math.min(1,4600/(parts.reduce((a,s)=>a+s.duration,0)||1));
 for(const {p,len,duration} of parts){
  if(!p.animate)continue;
  const time=duration*factor/DRAWING_RATE;
  
  const fade=!len||p.classList.contains('guide')||p.hasAttribute('stroke-dasharray')||getComputedStyle(p).stroke==='none';
  const before={strokeDashoffset:String(len),strokeDasharray:String(len+1),fillOpacity:p.classList.contains('mask')?1:0,opacity:0};
  const after={strokeDashoffset:'0',strokeDasharray:String(len+1),fillOpacity:1,opacity:1};
  p.animate(fade?[{opacity:.04},{opacity:1}]:[before,{...before,opacity:1,offset:.01},after],{duration:time,delay:offset,fill:'backwards',easing:'ease-in-out'});
  offset+=time;
 }
}
function tools(){
 const pressed=b=>'aria-pressed="'+b+'"';
 $('.worktools').innerHTML=`${btn('trace',tr('Trace','تتبّع'),'pencil','toggle',false,pressed(trace)+(ready?'':' disabled'))}
 ${btn('hide',hidden?tr('Show guide','أظهر الدليل'):tr('Hide guide','أخفِ الدليل'),hidden?'off':'eye','',true,pressed(hidden))}
 <div class="spacer"></div>${btn('undo',tr('Undo','تراجع'),'undo','',true,(strokes.length||undoOps.length)?'':'disabled')}${btn('redo',tr('Redo','استعادة'),'redo','',true,redo.length?'':'disabled')}${btn('clear',tr('Clear drawing','مسح الرسم'),'clear','',true,strokes.length?'':'disabled')}`;
 const names=tr(['Ink','Blue','Red','Gold','Green','Purple'],['حبر','أزرق','أحمر','ذهبي','أخضر','بنفسجي']);
 $('.pens').hidden=!trace;
 $('.pens').innerHTML=palette.map((col,i)=>`<button class="swatch" data-do="colour:${i}" aria-label="${names[i]}" aria-pressed="${!erase&&i===colour}" style="--swatch:${col}"><span></span></button>`).join('')+
 btn('width',tr('Line width','سمك الخط'),'','weight',true,'style="--sample:'+Math.max(5,width*1.6)+'px"')+
 btn('eraser',tr('Erase a stroke','مسح خط'),'eraser','',true,pressed(erase))+
 btn('pen',tr('Pencil only','القلم فقط'),'','penonly',false,pressed(state.penOnly));
 $('.board').classList.toggle('tracing',trace);
 $('.art').classList.toggle('hidden-guide',hidden);
 const layer=$('.ink');
 layer.innerHTML=inkHTML(strokes);
}
function inkHTML(a){
 return a.map(s=>`<path d="${s.d}" stroke="${s.col}" stroke-width="${s.w}" fill="none"/>`).join('');
}
let pointer=null, activePath=null, sample=[], beforeErase=null, undoOps=[];
function coords(e){
 const b=$('.board'),pt=b.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;
 const v=pt.matrixTransform(b.getScreenCTM().inverse());
 return [Math.round(v.x*10)/10,Math.round(v.y*10)/10];
}
function beginStroke(e){
 if(!current||!trace||!ready||e.button!==0||pointer!==null)return;
 if(state.penOnly&&e.pointerType==='touch')return;
 const pos=coords(e);if(pos[0]<0||pos[0]>520||pos[1]<0||pos[1]>464)return;
 e.preventDefault();pointer=e.pointerId;e.currentTarget.setPointerCapture(pointer);sample=[];
 if(erase){beforeErase=strokes.slice();rub(coords(e));return}
 activePath=document.createElementNS(ns,'path');
 activePath.setAttribute('stroke',palette[colour]);activePath.setAttribute('fill','none');activePath.setAttribute('stroke-width',width);
 $('.ink').append(activePath);
 addPoint(coords(e));drawPath();
}
function rub([x,y]){
 for(let j=strokes.length-1;j>=0;j--){
  const path=$('.ink').children[j],s=strokes[j];
  const limit=(9+s.w/2)**2;
  let hit=false;
  for(let i=0;i<s.pts.length&&!hit;i++){
   const a=s.pts[Math.max(0,i-1)],b=s.pts[i],dx=b[0]-a[0],dy=b[1]-a[1];
   const u=Math.min(1,Math.max(0,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));
   hit=(x-a[0]-dx*u)**2+(y-a[1]-dy*u)**2<=limit;
  }
  if(hit){path.remove();strokes.splice(j,1);return}
 }
}
function addPoint(p){
 const q=sample[sample.length-1];if(q&&Math.hypot(q[0]-p[0],q[1]-p[1])<.6)return;
 sample.push(p);
}
function drawPath(){
 if(!activePath)return;
 const count=sample.length,last=sample[count-1];
 let path='M'+sample[0].join(' ');
 if(count===1)path+='l.01 .01';
 else{
  for(let i=1;i<count-1;i++){
   const a=sample[i],b=sample[i+1];
   path+='Q'+a.join(' ')+' '+Math.round((a[0]+b[0])*5)/10+' '+Math.round((a[1]+b[1])*5)/10;
  }
  path+='L'+last.join(' ');
 }
 activePath.setAttribute('d',path);
}
function continueStroke(e){
 if(e.pointerId!==pointer)return;e.preventDefault();
 if(erase){rub(coords(e));return}
 const batch=e.getCoalescedEvents?.()||[];for(const evt of batch)addPoint(coords(evt));
 addPoint(coords(e));drawPath();
}
function remember(arr){
 undoOps.push(arr);if(undoOps.length>80)undoOps.shift();redo=[];
}
function finishStroke(e){
 if(pointer===null||e&&e.pointerId!==pointer)return;
 if(activePath){
  if(e?.type==='pointerup'){addPoint(coords(e));drawPath()}
  remember(strokes.slice());
  strokes.push({pts:sample,d:activePath.getAttribute('d'),w:width,col:palette[colour]});
 }else if(beforeErase&&beforeErase.length!==strokes.length)remember(beforeErase);
 beforeErase=null;activePath=null;pointer=null;saveDraft();
 const u=$('[data-do=undo]'),c=$('[data-do=clear]'),r=$('[data-do=redo]');
 if(u&&c&&r){u.disabled=!strokes.length&&!undoOps.length;c.disabled=!strokes.length;r.disabled=!redo.length}
}
function changeStep(k){
 finishStroke();n=Math.max(1,Math.min(current.steps.length+1,k));hidden=false;$('.art').classList.remove('hidden-guide');markProgress();updateStep();
 const b=$('[data-do=hide]');if(b?.getAttribute('aria-pressed')==='true')tools();
}
async function finishLesson(){
 if(!current||!ready)return;
 finishStroke();const p=pg(current);
 const lesson=current;const hasInk=strokes.length>0;
 if(hasInk){await write('final:'+lesson.id,strokes.slice());p.savedInk=true}
 p.finished=Date.now();p.step=1;p.primary=!hasInk&&p.savedPhoto?'photo':'ink';
 persist();if(current===lesson)showArt(lesson,true);
}
function wantsPhoto(p){return !!p.savedPhoto&&(!p.savedInk||p.primary!=='ink')}
function popup(heading,inner,cls=''){
 modal.className=cls;
 modal.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${heading}</h2>${btn('close',tr('Close','إغلاق'),'x','neutral',true)}</div>${inner}`;
 modal.setAttribute('aria-labelledby','dialog-title');
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
async function fillArtwork(l,host){
 const p=pg(l);
 if(!p.savedPhoto&&!p.savedInk)return;
 const data=await read((wantsPhoto(p)?'photo:':'final:')+l.id);
 if(!host?.isConnected)return;
 if(!data){
  const label=host.parentElement.querySelector('small, .caption');
  if(label)label.textContent=tr('Example · drawing unavailable','الرسم غير متاح · مثال');
  return;
 }
 if(typeof data==='string'&&data.startsWith('data:image/')){
  const photo=new Image();photo.alt=title(l);photo.src=data;host.replaceChildren(photo);
 }else if(Array.isArray(data))host.innerHTML=artTag(inkHTML(data),'personal');
}
function showArt(l,done=false){
 const p=pg(l);
 popup(done?tr('Beautiful work!','أحسنت!'):title(l),
 `<div class="art-preview">${thumb(l)}</div>
 <p class="caption">${wantsPhoto(p)?tr('Your paper drawing','رسمتك على الورق'):p.savedInk?tr('Your drawing','رسمتك'):tr('Lesson completed · Example shown','الدرس مكتمل · هذه الرسمة النموذجية')}</p>
 <div class="dialog-actions">${btn('photo:'+l.id,p.savedPhoto?tr('Change photo','تغيير الصورة'):tr('Add photo','إضافة صورة'),'photo','neutral')}
 ${p.savedPhoto&&p.savedInk?btn('swap:'+l.id,wantsPhoto(p)?tr('Show tracing','عرض التتبّع'):tr('Show photo','عرض الصورة'),'eye','neutral'):''}
 ${p.savedPhoto||p.savedInk?btn('download:'+l.id,tr('Save copy','حفظ نسخة'),'save','neutral'):''}
 ${done?btn('album',tr('My gallery','معرضي'),'album','primary'):btn('revisit:'+l.id,tr('Open lesson','افتح الدرس'),'pencil','primary')}</div>
 ${p.savedPhoto?btn('forget:'+l.id,tr('Remove photo','إزالة الصورة'),'','delete-photo'):''}`,'result');
 fillArtwork(l,$('.art-preview'));
}
// Keep the native picker connected while the camera takes over, including
// when launched inside a modal dialog. Some browsers send both input and change.
const picker=document.createElement('input');
picker.type='file';picker.accept='image/*';picker.hidden=true;
let photoRequest=0;
function choosePhoto(l){
 const request=++photoRequest,generation=seq,fromLesson=current===l;
 const host=modal.open?modal:document.body;
 host.append(picker);picker.value='';
 const active=()=>request===photoRequest&&generation===seq;
 const detach=()=>{picker.oninput=picker.onchange=picker.oncancel=null;picker.remove()};
 picker.oncancel=detach;
 picker.oninput=picker.onchange=async()=>{
  const file=picker.files?.[0];if(!file)return;
  detach();if(!active())return;
  const status=document.createElement('p');status.className='caption';status.setAttribute('role','status');
  status.textContent=tr('Preparing your photo…','جارٍ تجهيز الصورة…');
  if(modal.open)modal.prepend(status);else toast(status.textContent);
  try{
   const data=await photoData(file);
   if(!active())return;
   // write() updates the in-memory copy immediately. A suspended IndexedDB
   // transaction must not block the result dialog after returning from Camera.
   const p=state.progress[l.id]||={};
   write('photo:'+l.id,data);
   if(fromLesson&&ready&&strokes.length){
    write('final:'+l.id,strokes.slice());p.savedInk=true;
   }
   p.savedPhoto=true;p.primary='photo';p.finished=Date.now();
   if(fromLesson)p.step=1;
   persist();
   if(!fromLesson)home();
   showArt(l,fromLesson);
  }catch{
   if(!active())return;
   const msg=tr('Could not open this photo. Please try again.','تعذّر فتح الصورة. حاول مرة أخرى.');
   if(modal.open){
    const label=modal.querySelector('.caption:not([role])');
    if(label)label.textContent=msg;else toast(msg);
   }else toast(msg);
  }finally{
   status.remove();
   if(notice.textContent===status.textContent)notice.classList.remove('visible');
  }
 };
 picker.click();
}
async function photoData(file){
 let url;
 const load=src=>new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('Image load failed'));
  img.src=src;
 });
 try{
  let img;
  try{url=URL.createObjectURL(file);img=await load(url)}
  catch{
   // Some camera providers expose the file bytes but cannot serve its blob URL.
   const src=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);reader.onerror=reader.onabort=()=>reject(reader.error);
    reader.readAsDataURL(file);
   });
   img=await load(src);
  }
  if(!img.naturalWidth||!img.naturalHeight)throw Error('Empty image');
  const scale=Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(img.naturalWidth*scale));c.height=Math.max(1,Math.round(img.naturalHeight*scale));
  try{
   const ctx=c.getContext('2d');ctx.fillStyle='#ffffff';ctx.fillRect(0,0,c.width,c.height);
   ctx.drawImage(img,0,0,c.width,c.height);
   const data=c.toDataURL('image/jpeg',.9);
   if(!data.startsWith('data:image/')||data.length<100)throw Error('Image export failed');
   return data;
  }finally{c.width=c.height=0}
 }finally{if(url)URL.revokeObjectURL(url)}
}
async function download(l){
 const p=pg(l),a=document.createElement('a');a.download=l.id+(wantsPhoto(p)?'.jpg':'.png');
 if(wantsPhoto(p)){const src=await read('photo:'+l.id);if(!src)throw Error('Photo not found');a.href=src}
 else{
  const saved=await read('final:'+l.id);if(!saved)throw Error('Drawing not found');
  const source=artTag(inkHTML(saved)).replace('viewBox','width="1560" height="1392" viewBox');
  const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(source);await img.decode();
  const c=document.createElement('canvas');c.width=1560;c.height=1392;const ctx=c.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0);a.href=c.toDataURL();
 }
 document.body.append(a);a.click();a.remove();
}

function handle(action){
 const [k,id]=action.split(':'),l=id&&get(id)||current;
 if(pointer!==null)finishStroke();
 if(k==='close')return modal.close();
 if(k==='language'){state.ar=!state.ar;persist();setLanguage();return current?renderLesson(false):home()}
 if(k==='home'){filter=0;return go('')}
 if(k==='gallery'||k==='album'){modal.close();return go('gallery')}
 if(k==='exit')return exitLesson();
 if(k==='filter'){filter=Number(id);history.replaceState(history.state,'',location.href.split('#')[0]+(filter===7?'#bahrain':filter?'#level-'+id:''));home();$('[data-do="filter:'+id+'"]').focus({preventScroll:true});return}
 if(k==='shuffle'){const list=filteredLessons(),shown=featureFor(list),pool=list.filter(l=>l!==shown);if(pool.length){state.feature=pool[Math.floor(Math.random()*pool.length)].id;state.featureFilter=filter;state.last=null;persist();home()}return}
 if(k==='art')return showArt(l);
 if(k==='open'||k==='revisit'){modal.close();return go(l.id)}
 if(k==='photo')return choosePhoto(l);
 if(k==='download')return download(l).catch(()=>toast(tr('Could not save this picture.','تعذّر حفظ الرسمة.')));
 if(k==='swap'){const p=pg(l);p.primary=wantsPhoto(p)?'ink':'photo';persist();if(!current)home();showArt(l,!!current);return}
 if(k==='forget')return popup(tr('Remove this photo?','إزالة هذه الصورة؟'),`<p>${tr('Your lesson will stay complete.','سيبقى الدرس مكتملاً.')}</p><div class="dialog-actions">${btn('close',tr('Cancel','إلغاء'),'','neutral')}${btn('remove:'+id,tr('Remove','إزالة'),'','danger')}</div>`);
 if(k==='remove'){pg(l).savedPhoto=false;write('photo:'+id,null);persist();if(!current)home();showArt(l,!!current);return}
 if(!current)return;
 if(k==='next'||k==='prev')return changeStep(n+(k==='next'?1:-1));
 if(k==='again'){hidden=false;tools();return updateStep()}
 if(k==='done')return finishLesson();
 if(k==='target')return popup(title(l),`<div class="art-preview">${thumb(l)}</div>`);
 if(k==='steps'){
  popup(tr('Choose a step','اختر خطوة'),`<div class="chooser">${l.steps.map((s,i)=>`<button class="jump" data-do="jump:${i+1}" aria-pressed="${n===i+1}">${artTag(stepArt(l,i+1),l.draw?'kitten':'lines')}<span>${tr('Step ','خطوة ')}${i+1}</span></button>`).join('')}</div>`,'wide');
  return;
 }
 if(k==='jump'){modal.close();changeStep(+id);return}
 if(k==='trace'){trace=!trace;if(!trace)hidden=false}
 if(k==='hide'){hidden=!hidden;if(hidden)trace=true}
 if(k==='colour'){colour=+id;erase=false}
 if(k==='width'){width=width===5?10:width===10?2.5:5;erase=false;toast(tr('Line width · ','سمك الخط · ')+width)}
 if(k==='eraser')erase=!erase;
 if(k==='pen'){state.penOnly=!state.penOnly;persist();toast(state.penOnly?tr('Finger drawing off. Use your Pencil.','استخدم القلم الآن بدلاً من الإصبع.'):tr('Draw with a finger or Pencil.','ارسم بإصبعك أو بالقلم.'))}
 if(k==='undo'&&(strokes.length||undoOps.length)){redo.push(strokes.slice());strokes=undoOps.pop()||strokes.slice(0,-1);saveDraft()}
 if(k==='redo'&&redo.length){undoOps.push(strokes.slice());strokes=redo.pop();saveDraft()}
 if(k==='clear'&&strokes.length){remember(strokes.slice());strokes=[];saveDraft();toast(tr('Cleared. Tap Undo to restore.','مُسح الرسم. اضغط تراجع لاستعادته.'))}
 tools();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');
 if(b&&!b.disabled)handle(b.dataset.do);
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
});
document.addEventListener('keydown',e=>{
 if(!current||modal.open||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
 if(e.key==='Escape')exitLesson();
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();changeStep(n+((e.key==='ArrowRight')!==state.ar?1:-1))}
});
window.addEventListener('pagehide',()=>finishStroke());
setLanguage();route();
if(location.protocol==='https:'&&'serviceWorker' in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
})();

