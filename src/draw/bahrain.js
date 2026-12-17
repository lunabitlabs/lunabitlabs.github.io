// Al Fateh Grand Mosque, Manama. The portico faces us squarely.
// The courtyard recedes to (260, 322), well below the centre of the frame.
(()=>{
 const white='#fffcf0',cream='#ffedc7',warm='#ffd498',ochre='#ebb277',honey='#ffbc46',
       shadow='#c2876b',tan='#a16459',slate='#594357',blue='#31506a',teal='#217e87',ink='#352942';
 const fmt=v=>+v.toFixed(2);
 const attrs=(c,w,k)=>' fill="'+(c||'none')+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':c&&w?' class="mask"':'');
 const p=(d,c,w=3,k)=>'<path d="'+d+'"'+attrs(c,w,k)+'/>';
 const r=(x,y,w,h,c,s=3,k)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+attrs(c,s,k)+'/>';
 const e=(x,y,rx,ry,c,s=2.6,k)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+attrs(c,s,k)+'/>';
 const l=(d,s=2.5)=>p(d,null,s), guide=d=>p(d,null,2,'guide'), wash=(d,c)=>p(d,c,0);
 const tone=(d,c)=>p(d,c,0,'tone');
 const at=(x,y,b)=>'<g transform="translate('+x+' '+y+')">'+b+'</g>';
 const each=(xs,fn)=>xs.map(x=>at(x,0,fn(x))).join('');
 const towers=f=>each([123,397],f), caps=f=>each([169,351],f), bays=f=>each([114,163,357,406],f), lamps=f=>each([53,467],f);
 const arch=(x,t,w,b,c,sw=2.5)=>at(x,t,p('M-'+w+' '+(b-t)+'V'+w+'Q-'+w+' '+fmt(w*.38)+' 0 0Q'+w+' '+fmt(w*.38)+' '+w+' '+w+'V'+(b-t)+'Z',c,sw));
 const walkway=[-216,-108,0,108,216].map(a=>'M'+(260+a)+' 444L'+fmt(260+a*43/122)+' 365').join('');
 const fan=[-216,-108,0,108,216].map(a=>'M260 322L'+(260+a)+' 444').join('');
 const posts=[85,139,191,329,381,435].map(x=>'M'+x+' 269V349').join('');
 const smallDome=()=>p('M-21 245C-21 230 -12 225 0 218C12 225 21 230 21 245Z',cream,2.7)+wash('M-3 222Q15 232 6 244H20Q20 229 -3 222',ochre)+
    l('M0 218V209',2.3)+r(-24,244,48,11,warm,2.4);
 const lantern=()=>p('M-6 378L-3 360V269H3V360L6 378Z',teal,2.7)+r(-8,377,16,6,blue,2.6)+
   p('M0 218L-13 235H13Z',teal,2.5)+p('M-11 235H11L8 260H-8Z',honey,2.5)+
   wash('M-9 237H-2V258H-6Z',white)+l('M0 236V258M-8 260L0 269L8 260M-7 354H7M0 218V212',2.5);
 const ledge=y=>at(0,y,p('M-16 0H16L10 11H-10Z',ochre,2.3)+r(-17,-8,34,9,cream,2.5)+l('M-9 -7V0M0 -7V0M9 -7V0',1.6));
 const jewel=()=>p('M-7 78Q-11 69 0 56Q11 69 7 78Z',cream,2.4)+wash('M1 59Q10 69 6 77H1Q5 68 1 59',ochre)+
     l('M-10 79H10M0 55V34',2.6)+e(0,50,3.5,3.5,honey,2);
 const lattice=()=>p('M-5 334V309L0 304L5 309V334Z',blue,2.1)+l('M-9 340H9',2);
 const mouth=()=>arch(0,274,20,349,slate,2.7)+wash('M-18 348V295Q-13 284 -3 279Q-12 287 -12 299V348Z',tan);
 const cuts=()=>arch(0,294,10,349,teal,2)+l('M0 301V349M-10 311H10',1.8);
 const gull=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+l('M-12 -4Q-4 -5 0 2Q5 -7 13 -6',2.5)+'</g>';
 const sky=r(20,20,480,424,'#8edbe7',4)+
   wash('M23 180Q171 167 281 182Q427 196 498 172V327H23Z','#aee7e6')+
   wash('M23 237Q161 220 329 236Q416 245 498 220V354H23Z','#d0f0df')+
   wash('M24 186Q27 172 41 174C42 152 77 152 79 177Q92 174 96 186Z M288 149Q289 138 303 139C304 115 337 115 341 137Q355 134 359 149Z M434 222Q435 204 459 207Q470 186 497 193V222Z',white);
 const paving=r(22,352,476,90,'#ffe4ba',0)+
    wash('M22 372H498V377H22Z M22 397H498V406H22Z','#f7c595')+
    wash('M22 409H498V411H22Z M202 442L240 366H280L318 442Z',white)+
    wash('M22 441L143 365H171L58 441Z M462 441L349 365H377L498 441Z','#f8d0a4');
 const shade=tone('M49 383L101 391L125 389L62 381Z M459 383L497 389V383L476 380Z','#d39574');
 register({id:'fateh',level:5,title:['Al Fateh Grand Mosque','جامع الفاتح الكبير'],steps:[
 ['Frame the scene. Mark a vanishing point on the centre line, a little over two thirds of the way down.',
  'ارسم إطار المشهد. حدّد نقطة التلاشي على محور المنتصف، أسفل ثلثي ارتفاع الإطار بقليل.',
  sky+guide('M260 24V442M23 322H497')+e(260,322,5,5,null,2,'guide')],
 ['Set the foot of the steps below the horizon. Divide the bottom edge into equal spaces and aim the joints at the vanishing point.',
  'حدّد أسفل الدرج تحت الأفق. قسّم الحافة السفلية إلى مسافات متساوية وصِل العلامات بنقطة التلاشي.',
  paving+guide(fan)+l('M22 365H498',2)],
 ['Make the near paving slabs deeper. Bring the horizontal joints closer together as they approach the stairs.',
  'اجعل بلاطات الساحة القريبة أطول. قرّب الخطوط الأفقية بعضها من بعض كلّما اقتربت من الدرج.',
  l(walkway+'M22 406H498M22 383H498M22 371H498',1.8)],
 ['Block in the wide entrance and a square above it for the dome. Place two upright axes equally far from the centre.',
  'حدّد مستطيل المدخل الواسع ومربّعاً فوقه للقبّة. ارسم محورين رأسيّين على مسافتين متساويتين من المنتصف.',
  guide('M191 349V226H329V349ZM204 265V153H316V265M123 34V253M397 34V253M111 135H409M111 102H409')],
 ['Build the twin minarets with straight shafts. Step each one inward twice, matching the heights across the sky.',
  'ارسم جسمَي المئذنتين بخطوط مستقيمة. ضيّق كلّ مئذنة على مرحلتين عند الارتفاعين نفسيهما.',
  towers(()=>p('M-12 259V135H-9V101H-6V79H6V101H9V135H12V259Z',cream,3)+
   wash('M3 134V101H2V81H5V102H8V134Z',ochre)+wash('M-10 137H10V158L-10 149Z M-7 104H7V118L-7 111Z',shadow))],
 ['Wrap two projecting balconies around each tower. Make the brackets underneath taper back to the shaft.',
  'أضف شرفتين بارزتين لكلّ مئذنة. ضيّق الدعامات أسفل كلّ شرفة حتى تلتقي بجسم المئذنة.',
  towers(()=>ledge(102)+ledge(135))],
 ['Crown the minarets with tiny domes and thin spires. Keep the narrow slit windows on the same vertical line.',
  'توّج المئذنتين بقبّتين صغيرتين وسارِيَتين رفيعتين. ضع فتحات النوافذ الضيّقة على خطّ رأسي واحد.',
  towers(()=>jewel()+r(-3,163,6,24,blue,1.8)+r(-3,205,6,21,blue,1.8)+l('M0 116V122M0 85V90',2.8))],
 ['Start the great dome at the middle of each side of the square. Round the top, then add the finial on its axis.',
  'ابدأ القبّة الكبرى من منتصف ضلعَي المربّع. دوّر القمّة، ثم أضف الزخرفة فوقها على المحور.',
  p('M204 209C204 178 229 153 260 153C291 153 316 178 316 209Z',cream,3.5)+
  wash('M216 192Q226 165 250 163Q228 176 224 193Z',white)+
  l('M260 153V132',2.7)+e(260,144,4,4,honey,2.1)],
 ['Seat the dome on a short drum. Narrow the outer windows to show the wall turning away from you.',
  'ارسم قاعدة أسطوانيّة قصيرة للقبّة. ضيّق النوافذ عند الأطراف ليظهر انحناء الجدار.',
  r(200,208,120,21,warm,2.7)+r(199,205,122,6,cream,2.1)+
  each([207,215,227,243,260,277,293,305,313],x=>arch(0,214,Math.abs(x-260)>40?2:3.6,226,blue,1.6))],
 ['Nest a smaller dome on each side. Run a long, low roof across the towers so that their bases disappear behind it.',
  'أضف قبّة أصغر في كلّ جانب. مدّ سقفاً منخفضاً أمام المئذنتين ليحجب قاعدتيهما.',
  caps(smallDome)+r(35,253,450,96,cream,3.2)+r(32,249,456,10,warm,2.8)+r(37,260,446,7,ochre,0)],
 ['Bring the entrance forward with a taller rectangle and a projecting cornice. Mark two equal arch bays on each side.',
  'أبرز المدخل بمستطيل أعلى وحافّة علويّة بارزة. قسّم المساحة على كلّ جانب إلى فتحتين متساويتين للعقود.',
  r(191,226,138,123,cream,3.2)+r(187,223,146,9,warm,2.8)+
  wash('M193 234H327V249L193 238Z',ochre)+guide(posts)],
 ['Draw the great pointed arch. Repeat it inside, leaving a wider strip of shade on the left of the recess.',
  'ارسم العقد الكبير المدبّب. كرّره من الداخل واترك شريط ظلّ أعرض في الجانب الأيسر من التجويف.',
  arch(260,239,54,349,warm,3.1)+arch(260,247,46,349,shadow,2.5)+arch(264,255,40,349,slate,2.4)+
  wash('M226 348V303Q226 282 251 266Q237 284 237 309V348Z',blue)],
 ['Repeat the pointed profile across the four bays. Keep the arch tips level and the supports equally wide.',
  'كرّر شكل العقد المدبّب في الفتحات الأربع. ساوِ بين ارتفاعات القمم وحافظ على عرض ثابت للدعامات.',
  bays(mouth)+each([89,139,381,431],()=>r(-6,295,12,6,warm,1.8)+r(-6,339,12,10,warm,1.8))],
 ['Set smaller arched openings deep inside the side bays. Add one narrow window at each outer end.',
  'ضع عقوداً أصغر في عمق الفتحات الجانبيّة. أضف نافذة ضيّقة عند كلّ طرف من طرفَي الواجهة.',
  bays(cuts)+each([71,449],()=>arch(0,286,10,339,warm,2)+lattice())],
 ['Centre the double doors under a smaller arch. Divide each panel, then hang a lantern above the doorway.',
  'ضع باباً بمصراعين تحت عقد أصغر في المنتصف. قسّم كلّ مصراع وعلّق فانوساً فوق الباب.',
  arch(260,291,23,349,warm,2.6)+arch(260,298,18,349,'#975046',2.3)+
  l('M260 300V348M242 317H278M260 257V270',2.5)+
  p('M260 268L267 275L264 285H256L253 275Z',honey,2.2)+
  each([251,269],()=>r(-4,322,8,20,ochre,1.6))],
 ['Erase the guides. Let each stair extend a little farther on both sides as it comes towards you.',
  'امسح خطوط المساعدة. مدّ طرفَي كلّ درجة أبعد قليلاً من سابقتها كلّما اقتربت منك.',
  r(36,349,448,7,warm,2.3)+r(31,356,458,9,cream,2.5)+l('M181 349L174 365M339 349L346 365',2.3)+wash('M32 366H490L498 373H315L294 368H46Z','#d39574')],
 ['Place two lamps in front of the wings. Their bases fall below the steps and their tops overlap the sky.',
  'ارسم مصباحين أمام الجناحين. ضع قاعدتيهما أسفل الدرج في الرسم، واجعل قمّتيهما تتجاوزان السقف إلى السماء.',
  lamps(lantern)],
 ['Light comes from the upper left. Follow the curve of the dome with short hatching and darken the right sides of the towers.',
  'يأتي الضوء من أعلى اليسار. اتبع انحناء القبّة بخطوط تظليل قصيرة، وظلّل الجانب الأيمن من كلّ مئذنة.',
  tone('M262 155C291 166 297 196 290 203.5H314Q311 159 262 155Z',ochre)+
  l('M292 174Q300 185 301 196M300 179Q306 189 307 198M295 192L296 198',1.8)+
  towers(()=>tone('M4 155L10 158V247H4Z',ochre)+l('M6 157V194M6 201V239M-7 149L-1 153M0 149L6 153',1.55))],
 ['Cast long, narrow shadows to the right of the lamps. Balance the open sky with the sun and a pair of distant birds.',
  'مدّ ظلّاً رفيعاً نحو اليمين من كلّ مصباح. وازن فراغ السماء بقرص الشمس وطائرين بعيدين.',
  shade+l('M49 383L101 391L125 389L61 381M459 383L497 389M472 380L497 384',1.9)+
  e(191,97,33,33,honey,2.8)+e(180,85,7,5,'#ffe990',0)+gull(296,82,1)+gull(330,98,.68)]
 ]});
})();
// A frontal study of the restored gate seen from the fountain in Manama.
(()=>{
const sunlit='#fff6d9',white='#fffdf2',sand='#f1c687',shade='#9896b5',light='#c9c4c9',
      dark='#423958',blue='#37607a',aqua='#45c5c9',ink='#352942',red='#ec3443';
const p=(d,fill='none',w=3,kind=fill!=='none'&&w?'mask':'')=>'<path d="'+d+'" fill="'+fill+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(kind?' class="'+kind+'"':'')+'/>';
const l=(d,w=2.6)=>p(d,'none',w), flat=(d,col)=>p(d,col,0), guide=d=>p(d,'none',2,'guide');
const oval=(x,y,rx,ry,col,w=3,c=w?'mask':'')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+col+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(c?' class="'+c+'"':'')+'/>';
const g=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>';
const pair=body=>body+'<g transform="translate(520 0) scale(-1 1)">'+body+'</g>';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const tone=(d,col)=>p(d,col,0,'tone');
const arch='M199 317V285Q196 272 207 269Q207 257 220 255Q223 243 237 243Q245 235 260 230Q275 235 283 243Q297 243 300 255Q313 257 313 269Q324 272 321 285V317';
const sky=flat('M35 283C24 171 85 39 230 33C397 12 477 125 482 283Z','#8cdbea')+
 flat('M40 229Q174 134 309 177Q433 214 461 171L481 278H40Z','#b4ebea')+
 flat('M70 130Q74 112 96 115C104 83 156 86 159 116Q185 112 192 130Z',white)+
 flat('M326 115Q332 99 351 101Q371 73 387 102Q407 102 409 115Z',white)+
 flat('M22 307H498Q492 363 426 394Q292 450 115 403Q37 382 22 307Z','#f9d99e')+
 flat('M77 365Q238 381 441 367Q368 426 172 410Z','#edb47a');
const buttress=(x,y,w)=>g(x,y,1,
 p('M0 '+(317-y)+'V0H'+w+'V'+(317-y)+'Z',white,2.6)+
 flat('M'+(w-4)+' 2H'+(w-1)+'V'+(315-y)+'H'+(w-4)+'Z','#f0dbba')+
 p('M-2 1V-5H'+(w+2)+'V1Z',white,2.4));
const highWindow=g(0,0,1,p('M0 52V10Q0 4 9 0Q18 4 18 10V52Z',blue,2.6)+
 tone('M1.5 50V10Q2 5 9 2Q13 4 16 9Q11 7 6 13V50Z',dark)+
 flat('M8 10H10V50H8ZM2 20H16V22H2ZM2 33H16V35H2Z','#b7cee0'));
const door=p('M0 0V-53Q0-64 10-70Q20-64 20-53V0Z',dark,2.7)+tone('M1.5-1V-53Q1-63 10-68Q19-63 18.5-53V-1Z',dark)+
 flat('M5-1V-49Q6-56 12-59Q17-55 18-51V-1Z','#985d4d')+
 flat('M10-1V-52H12V-1ZM6-40H18V-38H6Z',sand);
const palm=(x,y,s)=>g(x,y,s,
 p('M-11 155Q0 70-3 0H4Q6 78 10 155Z','#be8151',3.2)+
 tone('M3 16L8 153H0Z','#83504b')+
 l('M-3 38L3 41M-4 61L3 65M-5 86L5 91M-7 114L6 120M-8 140L5 147',2)+
 p('M0 0Q-30-37-54-4Q-34-13-13 1Q-48-1-49 33Q-35 16-14 12Q-35 28-26 55Q-18 28 0 17Q12 36 11 52Q31 38 17 15Q36 21 45 38Q51 7 19 4Q37-6 57 1Q38-30 6-6Q13-33 31-43Q6-47-3-21Q-14-50-39-41Q-13-26 0 0Z','#279989',3.6)+
 flat('M1 6Q-26-21-48-8Q-32-24-7-8L-16-29Q-1-25 1 6M2 3Q18-40 27-41Q11-39 1-14ZM6 2Q33-19 50-4Q31-12 6 2','#91ce78')+
 l('M-35 16Q-20 6-5 6M6 7Q28 6 36 21M-17 30L-3 12M15 31L7 14',2.4)+
 oval(-4,10,4,6,'#e78d35',2)+oval(4,12,4,6,'#ffba45',2));
const shrubs=g(0,0,1,p('M27 323Q22 305 41 308Q39 290 55 294Q63 274 78 293Q90 288 93 303Q110 289 118 305Q136 298 137 323Z','#32927a',3)+
 flat('M30 317Q32 310 46 312Q43 294 58 300Q68 280 77 299Q90 289 90 307Q75 301 62 315Q50 308 30 317Z','#98cd68')+
 l('M58 319L60 307M60 317L70 309M98 316Q103 304 114 312',2.4));
const jets='M249 343Q224 306 188 377M271 343Q296 306 332 377';
const capShadow='M92 149H107V157H92ZM157 149H169V157H157ZM107 154H157V160H107ZM169 141H199V148H169ZM199 136H321V142H199ZM321 141H351V148H321ZM351 149H363V157H351ZM363 154H413V160H363ZM413 149H428V157H413Z';
register({id:'bab',level:4,title:['Bab Al Bahrain','باب البحرين'],steps:[
 ['Draw a centre line through a wide rectangle. Mark the middle third for the gateway.','ارسم محوراً رأسياً لمستطيل عريض. حدّد الثلث الأوسط لفتحة الباب.',
 sky+guide('M260 47V427M91 317V130H429V317ZM199 130V317M321 130V317M76 223H444')],
 ['Put the sun high on the left. Its light falls down and to the right.','ارسم الشمس عالياً على اليسار. يتّجه ضوؤها إلى أسفل اليمين.',
 oval(156,75,32,32,'#ffc54c',3)+oval(148,67,20,20,'#ffda6a',0)+guide('M184 94L219 119M207 118L219 119L214 108')],
 ['Start with the low wings behind the gate. Give the centre the highest roof.','ابدأ بالجناحين المنخفضين خلف البوابة. اجعل سقف الجزء الأوسط هو الأعلى.',
 pair(p('M26 317V180H104V317Z','#e5cfb7',3)+flat('M29 184H94V193H29Z',shade)+l('M28 229H91',2.5))+
 p('M91 317V149H165V136H199V129H321V136H355V149H429V317Z',sunlit,4)+flat('M94 225H426V315H94Z','#ffedcc')],
 ['Build matching pairs of narrow piers at the sides. Check the gaps before adding their caps.','أضف دعامتين ضيّقتين على كلّ جانب. قارن المسافات ثم ارسم أعلى كلّ دعامة.',
 pair(buttress(91,144,16)+buttress(157,144,12))+
 l('M169 138V317M351 138V317M199 130V228M321 130V228M108 154H156M364 154H412M170 141H198M322 141H350M200 136H320',2.5)],
 ['Mark the peak under the centre of the roof. Join each upright to it with four rounded lobes.','ضع قمة العقد تحت منتصف السقف. صِل كلّ جانب بالقمة بأربعة أقواس صغيرة.',
 p(arch+'Z',dark,4)+tone(arch+'Z',dark)],
 ['Repeat the arch just inside. Widen the shadow on the left where the sun cannot reach.','كرّر العقد من الداخل. وسّع الظلّ على اليسار حيث لا يصل ضوء الشمس.',
 p('M215 316V290Q213 279 222 276Q223 267 233 265Q236 256 249 256L266 247L284 256Q295 256 298 266Q309 268 309 278Q318 281 316 293V316Z',shade,2.7)+
 flat('M215 311H316V316H215Z','#64506c')+
 l('M204 287L211 281M204 295L211 289M204 303L211 297M204 311L211 305',2)],
 ['Draw a much smaller opening at the back. Keep it pale so the passage looks deep.','ارسم فتحة أصغر في آخر الممرّ. اتركها فاتحة ليبدو الممرّ عميقاً.',
 p('M236 317V295Q236 282 261 271Q286 282 286 295V317Z','#a8e1e3',2.7)+
 flat('M238 315V298L252 292V304H266V300L284 295V315Z',sand)+flat('M249 315L256 303H264L271 315Z',sunlit)+
 l('M218 292L235 297M315 292L286 297M216 316L236 308M315 316L287 308',2.4)],
 ['Above the arch, divide the width into four equal bays. Round each top to a point.','قسّم المسافة فوق العقد إلى أربع فتحات متساوية. ارسم لكلّ فتحة قوساً مدبّباً.',
 repeat(4,i=>g(206+28*i,157,1,p('M0 58V16Q0 8 12 0Q24 8 24 16V58Z',dark,2.6)+
 tone('M5 47V20Q6 12 15 8Q23 13 22 20V47Z',blue)+flat('M8 22H19V43H8Z','#698698')+flat('M13 22V44H15V22Z',dark)))],
 ['Cross the openings with a narrow balcony. Space its short bars evenly and add a dark lower edge.','ارسم شرفة ضيّقة أمام الفتحات. وزّع القضبان بالتساوي وغمّق الحافة السفلية.',
 p('M203 199H317V214H203Z',white,2.3)+
 l(repeat(18,i=>'M'+(209+i*6)+' 201v11'),2)+p('M199 214H321V220H199Z',white,2.5)+flat('M201 222H320V226H208Z',shade)],
 ['Place three tall windows on either side. Line up their sills and leave pale strips between them.','ضع ثلاث نوافذ طويلة على كلّ جانب. حاذِ قواعدها واترك شرائط فاتحة بينها.',
 pair(g(112,166,.94,highWindow)+g(136,166,.94,highWindow)+g(175,159,1,highWindow)+l('M108 220H156M170 216H197',3))],
 ['Below the windows, arch the doors. Make their recesses as dark as the deepest part of the passage.','تحت النوافذ ارسم أبواباً مقوّسة. اجعل تجاويفها بدرجة أغمق ظلّ في الممرّ.',
 pair(g(111,317,.93,door)+g(135,317,.93,door)+g(174,317,1,door)+l('M109 232H155M171 227H197',2.6))],
 ['Erase the guides. Shade below each ledge and to the right of each projecting pier. Keep the front faces light.','امسح خطوط الإنشاء. ظلّل أسفل الحواف ويمين الدعامات البارزة. اترك الواجهات فاتحة.',
 tone(capShadow,light)+tone('M108 148L113 155V315H108ZM170 147L175 155V315H170ZM364 148L369 156V315H364ZM430 181L441 188V315H430Z',light)+
 l('M110 224H154M172 220H195M325 220H348M366 224H410M110 236H154M172 231H195M325 231H348M366 236H410',1.8)+
 l('M108 171l4-4M108 180l4-4M108 189l4-4M170 169l4-4M170 178l4-4M170 187l4-4M364 171l4-4M364 180l4-4M364 189l4-4M430 202l9-8M430 211l9-8M430 220l9-8',1.6)],
 ['Centre the clock and pole. Let the Bahrain flag ripple, with five white points along the red.','وسّط الساعة والسارية. ارسم علم البحرين متموّجاً بخمسة مثلّثات بيضاء عند حافة اللون الأحمر.',
 l('M260 129V25',4)+oval(260,24,4,4,'#ffc041',2.4)+
 p('M261 31C291 20 310 48 345 32V77C310 93 291 65 261 76Z',red,3.6)+
 flat('M263 32Q271 29 279 31L288 36L279 40L288 45L279 49L288 54L279 58L288 63L279 67L288 72L279 75Q271 72 263 74Z',white)+
 l('M279 31L288 36L279 40L288 45L279 49L288 54L279 58L288 63L279 67L288 72L279 75',1.45)+
 flat('M307 39Q323 44 343 35V75Q324 83 307 79Q314 60 307 39Z','#ce203e')+
 oval(260,127,13,13,white,3)+l('M260 118V127L267 131',2.6)],
 ['Overlap the outer walls with two palms. Use a darker tone on the undersides of the fronds.','ارسم نخلتين تحجبان جزءاً من الجدارين. غمّق الجهة السفلى للسعف.',
 palm(60,172,.96)+palm(460,184,.87)+pair(shrubs)],
 ['Draw a wide, flat oval for the pool in front. Darken its right rim and carry the shadow onto the ground.','ارسم حوض النافورة كشكل بيضاوي عريض ومسطّح في المقدّمة. غمّق الحافة اليمنى ومدّ ظلّها على الأرض.',
 oval(280,403,163,23,'#cc8b72',0,'tone')+
 p('M111 383Q112 417 260 418Q408 417 409 383Z',sand,3.5)+tone('M289 398L405 383Q402 410 287 416Z','#ba8270')+
 oval(260,383,149,22,white,3.5)+oval(260,384,135,15,aqua,2.7)+l('M333 404L326 412M346 402L339 410M359 400L352 408M372 398L365 405',1.8)],
 ['Balance a smaller bowl on a short stem. Shade the underside with curved strokes.','ضع حوضاً أصغر على قاعدة قصيرة. ظلّل أسفله بخطوط منحنية.',
 p('M237 384Q252 374 249 354H271Q268 374 283 384Q260 391 237 384Z',sunlit,2.8)+
 p('M201 345Q209 369 260 370Q311 369 319 345Z',sand,3)+
 tone('M229 361Q292 366 315 347Q304 376 229 361Z','#bb8174')+
 l('M273 365q11 0 18-5M270 361q9 0 14-4',1.8)+oval(260,345,59,8,white,3)+oval(260,345,48,4,aqua,1.8)],
 ['Curve the jets back into the pool. Leave white glints on the water and break the reflections into short ripples.','ارسم الماء في أقواس تعود إلى الحوض. اترك لمعات بيضاء وقطّع الانعكاسات بتموّجات قصيرة.',
 p('M245 345Q257 330 250 311Q260 314 260 327Q265 306 275 313Q265 331 275 345Z','#8fe5ec',2.5)+
 l(jets,3)+l('M148 384h25M176 390h18M210 380h17M302 386h19M346 382h23M256 394h30',2.2)+
 flat('M178 380Q188 371 201 380Q189 378 178 380M312 380Q330 373 343 380Q329 378 312 380',white)+
 oval(249,304,2.9,4.4,'#81dce9',1.7)+oval(277,305,2.5,4,'#81dce9',1.7)]
],finish:
 '<text x="260" y="152" font-size="12" font-family="Arial,sans-serif" text-anchor="middle" font-weight="bold" fill="'+ink+'" stroke="none" direction="rtl">باب البحرين</text>'+
 flat('M20 325H159L179 331H37ZM380 326H484L466 332H391Z','#c08b74')+
 flat('M213 328H244L239 332H221ZM279 328H308L299 332H282Z','#c08b74')+
 flat('M319 355Q326 366 330 378L334 379Q328 366 319 355M190 379Q198 359 210 344Q197 366 194 380Z',white)
});
})();
// Qal'at al-Bahrain, looking along the footbridge toward the fort gate.
(()=>{
 const sky='#64c7dd',sun='#ffe08a',paper='#fff3d6',sand='#fac57e',gold='#ec9b59',light='#ffdf9c',
  rose='#ce7954',shade='#a05348',dark='#392942',wood='#93503b',beam='#c97645';
 const p=(d,f='none',w=3,c=w&&f!=='none'?'mask':'')=>'<path d="'+d+'" fill="'+f+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(c?' class="'+c+'"':'')+'/>';
 const fill=(d,f)=>p(d,f,0),tone=(d,f)=>p(d,f,0,'tone'),ink=(d,w=2.4)=>p(d,'none',w),guide=d=>p(d,'none',2,'guide');
 const circle=(x,y,r,c,w=0)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+(w?'stroke-width="'+w+'" class="mask"':'stroke="none"')+'/>';
 const dot=(x,y,r)=>p('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+2*r+' 0a'+r+' '+r+' 0 1 0 -'+2*r+' 0Z',dark,1.4,'solid');
 const n=x=>+x.toFixed(2),z=(x,y)=>n(x)+' '+n(y);
 const steps=[];
 const step=(title,arabic,en,ar,svg)=>steps.push([en,ar,svg,title,arabic]);
 const frame='M17 19H503V445H17Z';
 step('Set eye level','حدّد مستوى النظر',
 'Frame the view. Draw the horizon just below halfway. Mark a vanishing point a little right of centre.',
 'ارسم إطار المشهد وحدّد الأفق أسفل المنتصف بقليل. ضع نقطة التلاشي إلى يمين الوسط قليلاً.',
 fill(frame,sky)+fill('M17 70Q193 116 313 80T503 56V286H17Z','#8cdde4')+
 fill('M17 137Q183 107 322 134T503 107V305H17Z','#beeade')+
 fill('M17 287H503V445H17Z','#fbc986')+fill('M19 299H501V363L345 350L152 382L19 402Z','#e39a5e')+ink(frame,4)+guide('M17 255H503M292 255H306M299 248V262M294 255a5 5 0 1 0 10 0a5 5 0 1 0 -10 0'));
 step('Project the bridge','حدّد اتجاه الجسر',
 'From the dot, rule two lines to the bottom edge for the deck. Add a shallower pair for the handrails.',
 'من النقطة ارسم خطّين إلى أسفل الإطار لسطح الجسر. أضف خطّين أقلّ ميلاً للدرابزين.',
 guide('M147 445L299 255L451 445M147 325.3L299 255L451 325.3'));
 step('Plan the towers','خطّط للبرجين',
 'Place a tall axis on the left and a shorter one on the right. Use flattened ovals to compare the widths.',
 'ضع محوراً طويلاً على اليسار وآخر أقصر على اليمين. قارن العرضين بشكلين بيضاويين مفلطحين.',
 guide('M116 93V360M452 148V336M42 128a74 12 0 1 0 148 0a74 12 0 1 0 -148 0M409 172a43 8 0 1 0 86 0a43 8 0 1 0 -86 0'));
 step('Break the skyline','نوّع ارتفاع السور',
 'Join the towers with a low wall. Step up behind the entrance and vary the edges of the old stones.',
 'صِل بين البرجين بسور منخفض. ارفع الجزء خلف المدخل ونوّع حواف الحجارة القديمة.',
 p('M18 196L68 182L157 177L215 175V164L238 162V147L260 142L283 144V149L335 153V162L364 164V172L415 175L465 169L502 188V315L364 319L206 326L18 333Z',sand,3.5)+
 fill('M18 296L258 288L501 294V314L18 333Z',gold)+
 ink('M216 176L314 172L331 176L382 175M241 163L266 161M277 161L316 163',2.2));
 step('Angle the gatehouse','أمِل جدار البوابة',
 'Flare the gateway walls out at the foot. Show the thickness of the left side with a narrow angled plane.',
 'وسّع جدار البوابة عند القاعدة. أظهر سُمكه من اليسار بسطح جانبي ضيّق ومائل.',
 p('M215 321L232 196L244 171L257 166L238 320Z',shade,2.7)+
 p('M237 319L253 166L350 169L364 317Z',light,3.2)+
 fill('M253 166L350 169L352 180L251 177Z',paper)+
 ink('M252 177L349 180M239 302L358 302',2));
 step('Build the arch','ابنِ القوس',
 'Centre the arch above the point. Draw two upright jambs and round the top. Repeat the arch inside.',
 'وسّط القوس فوق نقطة التلاشي. ارسم قائمين رأسيين ودوّر أعلاهما ثم كرّر القوس من الداخل.',
 p('M252 301L257 233C258 208 275 193 299 191C325 191 342 210 342 234L346 301Z',sand,3)+
 p('M265 295L267 235C267 214 282 203 299 202C317 202 332 216 332 235L334 295Z',shade,3.4)+
 ink('M299 191V202M273 200L280 209M258 220L269 224M325 201L318 209M340 220L330 224M256 242L266 242M255 266H265M333 242H342M333 266H343',2));
 step('Look into the tunnel','أظهر عمق الممرّ',
 'Set the second opening slightly left. Make the passage the darkest value, leaving a sliver of daylight beyond.',
 'أزِح الفتحة الثانية قليلاً إلى اليسار. ظلّل الممرّ بأغمق درجة واترك لمحة من الضوء في نهايته.',
 p('M266 290L268 237C268 218 280 209 294 209C309 209 321 221 321 237V290Z',dark,1.6,'solid')+
 p('M288 285V264C288 250 306 250 306 264V285Z',sun,2)+
 fill('M291 263Q296 251 304 260V273H290Z',paper)+
 fill('M321 248L332 242V287L321 289Z',rose)+ink('M322 249L332 243M323 267L332 265',1.7));
 step('Slope the tower walls','أمِل جدارَي البرجين',
 'Widen both towers towards the ground. Curve the bases down towards you, more strongly on the near tower.',
 'وسّع البرجين نحو الأرض. قوّس القاعدتين إلى أسفل واجعل الانحناء أوضح في البرج القريب.',
 p('M42 128Q57 115 124 116Q168 116 190 128L192 164L217 325Q200 348 115 351Q46 350 21 330L40 163Z',sand,3.8)+
 p('M409 172Q437 160 495 171L495 194L502 313Q453 336 389 315L408 196Z',sand,3.3)+
 fill('M136 118L172 122L186 131L188 166L213 323L190 334L152 342L139 230Z',light)+
 fill('M462 166L492 172L499 311L479 318L463 216Z',light));
 step('Wrap the stone courses','اتبع استدارة البرجين',
 'Above eye level, make each ledge bow upwards. Wrap a second curve beneath the first to show its thickness.',
 'فوق مستوى النظر تنحني الحافة إلى أعلى. كرّر المنحنى تحت الحافة ليظهر سُمكها.',
 p('M39 160C67 145 156 143 193 159L194 168C146 154 78 156 38 170Z',paper,2.6)+
 p('M407 195Q444 182 496 193V199Q446 189 406 202Z',paper,2.3)+
 ink('M46 136Q84 119 151 127M165 129L187 134M413 178Q447 168 490 176',1.7));
 step('Foreshorten the slits','قصّر الفتحات عند الأطراف',
 'Fit thin dark openings around each rim. Narrow the ones that turn away from you.',
 'وزّع فتحات داكنة حول كلّ برج. ضيّق الفتحات التي تلتفّ بعيداً عنك.',
 [[55,139,3,9],[83,134,5,11],[116,132,6,11],[150,133,5,11],[179,139,3,9],[417,181,2,8],[439,178,3,8],[463,177,4,8],[485,180,3,8]].map(([x,y,w,h])=>p('M'+z(x,y)+'h'+w+'v'+h+'h-'+w+'Z',dark,1.3,'solid')).join(''));
 step('Turn light into shade','تدرّج من الضوء إلى الظل',
 'Light comes from the upper right. Shade the left third of each tower, then deepen the shadows below the ledges.',
 'يأتي الضوء من أعلى اليمين. ظلّل الثلث الأيسر من كلّ برج ثم غمّق الظلّ تحت الحوافّ.',
 tone('M41 172Q73 160 114 160Q85 227 86 348Q40 343 23 329ZM408 204L447 196Q430 238 429 321Q406 320 391 314Z',rose)+
 fill('M41 173L63 165Q47 248 49 341Q31 336 24 329ZM409 204L422 200L407 317L391 314Z',shade)+
 tone('M40 171Q111 146 191 169L192 176Q121 158 39 181ZM410 202Q451 190 493 200V205Q448 198 408 209Z',shade)+
 fill('M44 129Q53 122 78 120L76 147L43 155ZM411 174L431 169L431 186L411 191Z',rose)+
 ink('M65 188L54 197M62 200L52 208M61 211L51 219M418 222L410 228M417 231L409 237',1.7));
 step('Suggest rough limestone','أوحِ بخشونة الحجر الجيري',
 'Stagger a few joints. Curve them up near the rim and down towards the foot. Leave some stone unmarked.',
 'وزّع الفواصل بالتناوب. قوّسها إلى أعلى قرب القمّة وإلى أسفل عند القاعدة، واترك بعض الحجارة بلا خطوط.',
 ink('M78 194Q95 190 116 191M97 192L96 203L122 202M151 183L169 184L170 196L182 198M130 235L153 234L155 245H166M47 279L61 281L60 294L84 295M96 308Q117 312 142 309M124 311L125 321L156 320M160 281L181 279L182 290L199 287M215 217H228M368 212H394M375 214L377 225H399M441 224L455 223L456 231L468 232M416 275L431 277L430 287L447 288M469 307L493 302',1.9)+
 dot(88,236,3)+dot(183,214,2.5)+dot(477,261,2.5)+dot(379,265,2.5)+
 [[125,172,light],[126,185,gold],[147,201,paper],[159,251,gold],[99,220,light],[122,262,light],[69,311,sand],[95,326,gold],[151,302,light],[178,316,paper],[51,262,shade],[438,254,gold],[469,216,paper],[456,281,light],[373,235,light],[363,185,light],[213,191,gold]].map(([x,y,c])=>fill('M'+z(x,y)+'l14 -1 3 6 -18 1Z',c)).join(''));
 step('Fly the flag','ارفع علم البحرين',
 'Raise a vertical pole. Let the top and bottom ripple together and count five white points along the red field.',
 'ارفع سارية عمودية. موّج الحافّتين معاً وارسم خمسة رؤوس بيضاء تمتدّ داخل اللون الأحمر.',
 ink('M115 115V36',3.7)+circle(115,36,3.5,sun,2)+
 p('M116 41C147 24 164 60 197 40L197 85C164 105 147 69 116 86Z','#ee3944',2.6)+
 p('M117 42Q129 36 139 39L151 46L139 48L151 55L139 57L151 64L139 66L151 73L139 75L151 82L139 84Q128 82 117 86Z','#fffdf2',1.6)+
 fill('M174 49Q184 49 195 43V82Q183 90 174 90Z','#ce243c'));
 // At depth d the bridge is 1.6d wide, and its railing height is proportional to d.
 const pt=(s,d,h=1)=>z(299+s*.8*d,255+h*d);
 const side=(s,d,h=1)=>'L'+pt(s,d,h);
 const plank=(a,b,c,w=1.8)=>p('M'+pt(-1,a)+side(1,a)+side(1,b)+side(-1,b)+'Z',c,w);
 const depths=[34,42,54,74,108,184];
 const atBoth=f=>[-1,1].map(f).join('');
 step('Bring the deck forward','قرّب سطح الجسر',
 'Run the deck edges along your first guides. Widen them from the gate to the frame, then extend the rail guides.',
 'وسّع سطح الجسر على امتداد الخطّين من البوابة إلى الإطار، ثمّ أعد تحديد خطّي الدرابزين.',
 fill('M19 333Q42 354 114 354Q184 351 217 328L261 326L256 336L208 348Q114 381 19 363ZM337 321L393 321Q434 332 480 323L416 342L344 337Z','#aa614b')+
 plank(34,190,'#f8bf7e',3.4)+guide(atBoth(s=>'M'+pt(s,34,.37)+side(s,190,.37))));
 step('Compress the planks','قلّص المسافات بين الألواح',
 'Draw the boards across the bridge. Close the gaps gradually as the boards approach the gate.',
 'ارسم ألواحاً بعرض الجسر. قرّب الخطوط من بعضها تدريجياً كلّما اقتربت من البوابة.',
 [38,43,49,56,64,74,87,103,123,149,181].map((d,i)=>ink('M'+pt(-1,d)+side(1,d),1.2+d*.009)+(i%2===0?fill('M'+pt(-.97,d+1)+side(.97,d+1)+side(.94,d+1+d*.04)+side(-.92,d+1+d*.04)+'Z','#cb8451'):'' )).join('')+
 ink('M244 420L305 418M333 402H348M251 387H279M316 364H345M270 344H289',1.6));
 step('Scale the posts','اضبط أحجام القوائم',
 'Keep every post upright. Set the tops just above the handrail guides and make the nearer posts taller and wider.',
 'أبقِ القوائم عمودية واجعل رؤوسها أعلى قليلًا من خطّي الدرابزين. زِد طول القوائم وعرضها كلّما اقتربت.',
 atBoth(s=>depths.map(d=>{
  const x=299+s*.8*d,y=255+d*.28,w=d*.08;
  return p('M'+z(x-w/2,y)+'l'+z(w,-.06*w)+'V'+n(255+d)+'l'+z(-w,.12*w)+'Z',wood,1.3+.011*d)+
  fill('M'+z(x+w*.05,y+1)+'h'+n(w*.31)+'V'+n(255+d-3)+'h-'+n(w*.31)+'Z',beam);
 }).join('')));
 const rail=(s,a,b)=>p('M'+pt(s,34,a)+side(s,186,a)+side(s,186,b)+side(s,34,b)+'Z',beam,2.2);
 step('Cross the braces','ارسم دعامات متقاطعة',
 'Join the posts along the converging lines. Cross each pair of braces within its own shrinking gap.',
 'صِل القوائم على امتداد الخطوط المتلاقية. ارسم دعامتين متقاطعتين في كلّ فراغ حسب عرضه.',
 atBoth(s=>depths.slice(1).map((d,i)=>{
  const a=depths[i]+depths[i]*.05,b=d*.95;
  const x='M'+pt(s,a,.49)+side(s,b,.94)+'M'+pt(s,a,.94)+side(s,b,.49);
  return ink(x,1.1+d*.042)+p(x,'none',.7+d*.02).replace('fill="none"','fill="none" stroke="'+wood+'"');
 }).join('')+rail(s,.36,.45)+rail(s,.89,.96)+depths.slice(3).map(d=>dot(299+s*.8*d,255+d*.40,d*.013)).join('')));
 step('Cast diagonal shadows','ألقِ ظلالاً مائلة',
 'Erase the construction lines. Cast the right rail’s shadow across the planks to the left, widening it towards you.',
 'امسح خطوط البناء. مُدّ ظلّ الدرابزين الأيمن إلى اليسار فوق الألواح، ووسّعه باتجاهك.',
 tone('M311 290L349 443H361L315 290ZM317 289L413 443H421L321 289ZM342 316L319 320L322 322L345 318ZM357 338L324 344L324 347L360 341ZM382 374L333 384L334 391L387 381Z','#894332').replace('fill=', 'opacity=".60" fill=')+
 ink('M345 357L354 355M348 366L358 364M367 407L381 404M374 416L387 413',1.5));
 step('Shape the dry moat','شكّل الخندق الجافّ',
 'Add overlapping stones below the tower. Show a bright top plane and a darker side on each block.',
 'ارسم حجارة متداخلة تحت البرج. أظهر لكلّ حجر سطحاً علويّاً مضيئاً وجانباً أغمق.',
 fill('M19 418L133 398L142 402L130 432L19 443ZM454 421L501 403V440L466 435Z','#d58953')+
 ink('M27 379L68 375M104 372L137 369M104 388L154 382M472 348L490 345M459 369L490 364',1.8)+
 [[59,399,1],[102,416,.72],[31,426,.54],[128,397,.31],[472,392,.72],[487,413,.36]].map(([x,y,s])=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+p('M-29 7L-18 -11L5 -16L26 -7L33 10L-4 15Z',gold,3)+p('M-18 -11L5 -16L26 -7L-4 -2Z',paper,2.6)+tone('M-28 6L-18 -10L-5 -1L-4 13Z',rose)+ink('M-4 -2V13',2)+'</g>').join(''));
 step('Balance the sky','وازن عناصر السماء',
 'Balance the tall tower with a low sun on the right. Use just two curved strokes for each distant bird.',
 'وازِن البرج العالي بشمس منخفضة على اليمين. ارسم كلّ طائر بعيد بمنحنيين فقط.',
 circle(417,93,42,sun,2.7)+circle(417,93,34,'#ffedac')+
 p('M347 119Q351 108 373 108C386 83 410 99 415 110Q439 108 442 119Z',paper,2)+
 p('M32 85Q35 78 45 77C49 61 71 60 77 76Q91 75 94 85Z',paper,2)+
 ink('M237 83Q250 78 260 91Q263 76 277 74M286 64Q294 60 301 69Q305 58 314 58M290 105Q296 101 303 109Q306 100 314 100',3));
 register({id:'fort',level:5,title:['Bahrain Fort','قلعة البحرين'],steps,finish:ink(frame,4)});
})();
// The flag and the Manama waterfront. All strokes are in the same space as the tracing pen.
(()=>{
const path=(d,c='none',w=3,k='')=>'<path d="'+d+'" fill="'+c+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':'')+'/>';
const line=(d,w)=>path(d,'none',w), paint=(d,c)=>path(d,c,0);
const mask=(d,c,w=3)=>path(d,c,w,'mask'),tone=(d,c)=>path(d,c,0,'tone');
const circle=(x,y,r,c,w=3,k='mask')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+(w?'stroke-width="'+w+'" class="'+k+'"':'stroke="none"')+'/>';
const guide=d=>path(d,'none',2,'guide');
const g=(t,b)=>'<g transform="'+t+'">'+b+'</g>';
const both=b=>b+g('translate(560 0) scale(-1 1)',b);
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ink='#312948',white='#fffdf1',copper='#e59744';
const pennant='M97 85H457V301H97Z', zig=i=>'M187 '+(85+43.2*i).toFixed(1)+'l54 21.6-54 21.6';
register({id:'flag',level:1,title:['Bahrain’s flag','علم البحرين'],description:['Count five white points and give the flag a bright red field.','عُدّ خمسة رؤوس بيضاء ولوّن القسم الآخر بالأحمر.'],steps:[
 ['Draw a tall, thin pole near the left edge of your page.','ارسم سارية طويلة ورفيعة قرب يسار الصفحة.',paint('M33 414q51-23 139 0q-65 27-139 0','#efcf9a')+mask('M79 69H97V413H79Z',copper,6)],
 ['Pop a little circle on top of the pole.','ضع دائرة صغيرة فوق السارية.',circle(88,58,18,'#ffc14c',5.5)+circle(83,52,5,white,0)],
 ['Draw a wide rectangle to the right of the pole.','ارسم مستطيلاً عريضاً على يمين السارية.',mask(pennant,'#fff',6)],
 ['Start near the pole. Draw two white triangles pointing right, with one zigzag.','ابدأ قرب السارية. ارسم بخطّ متعرّج مثلّثين أبيضين يشيران إلى اليمين.',line(zig(0)+zig(1),5)],
 ['Add three more points. Count all five. Colour the right side red.','أضف ثلاثة رؤوس أخرى. عُدّ الرؤوس الخمسة ولوّن الجزء الأيمن بالأحمر.',line(zig(2)+zig(3)+zig(4),5)]
],finish:paint('M187 85H457V301H187'+('l54 -21.6-54 -21.6').repeat(5)+'Z','#da183a')+line(pennant,6)+line(repeat(5,zig),5)+paint('M84 88H89V405H84Z','#ffe28c')+paint('M419 329l6 18 18 5-18 6-6 18-5-18-18-6 18-5Z M381 318l3 10 10 3-10 3-3 10-3-10-10-3 10-3Z','#ffba40')});

// Thin lens-shaped towers share a centre line. Solve the curved outlines for each floor.
const rows=[132,196,260];
const sky='M19 60Q19 30 49 30H471Q501 30 501 60V404Q501 434 471 434H49Q19 434 19 404Z';
const sea='M19 331H501V404Q501 434 471 434H49Q19 434 19 404Z';
const skyline='M19 329V272H40V242H56V289H67V267H91V237H116V288H131V277H175V314H392V283H427V238H445V259H461V281H482V263H501V329Z';
const left='M254 53Q167 123 146 315H254Z';
const glass='M243 94Q184 159 160 314H243Z';
const spine='M243 94L254 53V314H243Z';
const outer='M254 53Q167 123 146 315H160Q184 159 243 94Z';
const panels='M209 157L220 135V314H209Z';
function edge(y){
 const t=(Math.sqrt(130*130+360*(y-94))-130)/180;
 return +(243-118*t+35*t*t).toFixed(1);
}
const row=(y,w=1.5)=>line('M'+edge(y)+' '+y+'H243',w);
const terraces=repeat(6,i=>row(130+i*31,2));
const bridge=y=>mask('M254 '+(y-3)+'h52v6h-52Z','#ffdb97',2.1);
const rotor=y=>g('translate(280 '+y+') rotate('+(y===196?8:-18)+')',
 repeat(3,j=>g('rotate('+(j*120)+')',mask('M-2 0Q-4-12 1-22L2-2Z',white,1.6)))+circle(0,0,3.4,'#fc813e',1.4));
const distant=paint('M19 238H45V217H51V212H67V238H79V264H111V198H126V179H151V191H155V236H169V322H367V243H396V192H406V178H418V227H436V211H456V253H473V192H490V200H501V324H19Z','#eba687');
const fronts='M20 328V301H31V275H42V256H64V301H79V284H97V308H119V300H132V271H155V327ZM402 327V271H415V260H424V305H439V285H452V222H476V302H500V328Z';
const deck='M116 328L136 313H210L225 303H335L350 313H422L441 328Z';
const reflection='M163 339H248L231 346H187L209 353H247L234 361H181L194 355H162L185 347H154ZM308 341H403L382 347L392 354H344L354 359H408L383 366H316L327 360H302L318 351H368L350 347H312Z';
const slash='M228 313L243 268V225L206 313ZM192 312L243 182V150L179 312Z';
const birds='M47 108Q60 105 68 117Q71 101 87 99M109 78Q121 79 124 88Q132 76 144 79M413 125Q423 119 435 128Q436 116 449 113';
const twinkle=(x,y,r)=>g('translate('+x+' '+y+') scale('+r+')',paint('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12',white));
const light=(x,y,n)=>repeat(n,i=>paint('M'+x+' '+(y+i*9)+'h4v4h-4Z',i%3?'#ffe48a':'#8cbcc9'));
register({id:'skyline',level:5,title:['Manama at sunset','المنامة عند الغروب'],description:['Draw the Bahrain World Trade Center, then break its reflection into ripples.','ارسم مركز البحرين التجاري العالمي، ثم وزّع انعكاسه على تموّجات الماء.'],steps:[
 ['Frame a wide view. Set the shore low, leaving about a quarter of the scene for water.','ارسم إطاراً عريضاً واجعل الشاطئ منخفضاً، واترك نحو ربع المشهد للماء.',path(sky,'#f99c80',3.7)+paint('M19 60Q19 30 49 30H471Q501 30 501 60V117Q377 77 237 120T19 135Z','#bd8ead')+paint('M19 161Q134 139 201 181T501 160V334H19Z','#ffd17e')+paint(sea,'#379aa7')+line('M19 330H501',3)],
 ['Place a low sun on the left. Mark a light vertical axis for the twin towers just right of centre.','ضع الشمس منخفضة يساراً. ارسم محوراً رأسياً خفيفاً للبرجين يمين الوسط بقليل.',circle(96,186,57,'#ffc771',0)+circle(96,186,45,'#fff3ad',2.6)+guide('M280 44V330M254 55H306M146 315H414')],
 ['Step the distant roofs up and down. Use light pressure so they recede behind the towers.','نوّع ارتفاعات الأسطح البعيدة. خفّف ضغط القلم لتبدو خلف البرجين.',distant+path(skyline,'#b86d78',1.9,'mask')],
 ['Raise the first tower from the left base mark. Bow its edge outward and pull the inside edge straight down.','ارسم البرج الأول من العلامة اليسرى. قوّس الحافة الخارجية وأنزل الحافة الداخلية باستقامة.',mask(left,'#508bba',4)],
 ['Mirror that sail across the axis. Match the two tips and keep a narrow gap all the way down.','اعكس شكل الشراع حول المحور. ساوِ بين القمّتين واترك فراغاً ضيّقاً ثابتاً بين البرجين.',g('translate(560 0) scale(-1 1)',mask(left,'#30719b',4))],
 ['Inside each sail, leave a bright outer rim. Start the glass lower than the tip and run it to the base.','اترك حافّة مضيئة داخل كل شراع. ابدأ الزجاج أسفل القمّة ومدّه إلى القاعدة.',both(mask(outer,'#fff2cf',2.4)+mask(glass,'#44c2d3',2.8)+mask(spine,'#38618e',1.8))],
 ['Place three short bridges across the gap. Check their spacing against the height of the towers.','ارسم ثلاثة جسور قصيرة بين البرجين. قارن المسافات بينها بارتفاع البرجين.',rows.map(bridge).join('')],
 ['Centre a hub on each bridge. Turn each set of three blades a little, keeping the tips clear of the glass.','حدّد مركز كلّ جسر. ارسم ثلاث شفرات حوله وغيّر اتجاهها قليلاً من جسر إلى آخر دون لمس الزجاج.',rows.map(rotor).join('')],
 ['Divide the glass with horizontal bands. Carry each band across at the same height on the other tower.','قسّم الزجاج بخطوط أفقية. حافظ على الارتفاع نفسه لكلّ خطّ على البرج المقابل.',both(terraces)],
 ['Leave a strip of light along each curved edge. Deepen the inner planes with vertical strokes.','اترك شريطاً مضيئاً بمحاذاة كلّ حافة منحنية، وغمّق السطح الداخلي بخطوط رأسية.',both(tone('M220 314V124L243 94V314Z','#207fa1')+line('M233 110V300M225 118V299M217 133V304M209 143V309',1.5))],
 ['Overlap the base with nearer buildings. Make their shapes larger and their outlines stronger.','ضع مباني قريبة أمام قاعدة البرجين. كبّر أشكالها وارسم حدودها بخطّ أثقل.',mask(fronts,'#3d527c',3.2)+mask(deck,'#ffb564',3.3)+mask('M19 323H501V332H19Z','#42385f',2.3)],
 ['Drop a reflection straight below each tower. Break the dark shapes into short, staggered strips.','ضع انعكاس كلّ برج تحته مباشرة. قطّع الأشكال الداكنة إلى شرائط أفقية متزحزحة.',tone(reflection,'#226986')+line('M156 340H248M178 347H215M216 354H241M187 363H231M208 373H222M309 341H401M342 349H376M330 356H390M317 367H376M352 378H363',2.2)],
 ['Set a small boat in front of the sun’s reflection. Thicken the nearer side of the hull.','ارسم قارباً صغيراً أمام انعكاس الشمس. زِد سماكة جانب الهيكل الأقرب إليك.',mask('M50 367Q109 379 170 365L148 384H74Z','#512f53',3.5)+line('M64 375Q105 384 160 373',2)],
 ['Raise a mast across the shore. Curve a large sail on one side and tuck a smaller sail behind.','ارفع الصاري ليقطع خطّ الشاطئ. قوّس شراعاً كبيراً على جانب وضع شراعاً أصغر خلفه.',line('M105 372V267',3)+mask('M101 276L49 358Q80 351 101 364Z','#fff4d7',2.8)+mask('M111 290Q150 322 159 357L111 361Z','#ffbd6d',2.8)],
 ['Shade the lower fold of the sail. Leave a warm edge facing the sun and anchor the boat with a dark reflection.','ظلّل طيّة الشراع السفلى. اترك الحافّة المواجهة للشمس مضيئة وثبّت القارب بانعكاس داكن.',tone('M53 354Q89 346 100 321V360Q77 350 53 354Z','#f5bb77')+line('M91 342L98 335M85 352L99 339M90 354L99 345M95 356L99 352',1.5)+tone('M62 390H165L137 396H80Z','#205270')+line('M67 390H153M93 396H133M107 401H144',2.3)],
 ['Erase the guides. Widen the ripples toward the bottom of the page. Keep a column of broken light under the sun.','امسح خطوط المساعدة. وسّع التموّجات كلّما اقتربت من أسفل الصفحة، واترك لمعات متقطّعة تحت الشمس.',line('M24 343H54M31 361H43M135 337H150M230 385H279M414 347H439M450 360H485M372 394H449M275 409H388M165 422H245M41 406H69M56 416H98M120 408H154M179 389H198',2.4)],
 ['Add a few birds to balance the open sky. Check the contrast between the distant roofs and the boat.','وزّع بضعة طيور لتوازن الفراغ في السماء. قارن عتمة القارب بلون الأسطح البعيدة.',line(birds,3.1)]
],finish:
 paint('M54 168h89l19 4H51ZM59 194h40l-7 4H48ZM358 84h110l-21-4h-70ZM395 92h93l-22 4h-58Z','#ffe0ad')+
 both(paint(slash,'#86f0e6')+repeat(12,i=>row(115+i*15.5,1.05))+line('M243 94V302',2.1)+light(231,261,5)+light(196,230,4))+
 light(46,271,6)+light(55,268,6)+light(86,293,3)+light(458,235,9)+light(466,235,9)+light(410,280,4)+
 repeat(11,i=>paint('M'+(205+i*15)+' 317h9v5h-9Z',ink))+
 paint('M34 400H96L64 405H37ZM70 410H136L118 414H68ZM54 420H174L134 426H86ZM173 380H246L218 383H186ZM240 394H283L269 398H221ZM398 375H459L427 379H388ZM420 412H485L463 416H412Z','#ffc873')+
 paint('M86 402h45l-12 3H72ZM49 426h93l-22 3H62ZM185 368h19l-7 3H180ZM305 390h23l-6 3H298ZM459 383h36l-12 3H455Z',white)+
 twinkle(191,192,1.1)+twinkle(371,219,.9)+twinkle(236,136,.5)+twinkle(354,404,.7)+twinkle(159,411,.6)
});
})();
