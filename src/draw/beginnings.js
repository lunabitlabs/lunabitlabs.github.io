// Large, flat shapes come first. The second set explores controlled, repeated curves.
(()=>{
const ink='#352942', honey='#ffbc39', cream='#fff5da', red='#fa5259', mint='#3cc6a0', teal='#18aca9', blue='#4669c8';
const shape=(tag,spec,fill='none',width=6,kind='')=>'<'+tag+' '+spec+' fill="'+fill+'" '+(width?'stroke-width="'+width+'"':'stroke="none"')+(kind?' class="'+kind+'"':'')+'/>';
const p=(d,...a)=>shape('path','d="'+d+'"',...a);
const c=(x,y,r,...a)=>shape('circle','cx="'+x+'" cy="'+y+'" r="'+r+'"',...a);
const e=(x,y,a,b,...args)=>shape('ellipse','cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"',...args);
const flat=(d,fill)=>p(d,fill,0),line=(d,w=5)=>p(d,'none',w),mask=(d,fill,w=6)=>p(d,fill,w,'mask');
const eye=(x,y,r)=>e(x,y,r,r*1.14,ink,2,'solid')+c(x-r*.32,y-r*.4,r*.32,'white',0)+c(x+r*.32,y+r*.42,r*.15,'white',0);
const sparkle=(x,y,r,col)=>'<g transform="translate('+x+' '+y+') scale('+r/20+')">'+flat('M0 -24Q3 -3 20 0Q3 3 0 24Q-3 3 -20 0Q-3 -3 0 -24',col)+'</g>';
const add=(id,level,title,steps,finish='')=>register({id,level,title,steps,finish});

add('berry',1,['Smiling strawberry','فراولة مبتسمة'],[
 ['Draw a big U, a little narrower at the bottom.','ارسم قوساً كبيراً مثل الكوب، وضيّقه قليلاً من الأسفل.',
  e(260,409,120,13,'#f1dcd8',0)+flat('M95 199C96 45 424 45 425 199C425 282 329 408 260 408C191 408 95 282 95 199Z',red)
  +flat('M127 292Q279 463 421 217C411 302 315 404 260 404Q198 400 127 292','#da3660')
  +line('M95 199C95 282 191 408 260 408C329 408 425 282 425 199',7)],
 ['Close the top with a round arch.','صِل الطرفين بقوسٍ مستدير في الأعلى.',line('M95 199C96 45 424 45 425 199',7)],
 ['Add two leaves with a point between them. Rub out the line inside.','ارسم ورقتين بينهما طرف مدبّب. امسح الخطّ داخل الأوراق.',
  mask('M260 90Q220 42 153 68Q172 116 230 111L260 161L290 111Q348 116 367 68Q300 42 260 90Z',mint)
  +flat('M167 75Q224 76 250 99L252 132L233 107Q189 109 167 75M274 101Q306 81 355 74Q335 106 287 107L267 141Z','#1ca17d')],
 ['Add two dark eyes. Leave a tiny white spot in each.','ارسم عينين داكنتين، واترك نقطة بيضاء في كلّ عين.',eye(189,215,17)+eye(331,215,17)],
 ['Draw a little smile below the eyes.','ارسم ابتسامة صغيرة تحت العينين.',line('M231 239Q260 281 289 239',7)],
 ['Draw three little oval seeds, then two more below.','ارسم ثلاث بذور بيضاوية صغيرة، ثم بذرتين تحتها.',
  [[184,301],[260,301],[336,301],[223,348],[297,348]].map(([x,y])=>e(x,y,7,11,'#ffe38a',3.5)).join('')]
],e(159,248,23,13,'#ff9891',0)+e(361,248,23,13,'#ff9891',0)
 +flat('M122 178Q128 146 161 131Q176 126 175 138Q128 199 122 178','#ffa294')+c(120,202,7,'#ffc2af',0)
 +sparkle(73,87,14,honey)+sparkle(459,288,17,honey)+c(437,306,4,honey,0));

add('chick',1,['Fluffy chick','صوص صغير'],[
 ['Draw one big egg for the whole chick.','ارسم شكل بيضة كبيرة للصوص كلّه.',
  e(261,398,148,15,'#e2e5bd',0)+flat('M257 91C107 91 37 365 257 365C477 365 407 91 257 91Z','#ffdf55')
  +flat('M122 278Q260 398 392 278C366 393 148 393 122 278','#ffbf3c')+e(257,295,87,51,'#ffee96',0)+line('M257 91C107 91 37 365 257 365C477 365 407 91 257 91Z',7)],
 ['On top, draw two little loops for feathers.','ارسم حلقتين صغيرتين فوق الرأس للريش.',
  p('M254 91Q198 43 236 43Q256 44 257 91','#ffca3f',5)+p('M257 91Q285 27 302 59Q312 80 257 91','#ffca3f',5)],
 ['Give it two happy eyes like tiny hills.','ارسم عينين ضاحكتين مثل تلّين صغيرين.',line('M169 208Q189 171 209 208M305 208Q325 171 345 208',8)],
 ['Draw a little orange triangle between the eyes for the beak.','ارسم مثلّثاً برتقالياً صغيراً بين العينين للمنقار.',p('M228 213L286 213L257 242Z','#ff902c',5)],
 ['Add a round wing on each side. Let one wave hello!','أضف جناحاً مستديراً على كلّ جانب. ارفع أحدهما للتحيّة!',
  p('M121 210C59 158 10 229 119 267','#ffd047',6)+p('M392 205C455 115 494 216 397 257','#ffd047',6)],
 ['Draw two short legs. Give each foot three little toes.','ارسم ساقين قصيرتين، وأضف ثلاثة أصابع صغيرة لكلّ قدم.',
  line('M201 359V390M178 398L201 390L224 398M201 390V405M313 359V390M290 398L313 390L336 398M313 390V405',6)]
],e(164,233,24,14,'#ff9773',0)+e(350,233,24,14,'#ff9773',0)
 +flat('M150 180Q162 138 211 111Q238 105 227 121Q191 138 165 177Q154 192 150 180','#fff09c')
 +flat('M111 400Q70 397 68 373Q87 367 103 391Q93 354 111 346Q128 365 115 391Q135 365 149 380Q143 400 111 400M405 400Q369 397 374 379Q386 371 398 391Q396 367 413 359Q426 370 410 394Q437 372 445 386Q438 402 405 400',mint)
 +sparkle(391,94,14,honey)+sparkle(433,122,9,honey)+sparkle(84,136,12,honey));

add('boat',1,['Triangle sails','شراعان مثلّثان'],[
 ['Draw a long, straight line across the lower part of the page.','ابدأ بخطّ مستقيم طويل بعرض الورقة، قريباً من الأسفل.',line('M61 302H453',7)],
 ['Slant both ends in. Join them with a shorter line for the base.','ارسم خطّين مائلين إلى الداخل من الطرفين، ثم صِل بينهما بخطّ أقصر.',
  p('M61 302L144 405H369L453 302',red,7)+flat('M91 333H424L367 402H146Z','#d83757')],
 ['Stand a tall mast in the middle.','ارسم سارية طويلة في الوسط تتّجه إلى الأعلى.',line('M258 302V48',8)],
 ['On the left, draw a big triangle for a sail.','ارسم مثلّثاً كبيراً على اليسار ليكون شراعاً.',p('M234 80L234 277H64Z',cream,6)+flat('M102 237H231V259H83Z','#ffb932')],
 ['Draw a shorter triangle on the other side.','ارسم مثلّثاً أقصر على الجانب الآخر.',p('M283 126V277H431Z',teal,6)+flat('M286 148L385 271H286Z','#54cdb8')],
 ['Draw a little triangle flag at the top of the pole.','ارسم علمًا مثلّثًا صغيرًا أعلى العمود.',p('M258 48L345 70L258 94Z',honey,5)],
 ['Draw three round windows along the boat.','ارسم ثلاث نوافذ دائرية على جانب القارب.',[174,258,342].map(x=>c(x,343,20,cream,5)+c(x,343,12,blue,0)+c(x-4,338,4,'#a2ebf1',0)).join('')],
 ['Make a row of waves with little dips that touch.','ارسم صفّاً من الأمواج بأقواس صغيرة متّصلة.',
  flat('M48 388Q83 422 118 388Q153 422 188 388Q223 422 258 388Q293 422 328 388Q363 422 398 388Q433 422 468 388C461 445 55 445 48 388Z','#43beda')+line('M48 388q35 34 70 0q35 34 70 0q35 34 70 0q35 34 70 0q35 34 70 0q35 34 70 0',6)]
],c(108,112,40,'#ffcd4d',0)+c(94,96,9,'#ffed9f',0)
 +flat('M368 130Q356 119 376 113Q387 82 415 105Q447 94 450 119Q483 130 446 135H379Z','#c2e9ee')
 +e(87,424,34,4,'#62c9d6',0)+e(429,424,28,4,'#62c9d6',0));

const fan='M74 246Q20 149 111 143Q103 75 193 98Q260 8 327 98Q417 75 409 143Q500 149 446 246';
add('pearl',2,['Pearl in a shell','لؤلؤة في صدفة'],[
 ['Draw a wide, shallow oval. It is the open mouth of the shell.','ارسم شكلاً بيضاوياً عريضاً قليل الارتفاع لفتحة الصدفة.',
   e(260,394,179,16,'#d3e5eb',0)
   +flat(fan+'Q260 208 74 246Z','#feaaa1')+e(260,264,196,58,'#ffdcc4',6)],
 ['Under the oval, join three rounded lobes. Let the middle one dip lowest.','ارسم ثلاثة أقواس متّصلة تحت الشكل البيضاوي. اجعل الأوسط أعمقها.',
   p('M64 264Q83 373 178 363Q260 441 342 363Q437 373 456 264C456 296 368 322 260 322S64 296 64 264Z','#f47276',6)
   +flat('M106 330Q143 346 173 337L177 359Q133 363 106 330M219 350Q281 361 318 338L304 375Q257 418 208 375Z','#ef4d71')],
 ['Above the oval, draw a fan of five bumps. Make the centre bump tallest.','فوق الشكل البيضاوي ارسم خمسة أقواس كالمروحة. اجعل القوس الأوسط أعلاها.',
   flat(fan+'C411 193 109 193 74 246Z','#ffaeab')+line(fan,6)],
 ['From each dip, sweep a curved rib towards the centre. Stop at the oval.','من كلّ ثنية ارسم خطّاً مقوّساً نحو الوسط، وتوقّف عند حافة الفتحة.',
   flat('M193 102Q231 146 229 204L175 207Q161 139 110 146Q114 95 193 102M327 102Q289 146 291 204L345 207Q359 139 410 146Q406 95 327 102','#ffddbd')
   +line('M111 143Q155 158 181 211M193 98Q223 141 229 207M327 98Q297 141 291 207M409 143Q365 158 339 211',5)
   +line('M64 264C64 232 152 206 260 206S456 232 456 264',6)],
 ['Nest a smaller oval inside the first. Keep a rim all the way around.','ارسم شكلاً بيضاوياً أصغر داخل الأوّل، واترك حافّة حوله من كلّ الجهات.',
   e(260,264,168,40,'#a64c86',4.5)+e(260,272,128,29,'#803d76',0)],
 ['Curve two lines down to the dips along the lower edge.','ارسم خطّين منحنيين من الحافّة إلى الثنيتين في الأسفل.',line('M157 314Q159 348 178 363M363 314Q361 348 342 363',5)],
 ['Draw a round pearl in front of the ribs. Erase the lines inside it.','ارسم لؤلؤة دائرية أمام الخطوط، وامسح ما يبقى منها داخل اللؤلؤة.',
  e(260,280,100,17,'#683365',0)+c(260,215,81,'#fff5d9',6,'mask')
  +flat('M185 233Q269 318 337 208C343 305 210 326 185 233','#d6c2f8')
  +flat('M184 226Q269 310 334 188Q336 195 337 208Q272 332 185 233','#91e3da')],
 ['Draw a small oval high on the left and a dot beside it. Leave both white.','ارسم شكلاً بيضاوياً صغيراً أعلى اليسار ونقطة بجانبه. اتركهما باللون الأبيض.',
   '<g transform="rotate(38 227 179)">'+e(227,179,12,21,'white',3)+'</g>'+c(252,165,6,'white',3)],
 ['Make two sparkles. Curve the sides in so all four tips look sharp.','ارسم لمعتين، واحنِ الجوانب للداخل لتبرز الأطراف الأربعة.',
  p('M90 53Q93 82 113 85Q93 88 90 117Q87 88 67 85Q87 82 90 53Z',honey,4)
  +p('M432 33Q436 67 463 70Q436 74 432 107Q428 74 401 70Q428 67 432 33Z',honey,4)]
],c(58,111,6,teal,0)+c(469,107,8,teal,0)+c(482,89,4,teal,0)+sparkle(384,175,13,cream)+sparkle(141,193,8,cream));

const arch='M111 302C137 124 277 33 382 98Q421 123 417 169';
const lip='M417 169C497 140 504 194 425 230';
const underside='M425 230C355 266 293 207 221 249Q171 278 144 329';
add('dolphin',2,['Leaping dolphin','دلفين يقفز'],[
 ['Sweep up from the lower left. Round the back, then turn down for the forehead.','ابدأ من أسفل اليسار واصعد بقوس واسع للظهر، ثم انحنِ إلى الأسفل لرسم الجبهة.',
  flat(arch+lip.slice(8)+underside.slice(8)+'Z','#5bc9e6')+line(arch,7)],
 ['At the forehead, draw a long narrow loop pointing up for the snout.','عند الجبهة ارسم خطّاً يبرز إلى الأعلى ويلتفّ عائداً ليشكّل الخطم.',line(lip,7)],
 ['Curve back under the chin, then dip down. Leave a narrow gap for the tail.','ارجع بخطّ مقوّس تحت الذقن ثم انحنِ إلى الأسفل. اترك فتحة ضيّقة للذيل.',line(underside,7)],
 ['Split the tail into two curved points. Let the left tip sit higher.','اقسم الذيل إلى فصّين بطرفين منحنيين. اجعل الطرف الأيسر أعلى.',
  p('M111 302Q47 262 35 319Q85 312 111 342Q123 391 202 365Q173 351 144 329','#40aacd',6)
  +flat('M46 310Q77 280 101 303L110 326Q80 302 46 310','#79d4e9')],
 ['Add a swept-back fin. Its tip should lean away from the head.','ارسم زعنفة ظهرية يميل طرفها إلى الخلف بعيداً عن الرأس.',
  p('M186 141Q184 86 145 70Q218 47 252 90','#47afd7',6)],
 ['Follow the belly with another curve. Turn it up into a smile.','اتبع انحناءة البطن بخطّ آخر وارفعه عند الفم ليصير ابتسامة.',
  flat('M138 318C221 143 300 200 368 203Q431 221 478 182Q474 206 425 227C355 262 293 204 221 246Q171 275 144 325Z','#e0fcf6')
  +line('M138 318C221 143 300 200 368 203Q431 221 478 182M368 191Q360 198 366 210',5)],
 ['Draw a nearer flipper over the belly. Bring the point back up with a shorter curve.','ارسم الزعنفة القريبة فوق البطن، ثم ارجع من الطرف بقوس أقصر.',
  mask('M318 217Q291 287 220 305Q239 269 263 213','#36aed1',6)
  +flat('M232 298Q277 277 312 221Q284 279 232 298','#287ab2')],
 ['Tilt an oval eye toward the snout. Add a little brow and a dot of light.','ارسم عيناً بيضاوية مائلة نحو الخطم، ثم أضف حاجباً صغيراً ونقطة ضوء.',
  '<g transform="rotate(14 363 153)">'+eye(363,153,19)+'</g>'+line('M340 117Q353 109 367 115',5)],
 ['Draw a splash below. Stretch each drop to point back toward the water.','ارسم رذاذاً في الأسفل، واجعل طرف كلّ قطرة مدبّباً باتّجاه الماء.',
  p('M62 399Q91 395 114 398C64 365 113 343 143 395Q144 377 163 394Q195 370 230 397H290Q319 378 355 396H395','#86e4ec',5)
  +p('M71 377Q26 366 53 350Q68 345 71 377ZM230 369Q232 315 257 337Q267 352 230 369Z','#79d8ec',4)]
],e(336,189,19,10,'#ffa89d',0)+flat('M249 122Q291 86 332 99Q347 112 315 113Q289 113 249 129Q235 132 249 122','#b9f4f6')
 +c(225,145,7,'#b9f4f6',0)+c(207,159,4,'#b9f4f6',0)+e(273,416,111,6,'#81dce4',0)+e(406,411,33,4,'#81dce4',0)+sparkle(75,171,14,honey)+sparkle(454,96,13,honey));

// The rim, coffee surface, band and foot all echo the same shallow curve.
add('finjan',2,['Arabic coffee cup','فنجان قهوة عربية'],[
 ['Draw a wide, flat oval for the rim. Keep both ends rounded.','ارسم شكلاً بيضاوياً عريضاً ومسطّحاً لحافّة الفنجان. دوّر طرفيه.',
  e(260,391,155,18,'#ecded0',0)+e(260,143,166,48,'#ffdfac',6)],
 ['Bow the two sides inward as they go down. Make the bottom narrower than the rim.','انحنِ بالجانبين إلى الداخل وأنت تنزل، لتكون القاعدة أضيق من الحافّة.',
  flat('M94 143C129 223 129 306 166 353Q260 401 354 353C391 306 391 223 426 143C426 170 352 191 260 191C168 191 94 170 94 143Z','#fff8e8')
  +flat('M342 185Q404 174 421 156C390 232 389 308 352 350Q322 368 282 370Q342 311 342 185','#f6d9b9')
  +line('M94 143C129 223 129 306 166 353M426 143C391 223 391 306 354 353',6)],
 ['Join the ends with a curve. Repeat it just below to make a low foot.','صِل الطرفين بقوس، وكرّره أسفله مباشرة لرسم قاعدة قصيرة.',
  p('M166 353Q260 401 354 353V372Q260 422 166 372Z',honey,5)],
 ['Fit a second oval inside the rim. Leave an even strip of gold.','ضع شكلاً بيضاوياً آخر داخل الحافّة واترك شريطاً ذهبيّاً متساوي العرض.',
  e(260,143,150,35,'#fff3d9',4)],
 ['Add coffee with an arch across the opening. Let both ends touch the inner oval.','ارسم سطح القهوة بقوس داخل الفتحة، وصِل طرفيه بالشكل البيضاوي الداخلي.',
  p('M120 156Q260 101 400 156C378 186 142 186 120 156Z','#ad5834',4)
  +flat('M154 152Q252 114 342 149Q234 132 154 152','#eb9944')+e(172,157,11,3,'#ffca68',0)],
 ['Bend two stripes around the cup. Dip both in the middle like the rim.','لفّ شريطاً حول الفنجان بخطّين ينحنيان في الوسط مثل الحافّة.',
  p('M117 216Q260 291 403 216L387 287Q260 358 133 287Z',teal,5)
  +flat('M342 243L400 220L384 287L328 307Z','#158b91')],
 ['Put a tall diamond in the middle of the band. Add a smaller one inside.','ارسم مُعيّناً طويلاً في وسط الشريط، ثم ضع مُعيّناً أصغر داخله.',
  p('M260 257L290 288L260 319L230 288Z','#ffdc79',4)+p('M260 275L272 288L260 301L248 288Z',red,3)],
 ['Repeat the diamond on each side. Tilt the outer pair to follow the band.','كرّر المُعيّن على الجانبين. أَمِل المُعيّنين عند الطرفين ليتبعا انحناء الشريط.',
  p('M202 252L227 285L199 310L173 276ZM145 236L170 271L153 292L133 263Z',cream,4)
  +p('M318 252L293 285L321 310L347 276ZM375 236L350 271L367 292L387 263Z',cream,4)
  +[199,321].map(x=>c(x,281,8,red,0)).join('')],
 ['Let two wisps of steam curl up. Reverse the bend halfway through each line.','ارسم خيطين من البخار يصعدان إلى الأعلى. غيّر اتّجاه الانحناء في منتصف كلّ خطّ.',
  p('M233 81C252 59 197 56 226 30M292 81C328 53 261 49 294 19','none',6)]
],sparkle(103,64,16,honey)+sparkle(452,269,17,honey)+sparkle(82,294,9,teal)+c(432,304,5,teal,0)
 +flat('M115 184Q260 254 405 184L403 193Q260 265 117 193Z','#f3b03f')
 +flat('M149 314Q260 372 371 314L366 324Q260 381 154 324Z','#f3b03f'));
})();
