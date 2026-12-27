// A study of reflected light and a two-point street corner.
(()=>{
const {lesson,p,e,c,r,l,fill,shade,guide,solid,group,repeat}=DoodleArt;
const ink='#352942',gold='#ffbc4c',butter='#ffdf7e',cream='#fffae9',pink='#ff7975',red='#e64151',cherry='#982c43',lime='#9ada7e',teal='#1bb8ac',navy='#244660';
const at=(x,y,s)=>group('translate('+x+' '+y+')',s);
const glow=(d,w,col)=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>';
const shine=(x,y,u)=>at(x,y,group('scale('+u+')',fill('M0 -14Q2 -1 12 0Q2 1 0 14Q-2 1 -12 0Q-2 -1 0 -14Z',cream)));
{
const left='M247 148C189 119 101 146 97 245Q94 333 171 396Q208 426 270 402';
const right='M270 402C332 440 398 395 419 293C447 157 356 98 273 146L261 151';
const topping='M97 245C101 146 189 119 247 148L261 151L273 146C356 98 447 157 419 293Q401 311 399 270Q398 248 374 254C349 260 378 344 339 346C309 345 332 299 316 293C294 284 303 317 282 316C254 315 289 259 249 259C215 258 248 337 200 333C171 329 198 278 168 271Q153 267 150 288C143 318 114 299 115 262Q115 240 97 245Z';
const glint='M134 221Q144 167 202 165Q179 171 172 189L159 193L153 213Z';
const stick='M234 151L193 37Q189 23 204 19Q217 16 221 28L263 152';
const leftLoop='M229 115Q136 126 145 83Q148 48 227 95Z';
const rightLoop='M252 106Q293 34 320 57Q344 91 255 119Z';
const gradients='<defs><radialGradient id="redApple" cx=".33" cy=".4" r=".65"><stop stop-color="#ff7b5e"/><stop offset=".6" stop-color="#ff3945"/><stop offset="1" stop-color="#9f1939"/></radialGradient><radialGradient id="butterscotch" cx=".35" cy=".28" r=".71"><stop stop-color="#ffcd55"/><stop offset=".55" stop-color="#e98124"/><stop offset="1" stop-color="#a93919"/></radialGradient></defs>';
lesson('caramel',4,['Glossy caramel apple','تفّاحة بالكراميل اللامع'],[
 ['Sketch a wide oval low on the page. Mark the top and bottom dents.','ارسم شكلًا بيضاويًّا عريضًا أسفل الصفحة. حدّد نقرتين، فوق وتحت.',guide('M99 273C99 93 420 93 420 273C420 454 99 454 99 273ZM243 150H276M253 402H284')],
 ['Start at the top dent. Bow out on the left, then curl under.','ابدأ من النقرة العلويّة. انحنِ يسارًا ثم التفّ من الأسفل.',fill(left+right.slice(8)+'Z','url(#redApple)')+fill(topping,'url(#butterscotch)')+l(left,4.6)],
 ['Sweep up the right side. Bring it back down into the top dent.','اصعد بقوس على اليمين ثم عُد إلى النقرة العلويّة.',l(right+'L247 148',4.6)],
 ['Lean the stick to the left. Round its tip. Keep the sides parallel.','أمِل العود إلى اليسار ودوّر طرفه. حافظ على توازي الجانبين.',p(stick,'#ffd68a',4.4)+fill('M205 23L218 28L260 148L249 150Z','#d88840')],
 ['At the stick, draw a small knot. Loop a ribbon out to the left.','ارسم عقدة صغيرة حول العود، ثم ارسم حلقة إلى اليسار.',r(222,92,35,32,9,teal,4)+p(leftLoop,teal,4)],
 ['Loop the other side upwards. Add a fold inside each loop.','ارفع الحلقة الثانية قليلًا. أضف طيّة في كلّ حلقة.',p(rightLoop,teal,4)+l('M183 93Q202 91 224 105M255 110Q267 90 290 83',3)],
 ['On the left, draw two caramel drips. Make the second one longer.','على اليسار، ارسم قطرتين من الكراميل. اجعل الثانية أطول.',l('M97 245Q115 240 115 262C114 299 143 318 150 288Q153 267 168 271C198 278 171 329 200 333C248 337 215 258 249 259',4)],
 ['Finish the wavy edge. Alternate short and long drips.','أكمل الحافّة المتموّجة. بدّل بين القطرات القصيرة والطويلة.',l('M249 259C289 259 254 315 282 316C303 317 294 284 316 293C332 299 309 345 339 346C378 344 349 260 374 254Q398 248 399 270Q401 311 419 293',4)],
 ['Erase the guides. Mark a bright patch on the upper left.','امسح خطوط المساعدة. حدّد بقعة مضيئة أعلى اليسار.',p(glint,cream,1.7)+c(145,232,5,cream,1.7)],
 ['Shade below each long drip. Keep the shadows narrow.','ظلّل تحت كلّ قطرة طويلة. اجعل الظلّ رفيعًا.',shade('M183 317Q203 365 230 305Q215 377 183 317Z M322 324Q345 380 363 305Q360 386 327 350Z',cherry)],
 ['Darken the lower right side. Follow the curve of the apple.','غمّق أسفل اليمين متتبّعًا انحناء التفّاحة.',shade('M292 399Q363 392 396 310Q399 348 367 383Q335 416 292 399Z','#751d3b')],
 ['Under the bow, add a small curved shadow where the stick goes in.','تحت الشريطة، ارسم ظلًّا صغيرًا مقوّسًا عند دخول العود.',shade('M211 151Q255 182 313 136Q266 181 238 176Z','#ac401d')+l('M224 150Q255 165 290 143',3)],
 ['Add thin highlights on the drips. Leave them white.','ارسم لمعات رفيعة على القطرات واتركها بيضاء.',p('M196 285Q197 302 200 311Q207 301 204 288Z',cream,1.4)+p('M333 294Q337 312 333 327Q343 321 341 299Z',cream,1.4)],
 ['Add short, curved strokes in the shade. Let them grow lighter.','أضف خطوطًا قصيرة مقوّسة في الظلّ. خفّفها تدريجيًّا.',repeat(7,i=>l('M'+(297+i*8)+' '+(393-i*i*.78)+'q9 -4 14 -11',2.4-i*.17))],
 ['Draw a soft oval shadow stretching to the right.','ارسم ظلًّا بيضاويًّا خفيفًا يمتدّ إلى اليمين.',shade('M165 393Q22 421 239 434Q466 441 481 415Q492 399 374 391Q330 432 270 404Q196 431 165 393Z','#c88d88')]
],gradients+glow('M175 70Q153 64 155 87M269 87Q297 53 309 62',5,'#90f1d8')+
 fill('M151 99Q182 110 221 103L224 112Q169 127 151 99ZM261 109L321 74Q322 95 261 114Z','#07767c')+
 fill('M254 139L244 125L253 121L260 142Z','#9f5927')+
 fill('M314 147Q398 141 411 234Q390 179 323 174Z','#ffb64e')+
 glow('M126 204Q140 173 165 162',4,'#ffe292')+glow('M315 157Q368 158 388 198',6,'#ffda79')+
 glow('M122 326Q149 377 188 391',9,'#ff7f6c')+glow('M152 353L164 368',5,cream)+
 glow('M380 269Q381 290 377 298',5,'#ff9788')+glow('M284 196Q266 210 234 192',3,'#ffa43a')+
 shine(184,173,1.1)+shine(386,190,.64)+shine(208,44,.52),
 [5,'A bright spot beside a dark patch makes caramel look shiny. Find both on the same drip.','تبدو القطرة لامعة عندما تتجاور بقعة فاتحة وأخرى داكنة. هل تجد الاثنتين على قطرة واحدة؟','Dip a different fruit in chocolate. Where will the drips go?','اغمس فاكهة أخرى في الشوكولاتة. أين ستسيل القطرات؟']);
}
// Extend the edges of the two walls towards two different points off the page.
{
const frame='M14 16H506V448H14Z',oat='#ffdfa1',berry='#b63c54',patina='#137b80',light='#99e8d5';
const sky=fill('M16 252H504V446H16Z','#e4b18a')+fill('M16 218Q69 194 121 244L127 264L16 285Z','#82bd9a')+fill('M448 231Q480 203 504 208V266L455 277Z','#8cc9ad');
const top='M62 138L314 61L455 124',base='M62 354L314 416L455 349';
const wall=fill(top+'V349L314 416L62 354Z',oat)+fill('M314 61L455 124V349L314 416Z','#e49364');
const pavement='M15 374L316 446L505 359';
const door='M333 407V208L397 218V376Z';
const glass='M345 295V226L385 231V286Z';
const panel='M86 237L283 222V362L86 326Z';
const roof='M53 137L313 54L464 123V136L314 73L53 151Z';
const awning='M69 195L302 158L294 216L39 237Z';
const breads=[[114,294],[151,298],[190,303]];
const bun=([x,y],i)=>at(x,y,group('rotate(7) scale('+(1+i*.1)+')',p('M-16 1Q-17 -13 0 -14Q16 -12 16 1Z',gold,2.2)+l('M-7 -11L-3 -6M1 -12L5 -7',1.45)));
const portion=(x,y,scale)=>at(x,y,group('rotate(7) scale('+scale+')',r(-15,-18,30,19,2,'#ffac8b',2)+p('M-16 -13V-22Q-7 -29 0 -22Q7 -17 16 -23V-13Q9 -9 1 -13Q-5 -17 -16 -13Z',cream,2)+c(1,-27,4,red,1.8)));
const stripe=i=>{
 const xa=69+233*i/7,xb=39+255*i/7,ya=195-37*i/7,yb=237-21*i/7;
 return [xa,ya,xb,yb];
};
const scallop=i=>{
 const [, ,x,y]=stripe(i),[,,b,d]=stripe(i+1);
 return p('M'+x+' '+y+'v10q18 25 '+(b-x)+' -3v-10Z',i%2?cream:red,2.4);
};
lesson('bakery',5,['The corner bakery','مخبز على الزاوية'],[
 ['Draw a frame. Mark a light horizon and a tall line right of centre.','ارسم إطارًا وخطّ أفق خفيفًا. أضف خطًّا رأسيًّا يمين الوسط.',p(frame,'#85d7ed',3.8)+sky+wall+guide('M15 255H505M314 29V446')],
 ['Draw the nearest corner. Leave room above and below it.','ارسم زاوية المبنى الأقرب إليك. اترك فراغًا فوقها وتحتها.',l('M314 61V416',4)],
 ['From the top, slope two roof lines down towards the horizon.','من أعلى الزاوية، أمِل خطَّي السقف نزولًا نحو الأفق.',l(top,3.8)],
 ['From the bottom, slope two lines up towards the horizon.','من أسفل الزاوية، أمِل خطّين صعودًا نحو الأفق.',l(base,3.5)],
 ['Join the ends with upright lines. Both far edges are shorter.','صِل الأطراف بخطّين رأسيّين. الحافّتان البعيدتان أقصر.',l('M62 138V354M455 124V349',3.6)],
 ['Draw the pavement under the shop. Follow the same two slopes.','ارسم الرصيف تحت المحلّ واتبع الميل نفسه على الجانبين.',fill(pavement+'L505 447H15Z','#8c8090')+l(pavement,3)],
 ['Make a narrow rim along the roof. Let the ends stick out.','أضف حافّة رفيعة للسقف واجعل طرفيها بارزين.',p(roof,patina,3.6)+l('M314 54V73',2.5)],
 ['Draw a tall door on the right wall. Tilt the top like the roof.','ارسم بابًا طويلًا في الجدار الأيمن وأمِل أعلاه مثل السقف.',p(door,patina,3.6)],
 ['Give the door a glass panel and a small round knob below it.','أضف لوحًا زجاجيًّا للباب وتحته مقبضًا صغيرًا مستديرًا.',p(glass,'#85c9dc',2.7)+c(383,313,5,gold,2.7)],
 ['Draw a narrow window beside the door. Match the slant of the wall.','ارسم نافذة رفيعة بجانب الباب. اتبع ميل الجدار.',p('M413 222L442 227V323L413 334Z',navy,3.2)+l('M413 271L442 270',2.5)],
 ['Draw the big shop window. Make the left edge shorter than the right.','ارسم واجهة العرض الكبيرة. قصّر الحافّة اليسرى عن اليمنى.',p(panel,navy,3.7)],
 ['Put in a shelf. Tilt it less than the bottom edge.','أضف رفًّا. اجعل ميله أقلّ من ميل الحافّة السفليّة.',p('M86 291L283 312V320L86 297Z',gold,2.4)],
 ['Rest three buns on the shelf. Add small cuts on top.','ارسم ثلاث خبزات على الرفّ وضع شقوقًا صغيرة فوقها.',breads.map(bun).join('')],
 ['Place a little cake next to the buns. Try another below.','ارسم كعكة صغيرة بجانب الخبزات. جرّب رسم أخرى في الأسفل.',portion(241,306,1.28)+portion(175,340,1.1)],
 ['Above the window, slant a wide awning out past both ends.','ارسم مظلّة مائلة فوق الواجهة تبرز من الطرفين.',p(awning,red,3.8)],
 ['Divide the awning into stripes. Make the lines steeper on the right.','قسّم المظلّة إلى أشرطة. اجعل الخطوط أقرب للرأسيّة يمينًا.',repeat(6,j=>{const [a,b,x,y]=stripe(j+1),[m,n,v,w]=stripe(j+2);return (j%2?'':fill('M'+a+' '+b+'L'+m+' '+n+'L'+v+' '+w+'L'+x+' '+y+'Z',cream))+l('M'+a+' '+b+'L'+x+' '+y,2.3)})],
 ['Add a little arch under each stripe. Start on the left.','ارسم قوسًا صغيرًا تحت كلّ شريط. ابدأ من اليسار.',repeat(7,scallop)],
 ['Draw a long loaf as the sign. Tilt it like the roof above.','ارسم رغيفًا طويلًا ليكون لافتة المخبز. أمِله مثل السقف فوقه.',p('M116 163Q92 142 145 128L229 108Q282 98 267 133Q257 145 223 148L147 163Q127 166 116 163Z',gold,3.2)],
 ['Curve three short cuts across the loaf.','ارسم ثلاثة شقوق قصيرة مقوّسة على الرغيف.',l('M144 129Q158 132 162 144M182 121Q197 124 199 136M219 112Q234 115 236 129',3)],
 ['Add a little upstairs window over the door. Divide it into four.','أضف نافذة صغيرة فوق الباب وقسّمها إلى أربعة أجزاء.',p('M344 109L390 126V186L344 174Z',navy,3)+l('M367 118V180M344 141L390 156',2.7)],
 ['Erase the guides. Place a flowerpot at the left corner.','امسح خطوط المساعدة. ارسم أصيصًا عند الزاوية اليسرى.',p('M40 327L96 329L88 370L51 367Z',red,3.3)+l('M44 338L93 340',2.6)],
 ['Grow a fan of leaves. Vary their heights.','ارسم أوراقًا كالمروحة واجعلها بارتفاعات مختلفة.',p('M55 329Q30 318 27 292Q46 291 58 308Q42 275 63 265Q75 277 69 307Q75 280 104 281Q101 313 77 329Z',teal,3)],
 ['Shade below the awning. Cast a long shadow on the pavement.','ظلّل تحت المظلّة ثم أضف ظلًّا طويلًا على الرصيف.',shade('M96 259L280 241V258L96 271Z','#2c324f')+shade('M109 368L314 420L456 352L498 351L328 434Z','#b37263')],
 ['Add slanting reflections to the dark glass. Leave gaps between them.','أضف لمعات مائلة على الزجاج الداكن واترك بينها فراغات.',l('M100 279L106 269M211 289L238 253M244 349L263 325M350 269L373 240M359 280L380 252',2.1)]
],fill('M340 193L448 222L448 207L340 183Z','#c27a5c')+
 fill('M345 326L385 316V367L345 387Z','#0e5c68')+fill('M356 274L384 242V258L356 288Z','#bfefff')+
 fill('M99 344L300 387V397L100 350Z','#f9bc72')+
 fill('M107 309L137 313L137 332L106 327Z','#ffb84d')+fill('M202 327L233 330L234 350L203 343Z','#ffac71')+
 glow('M100 279L106 269M211 289L238 253M244 349L263 325M350 269L373 240M359 280L380 252',2.6,'#a3ddeb')+
 glow('M350 139L360 127M375 176L384 163M420 254L437 232',3,'#7ca1aa')+
 glow('M152 139L161 132M190 131L199 124M227 122L235 115',3,butter)+
 fill('M46 309Q63 323 64 326H54Z M76 324L89 299L71 326Z',patina)+
 c(44,289,9,pink,2.1)+c(87,280,8,gold,2.1)+c(63,266,9,red,2.1)+
 fill('M23 93Q25 82 42 82Q55 51 81 73Q109 65 123 92Z M387 64Q400 53 407 57Q428 29 454 52Q477 43 495 68Z',cream)+l(frame,3.8),
 [6,'Trace the roof and the pavement with your fingers. See how they get closer together as they go away from you?','تتبّع السقف والرصيف بإصبعيك. هل تلاحظ كيف يتقاربان كلّما ابتعدا عنك؟','Open your own corner shop. What would you put in the window?','افتح محلّك الخاصّ على الزاوية. ماذا تعرض في الواجهة؟']);
}
})();
