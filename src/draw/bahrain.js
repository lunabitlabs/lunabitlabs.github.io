// Al Fateh Grand Mosque, Manama. Front view, with a single open gallery
// per minaret and the smaller entrance dome in front of the ribbed dome.
(()=>{
 const stone='#ffedc9',lit='#fff9e6',ochre='#e5b375',sand='#f4ce94',clay='#b97d58',
       shade='#8f5d50', recess='#4f4050', dark='#322e45',brass='#ffb630';
 const attr=(c,w,k)=>' fill="'+(c||'none')+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':c&&w?' class="mask"':'');
 const p=(d,c,w=2.5,k)=>'<path d="'+d+'"'+attr(c,w,k)+'/>';
 const r=(x,y,w,h,c,s=2.3,k)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+attr(c,s,k)+'/>';
 const dot=(x,y,a,c,s=1.2,k)=>'<circle cx="'+x+'" cy="'+y+'" r="'+a+'"'+attr(c,s,k)+'/>';
 const l=(d,w=1.8)=>p(d,null,w),wash=(d,c)=>p(d,c,0),tone=(d,c)=>p(d,c,0,'tone');
 const guide=d=>p(d,null,1.7,'guide');
 const g=(t,b)=>'<g transform="'+t+'">'+b+'</g>';
 const at=(x,y,b)=>g('translate('+x+' '+y+')',b);
 const row=(coords,b)=>coords.map(x=>at(x,0,b)).join('');
 const run=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const both=s=>row([106,414],s);
 const mirror=s=>s+g('translate(520 0) scale(-1 1)',s);
 const finial=(x,y,s=1)=>at(x,y,g('scale('+s+')',l('M0 0V-16',1.45)+
   dot(0,-4,2.45,brass)+dot(0,-10,1.85,brass)+dot(0,-18,3.2,null,1.35)));
 const frame='M15 16H505V448H15Z';
 const sky=p(frame,'#62bae5',3.5)+wash('M17 130Q162 115 301 144T503 138V288H17Z','#83d3f0')+
   wash('M17 202Q160 221 293 205T503 211V294H17Z','#abe4ed')+
   wash('M17 251Q95 228 205 250H334Q401 248 503 232V310H17Z','#d5f2ee')+
   wash('M17 175Q36 156 58 162Q75 143 92 170L110 178H17ZM420 224Q441 194 463 206Q483 176 503 189V224Z','#e3f7f9');
 // Each tower has two faceted stone sections joined by a sloping shoulder.
 const shaft=p('M-15 280V209L-12 197V106H12V197L15 209V280Z',stone,2.35)+
   wash('M-13.8 275V209L-11 197V108H-5V197L-6 209V275Z',lit)+
   wash('M5 108H11V197L14 209V275H6V209L5 197Z',ochre)+
   wash('M-11 108H11V119L-11 115Z M-11 197H11L14 209H-14Z',sand)+
   l('M-5 109V197L-6 209V273M5 109V197L6 209V273',1.05);
 const lancet=(y,h)=>at(0,y,p('M-2.7 '+h+'V4Q-2.7 1 0 0Q2.7 1 2.7 4V'+h+'Z',recess,1.35)+
   at(0,h,p('M-4 1H4L2 6H-2Z',ochre,1.2)+l('M-4 3H4',1)));
 const slots=lancet(122,62)+lancet(219,47)+
   p('M12 184H14.5V188L12 192Z M-12 184H-14.5V188L-12 192Z',sand,1.25);
 const mesh=(y,n)=>run(n,i=>at(0,y+4.75*i,wash('M-1.7 0L0 -2L1.7 0L0 2Z',sand)));
 // Fluted brackets, projecting circular balcony, one ring of short arches.
 const ledge=p('M-18 95Q0 92 18 95V101L13 107Q0 105 -13 107L-18 101Z',stone,1.9)+
   wash('M-17 100Q0 97 17 100L13 106Q0 103 -13 106Z',clay)+
   l('M-17 100Q0 97 17 100M-15 103Q0 100 15 103',1.25);
 const arcade=r(-14,80,28,13,stone,1.65)+
   wash('M-13 81H13V87Q0 83 -13 87Z',ochre)+
   row([-10.8,-5.4,0,5.4,10.8],p('M-1.75 93V87Q-1.75 85 0 84.5Q1.75 85 1.75 87V93Z',dark,.72))+
   p('M-17 81V76Q-15 73 -8 72H8Q15 73 17 76V81Q0 79 -17 81Z',stone,1.85)+
   wash('M2 73Q15 74 16 76V80L8 79L6 75Z',ochre)+l('M-16 77Q0 74 16 77',1.25);
 const cap=p('M-10 72Q-7 69 -8 64H8Q7 69 10 72Z',sand,1.65)+
    p('M-8.8 63C-8.8 49 8.8 49 8.8 63Z',stone,1.85)+
    wash('M0 53Q7 54 8 62H4Q5 57 0 53Z',ochre)+
    l('M-10 63H10M-9 66H9',1.65)+finial(0,52,.91);
 const dome=p('M194 222C194 185 223 157 260 157C297 157 326 185 326 222Z',stone,2.7)+
    wash('M198 219Q202 174 246 160Q219 170 214 219Z',lit)+finial(260,157,.95);
 const ribs=l('M260 158V192M258 158C243 162 233 187 233 220M262 158C277 162 287 187 287 220M257 158C228 162 210 190 210 220M263 158C292 162 310 190 310 220',1.25);
 const ornament=mirror(run(3,i=>at(209+9*i,217,l('M-5 0L0 -12L5 0M-3 0L0 -6L3 0',1))));
 const rear=r(124,228,272,61,sand,2.3)+r(143,223,234,62,stone,2.2)+
    r(175,218,170,62,stone,2.35)+wash('M125 233H395V242L125 239ZM177 225H343V234L177 232Z',ochre)+
    l('M125 233H143M377 233H395M144 229H175M345 229H376M176 225H344',1.55)+
    mirror(r(179,218,25,63,stone,1.75)+wash('M199 223H203V274H199Z M205 230L214 244V276H205Z',ochre)+
    r(177,217,29,6,sand,1.4));
 const clerestory=p('M-5 264V251Q-5 245 0 243Q5 245 5 251V264Z',shade,1.4)+
    wash('M-3 262V252Q-3 248 1 246Q3 248 3 251V262Z',recess);
 const wing=r(17,276,486,99,stone,2.4)+r(17,273,486,8,sand,1.85)+
    wash('M18 282H502V290L18 287Z',ochre)+
    mirror(wash('M17 288H28V372H17ZM199 282H215V374H199Z',sand)+
     l('M29 288V374M199 289V374',1.55));
 const sideDome=mirror(p('M36 273C36 244 80 244 80 273Z',stone,2.05)+finial(58,251,.68)+r(32,271,52,5,sand,1.6));
 const leftWindows=[45,72,99,126,153,180],rightWindows=leftWindows.map(x=>520-x);
 const screen=p('M-10 374V309Q-10 297 0 294Q10 297 10 309V374Z',ochre,1.85)+
    p('M-7 360V309Q-7 301 0 298Q7 301 7 309V360Z',recess,1.35)+
    wash('M-6 359V309Q-6 304 0 300Q-4 308 -3 314V359Z',shade)+
    wash('M-9 361H9V372H-9Z',sand);
 const pattern=l('M-6 316L6 329L-6 342L6 355M6 316L-6 329L6 342L-6 355',1.1);
 const trellis=run(4,i=>at(0,312+13*i,wash('M-6.6 4L0 -3.7L6.6 4L0 11.7ZM-5.1 4L0 10L5.1 4L0 -2Z',sand)+
    dot(0,4,1.45,sand,0)));
 // The front pavilion overlaps the main dome. Its arch is recessed twice.
 const porchDome=p('M221 246C221 196 299 196 299 246Z',lit,2.3)+
    wash('M260 210Q292 212 298 245H282Q283 219 260 210Z',sand)+finial(260,208.5,.75);
 const porch=r(204,250,112,126,sand,2.4)+r(214,244,92,132,stone,2.4)+
    r(212,243,96,8,lit,1.95)+
    wash('M215 252H305V263L215 258Z M307 252H315V374H307Z',ochre)+
    l('M215 259H305M204 257H213M307 257H316',1.5);
 const portal=p('M230 376V307Q230 281 260 272Q290 281 290 307V376Z',clay,2.45)+
    wash('M231 375V307Q231 281 260 274Q243 286 243 307V375Z',shade)+
    wash('M260 274Q288 282 289 307V375H283V307Q283 286 260 274Z',ochre)+
    p('M238 376V310Q238 291 260 283Q282 291 282 310V376Z',recess,1.75)+
    wash('M239 375V310Q239 291 260 284Q247 293 247 311V375Z',dark);
 const doors=r(243,326,34,50,dark,1.9)+r(246,329,28,47,'#884637',1.3)+
    l('M260 329V375M246 339H274M246 364H274',1.35)+
    dot(256,352,1.35,brass,.9)+dot(264,352,1.35,brass,.9);
 const lamp=l('M260 285V303',1.7)+p('M254 307L260 302L266 307L264 318H256Z',brass,1.65)+
    l('M254 307H266M256 318L260 321L264 318',1.1);
 const bands=mirror(r(205,330,24,15,sand,1.4)+l('M208 334H214V341H211V337M217 334H226V341H220V337H223',1.3));
 const steps=r(18,374,484,5,sand,1.8)+r(161,376,198,6,lit,1.9)+r(151,382,218,6,stone,1.9)+r(142,388,236,7,lit,1.9)+
   l('M182 376L169 395M338 376L351 395',1.6);
 const ground=r(17,372,486,74,'#f9ddb5',0)+
   wash('M17 399H503V404H17ZM17 427H503V439H17Z',lit)+
   wash('M196 396H324L407 446H113Z','#fff5dc');
 const vanishingY=348;
 const paving=[-202,-101,0,101,202].map(dx=>'M'+(260+dx)+' 447L'+(260+dx*47/99).toFixed(1)+' 395').join('');
 const shrub=p('M18 386V363Q23 350 35 360Q44 344 57 357Q69 349 77 365Q93 360 98 382V388Z','#529a7d',2.3)+
   wash('M19 363Q25 355 35 361Q45 346 57 358Q70 351 77 366Q90 361 95 378Q80 366 71 375Q61 361 49 369Q37 361 19 374Z','#afd96b')+
   wash('M19 379Q33 372 45 379Q64 369 73 383Q86 372 96 383V388H19Z','#246765')+
   r(17,385,82,9,ochre,1.8)+r(17,382,84,5,lit,1.5);
 const lampPost=p('M-4 398L-2 376V303H2V376L4 398Z','#376369',1.9)+
   r(-7,397,14,4,'#50797b',1.9)+p('M-7 290H7L4 303H-4Z',brass,1.95)+
   p('M-8 290L0 282L8 290Z','#437778',1.95)+l('M0 282V277M0 290V303M-4 306H4',1.55);
 const shadows='<g opacity=".47">'+tone('M263 159C297 159 324 188 324 217H300Q303 177 263 159Z',clay)+'</g>'+
   l('M282 165Q313 181 316 209M299 176Q318 193 320 212',1.12)+
   '<g opacity=".33">'+tone('M316 281L344 310V373H316Z','#77453a')+'</g>'+
   tone('M267 211Q295 217 298 242H289Q287 222 267 211Z',ochre)+
   tone('M144 396H379L403 407H178Z M18 395H99L128 405H18Z M420 395H502V405H448Z M108 401L142 415H156L119 401Z M401 401L432 415H446L413 401Z','#d39d79')+
   l('M145 397L178 407H249M378 396L403 407H332M110 401L143 415H156M401 401L433 415H446',1.45);
 const parapet=(x,y,n)=>run(n,i=>at(x+i*5,y,wash('M0 0H2.4V4H0Z',shade)));
 const lesson=[];
 const add=(en,ar,svg,title,caption)=>lesson.push([en,ar,svg,title,caption]);
 add('Draw a frame. Mark a vanishing point on the centre line about three quarters of the way down.',
 'ارسم إطاراً وحدّد نقطة تلاشي على خطّ المنتصف عند ثلاثة أرباع الارتفاع تقريباً.',
 sky+ground+guide('M260 27V442M20 348H500')+dot(260,vanishingY,4,null,1.8,'guide'),'Set eye level','حدّد مستوى النظر');
 add('Divide the bottom edge evenly. Draw light lines from the marks to the vanishing point.',
 'قسّم الحافّة السفليّة بالتساوي. ارسم خطوطاً خفيفة من العلامات إلى نقطة التلاشي.',
 guide([-202,-101,0,101,202].map(x=>'M260 348L'+(260+x)+' 447').join(''))+l('M142 395H378'),'Plan the forecourt','خطّط الساحة');
 add('Trace the joints up to the steps. Space the rows of paving closer together in the distance.',
 'ارسم فواصل البلاط حتّى الدرج. قلّل المسافات بين الصفوف كلّما ابتعدت عنك.',
 l(paving+'M17 404H503M17 420H503M17 441H503',1.55),'Show depth','أظهر العمق');
 add('Mark the two minaret axes equally far from the centre. Cross them at the shoulders and just below the balconies. Mark a wide box for the dome.',
 'حدّد محورَي المئذنتين على بُعد متساوٍ من الوسط. ارسم خطّين عند الكتفين وتحت الشرفتين. حدّد مستطيلاً عريضاً للقبّة.',
 guide('M106 31V275M414 31V275M86 106H434M86 197H434M194 220V157H326V220Z'),'Position the minarets','حدّد موضع المئذنتين');
 add('Start with two broad shafts. Slope the shoulders in, then draw the narrower upper shafts. Add the vertical edges.',
 'ابدأ بقاعدتين عريضتين وضيّق كلّاً منهما عند الكتف. مدّ الجزء العلويّ الأضيق ثم ارسم حوافّه الرأسيّة.',
 both(shaft),'Faceted stone towers','أوجه المئذنتين');
 add('Set a tall, narrow arched window into each section. Add a little stone bracket beneath the upper window.',
 'ارسم في كلّ جزء نافذة مقوّسة طويلة وضيّقة. ضع حاملاً حجريّاً صغيراً تحت النافذة العليا.',
 both(slots),'Recessed windows','نوافذ غائرة');
 add('Flare the stone out into one balcony on each tower. Bow the lines gently to make the balconies look round.',
 'وسّع أعلى كلّ مئذنة لتشكّل شرفة واحدة. قوّس خطوط الشرفتين قليلاً لإظهار استدارتهما.',
 both(ledge),'Curved balconies','شرفتان مستديرتان');
 add('Above each balcony, draw a low ring of open arches. Let the roof project beyond them on both sides.',
 'ارسم فوق كلّ شرفة صفّاً دائريّاً من الفتحات المقوّسة القصيرة. مدّ السقف قليلاً خارجها من الجانبين.',
 both(arcade),'Open galleries','عقود المئذنتين');
 add('Step the top in again. Add a tiny rounded dome, two beads and a ring on the axis of each minaret.',
 'ضيّق القمّتين ثانيةً. ارسم قبّة صغيرة مستديرة وكرتين وحلقة على محور كلّ مئذنة.',
 both(cap),'Crown the minarets','توّج المئذنتين');
 add('Fit the main dome into the guide box. Run the ribs from the top to the rim, curving them more near the edges.',
 'ارسم القبّة الكبرى داخل المستطيل. مدّ أضلاعها من القمّة إلى الحافّة وزد انحناءها نحو الجانبين.',
 dome+ribs,'The ribbed dome','أضلاع القبّة الكبرى');
 add('Step the high walls down on both sides. Draw pairs of small arched windows between the raised corners.',
 'اخفض الجدران العالية تدريجيّاً على الجانبين. ارسم النوافذ المقوّسة الصغيرة في أزواج بين الزوايا البارزة.',
 rear+mirror(row([155,169,216,231],clerestory)),'The prayer hall','قاعة الصلاة');
 add('Draw one low wall in front of the towers. Add a small half dome at each end.',
 'ارسم جداراً منخفضاً أمام المئذنتين. أضف قبّة صغيرة على كلّ طرف.',
 wing+sideDome,'The outer wall','الجدار الخارجيّ');
 add('Draw six tall arches on the left. Leave equal gaps.',
 'ارسم ستة أقواس طويلة يسارًا. اترك فراغات متساوية بينها.',
 row(leftWindows,screen),'Six arches','ستة أقواس');
 add('Copy the six arches on the right. Keep the middle clear.',
 'كرّر الأقواس الستّة يمينًا. اترك الوسط فارغًا.',
 row(rightWindows,screen),'Matching arches','أقواس متماثلة');
 add('Bring the entrance forward with a tall rectangular block. Let its smaller dome hide the bottom of the large one.',
 'أبرز المدخل بكتلة مستطيلة عالية. اجعل قبّته الأصغر تحجب أسفل القبّة الكبرى.',
 porchDome+porch,'The entrance dome','قبّة المدخل');
 add('Join two curves at the tip of the entrance arch. Repeat the arch further inside to show the depth of the porch.',
 'صِل منحنيين عند قمّة عقد المدخل. كرّر العقد في الداخل لإظهار عمق الرواق.',
 portal,'A deep entrance','عمق المدخل');
 add('Divide the door down the middle. Hang a lantern above the seam and add a band of square patterns on each side.',
 'اقسم الباب من المنتصف وعلّق فانوساً فوق الخطّ الفاصل. أضف شريطاً بزخارف مربّعة على كلّ جانب.',
 doors+lamp+bands,'Door and lantern','الباب والفانوس');
 // The inset is a temporary guide. The dotted frame and enlarged pattern disappear together.
 const lattice=pattern+trellis;
 const inset=dot(176,89,42,null,2,'guide')+
   guide('M165 55L187 77L165 99L187 121M187 55L165 77L187 99L165 121').replace('stroke-width','style="stroke-dasharray:none" stroke-width');
 add('Look at the big example. Cross two zigzags in the first window.',
 'انظر إلى المثال المكبّر. ارسم خطّين متعرّجين يتقاطعان في أوّل نافذة.',
 inset+at(45,0,lattice),'Cross two zigzags','خطّان متعرّجان');
 add('If you like, copy the diamonds in the other windows.',
 'إن أحببت، كرّر المعيّنات في النوافذ الأخرى.',
 row(leftWindows.slice(1).concat(rightWindows.slice().reverse()),lattice),'Extra patterns','زخارف إضافيّة');
 add('Add three little points on each side of the big dome.',
 'أضف ثلاثة رؤوس صغيرة على كلّ جانب من القبّة الكبيرة.',
 ornament,'Dome details','زخرفة القبّة');
 add('Make the steps wider as they come towards you. Keep the joints pointing towards the vanishing point.',
 'وسّع الدرجات كلّما اقتربت منك ووجّه فواصلها نحو نقطة التلاشي.',
 steps,'Widen the steps','وسّع الدرج');
 add('Erase the guides. Frame the entrance with two lamps. Set their feet below the steps and curve low shrubs around the corners.',
 'امسح خطوط المساعدة. ضع مصباحين على جانبَي المدخل واجعل قاعدتيهما أسفل الدرج. ارسم شجيرات منخفضة في الركنين.',
 mirror(shrub+at(112.5,0,lampPost)),'Forecourt lamps','مصابيح الساحة');
 add('Light comes from the left. Hatch the curve of the large dome and cast the porch and lamp shadows to the right.',
 'يأتي الضوء من اليسار. ظلّل القبّة الكبرى بخطوط منحنية ومدّ ظلال المدخل والمصباحين إلى اليمين.',
 shadows,'Light and shade','الضوء والظلّ');
 register({id:'fateh',level:5,title:['Al Fateh Grand Mosque','جامع الفاتح الكبير'],steps:lesson,
   finish:both(mesh(127,12)+mesh(223,9))+
    mirror(parapet(21,275,37)+parapet(146,224,6)+parapet(180,218,5))+parapet(215,245,19)+
    wash('M248 342H250V361H248ZM262 342H264V361H262Z','#df9652')});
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
const leftArch='M260 230Q245 235 237 243Q223 243 220 255Q207 257 207 269Q196 272 199 285V317';
const rightArch='M260 230Q275 235 283 243Q297 243 300 255Q313 257 313 269Q324 272 321 285V317';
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
const palmTrunk=(x,y,s)=>g(x,y,s,
 p('M-11 155Q0 70-3 0H4Q6 78 10 155Z','#be8151',3.2)+
 tone('M3 16L8 153H0Z','#83504b')+
 l('M-3 38L3 41M-4 61L3 65M-5 86L5 91M-7 114L6 120M-8 140L5 147',2));
const palmLeaves=(x,y,s)=>g(x,y,s,
 p('M0 0Q-30-37-54-4Q-34-13-13 1Q-48-1-49 33Q-35 16-14 12Q-35 28-26 55Q-18 28 0 17Q12 36 11 52Q31 38 17 15Q36 21 45 38Q51 7 19 4Q37-6 57 1Q38-30 6-6Q13-33 31-43Q6-47-3-21Q-14-50-39-41Q-13-26 0 0Z','#279989',3.6)+
 flat('M1 6Q-26-21-48-8Q-32-24-7-8L-16-29Q-1-25 1 6M2 3Q18-40 27-41Q11-39 1-14ZM6 2Q33-19 50-4Q31-12 6 2','#91ce78')+
 l('M-35 16Q-20 6-5 6M6 7Q28 6 36 21M-17 30L-3 12M15 31L7 14',2.4)+
 oval(-4,10,4,6,'#e78d35',2)+oval(4,12,4,6,'#ffba45',2));
const shrubs=g(0,0,1,p('M27 323Q22 305 41 308Q39 290 55 294Q63 274 78 293Q90 288 93 303Q110 289 118 305Q136 298 137 323Z','#32927a',3)+
 flat('M30 317Q32 310 46 312Q43 294 58 300Q68 280 77 299Q90 289 90 307Q75 301 62 315Q50 308 30 317Z','#98cd68')+
 l('M58 319L60 307M60 317L70 309M98 316Q103 304 114 312',2.4));
const jets='M249 343Q224 306 188 377M271 343Q296 306 332 377';
const capShadow='M92 149H107V157H92ZM157 149H169V157H157ZM107 154H157V160H107ZM169 141H199V148H169ZM199 136H321V142H199ZM321 141H351V148H321ZM351 149H363V157H351ZM363 154H413V160H363ZM413 149H428V157H413Z';
register({id:'bab',level:5,title:['Bab Al Bahrain','باب البحرين'],steps:[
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
 ['Start at the peak in the middle. Curve down the left in four bumps.','ابدأ من القمّة في الوسط. انزل بأربعة أقواس صغيرة على اليسار.',
 l(leftArch,4)],
 ['Start at the peak again. Match the curves on the right.','عُد إلى القمّة. كرّر الأقواس على اليمين.',
 l(rightArch,4)+tone(leftArch+'H321V285Q324 272 313 269Q313 257 300 255Q297 243 283 243Q275 235 260 230Z',dark)],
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
 ['Draw two tall palm trunks. Hide their bases behind low bushes.','ارسم جذعَي نخلتين طويلين. أخفِ أسفل الجذعين خلف شجيرات قصيرة.',
 palmTrunk(60,172,.96)+palmTrunk(460,184,.87)+pair(shrubs)],
 ['Fan out curved leaves from each treetop. Add two dates under each fan.','ارسم سعفًا مقوّسًا ينتشر من قمّة كلّ نخلة. أضف تمرتين تحت السعف.',
 palmLeaves(60,172,.96)+palmLeaves(460,184,.87)],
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
 const brace=(s,i)=>{
  const d=depths[i+1],a=depths[i]*1.05,b=d*.95;
  const x='M'+pt(s,a,.49)+side(s,b,.88)+'M'+pt(s,a,.88)+side(s,b,.49);
  return ink(x,1.1+d*.042)+p(x,'none',.7+d*.02).replace('fill="none"','fill="none" stroke="'+wood+'"');
 };
 step('Join the posts','صِل القوائم',
 'Join the tops of the posts on each side. Add a low rail too.',
 'صِل قمم الأعمدة على كلّ جانب. ارسم حاجزًا ثانيًا أسفل الأوّل.',
 atBoth(s=>rail(s,.36,.45)+rail(s,.89,.96)+depths.slice(3).map(d=>dot(299+s*.8*d,255+d*.40,d*.013)).join('')));
 step('The first X','أوّل تقاطع',
 'Cross two lines in the nearest gap on the left.',
 'ارسم خطّين متقاطعين في أقرب فراغ على اليسار.',
 brace(-1,4));
 step('Towards the gate','نحو البوّابة',
 'Repeat on both sides. Leave the tiniest gaps empty.',
 'كرّر التقاطع على الجانبين. اترك أصغر الفراغات فارغة.',
 brace(-1,3)+brace(-1,2)+brace(1,4)+brace(1,3)+brace(1,2));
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
