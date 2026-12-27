// Transport • block shapes, overlapping curves, working joints, reflections and distance.
(()=>{
const {lesson,p,e,c,r,l,fill,shade,guide,solid,group}=DoodleArt;
const ink='#352942',sky='#73d6f3',blue='#3495cd',navy='#2b4367',steel='#91a4ba',chrome='#e8f5fa',cream='#fff7df',lemon='#ffcc50',amber='#ed8e23',scarlet='#ed4851',teal='#27b7b3';

const busBody='M95 99H423Q461 99 461 137V295Q461 324 432 324H88Q59 324 59 295V135Q59 99 95 99Z';
const busWindows=[83,165,247];
const busWheels=[141,377];
const tube=(d,w,color)=>'<path d="'+d+'" stroke="'+color+'" stroke-width="'+w+'" fill="none"/>';
const glint=(x,y,size)=>group('translate('+x+' '+y+') scale('+size+')',fill('M0 -16Q1 -2 13 0Q1 1 0 16Q-1 1 -13 0Q-1 -2 0 -16',lemon));
const ground=(x,y,w)=>e(x,y,w,15,'#eae0d0',0);
const busGlass=(x,w)=>r(x,139,w,76,10,sky,5)+fill('M'+(x+3)+' 201v-37q0 -13 13 -13h'+(w-19)+'v-4q0 -5 -6 -5h-'+(w-18)+'q-8 0 -8 10Z',blue)+
 group('translate('+x+' 139)',fill('M6 54L43 6H54L6 70ZM24 70L53 32V43L32 70Z','#d1f7ff'));
lesson('bus',1,['Little red bus','الحافلة الحمراء الصغيرة'],[
 ['Draw a wide box with round corners. Leave room below.','ارسم مستطيلاً عريضًا بزوايا مستديرة واترك مكانًا تحته.',ground(260,372,212)+p(busBody,scarlet,7)+fill('M65 279H455V294Q455 320 428 320H92Q65 320 65 294Z','#cd3454')+fill('M67 162V137Q67 107 98 107H421Q450 107 452 125Q445 118 423 118H102Q74 118 67 162Z','#ff9480')],
 ['Draw three windows like small boxes. Start on the left.','ارسم ثلاث نوافذ كمستطيلات صغيرة بدءًا من اليسار.',busWindows.map(x=>busGlass(x,62)).join('')],
 ['Add one wider window on the right.','أضف نافذة أعرض على اليمين.',busGlass(330,107)],
 ['Draw a straight line under the windows.','ارسم خطًا مستقيمًا تحت النوافذ.',fill('M63 229H457V241H63Z',cream)+l('M60 241H460',5)],
 ['Draw two big wheels over the bottom line.','ارسم عجلتين كبيرتين فوق الخطّ السفلي.',busWheels.map(x=>c(x,324,46,ink,5)+c(x,324,38,'#555473',0)).join('')],
 ['Put a smaller circle inside each wheel.','ارسم دائرة أصغر داخل كلّ عجلة.',busWheels.map(x=>c(x,324,23,cream,5)+c(x,324,9,steel,0)).join('')],
 ['Add a round light at each end of the bus.','أضف مصباحًا دائريًا عند كل طرف من الحافلة.',c(83,274,12,'#ffae72',5)+c(435,274,15,lemon,5)+c(430,269,5,cream,0)],
 ['Between the wheels, draw two eyes and a smile.','ارسم عينين وابتسامة بين العجلتين.',e(222,276,8,10,ink,0,'solid')+e(298,276,8,10,ink,0,'solid')+l('M244 285Q260 306 276 285',6)]
],c(219,273,2.8,cream,0)+c(295,273,2.8,cream,0)+e(207,291,10,5,'#ff9c86',0)+e(313,291,10,5,'#ff9c86',0)+glint(419,62,1.1)+glint(451,75,.55)+glint(70,68,.75),
[0,'Place the wheel centres on the same line so both wheels touch the ground.','اجعل مركزي العجلتين على خطّ واحد لتلامسا الأرض معًا.','Draw a bus with an animal in each window.','ارسم حافلة يطلّ من كل نافذة فيها حيوان.']);

// Leave the underside of the helmet open, then cover the belly line with the tyres.
{
const back='M63 277Q85 219 134 213L178 166Q203 139 218 187L224 202H293';
const nose='M293 202Q318 204 344 238Q433 251 473 293L468 315H62L63 277';
const wheels=[[129,305,62],[391,311,56]];
lesson('racer',2,['Speed racer','سيّارة السباق'],[
 ['Start near the lower left. Rise over a hump, then draw a flat line.','ابدأ أسفل اليسار. اصعد بقوس فوق تلّة صغيرة ثم مدّ خطًا أفقيًا.',ground(261,370,221)+fill(back+nose+'Z',teal)+l(back,6)],
 ['Sweep down to a low nose. Join it to the back with a straight line.','انزل بمنحنى إلى مقدّمة منخفضة. صِلها بالخلف بخط مستقيم.',fill('M68 281L455 280L468 295L465 311H66Z','#1273a6')+fill('M120 222L196 166L132 233L90 250Z','#9cf5df')+l(nose,6)],
 ['Stand two short lines on the left. Join them with a wide, flat wing.','ارسم خطّين قصيرين في الخلف. صِلهما بجناح مسطّح وعريض.',p('M79 244L69 199H89L101 226Z',navy,4)+p('M34 159L139 175L132 204H50Z',lemon,5)+fill('M48 187L133 196L130 201H52Z',amber)],
 ['Draw a round helmet above the flat part.','ارسم خوذة مستديرة فوق الجزء الأفقي.',p('M224 202Q211 136 259 132Q306 127 299 202Z',lemon,5)+fill('M239 146Q249 135 265 136L252 151Z',cream)],
 ['Curve a visor around the right side of the helmet.','ارسم قناعًا منحنيًا على يمين الخوذة.',p('M298 157H265Q247 157 252 172Q257 187 300 184Z',navy,4)+fill('M261 161H283L273 176L263 174Z',sky)],
 ['Place two wheels over the lower line. Make the back one bigger.','ارسم عجلتين فوق الخط السفلي. اجعل الخلفية أكبر.',wheels.map(([x,y,a])=>c(x,y,a,ink,5)+c(x,y,a-8,'#4c4965',0)).join('')],
 ['Draw a rim inside each tyre. Add a dot in the middle.','ارسم دائرة داخل كلّ إطار ثم ضع نقطة في وسطها.',wheels.map(([x,y,a])=>c(x,y,a-28,chrome,5)+c(x,y,a-35,steel,0)+c(x,y,9,ink,0,'solid')).join('')],
 ['Round the left end of a long stripe between the wheels.','ارسم شريطًا طويلًا بين العجلتين ودوّر طرفه الأيسر.',p('M328 257H224Q193 257 193 284Q193 298 207 298H307Z',cream,4)+fill('M300 260H323L305 296H282Z',lemon)],
 ['Put a big seven on the stripe.','اكتب رقم سبعة كبيرًا على الشريط.',l('M231 266H257L240 290',7)],
 ['Behind the car, draw three short speed lines.','ارسم ثلاثة خطوط قصيرة خلف السيّارة لتبدو سريعة.',l('M25 229H65M18 252H54M27 276H51',4)]
],fill('M310 218L334 240L270 217Z','#b0ffea')+glint(362,170,.95)+glint(383,154,.45),
[4,'The tyres cover the lower edge of the car. Stop the line where it touches each tyre.','تغطّي الإطارات حافّة السيّارة السفليّة. أوقف الخطّ عند كلّ إطار.','Design your own racing car. Pick a number and paint the helmet to match.','صمّم سيّارة سباق واختر رقمًا لها ولوّن الخوذة بلونها.']);
}
// Two identical end wheels set the track length. Three pins anchor the arm.
{
const gold='#ffbd33',ochre='#da7623',cool='#4c5870';
const tracks='M84 313H255A43 43 0 0 1 255 399H84A43 43 0 0 1 84 313Z';
const base='M47 246H282Q297 246 297 262V302H48Q27 302 27 281V266Q27 246 47 246Z';
const cab='M143 246V145Q143 132 156 132H219Q232 132 237 149L263 246Z';

lesson('digger',3,['Big yellow excavator','الحفّارة الصفراء'],[
 ['On a low line, draw equal wheels. Leave two wheel widths between them.','ارسم عجلتين متساويتين على خطّ منخفض يسارًا واترك فراغًا بعرض عجلتين.',ground(176,401,151)+fill(tracks,ink)+fill('M84 327H255A29 29 0 0 1 255 385H84A29 29 0 0 1 84 327Z',cool)+guide('M19 356H320')+[84,255].map(x=>c(x,356,27,steel,4)).join('')],
 ['Wrap a long loop around the wheels. Keep the top and bottom flat.','ارسم إطارًا طويلاً حول العجلتين واجعل أعلاه وأسفله مستقيمين.',l(tracks,5)],
 ['Fit three smaller wheels between them. Dot the two big wheels.','ضع ثلاث عجلات أصغر بينهما. أضف نقطة وسط كل عجلة كبيرة.',[127,169,211].map(x=>c(x,356,15,chrome,3.4)+c(x,356,6,steel,0)).join('')+[84,255].map(x=>c(x,356,8,navy,0,'solid')).join('')],
 ['Set a low box on a thin platform just above the wheels.','ارسم صندوقًا منخفضًا على قاعدة رفيعة فوق العجلات مباشرة.',r(75,298,191,15,4,steel,4)+p(base,gold,5)+fill('M31 279H294V299H50Q32 299 31 279Z',ochre)],
 ['Build the cab over the right wheel. Slant the front out.','ارسم المقصورة فوق العجلة اليمنى. أمِل مقدّمتها إلى الخارج.',p(cab,gold,5)+fill('M149 140Q151 135 160 135H218Q228 135 231 143H149Z',cream)],
 ['Copy the shape inside for a window. Divide it with an upright line.','كرّر شكل المقصورة في الداخل للنافذة. اقسمها بخط رأسي.',p('M157 230V148H222L244 230Z',sky,4)+fill('M159 213L220 151L226 172L170 228H159ZM181 228L228 181L230 188L191 228Z','#cdf7f7')+fill('M159 150H220L223 161H159Z',blue)+l('M184 149V230',4)],
 ['Draw the engine box on the left. Give it three air slots.','ارسم صندوق المحرّك على اليسار. أضف ثلاث فتحات للهواء.',p('M43 246V217Q43 205 56 205H143V246Z',amber,4)+[66,86,106].map(x=>l('M'+x+' 218l-6 15',5)).join('')],
 ['Mark three joints. Join them lightly in a tall upside-down V.','حدّد ثلاثة مفاصل واربطها بخطّين خفيفين ليشكّلا قوسًا طويلًا وضيّقًا.',guide('M270 270L368 70L445 224')+[ [270,270],[368,70],[445,224] ].map(([x,y])=>c(x,y,4,ink,0,'solid')).join('')],
 ['Draw a thick arm from the cab to the top joint. Bend it halfway.','ارسم ذراعًا عريضة من المقصورة إلى المفصل العلوي واثنِها في المنتصف.',p('M254 262L295 138L354 61Q364 48 381 62L387 77L336 164L287 277Q280 293 264 286Q248 280 254 262Z',gold,5)+fill('M290 262L326 152L382 77L334 163L285 277Z',ochre)+fill('M265 252L302 141L352 78L310 146Z',cream)],
 ['From the top, bring a narrower arm down to the last joint.','من الأعلى، ارسم ذراعًا أرفع تنزل إلى المفصل الأخير.',p('M353 78Q346 53 370 51Q381 51 388 65L459 215Q468 235 445 241Q435 242 426 228Z',gold,5)+fill('M361 80L378 90L442 221L429 228Z',ochre)],
 ['Curve a scoop under the last joint. Point its lip to the left.','ارسم مغرفة منحنية تحت المفصل الأخير. وجّه طرفها إلى اليسار.',p('M423 219L464 216Q487 284 441 311Q399 334 331 280L361 284Q412 287 423 219Z',cool,5)+fill('M340 283L367 299Q442 337 464 261Q459 292 441 308Q403 332 340 283Z',navy)],
 ['Erase the guides. Draw a round bolt at each joint.','امسح خطوط المساعدة. ارسم مسمارًا دائريًا عند كل مفصل.',[[270,270],[368,70],[445,224]].map(([x,y])=>c(x,y,12,steel,4)+c(x,y,5,cream,0)).join('')],
 ['Add a pair of thin rods along the outside of each arm.','أضف قضيبين رفيعين بمحاذاة الحافّة الخارجية لكل ذراع.',l('M277 210L346 76M285 216L353 82M385 61L436 123L452 193M385 73L429 127L445 190',3.5)]
],tube('M285 206L324 129',6,chrome)+tube('M439 143L449 188',5,chrome)+r(51,256,72,14,4,ink,0)+r(62,260,44,5,3,cream,0)+
 Array.from({length:9},(_,i)=>tube('M'+(87+i*21)+' 317v5m0 68v5',3.3,steel)).join('')+
 tube('M362 292Q412 310 427 264M379 296Q425 306 437 265',3,steel)+
 fill('M330 402L356 384L364 389L392 363L412 366L429 382L439 377L490 402Z','#ecc679')+
 fill('M392 363L412 366L429 382L439 377L490 402H449L431 393L413 394Z','#da9852'),
 [2,'Measure the gap with the first wheel. Keep the two large wheels level.','استخدم عرض العجلة الأولى لقياس الفراغ. اجعل العجلتين الكبيرتين على الارتفاع نفسه.','Move one joint higher and draw the bucket lifting a treasure chest.','ارفع أحد المفاصل وارسم الحفّارة ترفع صندوق كنز.']);
}
// The roof catches a broad patch of sky. Chromium edges catch much narrower lines.
{
const red='#e64847',lit='#ff8364',deep='#ad2141',wine='#7d2541',glass='#3396af';
const roof='M58 210Q72 121 148 93C190 77 267 74 310 91Q349 104 392 204Q365 222 283 221Z';
const body='M58 210L283 221L392 204C455 205 486 230 483 275L479 314Q457 337 344 355L48 303C30 277 34 223 58 210Z';
const glassA='M81 192Q92 137 153 121L157 195Z';
const glassB='M170 117Q198 112 224 120L263 202L173 196Z';
const windshield='M242 120Q284 109 335 119L375 193L287 203Z';
const tyre=(x,y,s)=>group('translate('+x+' '+y+') scale('+s+')',
 p('M-10 -54L10 -54C65 -54 67 53 17 54L-9 54Z',ink,3.4)+e(-8,0,37,54,'#393649',3.8));
const rim=(x,y,s)=>group('translate('+x+' '+y+') scale('+s+')',e(-8,0,28,43,cream,3.7)+e(-8,0,20,30,steel,3)+
 fill('M-25 -5Q-13 -39 9 -9Q7 -29 -8 -28Q-22 -25 -25 -5Z',chrome)+
 fill('M-26 -2Q-13 20 9 3Q5 30 -9 28Q-21 27 -26 -2Z',navy)+e(-15,-14,4,6,'white',0));
const lamp=(x,y,s)=>group('translate('+x+' '+y+') scale('+s+')',
 e(0,0,21,24,steel,3.5)+e(2,0,16,19,cream,2.4)+fill('M-11 0Q-3 16 16 -2Q16 15 2 17Q-9 16 -11 0Z','#f3c07a')+
 c(-2,-7,6,'white',0));
const grille='M371 291L433 283Q444 281 442 290L437 309L370 321L365 301Q363 293 371 291Z';
const bumper='M337 336Q395 332 475 309Q491 306 486 325Q408 352 343 357Q334 352 337 336Z';
const door='M166 218L268 223L268 251Q236 260 231 315L172 304Q165 276 166 218Z';
const wheelShadow='M59 300C51 244 130 196 153 318L140 315C144 230 63 227 65 305ZM233 335C237 208 343 233 339 351L330 351C331 250 245 243 242 338Z';
const shine='M290 224L388 209Q444 210 454 230Q424 216 388 217ZM84 214L230 222Q144 234 84 214Z';
const wheelLight='M59 278Q69 219 114 235Q77 232 59 278ZM248 276Q281 228 318 273Q285 242 248 276Z';
lesson('vintage',4,['Vintage motor car','سيّارة كلاسيكية'],[
 ['Sketch a low box lightly. Slope its base down to the right.','ارسم صندوقًا منخفضًا بخفّة وأمِل قاعدته نحو أسفل اليمين.',guide('M41 207L288 220L396 201L481 256V315L345 354L41 302Z M288 220L345 354')+e(267,362,219,34,'#e9d9c0',0)+fill('M53 329Q87 291 252 314L473 342L330 390L212 395L69 361Z','#c4af9e')],
 ['Round the roof above the box. Make the left curve longer.','قوّس السقف فوق الصندوق. اجعل القوس الأيسر أطول.',p(roof,cream,4.8)+fill('M59 210Q69 144 122 108Q180 82 241 108L285 219Z','#e6c99e')+fill('M98 139Q128 87 222 87Q294 82 324 106Q211 86 98 139Z','#fffef1')],
 ['Fit two side windows. Leave a thin post between them.','ارسم نافذتين جانبيتين واترك بينهما عمودًا رفيعًا.',p(glassA,glass,4)+p(glassB,glass,4)],
 ['Slant both sides of the windscreen to the right.','أمِل جانبَي الزجاج الأمامي نحو اليمين.',p(windshield,sky,4)+fill('M247 122L268 119L310 198L289 201Z',glass)+fill('M271 118L283 117L335 197L321 198Z','#a9ecf0')],
 ['Follow the box around the body. Let the bonnet stick out on the right.','تتبّع الصندوق لرسم الهيكل ومدّ غطاء المحرّك إلى اليمين.',p(body,red,4.5)+fill('M284 223L393 206Q466 207 478 252L336 277Z',lit)+fill('M341 276L480 254L477 312L345 351Z','#dc3439')+fill('M44 276L265 301L258 337L50 301Z',deep)],
 ['Mark two tall wheel ovals. Enlarge the closer one on the right.','حدّد العجلتين بشكلين بيضاويين طوليين وكبّر العجلة الأقرب على اليمين.',guide('M66 298a34 44 0 1 1 68 0a34 44 0 1 1 -68 0M241 336a38 54 0 1 1 76 0a38 54 0 1 1 -76 0')],
 ['Trace both tyres. Add the bottom of the far tyre under the nose.','تتبّع الإطارين. أظهر أسفل الإطار البعيد تحت مقدّمة السيّارة.',fill('M65 306C50 223 141 228 150 318L233 334C236 219 338 243 338 354L235 335L151 319Z',ink)+tyre(105,298,.82)+tyre(286,336,1)+p('M385 348Q395 377 418 375H434Q456 374 456 326Q420 339 385 348Z',ink,3.5)],
 ['Inside each tyre, draw a white ring around an oval hubcap.','في كل إطار ارسم غطاءً بيضاويًا للعجلة وحوله حلقة بيضاء.',rim(105,298,.82)+rim(286,336,1)],
 ['Wrap an arch over each wheel. Thicken the shadow on the right.','ارسم قوسًا فوق كل عجلة. زِد سمك الظلّ يمين كل قوس.',p(wheelShadow,wine,3.3)],
 ['Add two round headlights. Put the far one slightly higher.','ارسم مصباحين دائريين وارفع البعيد قليلًا.',lamp(347,273,1)+lamp(458,258,.86)],
 ['Add a small grille below the lights. Add three sloping bars.','ارسم شبكًا صغيرًا مستدير الزوايا أسفل المصباحين. أضف ثلاثة قضبان مائلة.',p(grille,navy,3.4)+l('M372 299L436 290M373 306L434 297M375 313L433 304',2.3)],
 ['Curve the bumper under the grille. Mark a narrow band of light.','قوّس الصدّام تحت الشبك وحدّد شريطًا رفيعًا للضوء.',p(bumper,steel,3.7)+fill('M340 340Q403 333 485 312L483 319Q395 344 344 352Z',chrome)+l('M342 349Q397 342 484 318',1.9)],
 ['Outline the door below the middle window. Add a short handle.','حدّد الباب تحت النافذة الوسطى وأضف مقبضًا قصيرًا.',l(door,2.5)+r(180,233,26,6,3,chrome,2.5)],
 ['Erase the guides. Shade the glass at the top. Leave bright streaks.','امسح خطوط المساعدة. ظلّل أعلى النوافذ واترك لمعة في كلّ منها.',shade('M85 184Q100 139 151 124L153 147Q120 143 85 184ZM173 120Q207 116 222 122L236 150Q196 140 174 144ZM246 122Q292 112 333 121L341 136Q310 128 253 133Z',navy)+l('M107 187L138 148M121 187L144 157M187 194L221 144M205 194L230 155M310 196L339 149M328 193L345 165',2.2)],
 ['Add short slanting shadows below the door and under the bumper.','أضف ظلالًا قصيرة مائلة أسفل الباب وتحت الصدّام.',shade('M152 301L228 316L232 333L155 319Z',wine)+shade('M390 352L450 334Q447 362 419 366Z','#454460')+Array.from({length:9},(_,i)=>l('M'+(163+i*8)+' '+(306+i*1.6)+'l-6 10',1.65)).join('')+Array.from({length:6},(_,i)=>l('M'+(406+i*8)+' '+(350-i*2)+'l-5 9',1.65)).join('')],
 ['Save thin highlights above each wheel. Sweep a longer one across the bonnet.','اترك لمعة رفيعة فوق كل عجلة. أضف لمعة أطول على غطاء المحرّك.',l('M62 268Q77 231 106 234M247 275Q284 233 317 271M292 224L389 210Q427 209 448 223',2)]
],fill(shine,'#ffb89d')+tube('M372 299L436 290M373 306L434 297M375 313L433 304',2.5,chrome)+fill(wheelLight,'#ffb492')+tube('M107 187L138 148M121 187L144 157M187 194L221 144M205 194L230 155M310 196L339 149M328 193L345 165',4,'#9be0ef')+
 tube('M62 268Q77 231 106 234M247 275Q284 233 317 271M292 224L389 210Q427 209 448 223',2.6,'#ffe2ad')+
 fill('M379 222Q398 225 406 258Q401 234 379 222Z','#ffbf88')+fill('M385 220Q403 228 410 255Q406 225 385 220Z','#b02c40')+
 fill('M53 227L83 230L56 240Z',cream)+fill('M54 247L66 242L52 259Z',amber)+
 p('M152 316L234 332L232 342L151 326Z',steel,3)+tube('M154 319L231 334',3,chrome)+
 r(312,304,22,9,4,amber,2.5)+p('M387 268L425 264L415 271L399 273Z',chrome,2)+c(406,269,5,steel,2),
 [5,'Metal shines in thin bright lines. Leave a wider patch of light on the roof.','يلمع المعدن بخطوط رفيعة ومضيئة. اترك بقعة ضوء أعرض على السقف.','Imagine your car after the rain. Draw its reflection in a puddle.','تخيّل سيّارتك بعد المطر وارسم انعكاسها في بركة ماء.']);
}
// The plane and its two wings share one rising axis. All runway marks
// are scaled about the same vanishing point on the horizon.
{
const frame='M21 20H499V444H21Z',horizon=295,vp=260,road='#41516d',coral='#ff6b52',ice='#f5fbff',shadow='#749cbc';
const skyDefs='<defs><linearGradient id="airshow-sky" x2="0" y2="1"><stop stop-color="#427cbf"/><stop offset=".45" stop-color="#96deee"/><stop offset=".8" stop-color="#ffdf9d"/><stop offset="1" stop-color="#f79570"/></linearGradient></defs>';
const skyPaint=r(21,20,478,275,0,'url(#airshow-sky)',0);
const plane=h=>group('translate(144 184) rotate(-16)',h);
const front='M4 -10Q55 -26 96 -26H265C293 -26 309 -25 328 -10Q355 2 342 13C326 25 295 27 270 27H104C77 26 48 14 3 -1Q-4 -6 4 -10Z';
const farWing='M160 -26L99 -101L115 -101L233 -26Z';
const cloud=(x,y,s)=>group('translate('+x+' '+y+') scale('+s+')',p('M-55 7Q-47 -9 -29 -4C-26 -30 13 -32 19 -8Q39 -14 51 7Z',ice,2.7));
const ramp=(a,b,factor)=>{const w=+(a*factor).toFixed(1),v=+(b*factor).toFixed(1);return 'M'+(vp-w)+' '+(horizon+a)+'H'+(vp+w)+'L'+(vp+v)+' '+(horizon+b)+'H'+(vp-v)+'Z'};
const marks=[[21,23],[28,32],[38,44],[53,65],[78,96],[116,149]].map(([a,b])=>p(ramp(a,b,.061),ice,1.5)).join('');
const farJet=plane(p(farWing,chrome,3.1)+fill('M137 -81L221 -30L219 -27H164Z',shadow)+fill('M103 -99H115L136 -86H115Z',coral));
const farEngine=plane(p('M166 -42Q184 -52 211 -50L219 -26H166Z',coral,2.8)+e(211,-37,9,13,ink,2.5)+e(211,-37,4,8,steel,0));
const jet=plane(p(front,ice,3.7)+fill('M12 -8Q58 -14 127 -13L294 -14Q303 -14 313 -7H12Z','#ffe3ac')+fill('M13 0Q116 9 188 6H309Q331 6 343 3Q342 20 291 24H111Q74 24 13 0Z','#acd4df'));
const tail=plane(p('M25 -15L13 -79H28Q36 -79 85 -25Q46 -21 25 -15Z',coral,3)+fill('M20 -69L57 -37L22 -56Z',cream)+fill('M25 -42L56 -31L26 -34Z',cream)+p('M48 -1L-3 28L18 29L93 3Z',chrome,3)+fill('M4 26L18 19L37 19L17 27Z',coral));
const wing=plane(p('M164 6L22 88L58 88L260 6Z',ice,3.7)+fill('M47 81L197 12L239 12L58 86Z',shadow)+fill('M28 86L50 74H83L57 86Z',coral));
const engine=plane(p('M213 25L224 14H239L243 27Z',steel,2.6)+p('M190 32Q217 21 245 23L245 66Q214 67 191 58Q182 44 190 32Z',coral,3.2)+fill('M193 34Q213 27 235 29L228 35L192 38Z','#ffe18f')+fill('M190 50Q211 58 232 54L242 64Q211 64 193 56Z','#bd3544'));
const cockpit=plane(p('M292 -16H314L326 -9H291Z',navy,2.3)+tube('M304 -15L308 -10',2.4,cream)+
 Array.from({length:12},(_,i)=>r(98+i*14,-11,6.3,9,3,navy,0,'solid')).join(''));
const tower=p('M66 306L72 204H103L110 306Z',cream,3.5)+fill('M91 207H101L107 303H86Z',shadow)+
 p('M69 206L54 188H121L106 206Z',steel,3);
const deck=p('M54 188L45 158H130L121 188Z',blue,3.5)+fill('M48 161L80 161L61 186H55ZM85 161H98L79 186H67Z',sky)+l('M69 158L73 188M88 158V188M107 158L103 188',2.5);
const hangar=p('M334 304V255Q388 211 445 255V304Z',cream,3.6)+fill('M338 261Q387 230 443 260V270Q389 241 338 270Z',shadow)+
 p('M354 304V267H425V304Z',navy,3.1)+fill('M357 280Q391 290 423 279V301H357Z',blue);
const markerLights=[27,39,58,86,127].map(t=>[-1,1].map(k=>c(vp+t*k*1.55,horizon+t,t*.037+1,lemon,1.8)).join('')).join('');
const groundStripes=fill('M21 295H499V444H21Z','#679789')+fill('M21 306H499V318H21Z','#aac288')+fill('M21 326H499V342H21Z','#396977')+fill('M21 365H499V382H21Z','#86ae8c');
const runway=p(ramp(19,149,1.37),road,3)+fill(ramp(19,149,1.03),'#4c6581')+
 fill('M55.9 442L234 316L63 442ZM464 442L286 316L457 442Z',cream);
lesson('airport',5,['Ready for takeoff','لحظة الإقلاع'],[
 ['Draw a frame. Place a low horizon with a dot in the middle.','ارسم إطارًا وخطّ أفق منخفضًا. ضع نقطة في منتصف الخطّ.',skyPaint+groundStripes+l(frame,3.7)+l('M22 295H498',2)+c(260,295,3,'none',2,'guide')+guide('M260 295V444')],
 ['From the dot, spread two light lines down to the runway corners.','من النقطة، مدّ خطّين خفيفين إلى ركني المدرج في الأسفل.',guide('M56 444L260 295L464 444')],
 ['Trace the runway. Stop just below the dot and join the sides.','تتبّع جانبي المدرج وتوقّف أسفل النقطة بقليل ثم صِل بينهما.',runway],
 ['Make six centre stripes. Shorten them and shrink the gaps towards the dot.','ارسم ستّ شرطات في الوسط. قصّرها وضيّق الفراغات كلّما اقتربت من النقطة.',marks],
 ['Add a row of round lights on each side. Draw the closest ones biggest.','أضف صفّ مصابيح دائرية على كل جانب. اجعل أقربها إليك أكبرها.',markerLights],
 ['On the left, taper a tower upwards. Widen its top into a platform.','ارسم برجًا على اليسار يضيق في الأعلى. وسّع قمّته لتشكّل منصّة.',tower],
 ['Balance a wide room on the platform. Divide its glass into four panes.','ضع غرفة عريضة على المنصّة. اقسم الواجهة الزجاجية إلى أربعة ألواح.',deck],
 ['Cap the tower with a flat roof. Put a thin aerial on top.','أضف سقفًا مسطّحًا للبرج وارسم فوقه هوائيًا رفيعًا.',r(38,150,99,9,3,cream,3.2)+l('M88 150V127',3)+c(88,127,3.7,coral,2.6)],
 ['Across the runway, arch a roof over a wide hangar door.','على الجانب الآخر من المدرج، قوّس سقفًا فوق باب عريض لحظيرة الطائرات.',hangar],
 ['Tilt a long guide up to the right. Lightly mark the width of the plane.','أمِل خطًّا طويلاً إلى أعلى اليمين. حدّد بخفّة عرض جسم الطائرة.',plane(guide('M-10 0H357M85 -26H280M85 27H280'))],
 ['From the middle, sweep the far wing up and back. Flatten its tip.','من الوسط مدّ الجناح البعيد إلى الأعلى والخلف واجعل طرفه مسطّحًا.',farJet],
 ['Hang a small engine under that wing. Curve an oval around its mouth.','علّق محرّكًا صغيرًا أسفل الجناح وارسم فتحة بيضاوية في مقدّمته.',farEngine],
 ['Follow the long guide. Round the nose on the right and taper the tail.','اتبع الخطّ الطويل. دوّر المقدّمة يمينًا وضيّق الذيل يسارًا.',jet],
 ['Raise a tall tail fin. Add a short wing just below it.','ارسم زعنفة طويلة لأعلى الذيل وجناحًا قصيرًا أسفلها.',tail],
 ['Draw the nearer wing down and back. Make it longer than the first.','مدّ الجناح القريب إلى الأسفل والخلف واجعله أطول من الأوّل.',wing],
 ['Hang a bigger engine below the near wing. Round its back.','علّق محرّكًا أكبر تحت الجناح القريب ودوّر طرفه الخلفي.',engine],
 ['Draw two ovals for the engine opening. Shade around a small central dot.','ارسم شكلين بيضاويين لفتحة المحرّك وظلّل حول نقطة صغيرة في الوسط.',plane(e(245,44.5,16,21.5,chrome,3)+e(245,44.5,11,16,ink,2.5,'solid')+c(245,44,3,cream,2,'mask'))],
 ['Add the cockpit glass. Line up small windows along the plane.','ارسم زجاج قمرة القيادة. وزّع نوافذ صغيرة في صفّ على جسم الطائرة.',cockpit],
 ['Erase the guides. Fit the sun above the tower and clouds in the gaps.','امسح خطوط المساعدة. ضع الشمس فوق البرج وأضف غيومًا في الفراغات.',c(85,77,37,lemon,3.1)+c(79,70,24,'#ffdc74',0)+cloud(83,105,.82)+cloud(430,190,.85)],
 ['Shade the underside of the plane. Cast the tower shadow to the right.','ظلّل أسفل الطائرة ومدّ ظلّ البرج إلى اليمين.',plane(shade('M247 13H316Q326 13 336 10Q322 23 290 24H229Z',shadow)+l('M256 14L250 21M267 14L261 21M278 14L272 21M289 14L283 21M300 14L294 21',1.5))+shade('M65 308H111L188 328H152Z','#365571')+l('M106 311L112 316M124 315L130 320M141 319L147 324M158 323L164 327',1.7)]
],skyDefs+l(frame,3.7)+r(72,224,31,12,1,scarlet,0)+r(70,251,35,13,1,scarlet,0)+r(67,280,39,13,1,scarlet,0)+
 tube('M370 269V302M389 269V302M408 269V302',2.5,chrome)+
 plane(fill('M93 0H332L308 4H95Z',coral)+fill('M166 5L208 7L149 20Z',cream))+
 fill('M395 51H485L423 54ZM314 216H372L349 220Z',ice),
 [6,'Cover the closest stripe with your finger. Compare it with the tiny one at the far end. Their different sizes show distance.','غطّ أقرب شرطة بإصبعك وقارنها بأبعد شرطة. اختلاف الحجم يبيّن المسافة.','Design your own airline. Put its colours on the tail and add a distant island.','ابتكر شركة طيران. لوّن ذيل الطائرة بألوانها وارسم جزيرة بعيدة.']);
}
})();
