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
 sound:'M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19',
 spark:'M10 3Q10 12 2 13Q10 14 10 22Q11 14 18 13Q11 12 10 3ZM19 2V8M16 5H22',
 heart:'M12 21L3.7 12.6C-2 6 6 0 12 6.7C18 0 26 6 20.3 12.6Z',
 search:'M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 1 1 18 10.5ZM16 16L22 22',
 sort:'M3 6H21M3 12H16M3 18H11',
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
// Keep a returning artist on the same part of the drawing after a split step.
if(!state.splitSteps20261220){
 const edits={fish:[6],boat:[6],owl:[1,6],bunny:[5],horse:[4],bab:[14],dhow:[10]};
 for(const [id,after] of Object.entries(edits)){
  const saved=state.progress[id];
  if(Number.isInteger(saved?.step))saved.step+=after.filter(i=>i<saved.step).length;
 }
 state.splitSteps20261220=true;
}
// Values are the original step numbers. Repeats mark additional pauses in one step.
// Resume at the first part of a split. Finished outlines stay ready for colouring.
if(!state.splitSteps20261227){
 const splits={
  bab:[5],
  bicycle:[12, 12],
  cabin:[14, 14],
  camel:[1, 5],
  car:[4],
  castle:[10, 10],
  chest:[11],
  dhow:[9],
  dinosaur:[2, 2, 3],
  elephant:[3, 3],
  eye:[7, 7, 9, 9],
  falcon:[2],
  fanoos:[3, 10],
  fateh:[13, 17, 17],
  fort:[17, 17],
  horse:[6],
  house:[6],
  ladybug:[5],
  lighthouse:[14, 14],
  lion:[2],
  message:[11],
  oud:[7, 8],
  reef:[9, 9],
  robot:[8, 8],
  rose:[13],
  starfish:[6, 6],
  street:[14],
  sunflower:[11, 11],
  tiger:[12],
  train:[7, 7]
 };
 for(const [id,after] of Object.entries(splits)){
  const saved=state.progress[id];
  if(Number.isInteger(saved?.step)){
   saved.step+=saved.colouring?after.length:after.filter(n=>n<saved.step).length;
  }
 }
 state.splitSteps20261227=true;
}
function persist(){try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{temporary=true;toast(tr('Changes will last for this session only.','ستبقى التغييرات لهذه الجلسة فقط.'))}}
const tr=(en,ar)=>state.ar?ar:en, lang=()=>Number(state.ar), title=l=>l.title[lang()];
const series=['cat','curious','sitting','portrait','window'];
const levelName=['','Simple shapes','Curves & overlap','Form & proportion','Light & shade','Scenes & perspective'];
const levelAr=['','أشكال بسيطة','المنحنيات والتداخل','الشكل والنِّسب','الضوء والظل','المشاهد والمنظور'];
const bahrain=['fateh','bab','fort','skyline','flag','pearl','finjan','chest','falcon','palm','dhow','dallah','souk','dates','halwa','door','oryx','tree','circuit'];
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
const get=id=>lessons.find(x=>x.id===id)||extraIdea(id), pg=l=>state.progress[l.id]||{};
const tones=['peach','lilac','sky','mint','lemon','blush'];
// Within a level, teach a single technique before combining it with others.
const priority=[
 'chick','moon','doughnut','panda','starfish','footprint','flower','mushroom','watermelon','rain','dates','berry','boat','boy','flag','medal','cat','puppy','fish','monster','ladybug','house','bus',
 'snail','whale','bee','cupcake','cake','jelly','hatching','icecream','owl','bunny','fox','toucan','butterfly','crab','finjan','halwa','pearl','saturn','penguin','rocket','visor','sailboat','curls','lion','racer','dinosaur','stego','dolphin','giraffe','turtle','elephant','corgi','balloon','curious',
 'palm','car','manta','dragonfly','robot','astronaut','sneaker','camel','teacup','pancakes','fanoos','castle','mosque','sunflower','chair','flamingo','chest','door','sitting','star','digger','kart','bicycle','unicorn','pteranodon','macaw','beagle','football','falcon',
 'cherries','caramel','rose','dewdrops','vase','message','helmet','trophy','fountain','tiger','dhow','oud','dragon','eye','dallah','portrait','retriever','vintage','oryx','horse','trex','face',
 'reef','window','village','lighthouse','tree','cabin','landing','train','airport','souk','skyline','castleflight','valley','room','park','beachdogs','street','bakery','tower','bab','fateh','circuit','fort'
];
const rank=l=>priority.indexOf(l.id)<0?priority.length:priority.indexOf(l.id);
lessons.sort((a,b)=>a.level-b.level||rank(a)-rank(b));
// Membership is independent of difficulty. An illustration may teach several topics.
const topics=[
 ['all','All topics','كل المواضيع','chick',priority,''],
 ['animals','Animals','الحيوانات','lion','chick cat fish whale owl bunny ladybug jelly butterfly crab penguin lion dinosaur dolphin giraffe turtle elephant camel curious manta flamingo sitting falcon portrait horse window starfish snail reef panda fox toucan macaw tiger oryx puppy corgi beagle retriever beachdogs stego pteranodon trex valley bee dragonfly','animal animals حيوان حيوانات'],
 ['sea','Ocean','البحر','dolphin','starfish jelly manta message reef boat fish whale crab pearl penguin sailboat dolphin turtle dhow lighthouse window beachdogs','ocean oceans sea marine beach coast بحر بحري محيط شاطئ ساحل'],
 ['nature','Nature','الطبيعة','sunflower','flower berry palm sunflower rose butterfly snail ladybug reef rain cherries cabin moon tree oryx mushroom bee dragonfly dewdrops village valley','nature outdoors طبيعة'],
 ['food','Food & drinks','الطعام والشراب','icecream','berry icecream teacup finjan dallah watermelon cherries cupcake dates halwa doughnut cake pancakes caramel bakery','food drink drinks طعام أكل شراب مشروبات'],
 ['places','Buildings & landmarks','المباني والمعالم','fateh','house castle mosque fountain bab lighthouse skyline street tower fateh fort window cabin souk door tree airport bakery circuit village','landmark landmarks building buildings architecture مبنى مباني معالم عمارة'],
 ['travel','Vehicles & machines','المركبات والآلات','bus','boat rocket sailboat balloon car bicycle dhow train bus racer digger vintage airport kart','travel transport vehicle vehicles machines مواصلات نقل مركبات سفر آلات'],
 ['space','Space & planets','الفضاء والكواكب','saturn','moon saturn astronaut helmet landing rocket','space outer planets universe فضاء كواكب كون'],
 ['magic','Fantasy & magic','الخيال والسحر','unicorn','monster hatching unicorn dragon castleflight village','fantasy magic magical خيال خيالي سحر سحري'],
 ['people','People & characters','الناس والشخصيات','curls','boy curls football face park','people characters person kids children ناس أشخاص شخصيات أطفال'],
 ['things','Everyday objects','أشياء يومية','fanoos','flag finjan star fanoos teacup chair chest message oud dallah room eye pearl robot sneaker vase medal visor trophy','object objects things أشياء أدوات'],
 ['bh','Bahrain','البحرين','bab',bahrain,'bahrain bahraini manama بحرين بحريني بحرينية منامة'],
 ['dinosaurs','Dinosaur World','عالم الديناصورات','stego','footprint stego pteranodon trex valley','dino dinosaurs dinosaur prehistoric jurassic ديناصور ديناصورات'],
 ['dogs','Dogs','الكلاب','corgi','puppy corgi beagle retriever beachdogs','dog dogs puppies puppy pet كلب كلاب جرو جراء'],
 ['sweets','Sweet Treats','الحلويات','doughnut','doughnut cake pancakes caramel bakery','sweets dessert treats sweet حلوى حلويات'],
 ['garden','Little Garden','الحديقة الصغيرة','mushroom','mushroom bee dragonfly dewdrops village','garden حديقة'],
 ['racing','Race Day','يوم السباق','kart','medal visor kart trophy circuit','race racing sports racetrack سباق سباقات رياضة'],
 ['cats','Cat series','سلسلة القطط','curious',series,'cat cats kitten kittens kitty pet قط قطط قطة هر هرة هريرة بس بسة']
].map(([id,en,ar,cover,ids,words])=>({id,en,ar,cover,ids:typeof ids==='string'?ids.split(' '):ids,words}));
const sorts=[['easy','Easiest first','الأسهل أولًا'],['hard','Hardest first','الأصعب أولًا'],['new','Newest first','الأحدث أولًا'],['short','Fewest steps','الأقل خطوات'],['az','Alphabetical','أبجديًا'],['todo','Unfinished first','غير المكتمل أولًا']];
const aliases={
 footprint:'foot toe paw tracks قدم اثر اثار',stego:'stegosaurus baby ستيغوسورس صغير',pteranodon:'flying reptile wings pterosaur طائر زاحف جناح',trex:'t rex tyrannosaurus teeth head تي ركس تيرانوصور اسنان',valley:'volcano mountains بركان جبال وادي',
 puppy:'face puppy smile وجه جرو سعيد',corgi:'welsh sitting كورجي كورغي',beagle:'ball running beagle كلب كرة بيجل بيغل',retriever:'golden portrait face غولدن جولدن ريتريفر ذهبي',beachdogs:'disc fetch sand beach شاطئ رمل قرص',
 doughnut:'donut doughnut sprinkles icing دونت دونات',cake:'birthday candle كيك عيد ميلاد شمعة',pancakes:'pancake syrup بانكيك فطائر عسل',caramel:'fruit candy apple تفاح تفاحة كراميل',bakery:'baker corner bread shop croissant خبز مخبز محل دكان',
 mushroom:'toadstool fungi فطر مشروم',bee:'bee bumble honey wings insect عسل نحلة نحل حشرة',dragonfly:'insect reed wings حشرة يعسوب قصب',dewdrops:'dew drops raindrops water leaf ندى ماء ورقة قطرة قطرات',village:'mushroom village houses bridge river night قمر منزل بيوت نهر جسر ليل قرية',
 medal:'winner prize gold ribbon وسام ذهب ميدالية',visor:'safety racing helmet خوذة',kart:'go kart gokart go-kart car driver كارتنج كارتنغ كارتينج كارتينغ سيارة سائق',trophy:'gold cup winner prize كأس ذهبي جائزة بطل',circuit:'Sakhir BIC F1 formula one grand prix tower race track فورمولا حلبة الصخير صخير برج البحرين',

 moon:'luna lunar smile sky night crater قمر بدر مبتسم سماء ليل',saturn:'planet rings كوكب حلقة حلقات',astronaut:'spaceman cosmonaut رائد بدلة',helmet:'astronaut visor earth reflection رائد خوذة انعكاس أرض',landing:'moon earth lander lunar module spacecraft مركبة أرض قمر هبوط',
 monster:'alien creature فضائي مخلوق وحش',hatching:'baby dragon egg تنين صغير بيضة',unicorn:'horse horn pony mane حصان مهر خيل يونيكورن',dragon:'scales head dragon تنين رأس حراشف',castleflight:'flying dragon castle mountains تنين قلعة قصر جبال يحلق',
 boy:'child happy boy face smile ولد صبي طفل وجه سعيد',curls:'girl child hair glasses face بنت طفلة فتاة شعر نظارة وجه',football:'soccer ball player kick sport كرة قدم لاعب رياضة',face:'person head girl portrait face eyes بورتريه وجه إنسان فتاة بنت',park:'play catch ball friends park children حديقة لعب كرة أصدقاء',
 bus:'autobus school باص حافلة مدرسة',racer:'race racing car formula one f1 sports سيارة سباق فورمولا',digger:'tractor construction excavator حفارة حفار بناء جرافة',vintage:'classic old car سيارة قديمة كلاسيكية',airport:'airplane plane aeroplane jet takeoff runway flight مطار طائرة طيران إقلاع مدرج',
 dates:'date fruit palm تمر تمرة تمرتان رطب نخيل',halwa:'halva dessert almonds sweet bowl حلوى حلاوة شويطر حلويات لوز',door:'wooden carved door gate wood muharraq باب نقش خشب محرق',oryx:'arabian antelope horns gazelle maha مها المها ظبي غزال قرون',tree:'life sunset desert tree sand sun شجرة حياة غروب شمس صحراء',
 panda:'bear face دب باندا وجه',watermelon:'fruit melon slice فاكهة بطيخ جح رقي',rain:'rainy weather sky cloud clouds سماء مطر طقس سحاب غيمة',
 fox:'foxes sleep ثعلب ثعالب',cupcake:'cake dessert cherry حلوى كعكة كيك كرز',toucan:'bird beak طائر طيور عصافير طوقان',
 sneaker:'shoe shoes trainers حذاء أحذية رياضة',robot:'toy machine لعبة روبوت آلي',macaw:'parrot bird wings flying طائر ببغاء طيور جناح',
 tiger:'cat stripes big cat نمر قط مخطط',cherries:'fruit cherry فاكهة كرز',vase:'pot pottery flowers فخار إناء مزهرية ورود',
 cabin:'house mountains lake home trees بحيرة جبال كوخ منزل أشجار',train:'rail steam engine railway locomotive سكة بخار قطار قاطرة',souk:'suk souq shops street bazaar bahrain manama market سوق منامة البحرين محلات دكان',

 chick:'chicken hen bird طائر دجاج كتكوت صوص',owl:'bird night طائر بوم ليلة',bunny:'rabbit أرنب',falcon:'bird طائر صقور',flamingo:'bird pink طائر نحام',penguin:'bird طائر بطريق',fish:'fishes سمك أسماك سمكة',reef:'fish coral underwater سمك أسماك شعاب مرجان',manta:'stingray fish شفنين شيطان سمك',starfish:'star نجم',jelly:'jelly fish قنديل',dolphin:'dolphins دلافين',turtle:'tortoise سلحفاة',pearl:'oyster shell صدفة محار لؤلؤ',message:'bottle letter glass قنينة قارورة زجاج',crab:'كابوريا قبقب',whale:'حيتان',snail:'قوقع',lion:'king أسد',dinosaur:'dino ديناصور',elephant:'فيل',giraffe:'زرافة',camel:'ناقة إبل',horse:'pony خيل حصان فرس',butterfly:'insect حشرات فراشة',ladybug:'ladybird bug insect دعسوقة خنفساء حشرات',
 flower:'flowers blossom زهرة زهور ورد',sunflower:'flower flowers زهرة زهور دوار الشمس',rose:'flower flowers وردة زهرة زهور',palm:'tree dates نخلة نخل تمر شجرة',berry:'fruit strawberry فاكهة توت فراولة',icecream:'ice cream dessert آيس كريم مثلجات بوظة',
 finjan:'coffee cup قهوة كوب',dallah:'coffee pot قهوة دلة',teacup:'tea cup شاي كوب',fanoos:'ramadan eid lantern light رمضان عيد مصباح',star:'geometry pattern نجمة هندسة',oud:'music instrument موسيقى آلة',eye:'face human وجه إنسان',chair:'seat furniture أثاث مقعد',room:'books reading bedroom كتب غرفة قراءة',chest:'box صندوق',
 boat:'paper ship قارب سفينة',sailboat:'boat ship sail قارب سفينة شراع',dhow:'boat ship sail قارب سفينة شراع بوم',bicycle:'bike cycle دراجة سيكل',balloon:'hot air sky منطاد بالون',rocket:'space spaceship صاروخ فضاء',car:'auto surf سيارة',
 house:'home منزل بيت',fort:'castle قلعة حصن',castle:'fort palace قصر قلعة',fateh:'fatih fateh mosque masjid مسجد جامع فاتح',mosque:'masjid مسجد جامع',bab:'gate souq باب بوابة سوق',skyline:'city towers مدينة أبراج',tower:'wind بادجير برج',lighthouse:'tower منارة فنار',street:'road lane city طريق شارع',window:'harbour harbor ميناء نافذة',fountain:'water ماء نافورة',flag:'flag راية علم'
};
const fold=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f\u0670ـ]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^a-z0-9ء-ي]+/g,' ').trim().replace(/(^| )ال(?=[ء-ي]{2})/g,'$1');
const terms=new Map(lessons.map(l=>[l.id,fold([l.id,...l.title,aliases[l.id]||'',...topics.filter(t=>t.ids.includes(l.id)).map(t=>t.words)].join(' ')).split(' ')]));
// Newest release first. Within each release the teaching order breaks ties.
const newCollections=['dinosaurs','dogs','sweets','garden','racing'];
const newestIds=new Set(topics.filter(t=>newCollections.includes(t.id)).flatMap(t=>t.ids));
const latest=lessons.filter(l=>newestIds.has(l.id));
const previous=lessons.filter(l=>l.notes&&!newestIds.has(l.id));
const guidance={...practiceNotes,...Object.fromEntries([...previous,...latest].map(l=>[l.id,l.notes]))};
const releases=[latest.map(l=>l.id).join(' '),previous.map(l=>l.id).join(' '),Object.keys(practiceNotes).join(' '),'starfish jelly manta message reef','berry chick boat pearl dolphin finjan flamingo chest falcon dallah horse fateh bab fort flag skyline'].map(s=>s.split(' '));
const release=l=>{const i=releases.findIndex(ids=>ids.includes(l.id));return i<0?releases.length:i};
const isNew=l=>release(l)===0&&Date.now()<Date.parse('2027-01-11T00:00:00+03:00');
let topic='all',query='',likedOnly=false,order='easy',recentOnly=false;
const liked=l=>!!state.hearts?.[l.id];
const chosen=()=>topics.find(t=>t.id===topic)||topics[0];
function filteredLessons(){
 const words=fold(query).split(' ').filter(Boolean);
 const ids=chosen().ids;
 const list=lessons.filter(l=>(!recentOnly||release(l)===0)&&(!filter||filter===l.level)&&ids.includes(l.id)&&(!likedOnly||liked(l))&&
  words.every(w=>terms.get(l.id).some(term=>(w==='sea'?term===w:w==='بحر'?['بحر','بحري'].includes(term):term.startsWith(w)))));
 const compare={hard:(a,b)=>rank(b)-rank(a),new:(a,b)=>release(a)-release(b),
  short:(a,b)=>a.steps.length-b.steps.length,az:(a,b)=>title(a).localeCompare(title(b),tr('en','ar')),
  todo:(a,b)=>Number(!!pg(a).finished)-Number(!!pg(b).finished)};
 return compare[order]?list.sort(compare[order]):list;
}
const group=l=>l.steps.map((s,i)=>`<g class="part" data-part="${i+1}">${s[2]}</g>`).join('');
let paintingNumber=0;
function finalDrawing(l){
 const svg=l.draw?l.draw(0):group(l)+(l.finish||'');
 // A thumbnail, a reference and a preview can share the same document.
 if((l.source||l.id)==='portrait')return svg.replaceAll('tabby-','tabby-'+(++paintingNumber)+'-');
 if(!svg.includes('<defs>'))return svg;
 const prefix='paint-'+(++paintingNumber)+'-';
 return svg.replaceAll('id="','id="'+prefix).replaceAll('url(#','url(#'+prefix);
}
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
const study={
 "chick": [
  0,
  "One egg makes both the head and the tummy. A wide egg makes a plump chick. Can you find the triangle hiding in it?",
  "بيضة واحدة تكوّن الرأس والبطن. كلما اتسعت صار الصوص أسمن. أين يختبئ المثلث؟",
  "Draw two chicks from different eggs. Make one tall and one round. How could one look sleepy?",
  "ارسم صوصين من بيضتين مختلفتين، أحدهما طويل والآخر مستدير. كيف تجعل أحدهما نعسانًا؟"
 ],
 "butterfly": [
  3,
  "Use the tilted body as a mirror. Compare each wing tip with its partner across the body, not across the page.",
  "تخيّل جسم الفراشة المائل مرآة. قارن كل طرف جناح بنظيره عبر الجسم المائل.",
  "Invent a night butterfly. Put a moon on each wing at the same distance from the body.",
  "ابتكر فراشة ليلية. ارسم قمرًا على كل جناح على البعد نفسه من الجسم."
 ],
 "manta": [
  3,
  "Measure from the spine to one wing tip with your pencil. Turn the pencil across the spine to check the other wing.",
  "قس بقلمك من العمود الفقري إلى طرف الجناح ثم انقل القياس إلى الجهة الأخرى.",
  "Design a flying ray. Stretch both wings and invent a matching pattern of lights.",
  "ابتكر سمكة مانتا طائرة. أطِل الجناحين وارسم عليهما نمطًا متناظرًا من الأضواء."
 ],
 "message": [
  5,
  "Look for the bright stripe on the glass. Leave that paper white and shade the opposite edge to make the bottle feel round.",
  "ابحث عن شريط الضوء على الزجاج. اترك الورق هناك أبيض وظلّل الطرف المقابل ليبدو الزجاج مستديرًا.",
  "Put a tiny ship in a jar. Move the window to the right. Where will the reflection go?",
  "ضع سفينة صغيرة في مرطبان. انقل النافذة إلى اليمين. أين ستظهر اللمعة؟"
 ],
 "reef": [
  6,
  "Cover the big fish with a finger. Which fish now seems closest? Size and overlapping edges are clues to distance.",
  "غطِّ السمكة الكبيرة بإصبعك. أي سمكة تبدو الأقرب الآن؟ الحجم وتداخل الحواف يدلان على المسافة.",
  "Hide a treasure chest behind coral. Draw two divers, one so far away it fits inside a bubble.",
  "أخفِ صندوق كنز خلف المرجان. ارسم غوّاصين، أحدهما بعيد لدرجة أنه يتّسع داخل فقاعة."
 ],
 "starfish": [
  3,
  "Imagine five paths from the centre to the tips. Leave similar gaps so all five arms have room.",
  "تخيّل خمسة مسارات من الوسط إلى الأطراف. اترك بينها مسافات متقاربة لتتّسع للأذرع الخمس.",
  "Make a starfish dance. Curl two arms and use the other two as feet.",
  "ارسم نجمة بحر ترقص. اثنِ ذراعين واجعل ذراعين أخريين قدمين."
 ],
 "flower": [
  3,
  "Four petals go around the top. How many more fit around the bottom?",
  "ارسم أربع بتلات حول النصف العلويّ. كم بتلة تتّسع لها الجهة السفليّة؟",
  "Invent a flower with alternating long and short petals. What shape fits between them?",
  "ابتكر زهرة تتناوب فيها بتلات طويلة وقصيرة. أي شكل يناسب الفراغ بينها؟"
 ],
 "berry": [
  0,
  "Compare the two ends. A strawberry is wide near the leaves and narrow at the tip. That change tells us which fruit it is.",
  "قارن الطرفين. الفراولة عريضة قرب الأوراق وضيّقة عند الطرف. هكذا نعرف نوع الثمرة.",
  "Turn the strawberry upside down. Give it a door and make a fairy house.",
  "اقلب الفراولة وارسم لها بابًا لتصنع بيتًا لجنيّة."
 ],
 "boat": [
  0,
  "Look at the two triangles. Which sail reaches higher up the pole?",
  "انظر إلى المثلّثين. أيّ الشراعين يصل إلى مكان أعلى على العمود؟",
  "Fold a paper boat and draw it from the side. Who is sailing inside?",
  "اطوِ قاربًا ورقيًا وارسمه من الجانب. من يسافر فيه؟"
 ],
 "flag": [
  7,
  "Count the first two white points. How many more make five?",
  "عُدّ أوّل رأسين أبيضين. كم رأسًا نضيف ليصبح المجموع خمسة؟",
  "Invent a flag for a windy island. Draw it once in still air and once in a gust.",
  "ابتكر علمًا لجزيرة. ارسمه مرّة في السكون ومرّة في هبّة ريح."
 ],
 "cat": [
  1,
  "Look at the spaces between the eyes and the nose. A tiny change in the mouth can change the mood of the whole face.",
  "راقب الفراغ بين العينين والأنف. تغيير صغير في الفم يغيّر تعبير الوجه كله.",
  "Draw the same kitten before and after it spots a fish. Change only its face.",
  "ارسم القطّة قبل أن ترى سمكة وبعدها. غيّر تعبير الوجه فقط."
 ],
 "fish": [
  7,
  "Lift the end with the smile to make the fish swim up. Which way does the tail point now?",
  "ارفع الطرف الذي عليه الابتسامة لتسبح السمكة إلى أعلى. إلى أين يتّجه الذيل الآن؟",
  "Draw a fish diving for a key. Leave a trail of bubbles showing where it came from.",
  "ارسم سمكة تغوص بحثًا عن مفتاح. اترك وراءها فقاعات تدلّ على مسارها."
 ],
 "snail": [
  0,
  "Follow the shell with your finger. A spiral keeps turning while the gap slowly grows. Start small to leave room.",
  "تتبّع الصدفة بإصبعك. يستمرّ الخط الحلزوني بالدوران ويتّسع الفراغ تدريجيًا. ابدأ صغيرًا.",
  "Turn the spiral into a tiny staircase. Who lives at the top?",
  "حوّل الحلزون إلى درج صغير. من يسكن في أعلاه؟"
 ],
 "house": [
  0,
  "Find the rectangle under the roof. Changing its height can turn a cottage into a tower without changing the roof.",
  "ابحث عن المستطيل أسفل السقف. زِد ارتفاعه ليتحوّل الكوخ إلى برج بالسقف نفسه.",
  "Make a house for a giraffe. Which rectangle needs to be tallest?",
  "صمّم بيتًا لزرافة. أيّ مستطيل يحتاج إلى أكبر ارتفاع؟"
 ],
 "whale": [
  2,
  "Compare the huge body with the little tail. Notice how the back narrows just before the tail starts.",
  "قارن الجسم الضخم بالذيل الصغير. لاحظ ضيق الظهر قبل بداية الذيل.",
  "Draw a baby whale beside its parent. Give the baby a bigger head for its size.",
  "ارسم حوتًا صغيرًا بجانب حوت كبير. اجعل رأس الصغير أكبر مقارنة بجسمه."
 ],
 "owl": [
  1,
  "Curve both eyelids down for a sleepy owl. Turn the curves up to see how the face changes.",
  "ارسم قوسين يتدلّيان في الوسط لتبدو البومة نعسانة. اقلبهما ولاحظ كيف يتغيّر وجهها.",
  "Draw an owl watching a tiny moth above its head. Can we tell where the moth is just from the eyes?",
  "ارسم بومة تراقب عثّة فوق رأسها. هل نعرف مكان العثّة من نظرة البومة؟"
 ],
 "bunny": [
  4,
  "The feet hide a little of the tummy. Stop the tummy line at one foot and start again at the other side.",
  "تخفي القدمان جزءًا من البطن. أوقف خطّ البطن عند حافّة القدم وأكمله من الجهة الأخرى.",
  "Draw a rabbit listening to a sound on one side. Fold just one ear.",
  "ارسم أرنبًا ينصت لصوت من أحد الجانبين. اثنِ أذنًا واحدة."
 ],
 "ladybug": [
  3,
  "The seam between the wings is a mirror line. Compare the distance of each spot from that line.",
  "الخطّ بين الجناحين محور تناظر. قارن بُعد كل بقعة عن هذا الخطّ.",
  "Design a beetle with a matching pair of stars and one surprise mark.",
  "صمّم خنفساء بنجمتين متناظرتين وعلامة مفاجئة."
 ],
 "jelly": [
  7,
  "Trace one ribbon in the air. Its edges turn together so it looks soft and flexible.",
  "تتبّع شريطًا في الهواء. تنحني حافّتاه معًا فيبدو ليّنًا ومرنًا.",
  "Show a current pulling every ribbon to one side. Which way is the water moving?",
  "ارسم تيّارًا يسحب الأشرطة إلى جهة واحدة. في أيّ اتجاه يتحرّك الماء؟"
 ],
 "icecream": [
  4,
  "The scoop hides part of the cone. Stop the cone edges where they meet the scoop to show which shape is closer.",
  "تخفي كرة المثلجات جزءًا من القمع. أوقف حافّتيه عند الكرة ليظهر أيّ الشكلين أقرب.",
  "Stack three flavours. Make the top scoop melt over the next one.",
  "ضع ثلاث نكهات فوق بعضها. اجعل الكرة العليا تذوب فوق التي تحتها."
 ],
 "crab": [
  3,
  "Use the width of the shell to place the claws. The legs bend in pairs on either side.",
  "استعمل عرض الصدفة لتحديد مكان المخلبين. تنثني الأرجل في أزواج على الجانبين.",
  "Make the crab play drums. Keep the legs paired but raise one claw.",
  "اجعل السلطعون يعزف على الطبول. حافظ على تناظر الأرجل وارفع مخلبًا واحدًا."
 ],
 "finjan": [
  0,
  "A round rim seen from the side looks like a flat oval. The flatter the oval, the less coffee you can see.",
  "تبدو حافّة الفنجان الدائرية بيضاوية من الجانب. كلّما تسطّحت قلّ ما تراه من القهوة.",
  "Draw a cup from above and another at eye level. Change the rim and add your own pattern.",
  "ارسم فنجانًا من الأعلى وآخر بمستوى العين. غيّر شكل الحافّة وأضف نقشتك."
 ],
 "pearl": [
  4,
  "Follow the pearl all the way around. Can you see where it hides the back edge of the shell?",
  "تتبّع دائرة اللؤلؤة كاملة. أين تخفي جزءًا من حافّة الصدفة الخلفيّة؟",
  "Hide a tiny moon inside a shell. Show just enough for someone to guess what it is.",
  "أخفِ قمرًا صغيرًا داخل صدفة. أظهر منه ما يكفي لتخمينه."
 ],
 "penguin": [
  2,
  "Compare the wide base with the narrow top. The low, heavy shape helps the penguin look steady on the ice.",
  "قارن القاعدة العريضة بالقمّة الضيّقة. يجعل الوزن في الأسفل البطريق يبدو ثابتًا على الجليد.",
  "Draw a penguin about to slip. Tilt its body and throw out its flippers.",
  "ارسم بطريقًا يكاد ينزلق. أمِل جسمه ومدّ زعنفتيه."
 ],
 "rocket": [
  7,
  "Follow a line from the flame to the nose. That is the flight direction. Angle the fins around the same line.",
  "تتبّع خطًا من اللهب إلى المقدّمة. هذا اتجاه الطيران. رتّب الزعانف حول الخطّ نفسه.",
  "Send your rocket around a planet. Bend the smoke trail to show the turn.",
  "أرسِل صاروخك حول كوكب. اثنِ أثر الدخان ليظهر المنعطف."
 ],
 "sailboat": [
  4,
  "Can you spot the two narrow gaps? Leave a little sky between each sail and the mast.",
  "هل ترى الفراغين الضيّقين؟ اترك قليلًا من السماء بين كلّ شراع والسارية.",
  "Draw a sailing race. Let the closer sail hide part of the other boat.",
  "ارسم سباقًا شراعيًا. اجعل الشراع الأقرب يحجب جزءًا من القارب الآخر."
 ],
 "lion": [
  1,
  "The face fits inside the mane like a picture in a frame. Let the eyebrows and mouth carry the feeling.",
  "الوجه داخل اللبدة كصورة داخل إطار. دع الحاجبين والفم يعبّران عن الشعور.",
  "Draw a lion trying to stay awake. What happens to the eyelids and mouth?",
  "ارسم أسدًا يحاول البقاء مستيقظًا. ماذا يحدث للجفنين والفم؟"
 ],
 "dinosaur": [
  0,
  "Think of the back and tail as one long curve. Small triangles along it change the silhouette.",
  "تخيّل الظهر والذيل منحنى واحدًا طويلًا. المثلّثات الصغيرة عليه تغيّر الشكل الخارجي.",
  "Invent a dinosaur with leaf-shaped plates. Give it a name.",
  "ابتكر ديناصورًا له صفائح بشكل أوراق الشجر وسمّه."
 ],
 "dolphin": [
  7,
  "Sweep one curve through the nose, back and tail. The arc carries the jump even before you add fins.",
  "مرّر منحنى عبر الأنف والظهر والذيل. يوحي القوس بالقفزة قبل إضافة الزعانف.",
  "Make two dolphins leap in opposite directions. Let the arcs form a heart.",
  "ارسم دلفينين يقفزان في اتجاهين متعاكسين ليشكّل القوسان قلبًا."
 ],
 "giraffe": [
  2,
  "Compare the face with the long neck. If the head tilts, the line joining the eyes tilts with it.",
  "قارن الوجه بالعنق الطويل. عندما يميل الرأس يميل الخط الواصل بين العينين معه.",
  "Bend the neck to reach a low flower. Tilt the eyes to match the head.",
  "اثنِ العنق للوصول إلى زهرة منخفضة. أمِل العينين مع الرأس."
 ],
 "turtle": [
  4,
  "The flippers start below the shell. Which part of the belly line does each one hide?",
  "تبدأ الزعنفتان تحت الصدفة. أيّ جزء من خطّ البطن تخفيه كلّ زعنفة؟",
  "Draw a turtle hiding behind a rock. How little of its shell can you show and still recognise it?",
  "ارسم سلحفاة خلف صخرة. ما أصغر جزء من الصدفة يكفي للتعرّف عليها؟"
 ],
 "elephant": [
  7,
  "Use a long sweeping curve for the trunk. Draw the second edge closer to the first near the tip.",
  "ارسم الخرطوم بمنحنى طويل. قرّب الحافّة الثانية من الأولى عند الطرف.",
  "Make an elephant spray water over its back. Continue the curve with droplets.",
  "ارسم فيلًا يرشّ الماء فوق ظهره. أكمل المنحنى بقطرات الماء."
 ],
 "balloon": [
  3,
  "Each panel follows the curve of the balloon. Compare the two sides where they narrow near the basket.",
  "يتبع كل شريط انحناء المنطاد. قارن جانبيه حيث يضيقان قرب السلّة.",
  "Make a balloon shaped like a fruit. Repeat a pattern on both sides.",
  "ابتكر منطادًا بشكل فاكهة وكرّر نقشًا على الجانبين."
 ],
 "camel": [
  2,
  "Compare a leg with the height of the head. Use the first leg to help you place the other feet on the same ground.",
  "قارن طول الساق بارتفاع الرأس. استعن بالساق الأولى لتضع بقيّة الأقدام على الأرض نفسها.",
  "Invent a baby camel. Shorten the muzzle and make the eyes larger.",
  "ابتكر جملًا صغيرًا. قصّر الخطم وكبّر العينين."
 ],
 "curious": [
  1,
  "The eye line tilts with the head. Aim both pupils at the same point to show curiosity.",
  "يميل خط العينين مع الرأس. وجّه البؤبؤين إلى نقطة واحدة ليظهر الفضول.",
  "Draw a kitten tracking a feather below its paws. What changes in its gaze?",
  "ارسم قطّة تراقب ريشة أسفل كفّيها. كيف تتغيّر نظرتها؟"
 ],
 "palm": [
  7,
  "Follow the trunk from the ground to the crown. Start every leaf near that single meeting point so the tree bends as one.",
  "تتبّع الجذع من الأرض إلى القمّة. ابدأ السعف قرب نقطة التقاء واحدة لتتمايل النخلة كلها.",
  "Show a strong sea breeze without drawing the wind. Use the leaves and falling dates.",
  "أظهر نسيم البحر القوي دون رسم الريح. استعمل السعف والتمر المتساقط."
 ],
 "car": [
  2,
  "Use one wheel as a ruler. How many wheels fit between the two centres? Both touch the same road.",
  "استعمل العجلة مسطرة. كم عجلة تتّسع بين المركزين؟ تلامس العجلتان الطريق نفسه.",
  "Stretch the car into a beach bus. Keep both wheels the same size.",
  "مدّ السيارة لتصبح حافلة شاطئية. حافظ على تساوي العجلتين."
 ],
 "star": [
  3,
  "Divide the circle like a clock. Equal spaces around its edge keep the tips evenly spread.",
  "قسّم الدائرة مثل الساعة. المسافات المتساوية على المحيط توزّع الرؤوس بانتظام.",
  "Design a tile with a second, smaller star turned between the first set of points.",
  "صمّم بلاطة بنجمة أصغر تدور رؤوسها بين رؤوس النجمة الأولى."
 ],
 "fanoos": [
  3,
  "Cross the centre line at the top and bottom. Use each crossing to compare the widths on either side.",
  "اقطع المحور عند الأعلى والأسفل. استعمل نقطتي التقاطع لمقارنة عرض الجانبين.",
  "Design a lantern with matching crescent windows. Try a taller roof.",
  "صمّم فانوسًا بنوافذ هلالية متناظرة وجرّب سقفًا أطول."
 ],
 "teacup": [
  0,
  "Even a round cup has corners you can measure. Mark the ends of the rim first, then join them with two shallow curves.",
  "حدّد طرفي فتحة الكوب الدائرية ثم صلهما بمنحنيين خفيفين لتضبط عرضها.",
  "Turn the cup into a wide bowl. Which curves get longer and which get shorter?",
  "حوّل الكوب إلى وعاء عريض. أيّ المنحنيات يطول وأيّها يقصر؟"
 ],
 "castle": [
  3,
  "Use the baseline like a shelf under the towers. Compare matching roof heights across the middle line.",
  "تخيّل خطّ الأرض رفًا تحت الأبراج. قارن ارتفاعات الأسقف المتقابلة عبر المحور.",
  "Build a castle for twins. Give the towers matching windows and different flags.",
  "ابنِ قلعة لتوأمين بنوافذ متناظرة ورايات مختلفة."
 ],
 "mosque": [
  2,
  "Compare the dome width with the building below it. Centre its highest point before curving down to the edges.",
  "قارن عرض القبّة بالمبنى تحتها. حدّد أعلى نقطة في الوسط قبل رسم الجانبين.",
  "Design a courtyard with a big dome and two smaller ones. Repeat one arch shape.",
  "صمّم فناء بقبّة كبيرة وقبّتين صغيرتين. كرّر شكل قوس واحد."
 ],
 "flamingo": [
  7,
  "Drop an imaginary line from the body to the ground. The supporting foot should meet that line to balance the bird.",
  "تخيّل خطًا ينزل من الجسم إلى الأرض. ضع القدم الحاملة عليه ليتوازن الطائر.",
  "Draw a flamingo dipping its beak into water. Where must the standing leg go?",
  "ارسم نحّامًا يغمس منقاره في الماء. أين تضع الساق التي يرتكز عليها؟"
 ],
 "sunflower": [
  4,
  "Draw the short petals first. Then draw long petals over the gaps. Which tips still peek out?",
  "ارسم البتلات القصيرة أوّلًا. ثم أضف بتلات طويلة فوق الفراغات بينها. أيّ أطراف ما زالت ظاهرة؟",
  "Add a bee behind one petal. Leave only the wings and a striped tail in sight.",
  "أضف نحلة خلف بتلة. أظهر الجناحين وطرف الجسم المخطّط فقط."
 ],
 "chair": [
  6,
  "The seat looks like a diamond from an angle. Start each leg beneath a corner and compare where each foot meets the floor.",
  "يبدو المقعد كالمعيّن من زاوية جانبية. ابدأ كل رجل من زاوية وقارن أماكن ملامستها للأرض.",
  "Turn the chair into a throne seen from the same angle. Add a step below it.",
  "حوّل الكرسي إلى عرش من الزاوية نفسها وأضف درجة أسفله."
 ],
 "chest": [
  6,
  "Start at the nearest vertical corner. Edges going away in the same direction should share a slope in this sketch.",
  "ابدأ بأقرب حافة رأسية. اجعل الحواف المتّجهة إلى الجهة نفسها تتبع الميل نفسه في هذا الرسم.",
  "Draw another chest with the lid open. Let a map hang over its nearest edge.",
  "ارسم صندوقًا آخر مفتوح الغطاء تتدلّى منه خريطة فوق أقرب حافّة."
 ],
 "bicycle": [
  2,
  "Use the wheel diameter to check the frame. Triangles hold the two wheel centres in place.",
  "استعمل قطر العجلة لقياس الهيكل. تربط المثلثات بين مركزي العجلتين.",
  "Invent a bicycle for two riders. How long should the frame be for a second seat?",
  "ابتكر درّاجة لراكبين. ما طول الهيكل اللازم لإضافة مقعد ثانٍ؟"
 ],
 "sitting": [
  2,
  "Leave a gap between the head and the body for the neck. A wider gap gives the cat a longer neck.",
  "اترك فراغًا بين الرأس والجسم للرقبة. كلّما اتّسع الفراغ طالت رقبة القطّ.",
  "Draw a proud cat and a shy cat. Change how high the head sits above the shoulders.",
  "ارسم قطّة فخورة وأخرى خجولة. غيّر ارتفاع الرأس فوق الكتفين."
 ],
 "falcon": [
  7,
  "The diagonal through the body gives the dive its direction. Sweep the feathers back along it to suggest speed.",
  "يحدّد الخط المائل عبر الجسم اتجاه الانقضاض. اسحب الريش للخلف بمحاذاته لتوحي بالسرعة.",
  "Show the falcon slowing down to land. Open its wings and bring its feet forward.",
  "أظهر الصقر وهو يبطئ للهبوط. افتح الجناحين وقدّم القدمين."
 ],
 "rose": [
  4,
  "Follow the edge of one petal until it disappears. The next edge tells you which petal folds over it.",
  "تتبّع حافّة بتلة حتى تختفي. الحافّة التالية تبيّن أيّ بتلة تنثني فوقها.",
  "Draw a rosebud beside a fully open rose. Which one hides more petals?",
  "ارسم برعمًا بجوار وردة متفتّحة. أيّهما يخفي بتلات أكثر؟"
 ],
 "fountain": [
  5,
  "Each bowl casts a shadow beneath its lip. Keep thin streaks of falling water bright against that shade.",
  "تحت حافّة كل حوض ظلّ. اترك خيوط الماء المتساقط مضيئة أمامه.",
  "Imagine a fountain at night with a lamp under the water. Which edges glow?",
  "تخيّل نافورة ليلًا ومصباحًا تحت الماء. أيّ الحواف تضيء؟"
 ],
 "dhow": [
  5,
  "The sail curves towards the light. Leave the fullest part bright and deepen the folds near its edges.",
  "ينحني الشراع نحو الضوء. اترك الجزء المنتفخ فاتحًا وعمّق ظلّ الثنيات عند الأطراف.",
  "Move the sun behind the dhow. Turn the boat into a dark shape with a bright rim.",
  "انقل الشمس خلف السفينة. اجعل القارب شكلًا داكنًا بحافّة مضيئة."
 ],
 "oud": [
  5,
  "The belly is rounded. Let the colour darken gradually around its edge, then compare that soft shade with the dark sound hole.",
  "جسم العود مستدير. عمّق اللون تدريجيًا عند الحافّة وقارن الظلّ الناعم بفتحة الصوت الداكنة.",
  "Draw an oud beside a lamp. Use one curved highlight to show the polished wood.",
  "ارسم عودًا قرب مصباح وأظهر لمعان الخشب بلمعة منحنية."
 ],
 "eye": [
  5,
  "The top lid casts a narrow shadow over the iris. Leave a clean speck of paper for the reflected light.",
  "يلقي الجفن العلوي ظلًا رفيعًا على القزحيّة. اترك نقطة بيضاء لانعكاس الضوء.",
  "Imagine a window reflected in an eye. Change the highlight into four tiny panes.",
  "تخيّل نافذة تنعكس في عين. حوّل اللمعة إلى أربعة مربّعات صغيرة."
 ],
 "portrait": [
  5,
  "Look for the bright dots in both eyes. Light comes from the left, so the right cheek and the fur under the chin look darker.",
  "ابحث عن اللمعة في كل عين. يأتي الضوء من اليسار فيبدو الخدّ الأيمن والفرو تحت الذقن أغمق.",
  "Draw a cat half in sunlight. How few whiskers do you need to show the dark side?",
  "ارسم قطّة يقع نصفها في الشمس. كم شعرة تحتاج لإظهار الجانب المظلم؟"
 ],
 "dallah": [
  5,
  "Metal reflects sharp bands of light and dark. Bend the bands around the belly to show the curve.",
  "يعكس المعدن أشرطة فاتحة وداكنة واضحة. اثنِ الأشرطة حول جسم الدلّة لإظهار الانحناء.",
  "Turn the brass pot into painted clay. Soften the reflections and add a pattern.",
  "حوّل الدلّة النحاسية إلى إبريق فخّاري. خفّف الانعكاسات وزيّنه بنقش."
 ],
 "horse": [
  2,
  "Measure the narrow muzzle against the broad forehead. The line joining them controls the tilt of the head.",
  "قارن الخطم الضيّق بالجبهة العريضة. الخطّ بينهما يضبط ميل الرأس.",
  "Invent a young foal beside the horse. Shorten the face and soften the shadows.",
  "ارسم مُهرًا صغيرًا بجانب الحصان. قصّر الوجه وخفّف الظلال."
 ],
 "bab": [
  6,
  "The arch at the back is smaller. Follow the two sloping lines into the passage. How far can you see?",
  "القوس البعيد أصغر. تتبّع الخطّين المائلين إلى داخل الممرّ. إلى أين يصل نظرك؟",
  "Imagine the gate at dusk. Put warm light inside the arches and shade the outside.",
  "تخيّل الباب عند الغروب. ضع ضوءًا دافئًا داخل الأقواس وظلّل الجهة الخارجية."
 ],
 "window": [
  6,
  "The window frames the view. Which looks bigger, the kitten up close or the boat far away?",
  "النافذة إطار للمشهد. أيّهما يبدو أكبر، القطّة القريبة أم القارب البعيد؟",
  "Change the harbour into a moonlit city. Keep the kitten closest to you.",
  "حوّل المرفأ إلى مدينة تحت ضوء القمر. أبقِ القطّة أقرب شيء إليك."
 ],
 "lighthouse": [
  6,
  "The horizon separates sky from water. Use it to compare the heights of the cliffs with the lighthouse.",
  "يفصل الأفق السماء عن الماء. استعمله لمقارنة ارتفاع الجروف بالمنارة.",
  "Draw a boat near you and another near the lighthouse. Show the distance using size.",
  "ارسم قاربًا قريبًا وآخر بجانب المنارة. أظهر المسافة بتغيير الحجم."
 ],
 "skyline": [
  5,
  "Group the towers into silhouettes. Break the reflections into short strokes under each tower to suggest moving water.",
  "اجمع الأبراج في كتل ظلّية. قطّع انعكاس كل برج إلى خطوط قصيرة لتبدو المياه متحرّكة.",
  "Design a skyline at night. Choose three lit windows and show their reflections.",
  "صمّم أفق مدينة ليلًا. اختر ثلاث نوافذ مضيئة وارسم انعكاساتها."
 ],
 "room": [
  6,
  "Imagine the back wall as a small rectangle inside a bigger one. Extend the floor edges towards one point on the back wall.",
  "تخيّل الجدار الخلفي مستطيلًا داخل آخر أكبر. مدّ حواف الأرضية نحو نقطة واحدة على الجدار.",
  "Plan a reading room for a giant. Make the furniture show how small a person would look.",
  "صمّم غرفة قراءة لعملاق. استعمل الأثاث لتبيّن كم سيبدو الإنسان صغيرًا."
 ],
 "street": [
  6,
  "Follow the lane edges until they nearly meet. Doors farther along the lane take up less space.",
  "تتبّع حافّتي الطريق حتى تكادا تلتقيان. الأبواب البعيدة تشغل مساحة أصغر.",
  "Turn the lane into a market. Repeat three stalls, each smaller than the one before.",
  "حوّل الطريق إلى سوق. كرّر ثلاثة أكشاك يصغر كل منها عن السابق."
 ],
 "tower": [
  6,
  "Look at the closest corner. The two walls recede towards different points while the uprights stay vertical.",
  "انظر إلى أقرب زاوية. يمتدّ الجداران نحو نقطتين مختلفتين وتبقى الحواف الرأسية مستقيمة.",
  "Design a wind tower with a balcony wrapping around the corner. Follow both wall directions.",
  "صمّم برج رياح بشرفة تلتفّ حول الزاوية. اتبع اتجاهي الجدارين."
 ],
 "fateh": [
  4,
  "Find the smaller dome in front of the main dome. Stop the rear outlines where the entrance covers them.",
  "ابحث عن القبّة الصغيرة أمام الكبرى. أوقف الخطوط الخلفية حيث يحجبها المدخل.",
  "Frame the mosque with an arch in the foreground. Decide which parts the arch hides.",
  "ارسم المسجد من خلال قوس قريب. حدّد أيّ أجزاء يحجبها القوس."
 ],
 "fort": [
  6,
  "Trace the bridge rails to their meeting point. The gaps between planks shrink as they approach the fort.",
  "تتبّع حاجزي الجسر حتى نقطة التقائهما. تضيق المسافات بين الألواح كلّما اقتربت من القلعة.",
  "Design a drawbridge to a floating castle. Use shorter gaps near the gate.",
  "ابتكر جسرًا متحرّكًا لقلعة عائمة. ضيّق المسافات قرب البوابة."
 ]
};
for(const [id,[skill,en,ar,ideaEn,ideaAr]] of Object.entries(guidance))study[id]=[skill,en,ar,ideaEn,ideaAr];
const modes=[['Steps','خطوات'],['Copy','تقليد'],['My idea','فكرتي']];
const basics=[
 ['Building with shapes','تكوين الأشكال','Shape of the body','شكل الجسم','Stretch the oval. Which animal could this become if you changed the ears?','مدّ الشكل البيضاوي. أي حيوان يمكن أن يصبح إذا غيّرت الأذنين؟','chick'],
 ['Expressions','التعابير','Mood','المزاج','Watch the corners of the mouth and the eyebrows. Can you show a feeling without words?','راقب طرفي الفم والحاجبين. هل تستطيع التعبير عن شعور بلا كلمات؟','cat'],
 ['Proportions','النِّسب','Head size','حجم الرأس','Keep the body still. Which head makes the bear look younger?','اترك الجسم كما هو. أيّ حجم للرأس يجعل الدب يبدو أصغر سنًا؟','sitting'],
 ['Symmetry','التناظر','Wing span','امتداد الجناحين','Follow one wing tip. Its partner moves the same distance from the centre. Try a matching pair on paper.','تتبّع طرف جناح. يتحرّك نظيره بالمسافة نفسها عن الوسط. جرّب رسمهما على الورق.','butterfly'],
 ['Overlap','التداخل','Slide the pear','حرّك الكمثرى','Where does the orange outline stop? Hide just a sliver of the orange to bring the pear in front.','أين ينتهي خطّ البرتقالة؟ غطِّ جزءًا صغيرًا منها لتبدو الكمثرى أمامها.','icecream'],
 ['Light and shadow','الضوء والظل','Light position','موضع الضوء','Move the sun. Find the bright spot facing it and the shadow falling away from it.','حرّك الشمس. لاحظ اللمعة المواجهة لها والظلّ الممتد في الاتجاه الآخر.','message'],
 ['Perspective','المنظور','Distance','المسافة','Send the tree towards the horizon. Compare its height with the tree in front.','أبعِد الشجرة نحو الأفق وقارن ارتفاعها بالشجرة القريبة.','street'],
 ['Movement','الحركة','Pose','الوضعيّة','Follow the line from head to foot. Where would you put the hands to keep your balance?','تتبّع الخط من الرأس إلى القدم. أين تضع اليدين لتحافظ على توازنك؟','falcon']
];
function diagram(i,value){
 const t=value/100,u=2*t-1,blue='#546bdc',gold='#ffc454',red='#ff846a',mint='#63d4b3',dark='#292846',white='#fffdf8';
 const path=(d,f='none',w=4)=>'<path d="'+d+'" fill="'+f+'" stroke-width="'+w+'"/>';
 const ellipse=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>';
 const dot=(x,y,r,f)=>ellipse(x,y,r,r,f);
 const pair=s=>s+'<g transform="translate(480 0) scale(-1 1)">'+s+'</g>';
 const at=(x,y,s,k)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+k+'</g>';
 const eyes=pair(dot(212,115,5,dark));
 let art='';
 if(i===0){
  const w=61+64*t;
  art=pair(path('M212 208v20h-12'))+ellipse(240,144,w,78,gold)+pair(path('M'+(240-w*.53)+' 88l-10 -44 40 23Z',red))+ellipse(240,136,w*.81,65,gold)+eyes+path('M223 135h34l-17 17Z',red);
 }else if(i===1){
  art=dot(240,130,94,gold)+eyes+pair(path('M190 '+(90-10*u)+'L223 '+(86+10*u)))+path('M196 '+(165-u*15)+'Q240 '+(166+u*37)+' 284 '+(165-u*15),'none',6);
 }else if(i===2){
  art=pair(ellipse(206,221,25,14,red))+ellipse(240,174,54,59,gold)+ellipse(240,182,29,35,white)+at(240,120-30*t,.63+t*.72,dot(-40,-31,16,red)+dot(40,-31,16,red)+dot(0,0,53,gold)+dot(-20,0,4,dark)+dot(20,0,4,dark)+ellipse(0,19,15,12,white)+dot(0,14,5,dark));
 }else if(i===3){
  art=pair(at(240,132,.52+t*.51,path('M0 0C-200 -220 -226 -9 -101 12C-176 70 -67 168 0 0Z',red)+dot(-104,-42,26,gold)+dot(-77,54,13,white)))+pair(path('M240 110Q237 63 211 63'))+ellipse(240,136,11,58,dark)+'<path d="M240 15V241" stroke="#8275c3" stroke-dasharray="5 7"/>';
 }else if(i===4){
  art=dot(190,153,72,'#ffa450')+path('M190 80Q163 32 133 66Q147 91 190 80Z',mint)+at(347-174*t,0,1,path('M0 91Q-10 60 10 41')+path('M-33 113Q-25 63 0 73Q24 63 34 115C38 145 80 159 55 207C36 239 -38 239 -55 207C-80 159 -38 145 -33 113Z',mint));
 }else if(i===5){
  art='<defs><radialGradient id="orbLight" cx="'+(50+u*28)+'%" cy="24%" r="76%"><stop stop-color="#fff6c5"/><stop offset=".48" stop-color="#ffb74a"/><stop offset="1" stop-color="#af5046"/></radialGradient></defs>'+dot(240+175*u,32,19,gold)+path('M53 215H427')+ellipse(240-75*u,213,62+44*Math.abs(u),13,'#c3bfdc')+dot(240,142,72,'url(#orbLight)')+dot(240+u*33,105,9,white);
 }else if(i===6){
  const tree=path('M0 0V-70','none',9)+path('M0 -130L-40 -39H40Z',mint);
  art=path('M10 76H470')+path('M240 76L364 250H116Z','#ffdb98')+at(89,229,1,tree)+at(398-137*t,230-134*t,1-.87*t,tree)+dot(240,76,4,blue);
 }else{
  const x=240+38*u;
  art=path('M90 228H390')+path('M240 141L197 173L'+(190-32*u)+' 225M240 141L290 '+(184-40*t)+'L'+(291+54*t)+' '+(225-67*t),'none',13)+path('M'+x+' 89L'+(x-52)+' '+(118+38*u)+'L'+(x-90)+' '+(96+54*u)+'M'+x+' 89L'+(x+49)+' '+(106-31*u)+'L'+(x+78)+' '+(94-62*u),'none',11)+path('M240 141L'+x+' 87','none',30).replace('stroke-width','stroke="'+blue+'" stroke-width')+dot(x+12*u,48,25,gold);
 }
 return '<svg class="demo" aria-hidden="true" viewBox="0 0 480 260" stroke="'+dark+'" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
}
let mode=0,viewMode=0,labIndex=0;
const modeName=i=>modes[i][lang()];
const pageKey=(l,m=mode)=>l.id+(m?':mode'+m:'');
const version=(l,m=viewMode)=>m?(pg(l).pages?.[m]||{}):pg(l);
function record(l,m){
 const base=state.progress[l.id]||={};
 if(m===0)return base;
 base.pages||={};return base.pages[m]||={};
}
function credit(l,m){
 const base=pg(l);if(base.finished&&!base.tried)base.tried={0:true};base.finished=Date.now();base.latest=m;
 base.tried||={};base.tried[m]=true;
 if(!m){base.step=1;delete base.colouring}
 const tab=$('[data-do="mode:'+m+'"]');if(tab&&current===l)tab.textContent='✓ '+modeName(m);
}
const insight=l=>study[l.source||l.id];
const concept=l=>basics[insight(l)[0]][lang()];
const littleIdeas={"chick": ["Draw a chick in a funny hat.", "ارسم كتكوتًا بقبعة مضحكة."], "starfish": ["Give a starfish funny shoes.", "ارسم نجم بحر بحذاء مضحك."], "flower": ["Draw a flower with heart petals.", "ارسم زهرة بتلاتها قلوب."], "berry": ["Draw a berry with a face.", "ارسم حبة توت لها وجه."], "boat": ["Draw a boat with a giant sail.", "ارسم قاربًا بشراع ضخم."], "flag": ["Make up your own flag.", "ارسم علمًا من خيالك."], "cat": ["Draw a cat with tiny ears.", "ارسم قطة بأذنين صغيرتين."], "fish": ["Draw a fish with wings.", "ارسم سمكة بجناحين."], "snail": ["Draw a snail with a square shell.", "ارسم حلزونًا بصدفة مربعة."], "house": ["Draw a house for a mouse.", "ارسم بيتًا لفأر."], "whale": ["Draw a whale blowing bubbles.", "ارسم حوتًا ينفخ فقاعات."], "owl": ["Draw an owl with glasses.", "ارسم بومة بنظارة."], "bunny": ["Draw a bunny with one floppy ear.", "ارسم أرنبًا بأذن واحدة متدلية."], "curious": ["Draw a kitten peeking out of a bag.", "ارسم قطة تطل من حقيبة."], "window": ["Draw a cat watching the rain.", "ارسم قطة تراقب المطر."], "portrait": ["Draw a cat with a crown.", "ارسم قطة بتاج."], "sitting": ["Draw a cat on a cushion.", "ارسم قطة على وسادة."], "penguin": ["Draw a penguin wearing a scarf.", "ارسم بطريقًا يلبس وشاحًا."], "lion": ["Draw a lion with a rainbow mane.", "ارسم أسدًا بشعر ملوّن كقوس قزح."], "elephant": ["Draw an elephant spraying stars.", "ارسم فيلًا يرشّ نجومًا."], "dinosaur": ["Draw a dinosaur in boots.", "ارسم ديناصورًا يلبس حذاءً."], "giraffe": ["Draw a giraffe eating a cloud.", "ارسم زرافة تأكل سحابة."], "icecream": ["Draw an ice cream taller than you.", "ارسم مثلجات أطول منك."], "butterfly": ["Draw a butterfly with spotty wings.", "ارسم فراشة بجناحين منقّطين."], "crab": ["Draw a crab holding a balloon.", "ارسم سلطعونًا يمسك بالونًا."], "ladybug": ["Draw a ladybug with heart spots.", "ارسم دعسوقة ببقع على شكل قلوب."], "turtle": ["Draw a turtle with a garden on its back.", "ارسم سلحفاة على ظهرها حديقة."], "rocket": ["Draw a rocket shaped like a carrot.", "ارسم صاروخًا على شكل جزرة."], "car": ["Draw a car with square wheels.", "ارسم سيارة بعجلات مربعة."], "balloon": ["Draw a balloon shaped like a pet.", "ارسم بالونًا على شكل حيوان تحبه."], "sailboat": ["Draw a boat with a leaf for a sail.", "ارسم قاربًا شراعه ورقة شجر."], "castle": ["Draw a castle in the clouds.", "ارسم قلعة فوق الغيوم."], "bicycle": ["Draw a bike with one huge wheel.", "ارسم دراجة لها عجلة ضخمة."], "camel": ["Draw a camel in sunglasses.", "ارسم جملًا بنظارة شمسية."], "mosque": ["Draw a mosque under the moon.", "ارسم مسجدًا تحت القمر."], "palm": ["Draw a palm tree growing sweets.", "ارسم نخلة تثمر حلوى."], "star": ["Draw a star taking a nap.", "ارسم نجمة نائمة."], "fanoos": ["Draw a lantern full of stars.", "ارسم فانوسًا مليئًا بالنجوم."], "dhow": ["Draw a wooden boat on purple waves.", "ارسم سفينة خشبية فوق أمواج بنفسجية."], "oud": ["Draw an oud with a smiling face.", "ارسم عودًا بوجه مبتسم."], "teacup": ["Draw a tiny dragon in a cup.", "ارسم تنينًا صغيرًا في كوب."], "chair": ["Draw a chair for a giant.", "ارسم كرسيًا لعملاق."], "sunflower": ["Draw a sunflower in a shoe.", "ارسم زهرة دوار الشمس في حذاء."], "eye": ["Draw a monster with three eyes.", "ارسم وحشًا بثلاث عيون."], "rose": ["Draw a rose as big as a tree.", "ارسم وردة بحجم شجرة."], "fountain": ["Draw a fountain of lemonade.", "ارسم نافورة عصير ليمون."], "street": ["Draw a street made of sweets.", "ارسم شارعًا من الحلوى."], "room": ["Draw a bedroom under the sea.", "ارسم غرفة نوم تحت البحر."], "tower": ["Draw a tower of toys.", "ارسم برجًا من الألعاب."], "lighthouse": ["Draw a lighthouse with a striped roof.", "ارسم منارة بسقف مخطط."], "pearl": ["Draw a glowing pearl in a shell.", "ارسم لؤلؤة مضيئة في صدفة."], "dolphin": ["Draw a dolphin jumping over the moon.", "ارسم دلفينًا يقفز فوق القمر."], "finjan": ["Draw a tiny cup with a big pattern.", "ارسم فنجانًا صغيرًا بنقشة كبيرة."], "flamingo": ["Draw a flamingo on roller skates.", "ارسم طائر فلامنغو بحذاء تزلج."], "chest": ["Draw a treasure box full of toys.", "ارسم صندوق كنز مليئًا بالألعاب."], "falcon": ["Draw a falcon above your home.", "ارسم صقرًا فوق بيتك."], "dallah": ["Draw a golden coffee pot.", "ارسم دلّة ذهبية."], "horse": ["Draw a horse with a rainbow tail.", "ارسم حصانًا بذيل ملوّن."], "fateh": ["Draw a mosque beside the sea.", "ارسم مسجدًا بجانب البحر."], "bab": ["Draw a gate to a secret garden.", "ارسم بوابة لحديقة سرية."], "fort": ["Draw a sand fort on the beach.", "ارسم قلعة رملية على الشاطئ."], "skyline": ["Draw a city on the moon.", "ارسم مدينة على القمر."], "jelly": ["Draw a jellyfish with curly arms.", "ارسم قنديل بحر بأذرع ملتفة."], "manta": ["Draw a ray with starry wings.", "ارسم سمكة مانتا بجناحين مليئين بالنجوم."], "message": ["Draw a tiny ship in a bottle.", "ارسم سفينة صغيرة داخل زجاجة."], "reef": ["Draw a playground for fish.", "ارسم ملعبًا للأسماك."]};
for(const [id,notes] of Object.entries(guidance))littleIdeas[id]=notes.slice(3);
const twists={
 chick:['Draw your chick again. Make it sleepy!','ارسم كتكوتك مرة أخرى واجعله نعسانًا!','Sleepy chick','كتكوت نعسان'],
 flower:['Draw your flower again. Give it tiny petals!','ارسم زهرتك مرة أخرى ببتلات صغيرة!','Tiny petals','بتلات صغيرة'],
 cat:['Draw your cat again. Give it giant ears!','ارسم قطتك مرة أخرى بأذنين كبيرتين جدًا!','Big ears','أذنان كبيرتان'],
 whale:['Draw a tiny baby whale with one big bubble.','ارسم حوتًا صغيرًا مع فقاعة كبيرة.','Baby whale','حوت صغير'],
 butterfly:['Draw your butterfly with stripes instead of spots.','ارسم فراشتك بخطوط بدل النقاط.','Stripy butterfly','فراشة مخططة'],
 rocket:['Draw your rocket again. Make it a banana!','ارسم صاروخك مرة أخرى على شكل موزة!','Banana rocket','صاروخ الموز'],
 elephant:['Draw your elephant spraying hearts.','ارسم فيلك يرشّ قلوبًا.','Heart shower','مطر القلوب'],
 balloon:['Draw your balloon as a different animal.','ارسم بالونك على شكل حيوان آخر.','Another animal','حيوان آخر'],
 castle:['Draw your castle under the sea.','ارسم قلعتك تحت البحر.','Underwater castle','قلعة تحت البحر'],
 palm:['Draw your palm tree growing stars.','ارسم نخلتك وهي تثمر نجومًا.','Star tree','شجرة النجوم'],
 room:['Draw your bedroom on the moon.','ارسم غرفة نومك على القمر.','Moon bedroom','غرفة على القمر'],
 dolphin:['Draw your dolphin jumping through a hoop.','ارسم دلفينك يقفز عبر حلقة.','Dolphin jump','قفزة الدلفين']
};
function extraIdea(id){
 const match=/^idea-([a-z]+)-(again|new)-(\d+)$/.exec(id);
 if(!match)return;
 const base=lessons.find(l=>l.id===match[1]),twist=match[2]==='again';
 if(!base||twist&&!twists[base.id])return;
 return {...base,id,source:base.id,twist,title:twist?twists[base.id].slice(2):base.title};
}
const idea=l=>(l.twist?twists[l.source]:littleIdeas[l.source||l.id])[lang()];
function reflect(l){
 if(l.twist)return tr('What did you change this time?','ماذا غيّرت هذه المرّة؟');
 const questions={
 chick:['What makes your chick special?','ما الذي يميّز كتكوتك؟'],
 fish:['Where will your fish fly?','إلى أين ستطير سمكتك؟'],
 house:['What’s inside your little house?','ماذا يوجد داخل بيتك الصغير؟'],
 cat:['What can your cat hear?','ماذا تسمع قطتك؟'],
 rocket:['Where is your rocket going?','إلى أين يتّجه صاروخك؟'],
 castle:['Who lives in your castle?','من يسكن في قلعتك؟']
 };
 return (questions[l.source||l.id]||[['Which bit do you like best?','أي جزء أعجبك أكثر؟'],['What would you name your picture?','ماذا تسمّي رسمتك؟'],['What would you add next?','ماذا ستضيف إلى رسمتك؟']][ideaOrder.indexOf(l.source||l.id)%3])[lang()];
}
function nextIdea(base,twist){
 let i=1,id;
 do{id='idea-'+base+'-'+(twist?'again':'new')+'-'+i++}while(pg(get(id)).finished);
 return id;
}
function openIdea(id){
 modal.close();pendingMode=2;
 if(current&&mode===2){
  try{history.replaceState({...history.state,idea:true},'',location.href.split('#')[0]+'#'+id)}catch{}
  return start(get(id));
 }
 if(!gallery)libraryHash();
 return go(id);
}
function drawAnother(){
 if(!current||mode!==2||!modal.open)return;
 const base=current.source||current.id;
 if(!current.twist&&twists[base]&&!pg(get('idea-'+base+'-again-1')).finished)
  return openIdea(nextIdea(base,true));
 return challenge(true);
}
const reason=l=>insight(l)[1+lang()];
const words={"chick": [["Draw one big egg.", "ارسم بيضة كبيرة."], ["Add two little loops on top.", "أضف ريشتين فوق الرأس."], ["Draw two eyes like little hills.", "ارسم عينين مثل تلّتين."], ["A tiny triangle makes the beak.", "ارسم مثلثًا صغيرًا للمنقار."], ["Add two wings. Wave hello!", "ارسم جناحين. لوّح بواحد منهما!"], ["Give each foot three toes.", "ارسم قدمين بثلاثة أصابع لكل قدم."]], "flower": [["Start with a big circle.", "ابدأ بدائرة كبيرة."], ["Add four round petals.", "ارسم أربع بتلات مستديرة."], ["Fill the gaps with four more.", "املأ الفراغات بأربع بتلات أخرى."], ["Draw two lines for the stem.", "ارسم خطّين للساق."], ["Add a leaf on each side.", "أضف ورقة على كل جانب."], ["Give your flower a happy face.", "ارسم وجهًا سعيدًا للزهرة."]], "flag": [["Draw a tall pole.", "ارسم سارية طويلة."], ["Put a little circle on top.", "ضع دائرة صغيرة فوقها."], ["Draw a wide rectangle for the flag.", "ارسم مستطيلًا عريضًا للعلم."], ["Make two points like teeth.", "ارسم سنّين مدبّبتين."], ["Add three more. Count all five!", "أضف ثلاثًا أخرى. عُدّ الخمس!"]], "cat": [["Draw a wide circle for the head.", "ارسم دائرة عريضة للرأس."], ["Add two triangle ears.", "أضف أذنين مثلثتين."], ["Make two happy eyes.", "ارسم عينين ضاحكتين."], ["Add a tiny nose and a smile.", "أضف أنفًا صغيرًا وابتسامة."], ["Curve down to make the body.", "انزل بخط منحنٍ لترسم الجسم."], ["Add two little paws.", "أضف كفّين صغيرين."], ["Curl the tail like a hook.", "اثنِ الذيل مثل الخطّاف."]], "snail": [["Draw a big round shell.", "ارسم صدفة كبيرة مستديرة."], ["Curl out from the middle.", "ارسم لولبًا من الوسط إلى الخارج."], ["Draw a tall arch for the head.", "ارسم قوسًا عاليًا للرأس."], ["Slide a curve under the shell.", "مدّ منحنى تحت الصدفة."], ["Add two feelers with round tips.", "أضف قرنين بطرفين مستديرين."], ["Two dots and a smile make a face.", "نقطتان وابتسامة تصنع وجهًا."]], "whale": [["Draw a big arch for the back.", "ارسم قوسًا كبيرًا للظهر."], ["Swing a curve under the belly.", "ارسم منحنى للبطن."], ["Add a tail at the thin end.", "أضف ذيلًا عند الطرف الرفيع."], ["Give the whale a long smile.", "ارسم للحوت ابتسامة طويلة."], ["Add a little flipper.", "أضف زعنفة صغيرة."], ["Draw a bright eye and a brow.", "ارسم عينًا لامعة وحاجبًا."], ["Splash! Add two water drops.", "أضف قطرتين من الماء!"]]};
let openSearch=false,copyShelf=false;
const canRead=()=>!!(window.speechSynthesis&&window.SpeechSynthesisUtterance);
function hush(){if(canRead())window.speechSynthesis.cancel()}
function listen(text){
 if(!canRead()||!text)return;
 hush();
 const line=new window.SpeechSynthesisUtterance(text);
 line.lang=tr('en-GB','ar-SA');line.rate=.83;
 window.speechSynthesis.speak(line);
}
const speaker=()=>canRead()?btn('hear',tr('Read aloud','اقرأ لي'),'sound','listen',true):'';
function kidLine(l,index){
 if(mode===1)return tr('Draw what you see.','ارسم ما تراه.');
 if(mode===2)return idea(l);
 if(index>l.steps.length)return tr('Add colour, or tap Done.','لوّن رسمتك أو اضغط «تم».');
 return shortPrompts[l.id]?.[index]?.[lang()]||words[l.id]?.[index-1]?.[lang()]||l.steps[index-1][lang()];
}
function playHub(){
 const cards=[
 ['basics',tr('Play with shapes','العب بالأشكال'),diagram(3,50)],
 ['copies',tr('Copy a picture','قلّد رسمة'),thumb(get('fish'))],
 ['challenge',tr('Draw your own','ارسم من خيالك'),icon('spark')]
 ];
 popup(tr('Play','العب'),'<div class="play-tiles">'+cards.map(([action,name,image])=>'<button data-do="'+action+'">'+image+'<b>'+name+'</b></button>').join('')+'</div>','wide');
}
function miniLab(i){
 labIndex=i;const a=basics[i];
 popup(a[lang()],'<div id="experiment">'+diagram(i,35)+'</div><label class="slider">'+tr('Slide to change it','حرّك المؤشّر')+'<input dir="ltr" aria-label="'+a[2+lang()]+'" type="range" id="adjust" min="0" max="100" value="35"></label><p class="tip">'+a[4+lang()]+'</p><div class="dialog-actions">'+speaker()+btn('open:'+a[6],tr('Draw','ارسم')+' · '+title(get(a[6])),'pencil','primary')+'</div>');
}
document.addEventListener('input',e=>{
 if(e.target.id==='adjust')$('#experiment').innerHTML=diagram(labIndex,+e.target.value);
});
function skillPage(){
 const cards=basics.map((a,i)=>{
  const group=lessons.filter(l=>insight(l)[0]===i);
  const count=group.filter(l=>pg(l).finished).length;
  return '<button class="skill-card" data-do="experiment:'+i+'">'+diagram(i,26+i*6)+'<b>'+a[lang()]+'</b><progress aria-label="'+tr('Drawings tried','رسومات جرّبتها')+'" max="'+group.length+'" value="'+count+'"></progress></button>'
 }).join('');
 popup(tr('Pick a game','اختر لعبة'),'<div class="skill-grid">'+cards+'</div>','wide');
}
let challengeId=-1;
const ideaOrder=[...new Set(['chick','fish','house',...priority])];
function challenge(afterDone=false){
 const changing=current&&mode===2;
 if(changing&&strokes.length&&!afterDone)return;
 const startAt=changing?ideaOrder.indexOf(current.source||current.id):challengeId;
 let offset=0;
 do{challengeId=(startAt+1+(offset++))%ideaOrder.length}
 while(offset<ideaOrder.length&&pg(get(ideaOrder[challengeId])).tried?.[2]);
 const id=ideaOrder[challengeId];
 return openIdea(pg(get(id)).tried?.[2]?nextIdea(id,false):id);
}
function pencilBox(){
 const names=tr(['Ink','Blue','Red','Gold','Green','Purple'],['حبر','أزرق','أحمر','ذهبي','أخضر','بنفسجي']);
 const sizes=tr(['Fine','Medium','Thick'],['رفيع','متوسط','عريض']);
 popup(tr('My pencils','أقلامي'),'<div class="paintbox">'+palette.map((col,i)=>'<button data-do="colour:'+i+'" class="swatch" aria-label="'+names[i]+'" aria-pressed="'+(!erase&&i===colour)+'" style="--swatch:'+col+'"><span></span></button>').join('')+'</div>'+
 '<div class="weights">'+[2.5,5,10].map((v,i)=>btn('width:'+v,sizes[i],'','weight',false,'aria-pressed="'+(width===v)+'" style="--sample:'+(v*1.8)+'px"')).join('')+'</div>'+
 '<div class="extras">'+btn('pen',tr('Pencil only','القلم فقط'),'pencil','',false,'aria-pressed="'+!!state.penOnly+'"')+
 btn('wipe',tr('Clear drawing','مسح الرسمة'),'clear','',false,strokes.length?'':'disabled')+'</div>');
}
function header(){
 return '<header class="mainbar"><div class="brand" dir="ltr">'+logo+'<span>Doodle <b>Steps</b></span></div><nav>'+
 btn('home',tr('Draw','ارسم'),'pencil',!gallery&&!copyShelf?'selected':'')+
 btn('playhub',tr('Play','العب'),'spark',copyShelf?'selected':'')+
 btn('gallery',tr('My pictures','رسوماتي'),'album',gallery?'selected':'')+'</nav>'+languageButton()+'</header>';
}

function languageButton(){return btn('language',tr('عربي','English'),'globe','language',false,'lang="'+tr('ar','en')+'"')}
const stepsDone=l=>pg(l).tried?!!pg(l).tried[0]:!!pg(l).finished;
function resumeCard(){
 const l=get(state.last);
 if(!l||stepsDone(l)||!pg(l).step||copyShelf||openSearch||recentOnly||filter||topic!=='all'||likedOnly||query)return '';
 return '<button class="resume" data-do="open:'+l.id+'">'+thumb(l)+'<span>'+tr('Keep drawing','تابع الرسم')+'<b>'+title(l)+'</b></span>'+icon('next')+'</button>';
}
function statusFor(l){
 const s=pg(l);
 return (stepsDone(l)||s.finished&&!s.step)?`<span class="complete">${icon('check')}${tr('Done','مكتمل')}</span>`:s.step?`<span class="partial">${tr('Step ','خطوة ')}${s.step}/${l.steps.length}</span>`:isNew(l)?'<span class="fresh">'+tr('New','جديد')+'</span>':'';
}
function card(l,i,album){
 const s=album?version(l,pg(l).latest||0):pg(l);
 return `<button class="lesson-card" data-do="${album?'art':copyShelf?'copy':'open'}:${l.id}">
 <div class="picture ${tones[i%6]}" data-thumb="${l.id}">${album&&pg(l).latest===2?icon("spark"):thumb(l)}${album||copyShelf?'':statusFor(l)}</div>
 <strong>${title(l)}</strong>
 <small>${album?(wantsPhoto(s)?tr('On paper','على الورق'):s.savedInk?tr('My drawing','رسمتي'):tr('Lesson complete','اكتمل الدرس')):levelLabel(l.level)+'<i></i>'+stepsLabel(l.steps.length)}</small>
 </button>`;
}
function tile(l,i){
 const label=tr('Favourite','مفضّلة')+' · '+title(l);
 if(copyShelf)return card(l,rank(l),false);return '<div class="tile">'+card(l,rank(l),false)+btn('heart:'+l.id,label,'heart','love',true,'aria-pressed="'+liked(l)+'"')+'</div>';
}
function collectionMenu(){
 popup(tr('Choose a topic','اختر موضوعًا'),'<div class="topic-grid">'+topics.map((t,i)=>{
  const done=t.ids.filter(id=>pg(get(id)).finished).length;
  return '<button data-do="topic:'+t.id+'" aria-pressed="'+(topic===t.id)+'"><span class="picture '+tones[i%6]+'">'+thumb(get(t.cover))+'</span><b>'+tr(t.en,t.ar)+'</b><small>'+tr(done+' of '+t.ids.length+' done','أنجزت '+done+' من '+t.ids.length)+'</small></button>'
 }).join('')+'</div>','wide');
}
function controls(){
 const t=chosen(),hint=tr('Search drawings','ابحث عن رسمة');
 return '<div class="library-tools"><label class="find">'+icon('search')+'<input type="search" id="find" dir="auto" autocomplete="off" aria-label="'+hint+'" placeholder="'+hint+'" value="'+escape(query)+'"></label>'+
 btn('topics',tr(t.en,t.ar),'grid','subject',false,'aria-haspopup="dialog"')+
 btn('likes',tr('Favourites','المفضّلة'),'heart','likes',false,'aria-pressed="'+likedOnly+'"')+
 '<label class="sorting">'+icon('sort')+'<select aria-label="'+tr('Sort drawings','ترتيب الرسومات')+'" id="sort">'+sorts.map(([v,en,ar])=>'<option value="'+v+'" '+(order===v?'selected':'')+'>'+tr(en,ar)+'</option>').join('')+'</select></label></div>';
}
function levelChoices(){
 const pill=(i,text,active)=>btn('filter:'+i,text,'','filter l'+i,false,'aria-pressed="'+active+'"');
 return '<div class="filters" role="group" aria-label="'+tr('Difficulty','المستوى')+'">'+
  pill(0,tr('All','الكل'),!recentOnly&&!filter)+pill('new',tr('New','الجديد'),recentOnly)+
  [1,2,3,4,5].map(i=>'<button class="filter l'+i+'" data-do="filter:'+i+'" aria-label="'+levelLabel(i)+'" aria-pressed="'+(filter===i)+'"><span class="prefix">'+tr('Level','المستوى')+'</span> '+i+'</button>').join('')+'</div>';
}
const resultCount=n=>tr(n+(n===1?' drawing':' drawings'),n===1?'رسمة واحدة':n===2?'رسمتان':n+(n>=3&&n<=10?' رسومات':' رسمة'));
function results(list){
 if(!list.length){
  const first=likedOnly&&!lessons.some(liked);
  return '<div class="empty">'+thumb(get(first?'cat':'owl'))+'<h2>'+tr(first?'No favourites yet':'No drawings found',first?'لم تضف مفضّلات بعد':'لم نجد رسومات')+'</h2><p>'+tr(first?'Tap the heart on a drawing to save it here.':'Try another word or clear the filters.',first?'اضغط على القلب بجانب الرسمة لحفظها هنا.':'جرّب كلمة أخرى أو أزل عوامل التصفية.')+'</p>'+btn('reset',tr('Show all drawings','عرض كل الرسومات'),'','primary')+'</div>';
 }
 const grid=items=>'<div class="cards">'+items.map(tile).join('')+'</div>';
 const section=(i,items)=>'<section class="tier l'+i+'"><h3>'+levelLabel(i)+'<span>'+skill(i)+'</span></h3>'+grid(items)+'</section>';
 if(filter)return section(filter,list);
 if(order!=='easy'&&order!=='hard')return grid(list);
 return [...new Set(list.map(l=>l.level))].map(i=>section(i,list.filter(l=>l.level===i))).join('');
}
function updateResults(){
 const list=filteredLessons();
 $('#total').textContent=resultCount(list.length);
 $('#results').innerHTML=results(list);
 $('#reset').hidden=!(query||recentOnly||filter||likedOnly||topic!=='all'||order!=='easy');
}
function clearLibrary(){recentOnly=false;filter=0;query='';likedOnly=false;topic='all';order='easy'}
function libraryHash(){
 const tag=recentOnly?'new':filter?'level-'+filter:topic==='bh'?'bahrain':topic==='cats'?'level-6':'';
 try{history.replaceState({...history.state,library:{filter,topic,query,order,likedOnly,recentOnly,openSearch}},'',location.href.split('#')[0]+(tag?'#'+tag:''))}catch{/* Local previews may restrict history changes. */}
}
function rebuild(focus){
 libraryHash();home();
 if(focus)$('[data-do="'+focus+'"]')?.focus({preventScroll:true});
}
document.addEventListener('input',e=>{
 if(e.target.id!=='find')return;
 query=e.target.value;updateResults();
});
document.addEventListener('change',e=>{
 if(e.target.id==='sort'){order=e.target.value;updateResults();libraryHash()}
});
function home(){
 current=null;ready=false;previewing=false;seq++;document.body.classList.remove('in-lesson');
 const list=gallery?Object.keys(state.progress).map(get).filter(l=>l&&pg(l).finished).sort((a,b)=>pg(b).finished-pg(a).finished):filteredLessons();
 const progress=tr(list.length+' saved','المحفوظة '+list.length);
 const library=()=>resumeCard()+'<div class="shelf-head"><h2>'+tr(copyShelf?'Pick a picture to copy':'Pick a picture',copyShelf?'اختر رسمة لتقلّدها':'اختر رسمة')+'</h2>'+btn('findmore',tr('Search and filters','بحث وتصفية'),openSearch?'x':'search','neutral',true,'aria-expanded="'+openSearch+'"')+'</div>'+
 levelChoices()+'<div id="searchtray" '+(openSearch?'':'hidden')+'>'+controls()+'<div class="summary"><span id="total" role="status">'+resultCount(list.length)+'</span><button id="reset" data-do="reset" '+(!(query||recentOnly||filter||likedOnly||topic!=='all'||order!=='easy')?'hidden':'')+'>'+tr('Reset','مسح')+'</button></div></div>'+
 '<div id="results">'+results(list)+'</div>';
 const album=()=>'<div class="shelf-head"><h2>'+tr('My gallery','معرضي')+'</h2><span>'+progress+'</span></div>'+ (list.length?'<div class="cards">'+list.map((l,i)=>card(l,i,true)).join('')+'</div>':`<div class="empty">${thumb(get('cat'))}<h2>${tr('Your first drawing goes here','هنا مكان رسمتك الأولى')}</h2><p>${tr('Finish a lesson to keep your tracing or add a photo of your paper drawing.','أكمل درساً لحفظ رسمتك أو أضف صورة لما رسمته على الورق.')}</p>${btn('home',tr('Choose a lesson','اختر درساً'),'grid','primary')}</div>`);
 root.innerHTML='<div class="wrap">'+header()+'<main>'+(gallery?album():library())+'</main></div>';
 document.title=gallery?tr('My gallery','معرضي')+' · Doodle Steps':'Doodle Steps';
 if(gallery)for(const l of list)fillArtwork(l,root.querySelector('[data-thumb="'+l.id+'"]'),pg(l).latest||0);
}
function setLanguage(){document.documentElement.dir=state.ar?'rtl':'ltr';document.documentElement.lang=tr('en','ar')}
function go(id){
 const hash=id?'#'+id:'';
 if(location.hash===hash){route();return}
 history.pushState({inside:true,idea:pendingMode===2,copy:pendingMode===1},'',location.href.split('#')[0]+hash);route();
}
function exitLesson(){
 if(history.state?.inside)history.back();else go(prevTab==='gallery'?'gallery':'');
}
function route(){
 hush();
 if(modal.open)modal.close();finishStroke();
 const id=location.hash.slice(1);
 const l=get(id);
 if(l){
  if(l.source||history.state?.idea)pendingMode=2;else if(history.state?.copy)pendingMode=1;
  if(!current){scrollAt=window.scrollY;prevTab=gallery?'gallery':'lessons';filterBefore=filter}
  window.scrollTo(0,0);start(l);return;
 }
 const returning=!!current;
 if(returning)filter=filterBefore;
 gallery=id==='gallery';
 if(!gallery&&!returning){
  clearLibrary();
  const saved=history.state?.library;
  if(saved)({query,topic,order,likedOnly,filter,recentOnly=false,openSearch=false}=saved);
  else if(id==='new')recentOnly=true;
  else if(id==='bahrain')topic='bh';
  else if(id==='level-6')topic='cats';
  else if(/^level-[1-5]$/.test(id))filter=+id.slice(-1);
  if(query||topic!=='all'||likedOnly||order!=='easy')openSearch=true;
 }
 home();window.scrollTo(0,returning?scrollAt:0);
}
window.addEventListener('popstate',route);
if('scrollRestoration' in history)history.scrollRestoration='manual';

function updateIdeaChoice(){
 const choice=$('.own-idea');
 if(choice)choice.hidden=!!strokes.length||!ready;
}
function saveDraft(){
 updateIdeaChoice();
 if(!current||!ready)return;
 draft=write('ink:'+pageKey(current),strokes.slice());
}
function markProgress(){
 if(!current||mode||previewing)return;
 const p=state.progress[current.id]||={};
 p.begun=true;p.colouring=n>current.steps.length;
 p.step=Math.min(n,current.steps.length);state.last=current.id;persist();
}
let pendingMode=0,previewing=false,inkReady;
async function start(l){
 mode=pendingMode;pendingMode=0;
 const generation=++seq;
 previewing=mode===0;
 current=l;ready=false;trace=true;hidden=false;erase=false;colour=0;width=5;
 n=Math.min(pg(l).step||1,l.steps.length);
 if(stepsDone(l))n=1;
 else if(previewing&&pg(l).colouring)n=l.steps.length+1;
 strokes=[];redo=[];undoOps=[];renderLesson();
 inkReady=read('ink:'+pageKey(l));
 const data=await inkReady;if(generation!==seq)return;
 strokes=Array.isArray(data)?data:[];ready=true;
 if(previewing){
  // An older version recorded step one just for looking at a picture.
  if(strokes.length&&n===1&&!pg(l).begun&&!stepsDone(l)&&!$('[data-do=begin]').disabled)previewDirections();
 }else tools();
}
function previewDirections(){
 const l=current,count=l.steps.length;
 const resume=!stepsDone(l)&&(pg(l).begun||n>1||strokes.length>0);
 const line=!resume?tr('Draw on paper or on the screen.','ارسم على الورق أو على الشاشة.'):
  n>count?tr('Ready to colour?','هل أنت مستعدّ للتلوين؟'):
  tr('Pick up at step '+n+'.','تابع من الخطوة '+n+'.');
 const label=resume?tr('Continue','تابع الرسم'):tr('Start drawing','ابدأ الرسم');
 const section=$('.directions');
 section.classList.add('guided');
 section.innerHTML='<div class="step-head"><span class="preview-level">'+levelLabel(l.level)+'</span><span class="preview-count">'+stepsLabel(count)+'</span>'+speaker()+'</div>'+
  '<div class="say"><p>'+line+'</p></div><div class="navrow">'+btn('begin',label,resume?'next':'pencil','primary')+'</div>';
}
function previewLesson(){
 const art=$('.art');
 art.setAttribute('class','art finished');
 art.innerHTML=finalDrawing(current);
 previewDirections();
}
async function beginLesson(){
 if(!current||!previewing)return;
 const art=$('.art'),generation=seq;
 const button=$('[data-do=begin]');
 if(button.disabled)return;
 // A fast Start tap must wait for the same artwork as start(), even with reduced motion.
 button.disabled=true;
 if(!ready){
  button.setAttribute('aria-busy','true');
  await inkReady;
  if(generation!==seq||!previewing||art!==$('.art'))return;
 }
 const reveal=()=>{
  if(generation!==seq||!previewing||art!==$('.art'))return;
  previewing=false;
  $('.studio').classList.remove('previewing');
  hidden=n>current.steps.length&&strokes.length>0;
  markProgress();tools();updateStep();
  $('.directions').querySelector('.primary')?.focus({preventScroll:true});
 };
 if(!art.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return reveal();
 art.animate([{opacity:1},{opacity:0}],{duration:180,easing:'ease-out'}).finished.then(reveal,reveal);
}
function stepArt(l,k){
 if(l.draw)return l.draw(k);
 const outline=s=>l.notes?s[2].replace(/fill="url\(#[^"]+\)"/g,'fill="white"'):s[2];
 const hideGuides=k===l.steps.length||l.steps.slice(0,k).some(s=>/\b(erase|remove)\b/i.test(s[0]));
 return l.steps.slice(0,k).map((s,i)=>`<g class="${i===k-1?'active':hideGuides?'old clean':'old'}">${outline(s)}</g>`).join('');
}
function renderLesson(animation=true){
 const l=current;document.body.classList.add('in-lesson');
 document.title=title(l)+' · Doodle Steps';
 root.innerHTML=`<div class="studio${previewing?' previewing':''}">
 <header class="top">${btn('exit',tr('Lessons','الدروس'),'grid','neutral',false,'aria-label="'+tr('Back to pictures','العودة إلى الرسومات')+'"')}<h1>${mode===2?tr('Draw it your way','ارسم بطريقتك'):title(l)}</h1>${mode===2?'':`<button class="sample" data-do="target" aria-label="${tr('View picture','شاهد الرسمة')}">${thumb(l)}</button>`}</header>
 <main class="workspace">
 <section class="paper">
 <div class="worktools"></div>
 <div class="boardwrap">${artTag('<g class="art"></g><g class="ink" stroke="none"></g>','board',title(l))}</div>
 <div class="spoken-step" aria-live="polite" aria-atomic="true"></div>
 </section>
 <aside class="directions"></aside>
 </main></div>`;
 const board=$('.board');
 board.addEventListener('pointerdown',beginStroke,{passive:false});
 board.addEventListener('pointermove',continueStroke,{passive:false});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])board.addEventListener(ev,finishStroke);
 if(previewing)return previewLesson();
 updateStep(animation);tools();
}
function updateStep(animate=true){
 const l=current,count=l.steps.length,end=mode!==0||n>count;
 const line=kidLine(l,n);
 const own=mode===2?'<div class="own-idea"><b>'+tr('Your idea','فكرتك')+'</b>'+btn('challenge',tr('Another idea','فكرة أخرى'),'shuffle','neutral')+'</div>':'';
 const see=mode===1?'<div class="copy-example">'+thumb(l)+'</div>':'';
 const label=end?tr('Colour','التلوين'):tr('Step '+n+' of '+count,'الخطوة '+n+' من '+count);
 const segments=Array.from({length:count},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('');
 const progress=mode?'':'<div class="step-head"><button class="step-index" data-do="steps" aria-haspopup="dialog" aria-label="'+label+' · '+tr('Choose a step','اختر خطوة')+'">'+icon('grid')+label+'</button>'+
  '<div class="stepdots" aria-hidden="true">'+segments+'</div>'+speaker()+'</div>';
 const before=document.activeElement?.dataset?.do;
 const section=$('.directions');
 section.classList.toggle('guided',!mode);
 section.innerHTML=see+own+progress+'<div class="say">'+(mode?speaker():'')+'<p>'+line+(mode===2?'<small> '+tr('You choose how it looks!','أنت تختار كيف تبدو رسمتك!')+'</small>':'')+'</p></div>'+
 '<div class="navrow">'+(!mode?btn('prev',tr('Previous step','الخطوة السابقة'),'back','neutral',true,n<=1?'disabled':''):'')+
 (end?btn('photo',tr('Add photo','إضافة صورة'),'photo','neutral',true):btn('again',tr('Replay step','أعد الخطوة'),'repeat','neutral',true))+
 btn(end?'done':'next',end?tr('Done','تم'):tr('Next','التالي'),end?'check':'next','primary')+'</div>';
 $('.spoken-step').textContent=(mode?'':label+'. ')+line;
 if(['next','prev','steps','again','done'].includes(before)){
  const b=section.querySelector('[data-do="'+before+'"]');
  (b&&!b.disabled?b:section.querySelector('.primary'))?.focus({preventScroll:true});
 }
 const art=$('.art');art.setAttribute('class','art '+(end?'finished':l.draw?'kitten':'lines'));
 art.innerHTML=mode?'':end?finalDrawing(l):stepArt(l,n);
 updateIdeaChoice();setGuide();
 if(animate&&!end)play();
}
function chooseStep(){
 const l=current;
 const tile=(k,picture,label)=>'<button class="jump" data-do="jump:'+k+'" aria-pressed="'+(n===k)+'">'+picture+'<span>'+label+'</span></button>';
 popup(tr('Choose a step','اختر خطوة'),'<div class="chooser">'+
  l.steps.map((s,i)=>tile(i+1,artTag(stepArt(l,i+1),l.draw?'kitten':'lines'),tr('Step ','الخطوة ')+(i+1))).join('')+
  tile(l.steps.length+1,thumb(l),tr('Colour','التلوين'))+'</div>','wide step-picker');
 modal.querySelector('[aria-pressed="true"]')?.scrollIntoView?.({block:'nearest'});
}
const DRAWING_RATE=0.5;
function play(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const board=$('.art');
 const elems=Array.from(board.querySelectorAll('.active :is(path,circle,rect,ellipse,line,polyline,polygon),.ks-new,.kitten path[stroke-dasharray="8 7"]')).filter(p=>getComputedStyle(p).display!=='none');
 const parts=elems.map(p=>{let len=0;try{len=p.getTotalLength()}catch{}return {p,len,duration:Math.min(1300,Math.max(190,len*2.85))}});
 const segments=[];let offset=0;const factor=Math.min(1,4600/(parts.reduce((a,s)=>a+s.duration,0)||1));
 for(const {p,len,duration} of parts){
  if(!p.animate)continue;
  const time=duration*factor/DRAWING_RATE;
  
  const fade=!len||p.classList.contains('guide')||p.hasAttribute('stroke-dasharray')||getComputedStyle(p).stroke==='none';
  const before={strokeDashoffset:String(len),strokeDasharray:String(len+1),fillOpacity:p.classList.contains('mask')?1:0,opacity:0};
  const after={strokeDashoffset:'0',strokeDasharray:String(len+1),fillOpacity:1,opacity:1};
  const anim=p.animate(fade?[{opacity:.04},{opacity:1}]:[before,{...before,opacity:1,offset:.01},after],{duration:time,delay:offset,fill:'backwards',easing:'ease-in-out'});
  if(!fade&&len>20&&time>=220&&anim?.effect?.getComputedTiming&&p.getPointAtLength)segments.push({anim,p,len});
  offset+=time;
 }
 followLine(board,segments);
}
// A yellow tip travels with the line. Use the same timing and local coordinates as the SVG stroke.
function followLine(board,segments){
 if(!segments.length)return;
 const dot=document.createElementNS(ns,'circle');
 dot.setAttribute('r','5.5');dot.setAttribute('class','tip-dot');
 dot.setAttribute('aria-hidden','true');
 board.append(dot);
 let i=0;
 function tick(){
  if(!dot.isConnected)return;
  while(i<segments.length&&segments[i].anim.playState==='finished')i++;
  if(i===segments.length){dot.remove();return}
  const {anim,p,len}=segments[i];
  const progress=anim.effect.getComputedTiming().progress;
  if(progress==null||progress<=0||progress>=1){dot.style.visibility='hidden'}
  else{
   const a=p.getCTM(),b=board.getCTM();
   if(!a||!b){dot.remove();return}
   const point=p.getPointAtLength(progress*len).matrixTransform(b.inverse().multiply(a));
   dot.setAttribute('cx',point.x);dot.setAttribute('cy',point.y);
   dot.style.visibility='visible';
  }
  requestAnimationFrame(tick);
 }
 dot.style.visibility='hidden';
 requestAnimationFrame(tick);
}
function setGuide(){
 if(mode)return;
 $('.art').classList.toggle('hidden-guide',hidden);
 const b=$('.worktools [data-do="hide"]');
 if(!b)return;
 const label=hidden?tr('Show guide','أظهر الدليل'):tr('Hide guide','أخفِ الدليل');
 b.innerHTML=icon(hidden?'off':'eye');b.title=label;
 b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',String(hidden));
}
function undoStatus(){
 const u=$('[data-do=undo]'),r=$('[data-do=redo]');
 if(u)u.disabled=!strokes.length&&!undoOps.length;
 if(r)r.disabled=!redo.length;
}
function tools(){
 updateIdeaChoice();
 const prev=document.activeElement?.dataset?.do;
 const bar=$('.worktools');
 bar.innerHTML='<button class="pencils" data-do="pencils" style="color:'+palette[colour]+'" aria-label="'+tr('My pencils','أقلامي')+'" aria-haspopup="dialog">'+icon('pencil')+'<i></i></button>'+
 btn('eraser',tr('Eraser','ممحاة'),'eraser','',true,'aria-pressed="'+erase+'"')+
 '<div class="spacer"></div>'+(mode?'':btn('hide',tr('Hide guide','أخفِ الدليل'),'eye','',true))+
 btn('undo',tr('Undo','تراجع'),'undo','',true)+btn('redo',tr('Redo','إعادة'),'redo','',true);
 if(['pencils','hide','eraser','undo','redo'].includes(prev)){
  const el=bar.querySelector('[data-do="'+prev+'"]');el?.focus({preventScroll:true});
 }
 $('.board').classList.toggle('tracing',trace);
 $('.board').classList.toggle('rubbing',erase);
 $('.ink').innerHTML=inkHTML(strokes);
 setGuide();undoStatus();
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
 if(!current||previewing||!trace||!ready||e.button!==0||pointer!==null)return;
 if(state.penOnly&&e.pointerType==='touch'){toast(tr('Pencil only is on. Tap the pencil to change it.','الرسم بالقلم فقط. اضغط على القلم لتغيير ذلك.'));return}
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
 undoStatus();
}
function changeStep(k){
 if(mode||previewing)return;
 finishStroke();
 n=Math.max(1,Math.min(current.steps.length+1,k));
 hidden=n>current.steps.length&&strokes.length>0;
 markProgress();updateStep();
}
async function finishLesson(){
 if(!current||previewing||!ready)return;
 finishStroke();const p=record(current,mode),m=mode,generation=seq;
 const lesson=current;const hasInk=strokes.length>0;
 if(m===2&&!hasInk&&!p.savedInk&&!p.savedPhoto)return showArt(lesson,true,m);
 if(hasInk){write('final:'+pageKey(lesson,m),strokes.slice());p.savedInk=true}
 credit(lesson,m);p.primary=!hasInk&&p.savedPhoto?'photo':'ink';
 persist();if(generation===seq&&current===lesson)showArt(lesson,true,m);
}
function wantsPhoto(p){return !!p.savedPhoto&&(!p.savedInk||p.primary!=='ink')}
function popup(heading,inner,cls=''){
 modal.className=cls;
 modal.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${heading}</h2>${btn('close',tr('Close','إغلاق'),'x','neutral',true)}</div>${inner}`;
 modal.setAttribute('aria-labelledby','dialog-title');
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
async function fillArtwork(l,host,m=viewMode){
 const p=version(l,m);
 if(!p.savedPhoto&&!p.savedInk)return;
 const data=await read((wantsPhoto(p)?'photo:':'final:')+pageKey(l,m));
 if(!host?.isConnected)return;
 if(!data){
  const label=host.parentElement.querySelector('small, .caption');
  if(label)label.textContent=m===2?tr('Drawing unavailable','الرسم غير متاح'):tr('Example · drawing unavailable','الرسم غير متاح · مثال');
  return;
 }
 if(typeof data==='string'&&data.startsWith('data:image/')){
  const photo=new Image();photo.alt=title(l);photo.src=data;host.replaceChildren(photo);
 }else if(Array.isArray(data))host.innerHTML=artTag(inkHTML(data),'personal');
}
function showArt(l,done=false,m=pg(l).latest||0){
 viewMode=m;modal.setAttribute("data-lesson",l.id);
 const p=version(l,m);
 const preview=m===2?(p.savedInk||p.savedPhoto?'':icon('spark')):thumb(l);
 if(done&&m===2){
  const saved=p.savedInk||p.savedPhoto;
  const question=saved?reflect(l):tr('Drew on paper? Take a photo to keep it.','رسمت على الورق؟ صوّر رسمتك للاحتفاظ بها.');
  const add=btn('photo:'+l.id,tr('Add photo','أضف صورة'),'photo','neutral');
  const another=btn('another',tr('Draw another','ارسم مجددًا'),'pencil','primary');
  const galleryButton=btn('album',tr('My pictures','رسوماتي'),'album','neutral');
  popup(tr('Look what you made!','انظر إلى رسمتك!'),
   (saved?'<div class="art-preview">'+preview+'</div>':'<div class="art-preview paper-photo">'+add+'</div>')+
   '<div class="reflection">'+speaker()+'<p class="tip">'+question+'</p></div>'+
   '<div class="dialog-actions">'+another+galleryButton+'</div>','result celebrate');
  if(saved)fillArtwork(l,$('.art-preview'),2);
  return;
 }
 if(done){
  popup(tr('You did it!','أحسنت!'),'<div class="art-preview">'+preview+'</div><p class="caption">'+(p.savedPhoto||p.savedInk?tr('Saved in My pictures','حُفظت في رسوماتي'):m===2?tr('Drew on paper? Add a photo.','رسمت على الورق؟ أضف صورة.'):tr('Example picture','صورة المثال'))+'</p><div class="dialog-actions">'+btn('photo:'+l.id,tr('Add photo','إضافة صورة'),'photo','neutral',true)+btn('album',tr('My pictures','رسوماتي'),'album','primary')+'</div>','result');
  fillArtwork(l,$('.art-preview'));return;
 }
 const choices=[0,1,2].filter(i=>pg(l).tried?.[i]||version(l,i).savedInk||version(l,i).savedPhoto);
 const versions=choices.length>1?'<div class="map-tabs">'+choices.map(i=>btn('version:'+i,modeName(i),'','',false,'aria-pressed="'+(m===i)+'"')).join('')+'</div>':'';
 popup(done?tr('Beautiful work!','أحسنت!'):title(l),
 `${versions}<div class="art-preview">${preview}</div>
 <p class="caption">${wantsPhoto(p)?tr('Your paper drawing','رسمتك على الورق'):p.savedInk?tr('Your drawing','رسمتك'):m===2?idea(l):tr('Lesson completed · Example shown','الدرس مكتمل · هذه الرسمة النموذجية')}</p>
 <div class="dialog-actions">${btn('photo:'+l.id,p.savedPhoto?tr('Change photo','تغيير الصورة'):tr('Add photo','إضافة صورة'),'photo','neutral')}
 ${p.savedPhoto&&p.savedInk?btn('swap:'+l.id,wantsPhoto(p)?tr('Show drawing','عرض الرسم'):tr('Show photo','عرض الصورة'),'eye','neutral'):''}
 ${p.savedPhoto||p.savedInk?btn('download:'+l.id,tr('Save copy','حفظ نسخة'),'save','neutral'):''}
 ${done?btn('album',tr('My gallery','معرضي'),'album','primary'):btn('revisit:'+l.id,m===2?tr('Draw again','ارسم مجددًا'):tr('Open lesson','افتح الدرس'),'pencil','primary')}</div>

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
 const m=modal.open&&modal.querySelector('.art-preview')?viewMode:mode;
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
   const p=record(l,m);
   write('photo:'+pageKey(l,m),data);
   if(fromLesson&&mode===m&&ready&&strokes.length){
    write('final:'+pageKey(l,m),strokes.slice());p.savedInk=true;
   }
   p.savedPhoto=true;p.primary='photo';credit(l,m);
   persist();
   if(!fromLesson)home();
   showArt(l,fromLesson,m);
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
 const p=version(l),key=pageKey(l,viewMode),a=document.createElement('a');a.download=key.replace(':','-')+(wantsPhoto(p)?'.jpg':'.png');
 if(wantsPhoto(p)){const src=await read('photo:'+key);if(!src)throw Error('Photo not found');a.href=src}
 else{
  const saved=await read('final:'+key);if(!saved)throw Error('Drawing not found');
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
 hush();
 if(k==='hear')return listen((modal.open?modal.querySelector('.tip'):$('.say')?.querySelector('p'))?.textContent);
 if(k==='findmore'){openSearch=!openSearch;if(!openSearch){query='';likedOnly=false;topic='all';order='easy'}rebuild('findmore');if(openSearch)$('#find').focus({preventScroll:true});return}
 if(k==='playhub')return playHub();
 if(k==='copies'){modal.close();copyShelf=true;clearLibrary();openSearch=false;if(!gallery&&!current)libraryHash();return go('')}
 if(k==='copy'){pendingMode=1;libraryHash();return go(id)}
 if(k==='basics')return skillPage();
 if(k==='another')return drawAnother();
 if(k==='challenge')return challenge();
 if(k==='experiment')return miniLab(+id);
 if(k==='pencils'){if(!erase)return pencilBox();erase=false;return tools()}
 if(k==='wipe')return popup(tr('Clear this drawing?','مسح هذه الرسمة؟'),'<div class="dialog-actions">'+btn('close',tr('Keep it','احتفظ بها'),'','primary')+btn('clear',tr('Clear','امسح'),'','danger')+'</div>');
 if(['pen','colour','clear','hide','redo','eraser','width'].includes(k))modal.close();
 if(k==='version')return showArt(current||get(modal.getAttribute("data-lesson")),!!current,+id);
 if(k==='close')return modal.close();
 if(k==='language'){state.ar=!state.ar;persist();setLanguage();return current?renderLesson(false):home()}
 if(k==='home'){copyShelf=false;openSearch=false;clearLibrary();if(!current&&!gallery){rebuild();window.scrollTo(0,0);return}return go('')}
 if(k==='reset'){clearLibrary();rebuild();if(openSearch)$('#find').focus({preventScroll:true});return}
 if(k==='topics')return collectionMenu();
 if(k==='topic'){topic=id;modal.close();rebuild('topics');return}
 if(k==='likes'){likedOnly=!likedOnly;rebuild('likes');return}
 if(k==='heart'){
  const hearts=state.hearts||={};
  if(hearts[id])delete hearts[id];else hearts[id]=true;
  persist();
  if(likedOnly){updateResults();$('[data-do="likes"]').focus({preventScroll:true})}
  else $('[data-do="heart:'+id+'"]').setAttribute('aria-pressed',String(liked(l)));
  return;
 }
 if(k==='gallery'||k==='album'){copyShelf=false;if(!current&&!gallery)libraryHash();modal.close();return go('gallery')}
 if(k==='exit')return exitLesson();
 if(k==='filter'){recentOnly=id==='new';filter=recentOnly?0:+id;rebuild('filter:'+id);return}

 if(k==='art')return showArt(l);
 if(k==='open'||k==='revisit'){if(k==='revisit')pendingMode=viewMode;if(!gallery&&!current)libraryHash();modal.close();return go(l.id)}
 if(k==='begin')return beginLesson();
 if(previewing)return;
 if(k==='photo')return choosePhoto(l);
 if(k==='download')return download(l).catch(()=>toast(tr('Could not save this picture.','تعذّر حفظ الرسمة.')));
 if(k==='swap'){const p=version(l);p.primary=wantsPhoto(p)?'ink':'photo';persist();if(!current)home();showArt(l,!!current,viewMode);return}
 if(k==='forget')return popup(tr('Remove this photo?','إزالة هذه الصورة؟'),`<p>${tr('Your lesson will stay complete.','سيبقى الدرس مكتملاً.')}</p><div class="dialog-actions">${btn('close',tr('Cancel','إلغاء'),'','neutral')}${btn('remove:'+id,tr('Remove','إزالة'),'','danger')}</div>`);
 if(k==='remove'){version(l).savedPhoto=false;write('photo:'+pageKey(l,viewMode),null);persist();if(!current)home();showArt(l,!!current,viewMode);return}
 if(!current)return;
 if(k==='next'||k==='prev')return changeStep(n+(k==='next'?1:-1));
 if(k==='again'){hidden=false;return updateStep()}
 if(k==='done')return finishLesson();
 if(k==='target')return popup(title(l),'<div class="art-preview">'+thumb(l)+'</div><p class="tip">'+reason(l)+'</p><div class="dialog-actions">'+speaker()+btn('close',tr('Back to drawing','تابع الرسم'),'pencil','primary')+'</div>');
 if(k==='steps'&&!mode)return chooseStep();
 if(k==='jump'){modal.close();changeStep(+id);return}
 if(k==='trace'){trace=!trace;if(!trace)hidden=false}
 if(k==='hide'&&!mode){hidden=!hidden;return setGuide()}
 if(k==='colour'){colour=+id;erase=false}
 if(k==='width'&&[2.5,5,10].includes(+id)){width=+id;erase=false}
 if(k==='eraser'){erase=!erase;toast(erase?tr('Tap a line to erase it.','المس خطًا لمسحه.'):tr('Pencil','قلم'))}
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
 if(!mode&& (e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();changeStep(n+((e.key==='ArrowRight')!==state.ar?1:-1))}
});
window.addEventListener('pagehide',()=>finishStroke());
setLanguage();route();
if(location.protocol==='https:'&&'serviceWorker' in navigator&&document.querySelector('link[rel=manifest]'))navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>{});
})();

