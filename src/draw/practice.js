// First shapes. Each new line joins the last one without erasing.
(()=>{
 const ink='#352942',plum='#49425f',gold='#ffbe3f',pink='#ff9e9b',aqua='#55d4c7';
 const attrs=(f,w,k)=>' fill="'+f+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':w&&f!=='none'?' class="mask"':'');
 const p=(d,f='none',w=6,k='')=>'<path d="'+d+'"'+attrs(f,w,k)+'/>';
 const oval=(x,y,a,b,f,w=6,k='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attrs(f,w,k)+'/>';
 const dot=(x,y,r,f,w=0,k='')=>oval(x,y,r,r,f,w,k);
 const flat=(d,f)=>p(d,f,0), line=(d,w=7)=>p(d,'none',w);
 const both=s=>s+'<g transform="translate(520 0) scale(-1 1)">'+s+'</g>';
 const sparkle=(x,y,r,f)=>'<g transform="translate('+x+' '+y+') scale('+r/16+')">'+flat('M0 -20Q3 -3 16 0Q3 3 0 20Q-3 3 -16 0Q-3 -3 0 -20Z',f)+'</g>';
 const add=(id,title,steps,finish)=>register({id,level:1,title,steps,finish});

 const ear='M95 196C21 100 149 18 188 121';
 const eye=x=>dot(x,234,24,'#fffef9',4)+dot(x+3,235,17,ink,2,'solid')+
   dot(x-2,229,6,'white')+dot(x+11,241,2.5,'white');
 add('panda',['Little panda','باندا صغير'],[
  ['Draw a big, wide oval.','ارسم شكلاً بيضاويًا كبيرًا وعريضًا.',
   oval(260,403,132,12,'#dcd5eb',0)+both(flat(ear+'L176 218Z',plum)+flat('M105 181C64 103 142 65 170 131L152 196Z','#80708f'))+
   oval(260,254,180,145,'#fffef7',7)+flat('M85 264C112 415 405 411 435 263C424 440 99 439 85 264Z','#e5dfed'),
   'Face','الوجه'],
  ['Give the panda two round ears.','أضف أذنين مستديرتين.',both(line(ear)),'Ears','الأذنان'],
  ['Draw two ovals for the eye patches.','ارسم بقعتين بيضاويّتين للعينين.',
   both('<g transform="rotate(28 180 242)">'+oval(180,242,47,59,plum,6)+'</g>'),
   'Eye patches','بقعتا العينين'],
  ['Put a round eye in each patch.','ارسم عينًا مستديرة في كل بقعة.',
   eye(186)+eye(328),'Eyes','العينان'],
  ['Add a small nose between the eyes.','أضف أنفًا صغيرًا بين العينين.',
   p('M239 266Q238 255 260 255Q282 255 281 266Q280 274 260 285Q240 274 239 266Z',ink,3,'solid')+
   oval(254,262,8,3,'#9385a1',0),'Nose','الأنف'],
  ['Join two tiny curves under the nose.','صِل قوسين صغيرين تحت الأنف.',
   line('M260 284V294Q242 321 219 300M260 294Q278 321 301 300',6),'Smile','الابتسامة']
 ],both(oval(153,315,24,12,pink,0)+oval(149,311,9,3,'#ffcebe',0))+
   sparkle(59,295,16,gold)+sparkle(458,191,11,aqua)+sparkle(226,68,12,gold)+dot(216,89,4,aqua));

 const point='M56 302L260 57L464 302', outer='Q260 524 56 302', rim='M88 264Q260 452 432 264';
 const seed=(x,y,a)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+oval(x,y,10,17,ink,3,'solid')+
   oval(x-3,y-6,2.8,5,'#a69bac',0)+'</g>';
 add('watermelon',['Watermelon slice','شريحة بطّيخ'],[
  ['Draw a tall peak like a mountain.','ارسم قمّة عالية مثل الجبل.',
   oval(260,414,142,11,'#f2d5d3',0)+flat(point+outer+'Z','#1eb781')+
   flat('M88 264L260 57L432 264Q260 452 88 264Z','#fff3c7')+
   flat('M101 248L260 57L419 248Q260 420 101 248Z','#ff6066')+
   flat('M101 248L260 57L215 199Q190 250 129 274Z','#ff8076')+line(point),'The point','القمّة'],
  ['Join the ends with a big smile.','صِل الطرفين بابتسامة كبيرة.',
   line('M464 302'+outer),'Bottom curve','القوس السفلي'],
  ['Draw another smile just above it.','ارسم ابتسامة ثانية فوق الأولى بقليل.',
   line(rim,6),'Rind','القشرة'],
  ['Draw one oval seed near the top.','ارسم بذرة بيضاوية قرب القمّة.',
   seed(260,156,0),'One seed','بذرة واحدة'],
  ['Add two seeds below the first.','ارسم بذرتين تحت الأولى.',
   seed(218,214,20)+seed(302,214,-20),'Two seeds','بذرتان'],
  ['Add three more seeds in a row.','أضف ثلاث بذور في صفّ واحد.',
   seed(166,263,32)+seed(260,287,0)+seed(354,263,-32),'Three seeds','ثلاث بذور']
 ],both(flat('M80 296Q136 350 182 363Q116 352 80 296Z','#79e495')+
     flat('M195 375Q219 379 237 393Q209 389 195 375Z','#79e495'))+
   flat('M134 235Q127 231 133 223L174 174Q186 164 188 179L147 232Q141 240 134 235Z','#ffb5a5')+
   dot(197,158,6,'#ffb5a5')+sparkle(101,133,16,gold)+sparkle(389,119,11,aqua)+sparkle(423,144,18,gold));

 const top='M151 153C151 15 369 15 369 153';
 const puff='M151 153C44 129 12 293 134 293';
 const drop=(x,y)=>'<g transform="translate('+x+' '+y+')">'+p('M0 0Q-22 31 -22 44C-22 74 22 74 22 44Q22 31 0 0Z','#48c2ed',5)+
   flat('M-19 46Q-6 59 19 41C20 68 -15 68 -19 46Z','#3589e3')+oval(-8,37,5,9,'#b9f5ff',0)+'</g>';
 add('rain',['Smiling rain cloud','غيمة مطر مبتسمة'],[
  ['Draw one big, round hill.','ارسم تلّة كبيرة مستديرة.',
   flat(top+'C476 129 508 293 386 293H134C12 293 44 129 151 153Z','#f8fdff')+
   flat('M59 206Q55 289 141 274Q256 291 368 271Q439 274 460 211Q467 285 387 292H134Q43 290 59 206Z','#beeaff')+line(top),
   'The big bump','القوس الكبير'],
  ['Add a smaller bump on each side.','أضف قوسًا أصغر على كلّ جانب.',
   both(line(puff)),'Side bumps','القوسان الجانبيّان'],
  ['Close the bottom with a straight line.','أغلق الغيمة بخطّ مستقيم من الأسفل.',
   line('M134 293H386'),'Bottom line','الخطّ السفلي'],
  ['Draw two happy eyes like tiny hills.','ارسم عينين ضاحكتين مثل تلّتين صغيرتين.',
   both(line('M153 197Q173 161 193 197',9)),'Happy eyes','عينان ضاحكتان'],
  ['Give the cloud a wide smile.','ارسم للغيمة ابتسامة عريضة.',
   p('M226 209Q260 216 294 209Q291 249 260 249Q229 249 226 209Z',ink,5)+
   flat('M239 237Q260 219 281 237Q262 256 239 237Z','#ff7589'),'Smile','الابتسامة'],
  ['Draw a drop with a point on top.','ارسم قطرة مدبّبة من الأعلى.',
   drop(260,351),'One drop','قطرة واحدة'],
  ['Add a drop on each side.','أضف قطرة على كلّ جانب.',
   drop(156,318)+drop(364,318),'More rain','مطر أكثر']
 ],both(oval(154,221,23,12,pink,0)+oval(149,217,7,3,'#ffd3cd',0))+
   flat('M169 138Q183 70 256 67Q268 69 260 78Q199 88 183 141Q170 153 169 138Z','#d0f4fd')+
   sparkle(79,96,17,gold)+sparkle(418,117,13,gold)+sparkle(450,79,8,aqua)+dot(55,123,5,aqua));
})();

// Curves and overlaps. The coloured fills sit under the same contours used to teach each step.
(()=>{
const ink='#352942', cream='#fff4d9', gold='#ffbf35', red='#fc5960', mint='#37caa2', teal='#139691', pink='#f780a5', tangerine='#ff8339';
const attr=(f,w,k)=>' fill="'+f+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':w&&f!=='none'?' class="mask"':'');
const p=(d,f='none',w=6,k)=>'<path d="'+d+'"'+attr(f,w,k)+'/>';
const e=(x,y,a,b,f,w=0,k)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attr(f,w,k)+'/>';
const flat=(d,f)=>p(d,f,0),line=(d,w=6)=>p(d,'none',w),dot=(x,y,r,f,w=0,k)=>e(x,y,r,r,f,w,k);
const mirror=(x,s)=>s+'<g transform="translate('+2*x+' 0) scale(-1 1)">'+s+'</g>';
const star=(x,y,r)=>'<g transform="translate('+x+' '+y+') scale('+r/20+')">'+flat('M0 -24Q3 -4 20 0Q3 4 0 24Q-3 4 -20 0Q-3 -4 0 -24Z',gold)+'</g>';
const eye=(x,y,r)=>e(x,y,r,r*1.12,ink,2,'solid')+dot(x-r*.32,y-r*.4,r*.34,'white')+dot(x+r*.38,y+r*.36,r*.14,'white');
const add=(id,title,steps,finish)=>register({id,level:2,title,steps,finish});

// The chin rests on the top of the tail, so a pencil never has to cross the face.
const foxBack='M280 119C393 77 483 189 454 281';
const tailEdge='C435 376 333 426 203 401Q100 385 48 284';
const tailTop='Q112 303 182 296C277 286 348 310 373 225';
const face='M182 296Q140 295 84 238Q67 199 93 151Q121 115 182 115Q243 115 271 151Q297 199 280 238Q224 295 182 296Z';
const ear='M93 151Q72 105 94 52Q135 70 153 118';
const cheeks='M84 238Q111 190 182 261Q253 190 280 238';
const tuft='M146 298L175 328L157 333L188 362L169 367L186 398';
add('fox',['Sleepy fox','الثعلب النعسان'],[
 ['Draw a round face with a little point at the chin.','ارسم وجهًا مستديرًا يضيق عند الذقن.',
  e(261,402,186,16,'#ecd9ce')+flat(foxBack+'L373 225C348 310 277 286 182 296Z','#ef642e')+
  flat('M284 122C375 87 454 171 452 249Q430 151 341 175Q331 224 298 239Q310 183 284 122',tangerine)+
  flat('M454 281'+tailEdge+tailTop+'Q428 177 454 281Z',tangerine)+mirror(182,flat(ear+'Z',tangerine))+p(face,tangerine,7)],
 ['Curve two tall ears up from the head.','ارسم أذنين طويلتين منحنيتين فوق الرأس.',
  mirror(182,line(ear)+flat('M97 57Q118 68 128 83Q109 78 89 93Q89 75 97 57Z',ink))],
 ['Nest a smaller triangle inside each ear.','ارسم مثلّثًا أصغر داخل كلّ أذن.',
  mirror(182,p('M104 130Q96 109 103 87Q122 97 132 122Q117 124 104 130Z','#ffaf9e',4.5))],
 ['Sweep both cheeks down to meet above the chin.','ارسم قوسين للخدّين يلتقيان فوق الذقن.',
  flat(cheeks+'Q224 292 182 292Q140 292 84 238Z',cream)+line(cheeks,5)],
 ['Add two sleepy eyes and a tiny black nose.','أضف عينين مغمضتين وأنفًا أسود صغيرًا.',
  mirror(182,line('M111 192Q131 215 151 192',7))+p('M168 256Q182 251 196 256Q199 263 182 272Q165 263 168 256Z',ink,2,'solid')],
 ['Start behind the right ear and arch down for the back.','ابدأ خلف الأذن اليمنى وارسم قوسًا ينزل ليشكّل الظهر.',
  line(foxBack,7)],
 ['Curl the tail under the face and up to a point.','لفّ الذيل تحت الوجه وارفع طرفه للأعلى.',
  line('M454 281'+tailEdge,7)],
 ['From the tip, brush past the chin and curl up.','ارسم من طرف الذيل خطًّا يلامس الذقن ثم ينحني للأعلى.',
  line('M48 284'+tailTop,6)],
 ['Zigzag across the tail for a fluffy tip.','ارسم خطًّا متعرّجًا لطرف الذيل المنفوش.',
  flat(tuft+'Q98 378 52 289Q102 301 146 300Z',cream)+line(tuft,5)]
],mirror(182,e(111,219,15,7,'#ff9b86'))+flat('M204 311Q322 313 361 266Q346 304 293 316L307 321Q244 338 204 311Z','#ffb45b')+
  flat('M226 401Q392 420 444 303Q367 392 216 379L245 394Z','#ec612f')+
  star(346,67,16)+star(383,84,8)+star(44,141,11)+dot(368,48,4,gold));

// A gently bowed rim is shared by the icing and the paper cup.
const rim='M122 263C164 282 356 282 398 263';
const cup='L365 387Q260 425 155 387L122 263';
const puff='M122 263C66 253 72 190 153 189C207 187 232 224 333 188';
const swirl='C87 152 178 109 248 127Q297 139 320 108C387 112 403 152 373 179';
const curl='C451 186 455 257 398 263';
const cherry='M239 124C212 82 260 43 295 68Q317 87 305 122Q277 139 239 124Z';
add('cupcake',['Cherry cupcake','كب كيك بالكرز'],[
 ['Draw a shallow curve for the top of the paper cup.','ارسم قوسًا خفيفًا لحافّة الكوب الورقي.',
  e(261,405,145,14,'#ecd9df')+flat(rim+cup+'Z','#60d8ca')+
  flat('M129 268L139 305Q240 329 360 302L336 393L363 386L395 266Z','#26b6b1')+line(rim,7)],
 ['Slant the sides inward and round the bottom.','ارسم جانبين مائلين للداخل وقاعدة منحنية.',
  line('M398 263'+cup,7)],
 ['Add two folds on each side of the cup.','أضف طيّتين على كلّ جانب من الكوب.',
  mirror(260,line('M153 271L180 394',4.5)+line('M181 274L201 399',4.5))],
 ['Loop the icing out to the left, then sweep across.','لفّ الكريمة إلى اليسار ثم مدّها بموجة نحو اليمين.',
  flat('M122 263C66 253 72 190 153 189'+swirl+curl+'C356 282 164 282 122 263Z','#ffacc8')+
  flat('M90 219Q89 248 166 247L143 255Q311 291 426 225Q433 276 283 275Q73 278 90 219Z',pink)+
  flat('M153 189C207 187 232 224 333 188Q273 239 165 205L184 200L142 193Z','#f379a3')+line(puff)],
 ['Stack a smaller swirl on top and close the right side.','أضف لفّة أصغر فوق الأولى وأغلق الجانب الأيمن.',
  line('M153 189'+swirl)+line('M373 179'+curl)],
 ['Tuck a round cherry behind the icing.','ارسم حبّة كرز مستديرة خلف الكريمة.',
  p(cherry,red)+flat('M242 123Q296 130 301 79Q311 96 303 120Q274 135 242 123Z','#dc335b')],
 ['Give the cherry a bent stem and one leaf.','أضف للكرزة ساقًا منحنية وورقة واحدة.',
  line('M273 80Q273 46 305 31',6)+p('M285 50Q241 64 224 27Q257 18 285 50Z',mint,5)],
 ['Scatter little sugar sticks on the icing.','وزّع حبّات السكّر الملوّنة على الكريمة.',
  ['M177 152l13 9','M224 178l10 -12','M285 158l16 3','M351 144l7 13','M133 213l-8 12','M200 232l16 5','M296 236l11 -11','M370 212l14 9'].map((d,i)=>line(d,7).replace('stroke-width','stroke="'+[teal,cream,'#ba3962',gold][i%4]+'" stroke-width')).join('')],
 ['Give the cup bright eyes and a smile.','ارسم للكوب عينين لامعتين وابتسامة.',
  mirror(260,eye(224,336,11))+line('M246 350Q260 368 274 350',5)]
],dot(250,86,8,'#ffa7ae')+dot(240,99,3,'#ffbecf')+mirror(260,e(219,358,12,6,'#ff999f'))+
  star(85,133,17)+star(438,98,12)+star(423,345,16)+dot(431,125,4,gold));

// Side view. The hooked bill and long tail balance on opposite sides of the perch.
const blue='#384c80', body='M286 91C263 32 166 31 144 106C133 144 130 174 124 202C112 258 140 314 205 315C278 316 305 248 299 179Q304 130 286 91Z';
const tail='M144 291L53 396Q64 421 101 420L192 314';
const bill='M286 91C402 47 486 92 465 200Q423 164 299 179';
const bib='M286 91C238 55 183 93 207 150C224 191 283 174 279 271';
const branch='M174 342L438 342Q454 353 438 364L174 364Q156 353 174 342Z';
const foot='<g>'+p('M196 342Q196 320 208 324Q215 323 216 342Q205 359 196 342Z',tangerine,4)+p('M216 342Q216 320 228 324Q235 323 236 342Q225 359 216 342Z',tangerine,4)+'</g>';
add('toucan',['Perched toucan','طائر الطوقان'],[
 ['Draw a tall egg shape leaning to the right.','ارسم بيضة طويلة مائلة لليمين.',
  flat(bill+'Z',gold)+flat(tail+'Z','#253557')+flat('M54 396L85 364Q101 386 130 384L101 419Q74 422 54 396Z','#ef6476')+p(body,blue,7)],
 ['Stretch a long beak out to the right and hook the tip down.','مدّ منقارًا طويلًا نحو اليمين واثنِ طرفه للأسفل.',
  line(bill,7)+flat('M308 89Q376 67 422 90L406 105Q353 83 308 89Z','#ffdf65')],
 ['Curve a line along the beak, then round off the tip.','ارسم منحنى بطول المنقار وقوسًا عند طرفه.',
  flat('M302 143Q385 131 462 196Q423 161 302 176Z',tangerine)+
  flat('M411 84Q377 122 410 175Q446 181 462 194C472 137 460 99 411 84Z','#f95550')+
  line('M299 143Q385 131 465 200',5)+line('M411 81Q377 122 410 178',5)],
 ['Sweep a curve around the face and down the chest.','ارسم منحنى يحيط بالوجه وينزل إلى الصدر.',
  flat(bib+'Q300 231 296 176Q301 127 284 92Z',cream)+line(bib,5)],
 ['Draw a round eye with a smaller circle inside.','ارسم عينًا مستديرة داخلها دائرة أصغر.',
  dot(247,123,28,'#74dfcf',5)+eye(247,122,16)],
 ['Let a teardrop wing point down to the left.','ارسم جناحًا مثل قطرة يتّجه طرفها أسفل اليسار.',
  p('M95 278C119 250 101 158 166 160C234 162 229 279 95 278Z','#5279c7',6)+
  flat('M108 274Q133 263 147 218L141 244Q171 239 192 202Q188 233 169 252L189 243Q167 271 108 274Z','#6dbbd8')],
 ['Extend the tail to the left and round its end.','مدّ الذيل إلى اليسار ودوّر طرفه.',
  line(tail,6)+line('M84 364Q99 384 129 384',5)],
 ['Put a long branch just below the bird.','ارسم غصنًا طويلًا تحت الطائر مباشرةً.',
  p(branch,'#d8905f',6)+flat('M169 353Q299 364 440 350L436 361H176Z','#b36756')],
 ['Curl two little toes over the branch on each foot.','ارسم إصبعين منحنيين فوق الغصن لكلّ قدم.',
  line('M215 315L211 331M251 301L261 331',7)+foot+'<g transform="translate(48 0)">'+foot+'</g>']
],flat('M367 339Q330 320 334 283Q372 285 375 322Q377 263 431 263Q428 312 386 325Q415 306 438 323Q415 344 367 339Z',mint)+
 flat('M354 301Q370 326 373 339H382Q400 324 418 325Q401 319 382 332Q393 299 416 276Q393 287 378 324Q377 334 376 334Z',teal)+
 star(92,143,14)+star(405,233,10)+dot(76,167,4,gold)+e(228,159,11,6,'#ffabaa'));
})();

// Solid shapes, form and proportion.
(()=>{
const ink='#352942',white='#fffcf2',butter='#fff2c4',gold='#ffbe31',red='#ff644c',ruby='#c63549',
 sky='#92d5ff',blue='#5274e9',deep='#2c439c',mint='#58eee1',sea='#149ea4';
const attr=(f,w,k)=>' fill="'+f+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':f!=='none'&&w?' class="mask"':'');
const p=(d,f='none',w=4.6,k)=>'<path d="'+d+'"'+attr(f,w,k)+'/>';
const l=(d,w=4)=>p(d,'none',w),guide=d=>p(d,'none',2.3,'guide'),wash=(d,f)=>p(d,f,0);
const e=(x,y,a,b,f,w=4,k)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attr(f,w,k)+'/>';
const c=(x,y,r,...o)=>e(x,y,r,r,...o);
const g=(t,s)=>'<g transform="'+t+'">'+s+'</g>';
const add=(id,title,steps,finish)=>register({id,level:3,title,steps,finish});

// A round-edged head, a smaller chest and limbs in mid-stride.
{
const link=(x,y,X,Y,r,f)=>{
 const angle=Math.atan2(Y-y,X-x)*180/Math.PI, h=+Math.hypot(X-x,Y-y).toFixed(2);
 return g('translate('+x+' '+y+') rotate('+angle+')',
  p('M0 -'+r+'H'+h+'V'+r+'H0Z',f,4)+wash('M0 4H'+h+'V'+(r-2)+'H0Z','#6684cb'));
};
const pivot=(x,y)=>c(x,y,15,sky,4.2)+c(x,y,5,white,2.8);
const claw=(x,y,a)=>g('translate('+x+' '+y+') rotate('+a+')',
 p('M-11 -12C-37 -2 -34 31 -13 39L-7 24Q-24 9 0 5Q24 9 7 24L13 39C34 31 37 -2 11 -12Z',gold,4.6)+
 wash('M14 33Q26 24 27 10Q27 28 14 36Z','#f58f29')+
 p('M-16 -21H16V-10H-16Z',blue,3.6));
const head=p('M172 100Q172 75 198 73L341 68Q373 67 376 97L379 164Q381 194 351 197L207 203Q176 205 175 177Z',white,5.4)+
 wash('M180 169Q188 191 212 190L350 184Q373 183 376 161Q379 193 350 194L207 200Q177 201 180 169Z','#c8dfed');
const temple=p('M200 73L164 79Q136 82 136 111L139 168Q140 191 163 197L201 203Q176 202 175 177L172 100Q172 75 200 73Z',blue,5)+
 e(145,139,23,31,gold,5)+e(139,139,11,19,'#ff9540',3.2);
const visor=p('M195 116Q194 96 217 95L332 91Q353 91 354 112L356 153Q357 174 334 175L219 180Q198 180 197 160Z','#263756',4.8)+
 wash('M198 119Q197 100 219 98L331 94Q346 94 350 108Q270 99 199 139Z','#395474');
const eyes=e(235,131,10,14,mint,2,'solid')+e(314,128,10,14,mint,2,'solid');
const aerial=l('M239 70L225 43',6)+c(219,35,14,red,4.5)+c(215,30,4,white,0);
const say=l('M261 147Q275 165 290 146',5).replace('stroke-width','stroke="'+mint+'" stroke-width');
const box=p('M230 202L280 200V215H230Z',deep,4)+p('M182 213L303 209L338 219L331 307L205 316L171 296Z',gold,5.4)+
 p('M182 213L211 226L205 316L171 296Z','#f1873a',4)+
 p('M182 213L303 209L338 219L211 226Z',butter,4)+
 wash('M209 303L329 294L328 304L208 313Z','#ee8931');
const heart=p('M272 292C266 284 240 273 241 257C243 240 264 240 272 253C280 237 304 239 304 256Q303 273 272 292Z',red,4)+
 wash('M272 288Q300 263 297 248Q311 262 272 288Z',ruby);
const arms=p('M336 229L380 251L371 271L334 251Z',sky,4)+link(375,261,413,222,12,sky)+pivot(375,261)+
 link(184,244,116,247,13,sky)+link(116,247,95,295,13,sky)+pivot(116,247)+c(184,244,20,blue,4)+c(184,244,8,sky,3);
const legs=p('M216 315L247 313L222 366L197 353Z',sky,4)+link(209,358,152,350,14,sky)+pivot(209,358)+
 p('M281 311L323 308L355 334L338 356Z',sky,4)+link(347,345,343,399,14,sky)+pivot(347,345);
const boots=p('M147 316L166 323L147 379Q143 392 130 388L107 380L113 355Q116 343 129 344L135 323Q138 315 147 316Z',blue,5)+
 p('M133 314L146 318L123 386L110 382Q103 380 105 372L122 321Q125 312 133 314Z',white,4)+
 p('M318 389H361L370 398Q411 396 413 423H311L312 400Q312 392 318 389Z',blue,5)+
 p('M313 417H414Q420 424 415 433H312Q306 425 313 417Z',white,4);
add('robot',['Marching robot','روبوت يمشي'],[
 ['Stack two light boxes. Make the top one wider.','ارسم مستطيلين أحدهما فوق الآخر. اجعل العلويّ أعرض.',guide('M135 71H378V201H135ZM174 213H335V315H174ZM257 57V330')],
 ['Round the corners of the face. Tilt it up a little.','دوّر زوايا الوجه وأمِله قليلاً إلى أعلى.',head],
 ['Give the head a narrow side and an oval ear.','أضف جانبًا ضيّقًا للرأس وأذنًا بيضاويّة.',temple],
 ['Fit a smaller screen inside the face. Add two eyes.','ارسم شاشة أصغر داخل الوجه وأضف عينين.',visor+eyes],
 ['Add a smile and a ball on a short antenna.','ارسم ابتسامة وهوائيًّا قصيرًا ينتهي بكرة.',say+aerial],
 ['Show the front, side and top of the chest box.','ارسم واجهة صندوق الصدر وجانبه وسطحه.',box],
 ['Centre a heart on the front of the box.','ارسم قلبًا وسط واجهة الصندوق.',heart],
 ['Bend the arms in opposite directions at round elbows.','اثنِ الذراعين باتجاهين متعاكسين عند مرفقين مستديرين.',arms],
 ['Draw two C-shaped claws. Turn one up.','ارسم مخلبين كالهلال ووجّه أحدهما للأعلى.',claw(95,295,18)+claw(413,222,-139)],
 ['Bend one leg back. Step forward with the other.','اثنِ ساقًا للخلف ومدّ الأخرى للأمام.',legs],
 ['Rest one boot flat. Tip the lifted boot down.','ضع حذاءً على الأرض وأمِل الآخر نحو الأسفل.',boots],
 ['Erase the guides. Add short lines to show movement.','امسح خطوط المساعدة وأضف خطوطًا قصيرة للحركة.',l('M185 39L169 31M183 57L164 59M246 28L257 21M74 347L44 344M72 364H53M79 382L64 386M292 434H250',4.4)]
],
 e(223,151,9,4,red,0)+e(327,148,9,4,red,0)+
 wash('M226 233L263 231Q247 236 225 239ZM323 397H357L361 402H322Z',white)+
 l('M316 239V245M315 254V260M314 269V275',3)+c(255,253,4,white,0)+c(227,245,4,white,2.4)+c(224,293,4,white,2.4));
}
// A high-top in profile. Each new panel follows the previous seam.
{
const edge='M53 333C135 343 200 328 287 330C365 332 435 322 466 305';
const sole=p(edge+'Q477 308 476 340C468 387 315 386 204 384L67 382Q44 380 46 346Q47 336 53 333Z',white,5.4)+
 wash('M52 354C145 368 388 368 472 329Q474 340 469 348C419 370 266 375 54 366Z','#d8dcf9');
const tread=p('M49 364C231 374 420 376 474 337Q471 383 295 385L66 382Q53 381 49 364Z',ruby,4.2)+
 l('M90 368L95 381M124 369L129 381M158 369L163 382M192 370L197 382M343 364L348 380M377 360L382 377M411 354L416 372M444 346L449 360',2.9);
const back='M53 332Q78 297 68 232L59 141Q54 112 88 102L169 77Q194 69 208 93';
const front='M208 93C235 155 296 214 361 235C426 247 461 260 466 305';
const upper=wash(back+front.slice('M208 93'.length)+'C434 323 365 331 287 330C201 329 133 342 53 332Z',white);
const tongue=p('M184 84L202 53Q211 41 232 56Q246 66 221 100L195 114Z',red,5)+
 wash('M218 82Q228 78 232 63Q240 72 221 95Z',ruby);
const collar=p('M60 148L59 141Q54 112 88 102L169 77Q194 69 208 93L223 122Q216 137 193 144L109 171Q70 180 60 148Z',blue,4.8)+
 wash('M67 134Q67 112 95 106L160 87Q144 98 93 114Q75 118 67 134Z',sky)+
 l('M72 148Q78 159 107 150L180 127',3.4);
const heel=p('M65 190Q99 184 109 210L143 282Q153 297 178 294L216 292L225 331L145 335Q100 338 53 333Q76 298 68 232Z',blue,4.7)+
 p('M70 256Q95 254 106 277L135 336L53 333Q71 303 70 256Z',deep,4.2);
const toe=p('M320 330Q350 266 426 255Q461 268 466 305Q434 326 320 330Z',blue,4.7)+
 wash('M366 282Q408 256 427 260Q440 265 447 274Q432 267 411 271Z',sky);
const side=p('M157 269L203 187L256 187L223 233L282 227L196 300L212 263Z',gold,4.6)+
 wash('M165 264L207 191L218 191L179 262Z',butter);
const facing=p('M191 98Q200 85 216 85C239 145 298 201 365 225Q378 235 366 251L346 272Q251 236 183 129Q173 115 191 98Z',red,4.6)+
 wash('M196 143Q280 240 362 252L346 269Q254 234 196 143Z',ruby);
const holes=[[207,119,24,-27],[232,156,31,-29],[260,191,40,-29],[293,220,45,-33],[331,243,52,-32]];
const parts=fn=>holes.map(([x,y,a,h])=>g('translate('+x+' '+y+') rotate('+a+')',fn(h))).join('');
const clips=parts(()=>c(0,0,10,butter,3.7));
const laces=parts(h=>p('M-5 0L-6 '+h+'Q0 '+(h-11)+' 6 '+h+'L5 0Q0 7 -5 0Z',white,3.2));
const eyelets=c(134,209,6,sky,3.4)+c(145,234,6,sky,3.4);
const seam=l('M59 347Q120 355 193 346M215 346Q291 341 315 343M345 340Q413 337 455 319',3);
const holesToe=l('M342 305L346 299M359 284L364 280M378 271L385 269M400 263L406 262M96 297L105 317M86 302L93 317',3);
add('sneaker',['Lightning high-top','حذاء البرق'],[
 ['Sketch a tall heel and a long, low toe.','حدّد كعبًا مرتفعًا ومقدّمة طويلة ومنخفضة بخطّ خفيف.',guide('M49 384H477M60 333V89H207L352 233L466 270V331H60M208 70V333M357 223V333')],
 ['Draw a thick sole. Curve the toe up.','ارسم نعلًا سميكًا وارفع مقدّمته قليلًا.',sole],
 ['Follow the bottom curve with a thin strip.','ارسم شريطًا رفيعًا يتبع انحناءة النعل.',tread],
 ['Curve up from the heel. Slope the top towards the ankle.','اصعد من الكعب وأمِل الحافّة نحو الكاحل.',upper+l(back,5.2)],
 ['Sweep down to the toe. Round the end.','انزل بمنحنى إلى مقدّمة الحذاء ودوّر طرفها.',l(front,5.2)],
 ['Let the tongue peek out above the ankle.','ارسم لسان الحذاء بارزًا فوق الكاحل.',tongue],
 ['Wrap a padded band around the ankle.','ارسم شريطًا مبطّنًا حول الكاحل.',collar],
 ['Wrap one panel around the heel and one around the toe.','ارسم رقعة حول الكعب وأخرى على مقدّمة الحذاء.',heel+toe],
 ['Draw a curved strip down the front for the laces.','ارسم شريطًا منحنيًا على طول فتحة الرباط.',facing],
 ['Space five circles along the strip. Tilt each lace a little more.','وزّع خمس دوائر على الشريط وزِد ميل الرباط تدريجيًّا.',clips+laces],
 ['Erase the guides. Fit a lightning bolt on the side.','امسح خطوط المساعدة وارسم صاعقة على الجانب.',g('translate(46 72) scale(.76)',side)],
 ['Add two air holes and a seam above the tread.','أضف ثقبين للتهوية وخطّ خياطة على النعل.',eyelets+seam]
],holesToe+wash('M268 244Q300 268 341 279L321 293Q281 271 268 244Z','#dae6fa')+
 wash('M75 208L81 208L90 245L79 243Z',sky)+
 l('M280 304L282 303M294 304L296 303M308 304L310 303M287 293L289 292M301 293L303 292',4));
}
// Scarlet macaw banking, with three overlapping layers of wing feathers.
{
const far=s=>g('translate(514 -4) scale(-.93 1) skewY(-3)',s);
const wings=s=>s+far(s);
const plume=p('M213 234Q217 315 140 397Q193 389 234 312Q218 349 172 433Q251 392 267 320Q266 356 235 403Q295 384 304 246Z',blue,5)+
 wash('M216 269Q205 320 180 347L219 329L237 301L219 344L255 322L260 295L265 333Q278 324 289 298L301 254Z',sea)+
 p('M233 280Q223 350 172 433Q251 392 267 320L280 259Z',red,4.3)+
 wash('M202 407Q230 348 232 317Q240 317 253 310Q234 372 202 407Z',ruby);
const primaries=p('M246 176C204 85 122 144 45 38C43 72 64 100 99 122Q48 100 24 75Q29 133 95 163Q53 153 26 136Q44 184 113 201Q73 201 47 191Q75 230 147 228Q130 236 94 231Q146 262 218 246Z',blue,5)+
 wash('M126 153Q180 171 220 191L216 244Q148 259 110 235Q126 237 154 229L135 211L178 209L149 184L173 185Z',deep);
const middle=p('M239 185C205 122 157 149 93 104Q105 135 147 154Q122 152 97 141Q115 171 159 180Q135 184 111 178Q136 205 185 204Q156 212 146 209Q175 234 232 227Z',gold,4.1)+
 wash('M153 157Q194 166 226 172L228 222Q194 229 159 215Q177 216 195 206Q168 202 155 189L189 185Z','#f38f2a');
const shoulder=p('M256 185Q237 115 136 121Q143 143 177 152Q166 156 151 151Q170 177 197 177Q183 182 171 181Q195 209 225 203L241 218Z',red,4.3)+
 wash('M219 146Q210 173 186 186Q202 204 224 200L234 172Z',ruby);
const body=p('M219 184C220 146 243 108 283 109Q330 105 340 151L324 214C315 260 287 306 244 308Q202 307 201 258Q201 220 219 184Z',red,5.1)+
 wash('M218 196Q201 273 249 281Q274 285 300 255Q281 303 244 305Q177 300 218 196Z',ruby)+
 wash('M238 145Q260 107 294 115Q268 119 238 145Z','#ffad71');
const cheek=p('M251 171C252 136 290 118 314 143Q341 169 308 211Q289 224 271 208Q250 194 251 171Z',white,4.1);
const lower=p('M314 162L347 185Q342 233 305 215Q317 201 304 188Z','#50557e',4);
const beak=p('M310 141Q333 127 357 150Q386 180 352 212Q356 183 324 184Q304 175 310 141Z',butter,4.8)+
 wash('M333 141Q358 146 362 175Q355 156 333 154Z',white)+
 p('M351 178Q363 182 369 169Q377 194 352 212Q352 191 341 187Z',ink,3,'solid');
const eye=c(284,164,15,'#a1ecfa',3.8)+c(287,164,9,ink,2,'solid')+c(290,160,3.6,white,0);
const feather=l('M267 185Q278 195 291 194M274 201Q284 208 294 204M328 154L333 155',3.5);
const breast=l('M228 231Q233 248 247 240M258 242Q267 252 279 241M235 261Q246 273 257 262',3.8);
add('macaw',['Flying macaw','ببغاء المكاو الطائر'],[
 ['Tilt an oval for the body. Mark the wing tips high and wide.','ارسم شكلًا بيضاويًّا مائلًا للجسم وحدّد طرفَي الجناحين عاليًا ومتباعدَين.',
  guide('M325 96L174 435M45 38L216 184M472 31L321 172')+g('rotate(23 265 210)',e(265,210,58,108,'none',2,'guide'))],
 ['Fan out three tail feathers. Make the middle one longest.','افتح ثلاث ريشات للذيل كالمروحة وأطِل الوسطى.',plume],
 ['Reach up to the left tip. Step down in long feathers.','اصعد إلى الطرف الأيسر وانزل بريشات طويلة متدرّجة.',primaries],
 ['Repeat on the right. Let the feathers point outwards.','كرّر على اليمين ووجّه أطراف الريش للخارج.',far(primaries)],
 ['Layer shorter feathers halfway up each wing.','ارسم طبقة ريش أقصر في منتصف كلّ جناح.',wings(middle)],
 ['Round the shoulders over the inner feathers.','دوّر الكتفين فوق الريش الداخليّ.',wings(shoulder)],
 ['Round the head. Follow the oval down to a narrow belly.','دوّر الرأس واتبع الشكل البيضاويّ نحو بطن أضيق.',body],
 ['Draw a curved patch on the side of the face.','ارسم رقعة مستديرة على جانب الوجه.',cheek],
 ['Draw the small lower beak. Hook the top over it.','ارسم الجزء السفليّ الصغير للمنقار واثنِ العلويّ فوقه.',lower+beak],
 ['Set a round eye high on the cheek. Curve two lines below.','ضع عينًا مستديرة أعلى الخدّ وارسم قوسين أسفلها.',eye+feather],
 ['Erase the guides. Add short, soft curves on the chest.','امسح خطوط المساعدة وأضف أقواسًا قصيرة على الصدر.',breast]
],wings(wash('M55 64Q66 95 101 112Q73 89 55 64ZM34 95Q42 123 96 151Q57 124 34 95ZM39 151Q60 180 101 187Q68 173 39 151Z',sky))+
 wash('M215 354Q197 393 184 418Q219 394 231 372Z',blue));
}
})();

// Light studies. The uncoloured lesson carries the same values and contours as the final illustration.
(()=>{
 const ink='#352942', ivory='#fff8e8', gold='#ffb52d';
 const attr=(c,w,k)=>' fill="'+c+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':w&&c!=='none'?' class="mask"':'');
 const p=(d,c='none',w=4,k)=>'<path d="'+d+'"'+attr(c,w,k)+'/>';
 const e=(x,y,a,b,c='none',w=4,k)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attr(c,w,k)+'/>';
 const l=(d,w=3)=>p(d,'none',w), flat=(d,c)=>p(d,c,0), tone=(d,c)=>p(d,c,0,'tone');
 const solid=(d,c=ink,w=1.4)=>p(d,c,w,'solid'), guide=d=>p(d,'none',2,'guide');
 const dot=(x,y,r,c=ink)=>e(x,y,r,r,c,.9,'solid'), shine=(x,y,r)=>e(x,y,r,r,'white',1,'mask');
 const g=(t,s)=>'<g transform="'+t+'">'+s+'</g>';
 const mirror=s=>g('translate(520 0) scale(-1 1)',s), both=s=>s+mirror(s);
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const lesson=(id,en,ar,steps,finish='')=>register({id,level:4,title:[en,ar],steps,finish});
 {
 const orange='#ff9737',light='#ffc34c',dark='#dc572a',peach='#ffdba7';
 const ears=both(p('M89 174C53 150 46 76 79 52C111 28 165 54 185 93Z',ink,5)+
   p('M92 151C74 124 68 82 89 72Q119 57 157 100Z','#ffad8e',3)+
   flat('M96 142Q76 85 103 83Q119 80 135 96L106 92L122 108L98 103Z','#d3625b'));
 const face=p('M260 65C159 65 102 108 88 183L62 217L81 211Q57 236 47 277L68 263Q57 304 83 342L87 324Q112 366 169 385L159 369Q203 404 260 404Q317 404 361 369L351 385Q408 366 433 324L437 342Q463 304 452 263L473 277Q463 236 439 211L458 217L432 183C418 108 361 65 260 65Z',orange,5.4)+guide('M260 67V400M89 207H431')+
   flat('M86 213Q138 61 282 70C187 94 171 153 173 215L113 267Z',light)+
   both(flat('M253 82C202 110 210 198 230 246L249 293L260 290V86Z','#ffab3a'));
 const cheek=both(p('M204 225Q173 237 145 210Q121 220 88 247L115 244Q91 271 95 292Q105 340 162 364L151 350Q167 365 208 366L252 310Z',ivory,2.4)+
   flat('M127 301Q128 333 174 355L165 346L204 357L173 318Z',peach));
 const brow=both(p('M129 177Q143 140 211 182L225 202Q170 158 129 177Z',ivory,2.4));
 const eyes=both(p('M140 193Q174 168 215 211Q190 253 151 218Z',gold,4.5)+
   flat('M148 194Q175 181 211 210Q176 197 155 210Z','#d77223')+
   solid('M124 177Q176 178 208 200L226 229L209 211Q173 176 141 199Z')+
   solid('M144 208Q173 245 214 208L211 216Q176 253 144 208Z'));
 const pupils=both(e(179,207,10.5,17,ink,1.2,'solid'))+shine(174,199,4.5)+shine(336,199,4.5);
 const muzzle=p('M260 303C233 284 202 291 187 317C158 365 211 391 260 365C309 391 362 365 333 317C318 291 287 284 260 303Z',ivory,4)+
   l('M260 365V324',3.8)+solid('M212 374Q260 412 308 374Q283 379 260 365Q237 379 212 374Z');
 const nose=p('M224 294Q260 278 296 294Q300 308 285 313L268 327Q260 333 252 327L235 313Q220 308 224 294Z','#e9877e',4.5)+
   both(solid('M226 299Q249 301 250 321L234 313Q225 310 226 299Z'))+flat('M234 294Q249 288 267 293L245 298Z','#ffc8a4');
 const central=solid('M249 68L271 68Q260 94 260 127Q252 109 249 68Z')+
   both(solid('M196 76Q218 78 240 99Q220 93 176 82ZM138 103Q198 97 245 128L214 121L230 142Q173 107 123 117Z')+
   solid('M209 148Q241 151 260 169Q238 161 209 148Z'));
 const sides=both(solid('M105 139Q142 126 173 144Q138 139 92 172ZM87 187Q112 192 133 210Q105 199 76 200Z')+
   solid('M73 227Q97 215 134 218Q91 233 58 255ZM65 280Q102 251 162 260Q116 270 64 309Z')+
   solid('M80 331Q102 294 159 288Q126 303 103 344L89 322Z'));
 const bridge=both(l('M219 227Q220 247 235 267L240 284',3)+solid('M151 222Q187 239 210 219Q203 240 188 256Q190 243 183 239Z'));
 const shadows='<g opacity=".62">'+tone('M362 99Q406 122 426 185L402 167Q381 135 362 99ZM305 228Q289 258 282 286L295 291L319 249Z',dark)+'</g>'+
   tone('M332 312Q361 360 302 374L349 359L340 370Q410 333 411 304Q382 330 332 312Z M187 356Q204 376 258 356V364Q207 384 187 356Z',peach)+
   l('M301 242L294 260M310 238L302 256M318 235L311 249M356 336L346 350M366 332L355 348M375 329L363 345',2.4);
 const whiskers=both(dot(201,322,3)+dot(217,316,3)+dot(222,332,3)+dot(204,341,3)+
   l('M198 325Q97 293 29 306M194 336Q92 331 35 361M196 349Q121 365 76 398',2.9));
 lesson('tiger','Tiger portrait','وجه النمر',[
  ['Sketch a wide oval. Mark the middle and the eye line.','ارسم شكلاً بيضاويًا عريضًا وحدّد المنتصف وخطّ العينين.',e(260,234,186,170,'none',2,'guide')+guide('M260 42V430M67 207H453')],
  ['Set two round ears behind the oval. Draw a smaller curve inside each.','ارسم أذنين مستديرتين خلف الشكل، ومنحنى أصغر داخل كلّ أذن.',ears],
  ['Follow the oval. Flick the fur out at the cheeks.','اتبع الشكل وارسم خصلات بارزة عند الخدّين.',face],
  ['Outline the pale fur below each eye.','حدّد الفرو الفاتح تحت كلّ عين.',cheek],
  ['Arch two pale eyebrows above the eye line.','ارسم حاجبين فاتحين مقوّسين فوق خطّ العينين.',brow],
  ['Draw two almond eyes. Thicken the upper lids.','ارسم عينين لوزيّتين وزِد سُمك الجفنين العلويّين.',eyes],
  ['Darken both pupils. Leave a white dot on the left of each.','غمّق البؤبؤين واترك نقطة بيضاء يسار كلّ منهما.',pupils],
  ['Draw a short curve from each inner eye corner towards the nose.','ارسم منحنى قصيرًا من الزاوية الداخليّة لكلّ عين نحو الأنف.',bridge],
  ['Join two round cheeks. Add a dark curve below them.','صِل خدّين مستديرين وأضف منحنى داكنًا تحتهما.',muzzle],
  ['Round the corners of a triangle for the nose. Darken the nostrils.','دوّر زوايا مثلّث للأنف وغمّق فتحتيه.',nose],
  ['Erase the guides. Taper the forehead stripes towards the middle.','امسح خطوط المساعدة. ضيّق خطوط الجبهة نحو الوسط.',central],
  ['Curve the side stripes inwards. Vary their widths.','احنِ الخطوط الجانبيّة نحو الداخل وغيّر عرضها.',sides],
  ['Shade the right side of the face. Keep the left side bright.','ظلّل يمين الوجه واترك يساره مضيئًا.',shadows],
  ['Add tiny dots and sweep the whiskers out in long strokes.','أضف نقاطًا صغيرة ومدّ الشوارب بخطوط طويلة.',whiskers]
 ]);
 }
 {
 const red='#fa384c',raspberry='#da1947',wine='#941838',ruby='#b2133e',blush='#ff7a76',leaf='#82c63e',jade='#197553';
 const right=p('M320 209C390 186 450 250 425 320C409 366 361 391 315 382C248 377 211 314 228 259C242 216 276 197 320 209Z',raspberry,5)+
   flat('M249 240Q280 199 319 224Q379 189 409 248C368 220 310 289 249 240Z',red);
 const left=p('M171 232C215 206 269 236 279 289C294 361 227 408 173 403C109 411 52 350 67 288C77 249 115 208 171 232Z',red,5)+
   flat('M80 273C95 235 132 221 158 237Q187 256 202 233C177 280 105 267 80 306Z',blush);
 const hollows=p('M137 249Q161 237 184 243Q202 250 213 240Q186 268 137 249Z',ruby,2.8)+
   p('M282 221Q305 216 319 221Q334 226 354 221Q326 245 282 221Z',wine,2.8);
 const stems=p('M167 249C218 153 255 133 271 58L282 61C268 138 224 160 175 251Z',leaf,3.5)+
   p('M317 225Q326 153 279 66L288 59Q334 149 324 226Z','#7eae33',3.5)+
   p('M268 78L268 44Q284 34 293 45L289 78Q280 68 268 78Z','#b77b3c',3.7)+
   e(280,44,12.4,5.3,'#ffd276',2.7);
 const foliage=p('M263 92C184 88 183 123 57 62C119 60 213 -8 263 92Z',leaf,4.5)+
   flat('M79 63C119 61 208 4 248 73C185 29 132 80 79 63Z','#b7e550');
 const veins=l('M265 92Q203 51 102 68M217 69Q201 69 181 90M176 64L150 86M203 66L181 46M148 64L133 53',3.2);
 const shineA=p('M95 279Q115 248 130 262Q133 270 119 279Q111 285 106 296Q91 300 95 279Z','#fffcea',2.2)+
   e(142,262,6.5,5,ivory,1.8)+e(94,308,4,6,ivory,1.6);
 const shineB=p('M268 249Q272 235 293 233Q305 235 293 245L278 256Q268 258 268 249Z',ivory,2.3)+
   shine(300,253,4)+flat('M337 233Q367 215 387 236Q363 230 343 243Z',blush);
 const litLeaf=tone('M260 91Q229 73 188 68Q144 64 76 68Q147 101 186 94Q223 89 260 91Z',jade)+
   l('M211 72L185 91M226 77L210 88M240 83L232 88',2.1);
 const deepB=tone('M412 251C427 296 371 359 280 330L273 363C343 411 455 350 418 264Z',wine)+
   l('M379 326L369 345M392 315L381 340M405 303L396 329',2.1);
 const deepA=tone('M80 331C113 388 252 362 272 273C302 396 119 456 73 327Z',ruby)+
   l('M219 354L205 374M234 343L219 366M246 332L234 353',2.1);
 const reflected=flat('M186 385Q243 372 264 329Q253 375 186 385ZM353 365Q389 348 409 318Q397 351 353 365Z','#ff8987')+
   l('M194 383Q238 373 256 343M359 362Q392 347 404 329',2.2);
 const table=tone('M173 405Q228 407 262 364Q291 380 315 384Q369 394 409 353Q507 366 481 387Q462 403 357 402C309 428 179 433 115 391Q134 408 173 405Z','#d49ba5')+
   tone('M189 405Q235 401 261 368Q313 395 369 381Q354 395 293 396Q263 409 189 405Z','#af6185')+
   l('M179 409Q234 412 288 400M314 397Q380 397 425 389',2.3);
 lesson('cherries','Glossy cherries','حبّتا كرز لامعتان',[
  ['Sketch two overlapping circles. Place the left one lower.','ارسم دائرتين متداخلتين واجعل اليسرى أخفض قليلاً.',e(327,294,102,90,'none',2,'guide')+e(173,314,108,91,'none',2,'guide')+guide('M171 245Q250 97 280 50Q338 167 320 226')],
  ['Round the back cherry. Dip the top where the stem will go.','ارسم الكرزة الخلفيّة مع انخفاض صغير في أعلاها.',right],
  ['Overlap it with the front cherry. Flatten the base a little.','ارسم أمامها الكرزة الثانية واجعل أسفلها مسطّحًا قليلاً.',left],
  ['Draw a curved hollow on top of each cherry.','ارسم تجويفًا منحنيًا أعلى كلّ كرزة.',hollows],
  ['Curve both stems up to one short twig.','ارسم ساقين منحنيتين تلتقيان عند غصن قصير.',stems],
  ['Sweep a leaf to the left. End it in a fine point.','مدّ ورقة نحو اليسار واجعل طرفها مدبّبًا.',foliage],
  ['Erase the guides. Draw one long vein with short branches.','امسح خطوط المساعدة. ارسم عِرقًا طويلاً تتفرّع منه عروق قصيرة.',veins],
  ['Leave a white patch and two glints on the front cherry.','اترك بقعة بيضاء ولمعتين على الكرزة الأماميّة.',shineA],
  ['Give the back cherry a smaller shine on the same side.','أضف لمعة أصغر على الجانب نفسه من الكرزة الخلفيّة.',shineB],
  ['Shade the lower half of the leaf up to the long vein.','ظلّل النصف السفليّ من الورقة حتى العِرق الطويل.',litLeaf],
  ['Curve a dark patch around the lower right of the back cherry.','ظلّل أسفل الكرزة الخلفيّة من اليمين بقوس داكن.',deepB],
  ['Shade the front cherry the same way. Follow its curve.','كرّر التظليل على الكرزة الأماميّة واتبع انحناءها.',deepA],
  ['Lift a thin streak of light along each dark edge.','امسح خطًّا رفيعًا على كلّ طرف داكن لإظهار الضوء.',reflected],
  ['Stretch the shadow to the right. Press harder under the fruit.','مدّ الظلّ نحو اليمين وغمّقه تحت الثمرتين.',table]
 ]);
 }
 {
 const teal='#159fa5',sea='#075f7b',cyan='#61d7cf',aqua='#bdf7df',ochre='#c66b32',clay='#ffa448';
 const form=p('M196 62C227 119 202 147 166 169C74 226 110 351 195 394Q260 414 325 394C410 351 446 226 354 169C318 147 293 119 324 62Z',cyan,5);
 const lip=p('M184 53Q179 68 199 77Q260 93 321 77Q341 68 336 53Z',clay,4)+e(260,53,76,19,'#ffdb7f',4);
 const aperture=e(260,54,59,11.5,sea,3)+flat('M211 58Q240 43 315 57Q264 70 211 58Z',teal);
 const foot=p('M195 394Q260 414 325 394L330 410C316 429 204 429 190 410Z',clay,4)+
   flat('M290 403L324 396L328 409Q315 417 289 418Z',ochre);
 const collar=p('M208 118Q260 130 312 118L319 135Q260 152 201 135Z',sea,3.5)+
   both(dot(225,130,3.2,gold)+dot(242,133,3.2,gold))+dot(260,134,3.2,gold);
 const high=p('M135 199Q260 240 385 199Q393 211 398 225Q260 269 122 225Z',clay,3.3)+
   flat('M130 220Q255 261 393 219L396 224Q259 266 125 224Z','#ffda65');
 const low=p('M121 310Q260 356 399 310Q393 324 381 342Q260 381 139 342Q127 325 121 310Z',clay,3.3)+
   l('M129 325Q260 367 391 325',2.5);
 const petals=both(p('M253 321Q198 317 190 270Q228 272 253 321Z',teal,3.1)+
   p('M219 310Q171 305 161 267Q183 268 192 284Q199 300 219 310Z',aqua,2.7))+
   p('M260 252Q300 288 260 323Q220 288 260 252Z',sea,3.5)+e(260,290,7,15,gold,2.6);
 const drops=both(p('M151 247Q160 268 147 292Q125 279 151 247Z',sea,3)+e(178,249,6,6,ivory,2.5)+
   e(225,263,5,5,ivory,2.5))+l('M197 280L232 306M323 280L288 306',2.3);
 const diamonds=repeat(7,i=>{const x=(i-3)*36,y=234-2.1*(i-3)**2;return g('translate('+(260+x)+' '+y+') rotate('+((3-i)*6.5)+')',p('M-11 0L0 -7L11 0L0 7Z',ivory,2.2))});
 const mid='<g opacity=".55">'+tone('M288 86Q282 154 327 186C385 250 358 351 261 398Q292 398 325 391C426 326 412 205 345 167Q290 130 318 81Z',teal)+'</g>'+
   l('M317 167Q338 180 345 195M330 165Q354 183 357 192M341 165Q361 178 369 191',2.3);
 const deep='<g opacity=".40">'+tone('M355 175C427 261 362 359 299 395L323 391C434 322 416 206 355 175Z M200 80Q211 100 208 111Q240 92 310 111L316 81Q250 95 200 80Z',sea)+'</g>'+
   l('M211 89L219 97M222 90L228 96M233 91L239 95M363 348L337 359M355 358L324 372M339 372L306 384',2.25);
 const gloss=p('M160 201Q173 176 208 165L193 187Q181 201 160 201Z',ivory,2.4)+
   e(221,160,7,5,ivory,2.2)+flat('M206 76Q217 73 231 77V81L209 78Z','#fff6d1');
 const shadow=tone('M196 417Q250 432 311 420Q329 416 333 410L328 396Q451 382 464 410Q451 439 289 438Q147 437 196 417Z','#c4acca')+
   tone('M207 420Q315 433 332 409Q351 420 388 421Q319 436 207 420Z','#8d81af')+
   l('M252 429Q313 433 356 423M353 431L398 424',2.4);
 lesson('vase','Lotus vase','مزهريّة اللوتس',[
  ['Mark the centre. Sketch a narrow neck above a round belly.','حدّد المنتصف وارسم رقبة ضيّقة فوق بطن مستدير.',guide('M260 26V434M195 54H325M207 55V141H313V55M181 397H339')+e(260,273,145,130,'none',2,'guide')],
  ['Curve both sides out from the neck and in at the base.','مدّ الجانبين من الرقبة إلى الخارج ثم إلى الداخل عند القاعدة.',form],
  ['Draw a wide oval and a curved lip under it.','ارسم شكلاً بيضاويًا عريضًا وحافّة مقوّسة تحته.',lip],
  ['Nest a thin oval inside the rim for the opening.','ارسم فتحة بيضاويّة ضيّقة داخل الحافّة.',aperture],
  ['Add a low foot. Curve its base like the rim.','أضف قاعدة قصيرة تتبع انحناءة الحافّة.',foot],
  ['Erase the guides. Wrap a dotted collar around the neck.','امسح خطوط المساعدة وزيّن الرقبة بشريط منقّط.',collar],
  ['Bend a wide stripe around the shoulders.','ارسم شريطًا عريضًا حول الكتفين يتبع انحناءهما.',high],
  ['Repeat the stripe lower down. Run a line through its middle.','كرّر الشريط في الأسفل وارسم خطًّا في وسطه.',low],
  ['Draw one upright petal. Fan out two more on each side.','ارسم بتلة قائمة وأضف بتلتين مائلتين على كلّ جانب.',petals],
  ['Add two drops and a few dots around the petals.','أضف قطرتين وبضع نقاط حول البتلات.',drops],
  ['Fit seven diamonds along the upper stripe. Start in the middle.','ارسم سبعة معيّنات في الشريط العلويّ بدءًا من الوسط.',diamonds],
  ['Shade the right side lightly. Follow the round surface.','ظلّل الجانب الأيمن بخفّة واتبع استدارة السطح.',mid],
  ['Darken the far edge and the space under the lip.','غمّق الطرف الأيمن والمساحة تحت الحافّة.',deep],
  ['Leave two white glints on the left shoulder.','اترك لمعتين بيضاوين على الكتف الأيسر.',gloss],
  ['Cast a long shadow to the right. Make it darkest near the foot.','مدّ ظلاً طويلاً نحو اليمين وغمّقه قرب القاعدة.',shadow]
 ]);
 }
})();

// Three perspective studies. Build from the horizon to the nearest objects.
(()=>{
const dark='#352942',deep='#304765',teal='#147f81',mint='#4ec5af',blue='#79d9e2',navy='#205671',red='#e64d40',orange='#fe8c4a',honey='#ffbc37',lemon='#ffdf70',cream='#fff0c8',paper='#fffbea',clay='#a25243',wood='#cc7246',plum='#783d50',sand='#e9ad73',lilac='#ae9ddd';
const attr=(f,w,k)=>' fill="'+(f||'none')+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':f&&w?' class="mask"':'');
const p=(d,f,w=3,k)=>'<path d="'+d+'"'+attr(f,w,k)+'/>';
const r=(x,y,a,b,f,w=3,c=0,k)=>'<rect x="'+x+'" y="'+y+'" width="'+a+'" height="'+b+'" rx="'+c+'"'+attr(f,w,k)+'/>';
const e=(x,y,a,b,f,w=3,k)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attr(f,w,k)+'/>';
const l=(d,w=2.6)=>p(d,null,w),fill=(d,f)=>p(d,f,0),tone=(d,f)=>p(d,f,0,'tone'),guide=d=>p(d,null,1.9,'guide');
const group=(x,y,s,art)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+art+'</g>';
const each=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');
const n=a=>+a.toFixed(2), point=a=>a.map(n).join(' '),poly=(a,f,w=3,k)=>p('M'+a.map(point).join('L')+'Z',f,w,k);
const frame=r(20,20,480,424,null,4),sky=f=>r(20,20,480,424,f,0)+frame;
const registerScene=(id,en,ar,steps,finish='')=>register({id,level:5,title:[en,ar],steps:steps.map(([title,caption,english,arabic,art])=>[english,arabic,art,title,caption]),finish:finish+frame});

// The lake compresses each reflected shape vertically. Keep the widths unchanged.
{
const pine=(x,y,s,f)=>group(x,y,s,r(-4,-21,8,22,wood,2.3)+
 p('M0 -127L-20 -84L-11 -86L-30 -48L-17 -51L-39 -13Q0 -4 39 -13L17 -51L30 -48L11 -86L20 -84Z',f,2.8)+
 fill('M0 -120L-17 -86L-7 -90L-26 -51L-12 -55L-35 -15L-10 -13Z',mint)+l('M-15 -49L-5 -52M13 -84L5 -86M-7 -11V-26',1.8));
const smoke=p('M379 172Q365 149 389 135C410 125 403 112 389 100Q374 79 406 71Q390 83 406 95Q438 120 403 143Q387 151 388 172Z',paper,2.3);
const shadow=fill('M22 308H498V341L476 336L454 386L438 352L425 356L410 340L354 374L321 366L290 410L229 357L202 372L190 350L174 378L152 342L113 364L98 343L75 404L51 363L43 366L34 343L22 345Z','#347592');
const ripples=l('M24 323H63M143 324H209M337 329H396M445 334H479M31 370H80M171 355H217M196 364H231M380 388H436M230 405H257M286 415H337M73 418H154',2.05);
const glint=fill('M132 322H167L143 328H178L164 337H184L148 341L160 347H112L139 336H121L151 330H128ZM109 363H181L157 370H118ZM90 394H169L130 401H85ZM155 411H194L183 416H145Z',lemon);
registerScene('cabin','Cabin on the lake','كوخ على البحيرة',[
 ['Lake level','مستوى البحيرة','Draw the frame. Mark the far shore two thirds of the way down.','ارسم الإطار وحدّد الشاطئ البعيد عند ثلثي الارتفاع.',sky('#ffb290')+fill('M22 99Q180 98 326 76T498 69V316H22Z','#ffd097')+fill('M22 154Q151 127 270 147T498 140V317H22Z','#ffe9a7')+r(22,306,476,136,blue,0)+l('M21 306H499',3.4)],
 ['The sunset','الغروب','Place a round sun on the left. Lightly mark where its reflection will go.','ارسم شمساً مستديرة يساراً. حدّد بخطّ خفيف مكان انعكاسها.',e(148,113,50,50,lemon,3)+e(145,112,39,39,cream,0)+guide('M148 163V440')],
 ['Three peaks','ثلاث قمم','Join three uneven peaks. Put the tallest one in the middle.','صِل ثلاث قمم مختلفة الارتفاع. اجعل الوسطى أعلاها.',p('M21 178L83 117L153 193L264 54L334 143L392 87L499 182V306H21Z',lilac,3.5)],
 ['Snow line','حواف الثلج','Use short zigzags for melting snow below the summits.','ارسم خطوطاً متعرّجة قصيرة للثلج تحت القمم.',p('M52 148L83 117L114 151L92 143L86 154L75 141Z',paper,2.3)+p('M205 128L264 54L313 116L282 104L280 129L253 105L238 132L232 115Z',paper,2.6)+p('M354 124L392 87L438 128L412 119L397 136L384 114Z',paper,2.2)],
 ['Back slopes','المنحدرات','Shade the right slopes. Use slanting strokes to show the rock.','ظلّل المنحدرات اليمنى بخطوط مائلة لتظهر الصخور.',tone('M92 145L113 152L153 195L190 148L171 229L102 221L112 188ZM282 107L313 119L335 146L367 115L350 198L287 207L300 162ZM411 122L439 132L496 182V231L416 200Z','#796baf')+l('M256 122L235 156L244 152L220 180M292 141L321 175M380 129L361 156M94 163L114 189',2.2)],
 ['Rolling hills','التلال','Overlap the mountains with two gentle hills.','ارسم تلّين متموّجين يحجبان أسفل الجبال.',p('M21 198Q101 156 176 203T325 212Q405 146 499 177V306H21Z','#57b6ae',3)+p('M21 237Q122 203 231 240T499 235V306H21Z','#348c8e',2.7)],
 ['Pine branches','أغصان الصنوبر','Stack three widening triangles on each trunk. Leave gaps between trees.','ارسم فوق كل جذع ثلاث طبقات مثلّثة تتّسع نزولاً. اترك فراغات بين الأشجار.',pine(111,290,.88,teal)+pine(176,291,1.06,navy)+pine(451,289,1.09,teal)],
 ['Near trees','أشجار أقرب','Bring two trees forward by making them taller and lower at the base.','قرّب شجرتين بزيادة ارتفاعهما وخفض قاعدتيهما.',pine(76,302,1.25,navy)+pine(207,298,.72,teal)+p('M21 298Q87 288 126 298Q180 282 252 295L332 283Q396 277 499 294V306H21Z','#93c876',2.7)],
 ['The gable','واجهة الكوخ','Draw a rectangle with a triangle on top. Align the peak with the centre.','ارسم مستطيلاً تعلوه قمّة مثلّثة فوق المنتصف.',p('M231 294V223L289 163L347 223V294Z','#ffa64e',3.5)+guide('M289 163V440M231 295V372M347 295V372')],
 ['Side wall','الجدار الجانبي','Narrow the side wall towards the right. Keep its corners upright.','ضيّق الجدار الجانبي نحو اليمين. حافظ على استقامة زواياه.',p('M347 223L415 231V284L347 294Z',wood,3.3)+l('M347 242L415 247M347 260H415M347 277L415 272',2)],
 ['The roof','السقف','Join the roof ridge to the far corner. Give the front a thick rim.','صِل قمّة السقف بالزاوية البعيدة وأضف حافّة سميكة من الأمام.',p('M289 159L372 178L429 234L356 229Z',red,3.5)+fill('M300 166L371 181L386 197L322 188Z','#ff8160')+l('M314 166L379 230M343 172L403 231',2.1)+p('M217 225L289 154L361 225L353 232L289 170L225 233Z',cream,3.4)],
 ['The chimney','المدخنة','Stand the chimney upright. Curl a ribbon of smoke above it.','ارسم مدخنة عموديّة وفوقها شريط دخان ملتفّاً.',smoke+p('M370 189V154H391V205Z',clay,2.8)+r(366,149,29,10,sand,2.6,2)],
 ['Warm windows','نوافذ مضيئة','Add the door and windows. Tilt the side window to match the wall.','ارسم الباب والنوافذ. أمِل النافذة الجانبية مع الجدار.',r(249,233,36,61,clay,2.8,2)+e(277,267,2.6,2.6,honey,1.6)+r(300,233,32,33,lemon,2.8)+p('M365 239L397 242V265L365 267Z',lemon,2.7)+e(289,206,11,11,lemon,2.7)+l('M316 234V265M301 250H331M381 241V266M365 253H397M289 196V216',1.9)],
 ['A mirror image','صورة معكوسة','Flip the cabin below the shore. Shorten the walls but keep their width.','اقلب الكوخ أسفل الشاطئ. قصّر الجدران وحافظ على عرضها.',shadow+l('M38 336L55 367H60L75 403L93 360L105 359L99 346M151 342L174 378L191 348M434 343L454 385L476 336',2.25)+p('M231 316H347L415 323V355L347 360L289 399L231 360Z','#d88a67',2.6)+p('M231 360L289 399L367 389L415 355L347 360L289 394Z','#ea6956',2.4)+l('M347 316V360L289 399M250 317V354H284V317M301 331H331V352H301Z',2.15)+fill('M302 332H329V350H302Z',honey)],
 ['Ripples','تموّجات الماء','Erase the guides. Break up the reflection with short horizontal strokes.','امسح خطوط المساعدة. قطّع الانعكاس بخطوط أفقيّة قصيرة.',fill('M196 328H256L229 332H182ZM281 345H379L359 350H258ZM208 363H277L256 369H218ZM302 375H417L397 381H287ZM239 391H305L279 396H226Z',blue)+ripples],
 ['Last light','آخر ضوء','Spread pools of sunlight below the sun. Leave water between them.','وزّع بقعاً من الضوء تحت الشمس واترك ماءً بينها.',glint+l('M130 326H168M116 342H157M132 351H175M104 369H164M84 395H169M144 412H192',2.3)],
 ['Birds in flight','طيور محلّقة','Draw two birds with paired curves. Make the distant one smaller.','استخدم قوسين لكل طائر واجعل الطائر البعيد أصغر.',l('M54 74Q70 68 77 81Q87 64 105 66M117 49Q127 44 135 54Q142 44 154 45',3)]
],fill('M238 369H315L279 372H263ZM336 335H436L402 338H341ZM28 336H92L106 339H27ZM186 393H228L210 397H177Z',paper));
}

// Every rail meets the point (410,228). The cab and boiler overlap in depth.
{
const van=[410,228],rail=(x,y)=>[410+(x-410)*(y-228)/116,y];
const sleeper=(y,h)=>poly([[Math.max(21,rail(85,y)[0]),y],rail(321,y),rail(323,y+h),[Math.max(21,rail(85,y+h)[0]),y+h]],wood,2.1);
const wheel=(x,y,s)=>group(x,y,s,e(0,0,34,45,deep,3.5)+e(0,0,26,37,red,3)+l('M0 -36V36M-25 0H25M-18 -26L18 26M-19 26L19 -26',3.1)+e(0,0,8,10,honey,2.6));
const car=(x,y,s)=>group(x,y,s,e(22,52,9,14,deep,2.6)+e(61,30,7,10,deep,2.4)+
  p('M0 -73L72 -30V28L0 64Z','#f8b344',2.7)+p('M0 -75L74 -31V-20L0 -58Z',red,2.8)+
  p('M13 -40L34 -32V0L13 3ZM42 -29L59 -22V-2L42 0Z',teal,2.7)+l('M2 29L71 14',2.6));
const cap=p('M224 114Q251 74 306 91L379 139Q378 149 368 150L293 116Q257 106 224 130Z',red,3.2)+fill('M230 113Q257 92 303 98L371 143L307 113Q262 96 230 122Z','#ff8260');
const steam=p('M200 90C184 67 226 47 255 60C266 35 315 30 336 52C355 31 399 37 411 61Q447 44 461 72Q480 71 498 83L498 107Q477 96 449 102Q426 108 407 88Q390 104 360 90Q333 108 311 82Q297 94 271 87Q253 103 237 86Q219 83 216 90Z',paper,3)+
  fill('M206 86Q221 71 239 77Q256 90 270 77Q292 86 315 71Q331 94 361 80Q389 91 408 76Q426 97 449 93Q472 86 496 96V105Q474 94 449 100Q424 106 407 85Q386 102 360 87Q337 105 311 79Q287 94 271 84Q255 99 238 83Q217 81 214 89Z','#c2e7e5');
const ribs=each(8,i=>l('M'+(94+i*23)+' 335L'+(81+i*26)+' 369',2.5));
registerScene('train','Steam express','القطار البخاري',[
 ['Vanishing point','نقطة التلاشي','Frame the view. Mark a point on the horizon near the right edge.','ارسم إطاراً وحدّد نقطة على الأفق قرب الحافّة اليمنى.',sky('#94dfea')+fill('M22 150Q248 103 498 122V241H22Z','#c2edf1')+fill('M22 228H498V442H22Z','#c1d976')+guide('M22 228H498')+e(...van,4,4,null,2,'guide')],
 ['Rail guides','خطوط السكّة','Draw two light lines from the dot, one to the left edge and one to the bottom.','ارسم من النقطة خطّين خفيفين، أحدهما للحافّة اليسرى والآخر للسفليّة.',guide('M21 383L410 228L192 444')],
 ['Wooden ties','ألواح الخشب','Cross the rails with wooden planks. Leave wider gaps as you come closer.','ارسم ألواحاً خشبيّة عبر السكّة. وسّع الفواصل كلّما اقتربت منك.',fill('M21 367L410 228L278 442H21Z','#d6b285')+sleeper(249,4)+sleeper(265,5)+sleeper(285,7)+sleeper(311,9)+sleeper(344,11)+sleeper(379,14)+sleeper(419,17)],
 ['Steel rails','القضبان','Thicken each guide into a rail that tapers to the dot.','حوّل كلّ خطّ إلى قضيب يضيق باتجاه النقطة.',p('M21 378L410 228L21 388Z',cream,2.7)+p('M181 443L410 228L204 443Z',cream,2.7)+fill('M200 440L350 287L190 440Z',sand)],
 ['Rolling fields','الحقول','Add low hills and a long green bank beside the track.','ارسم تلالاً منخفضة وضفّة خضراء بمحاذاة السكّة.',p('M21 170Q118 130 196 174Q251 204 339 169Q435 131 499 178V228H21Z','#6cac9c',2.8)+p('M22 209Q158 171 267 214Q357 227 434 198L499 187V228H21Z','#5d9a72',2.3)+l('M277 443L410 228M21 367L410 228',2.2)],
 ['Carriages','العربات','Fit two carriages on the track. Shrink the distant one.','ضع عربتين على السكّة واجعل الأبعد أصغر.',car(380,228,.37)+car(337,228,.76)],
 ['Drive wheels','عجلات القطار','Draw three upright ovals along the near rail. Add spokes like a star.','ارسم ثلاث عجلات بيضاويّة على القضيب القريب. ارسم أسلاكها مثل نجمة.',wheel(349,267,.47)+wheel(316,277,.68)+wheel(270,286,1)],
 ['The frame','الهيكل','Connect the wheels with a sloping platform and a thin rod.','صِل العجلات بمنصّة مائلة وقضيب رفيع.',p('M188 231L367 226V252L192 294Z',plum,3.3)+p('M261 286L351 263Q358 267 351 272L267 297Q255 297 261 286Z',cream,2.5)+e(268,291,3.6,4,red,1.8)],
 ['Driver’s cab','مقصورة السائق','Build a tall cab. Lower the roof towards the far end.','ارسم مقصورة عالية ينخفض سقفها نحو الخلف.',p('M233 108H304L368 143V242L304 256H233Z',red,3.3)+fill('M305 114L366 144V238L305 253Z','#bc4243')+l('M304 110V255',2.5)+cap],
 ['Cab windows','نوافذ المقصورة','Fit a wide front window and two narrow side windows beneath the roof.','ارسم نافذة أماميّة عريضة ونافذتين جانبيّتين ضيّقتين تحت السقف.',r(248,127,42,56,deep,3.2,5)+p('M314 134L333 145V194L314 190ZM341 149L359 158V198L341 195Z',navy,2.8)+fill('M251 158L281 130H287V139L251 175ZM316 160L330 147V160L316 175ZM344 173L356 159V170L344 184Z',blue)+l('M269 128V183',2.4)],
 ['The boiler','المرجل','Join the cab to the round boiler. Its front edge is a tall oval.','صِل المقصورة بالمرجل المستدير. ارسم وجهه الأماميّ بيضاويّاً.',p('M177 137L285 160Q319 170 319 211Q319 253 284 267L177 303Z',teal,3.4)+fill('M189 142L279 161Q300 167 308 185L249 172Z',mint)+l('M238 150C295 166 297 250 249 277M267 157C315 172 315 243 273 270',3)+e(177,220,80,83,navy,3.6)],
 ['Steam stack','المدخنة','Widen the chimney at the top. Add a brass band around the rim.','وسّع أعلى المدخنة. أضف شريطاً نحاسيّاً حول حافّتها.',p('M188 138V125L173 100H238L223 125V147Z',deep,3.3)+r(169,90,73,15,honey,3.1,4)+l('M189 125H223',2.7)+p('M239 149V140Q253 124 266 142V154Z',honey,2.7)],
 ['Round plates','الأقراص الدائريّة','Nest two ovals inside the front. Place the lamp above them.','ارسم شكلين بيضاويّين متداخلين في الأمام وضع المصباح فوقهما.',e(177,222,67,69,teal,3.1)+e(177,222,50,52,deep,3.1)+e(177,222,21,22,honey,3.2)+e(177,222,9,10,red,2.2)+e(174,141,20,21,red,3.2)+e(174,141,13,14,lemon,2.5)+e(170,137,5,5,paper,0)],
 ['The guard','حاجز المقدّمة','Flare the guard out over the rails. Spread its bars like a fan.','وسّع الحاجز فوق القضبان وباعد بين أضلاعه مثل المروحة.',p('M83 325H268L300 374H56Z',red,3.4)+p('M94 334H254L277 369H76Z',plum,2.6)+ribs+r(73,288,206,40,red,3.2,6)+e(106,307,19,13,deep,3.2)+e(247,307,19,13,deep,3.2)+r(156,302,42,24,honey,2.8,4)],
 ['A trail of steam','سحابة بخار','Erase the guides. Curl steam from the chimney back over the carriages.','امسح خطوط المساعدة. ارسم بخاراً متموّجاً يمتدّ من المدخنة فوق العربات.',steam+l('M267 62Q283 47 302 59M359 63Q375 50 393 63M426 80Q438 72 451 83',2.3)],
 ['Deep shadows','ظلال داكنة','Shade the underside of the boiler and the ground below the wheels.','ظلّل أسفل المرجل والأرض تحت العجلات.',tone('M251 252L308 235Q304 253 279 264L239 277Z','#12526a')+'<g opacity=".49">'+tone('M303 372L280 332L324 298L367 278L325 334Z',deep)+'</g>'+l('M280 250L294 246M271 259L284 255M319 321L338 310M307 338L326 327',2)],
 ['Meadow flowers','زهور المرج','Finish with flowers beside the track. Vary their size to show distance.','ارسم زهوراً قرب السكّة. غيّر أحجامها ليظهر البعد.',[[431,333,1],[376,407,.8],[468,294,.56],[458,392,1.23],[397,377,.64]].map(([x,y,s])=>group(x,y,s,l('M0 0V35M0 28L-10 19M0 32L12 22',2.8)+p('M0 -6C15 -24 24 -2 10 2C24 16 1 22 0 9C-13 20 -23 4 -9 0C-20 -14 -1 -21 0 -6Z',cream,2.8)+e(1,2,5,5,honey,2))).join('')]
],each(8,i=>e(n(177+58*Math.cos((i+.5)*Math.PI/4)),n(222+60*Math.sin((i+.5)*Math.PI/4)),3,3,cream,1.6)));
}

// A Bahraini market alley. A row of striped canopies on each side recedes to the gate.
{
const pair=art=>art+'<g transform="translate(520 0) scale(-1 1)">'+art+'</g>';
const lantern=(x,y,s)=>group(x,y,s,
 p('M0 0L-22 24H22Z',honey,3.4)+e(0,-3,4,5,cream,2.4)+p('M-20 24H20L15 60H-15Z',orange,3.2)+
 p('M-10 24H10L7 60H-7Z',lemon,2.4)+p('M-16 60H16L0 78Z',honey,3)+e(0,80,3,4,red,2));
const shutter=(x,y,s)=>group(x,y,s,
 p('M0 0L33 28V75L0 57Z',teal,3)+fill('M3 8L29 30V65L3 52Z',navy)+
 l('M7 20L26 34M7 31L26 43M7 42L26 52',2.3));
const awning=(col,hi)=>{
 const edge=(i,side)=>side?[20+24*i,136+14*i]:[20+22*i,202+7*i];
 const corner=(i,j)=>point(edge(i,j));
 return each(6,i=>poly([edge(i,1),edge(i+1,1),edge(i+1,0),edge(i,0)],i%2?cream:col,2.35))+
 each(6,i=>p('M'+corner(i,0)+'L'+corner(i+1,0)+'v10q-11 22 -22 -7Z',i%2?cream:hi,2.3));
};
const arch=p('M216 293V219L304 219V293Z',wood,2.5)+r(211,213,98,11,sand,2.5)+p('M231 293V263Q231 244 260 232Q289 244 289 263V293Z',lemon,2.6)+
 p('M238 293V265Q238 250 260 241Q282 250 282 265V293Z',cream,2.2);
const pot=(x,y,s,f)=>group(x,y,s,p('M-14 -54H14V-43C38 -26 30 -12 18 0H-18C-30 -12 -38 -26 -14 -43Z',f,3.2)+
 fill('M-9 -41C-28 -20 -17 -12 -15 -5H-6C-13 -20 -8 -31 -6 -41Z',cream)+
 p('M-26 -29Q0 -22 26 -29L26 -17Q0 -10 -26 -17Z',teal,2.6)+e(0,-54,17,5,cream,2.7));
const spice=(x,y,s,f)=>group(x,y,s,p('M-28 0Q-10 -25 0 -29Q15 -19 28 0Z',f,2.75)+
 p('M-34 -4Q0 0 34 -4L25 17Q0 26 -25 17Z',sand,3)+l('M-29 5Q1 10 29 5M-7 -15L-13 -9',2.25));
const curtain=(x,y,s,f)=>group(x,y,s,r(-15,0,30,100,f,2.5,3)+p('M-15 70L0 49L15 70L0 91Z',cream,2.1)+p('M-6 70L0 60L6 70L0 80Z',red,1.7)+l('M-15 16H15M-15 25H15M-9 100V107M0 100V107M9 100V107',2));
registerScene('souk','Bahrain souq','سوق البحرين',[
 ['A narrow lane','زقاق ضيّق','Frame the alley. Mark a vanishing point a little below the centre.','ارسم إطار الزقاق وحدّد نقطة التلاشي أسفل المنتصف بقليل.',sky('#76d5dd')+fill('M22 107Q260 186 498 98V441H22Z','#bdeae3')+fill('M22 240H498V442H22Z','#ffe4ab')+guide('M22 256H498')+e(260,256,4,4,null,1.8,'guide')],
 ['Roof and floor','السقف والأرض','Aim two rooflines and two street edges towards the dot.','وجّه خطَّي السطوح وحافّتَي الشارع نحو النقطة.',guide('M21 34L260 256L499 34M21 420L260 256L499 420')],
 ['A wind tower','برج الهواء','Draw a tall rectangle at the far end. Give it a narrow side wall.','ارسم برجاً مستطيلاً في آخر الزقاق وأضف جانباً ضيّقاً.',group(23,43,.8,p('M221 220V134H263L281 151V216Z','#efba80',2.6)+fill('M264 138L280 153V211H264Z',wood)+l('M263 135V213',2)+p('M216 129H265L285 146V154L263 139H216Z',cream,2.4))],
 ['Air vents','فتحات التهوية','Divide the tower into tall openings. Add short beams poking out.','قسّم البرج إلى فتحات طويلة وأضف أطراف عوارض بارزة.',group(23,43,.8,r(227,146,11,45,plum,2)+r(245,146,11,45,plum,2)+p('M268 149L276 155V193L268 189Z',deep,2.1)+l('M215 157H230M215 179H230M270 170H285M270 187H285M222 198H263L280 204',2.6))],
 ['The far gate','البوّابة البعيدة','Close the lane with a gate. Leave a bright archway through it.','ارسم بوّابة في نهاية الزقاق واترك فتحة مضيئة على شكل قوس.',arch],
 ['Two rows of shops','صفّان من المتاجر','Follow the guides to draw long shop walls on both sides.','اتبع خطوط المساعدة لرسم جدارَي المتاجر على الجانبين.',pair(p('M21 34L207 207V293L21 420Z','#f5bd86',3.2)+p('M207 207L224 218V293H207Z',sand,2.4)+p('M21 34L210 209V220L21 54Z',cream,2.7)+l('M167 183V320M117 139V354',2))],
 ['Shutters','المصاريع','Fit sloping shutters under the roofs. Shorten the far pair.','أضف مصاريع مائلة تحت السطوح. قصّر الزوج الأبعد.',pair(shutter(35,85,.95)+shutter(82,126,.66))],
 ['Shop entrances','مداخل المتاجر','Draw deep doorways. Reduce the openings towards the gate.','ارسم مداخل عميقة وصغّر فتحاتها باتجاه البوّابة.',pair(p('M21 203L154 236V329L21 420Z',deep,2.8)+p('M172 242L198 246V300L172 316Z',plum,2.3)+l('M89 220V370M137 231V340',2.5))],
 ['Striped awnings','مظلّات مقلّمة','Extend the left awning over the lane. Give each stripe a curved hem.','مدّ المظلّة اليسرى فوق الزقاق واجعل لكلّ شريط حافّة منحنية.',awning(red,'#ba403d')],
 ['Across the lane','الجانب المقابل','Repeat on the right. Line up the lower corners of both awnings.','كرّر على اليمين. حاذِ الزاويتين السفليّتين للمظلّتين.','<g transform="translate(520 0) scale(-1 1)">'+awning(teal,navy)+'</g>'],
 ['Hanging lights','مصابيح معلّقة','Sag a cord between the rooftops. Hang a large lantern in the middle.','ارسم حبلاً متدلّياً بين السطحين وعلّق فانوساً كبيراً في وسطه.',l('M48 59Q259 104 472 59M260 81V89',2.65)+lantern(260,92,.91)],
 ['Two small lanterns','فانوسان صغيران','Hang two smaller lanterns at equal distances from the centre.','علّق فانوسين أصغر على مسافتين متساويتين من الوسط.',l('M157 76V105M364 76V105',2.3)+lantern(157,107,.63)+lantern(364,107,.63)],
 ['Patterned rugs','سجّاد مزخرف','Hang three rugs in the left shop. Repeat a diamond motif on each.','علّق ثلاث سجّادات في المتجر الأيسر. كرّر شكل المعيّن على كلّ واحدة.',curtain(43,236,1.14,orange)+curtain(82,246,.94,teal)+curtain(116,255,.73,honey)],
 ['Spice stall','دكّان التوابل','Build a low counter on the right. Set three bowls of spices on it.','ارسم طاولة منخفضة يميناً وضع فوقها ثلاثة أوعية من التوابل.',p('M347 320L392 302L499 326V420L347 348Z',wood,2.9)+p('M347 320L392 302L499 326V352Z',cream,2.6)+l('M371 326V358M414 336V379M461 346V401',2.3)+spice(378,304,.6,honey)+spice(414,309,.68,red)+spice(464,315,.89,orange)],
 ['Stone paving','البلاط الحجري','Erase the guides. Lay rows of paving closer together towards the gate.','امسح خطوط المساعدة. قرّب صفوف البلاط من بعضها باتجاه البوّابة.',l('M207 293H313M188 305H332M166 321H347M132 344H347M84 377H404M29 416H488M246 294L189 443M273 294L330 443M232 294L120 443M287 294L399 443',1.7)],
 ['Afternoon shade','ظلّ العصر','Cast slanting shadows from the stalls onto the paving stones.','مدّ ظلالاً مائلة من الدكاكين فوق بلاط الزقاق.','<g opacity=".43">'+tone('M21 420L206 294L107 442H21ZM350 350L498 421V442H370L307 350Z',plum)+'</g>'+l('M351 370L371 390M365 370L383 387M378 370L398 390',1.9)],
 ['Clay jars','جرار فخّارية','Group three clay jars by the rugs. Let the front jar hide part of the one behind it.','اجمع ثلاث جرار قرب السجّاد واجعل بعضها يحجب جزءاً من بعض.',e(112,403,74,9,'#ad795d',0)+pot(128,373,.96,sand)+pot(83,404,1.35,orange)+pot(153,404,.79,honey)]
],fill('M225 361H293L304 365H221ZM219 401H308L316 407H213Z',cream));
}
})();

// Short observations for the finished example and a separate free-drawing idea.
const practiceNotes={
 panda:[0,'Look at the circles inside the two big patches. Each eye has a tiny spark of white.','انظر إلى الدائرتين داخل البقعتين. في كل عين لمعة بيضاء صغيرة.','Give your panda a hat.','ارسم قبعة للباندا.'],
 watermelon:[0,'How many curved lines can you find along the rind? Follow one with your finger.','كم خطًا منحنيًا ترى في القشرة؟ تتبّع أحدها بإصبعك.','Turn a watermelon slice into a boat.','حوّل شريحة البطّيخ إلى قارب.'],
 rain:[1,'Look at the smile. What happens if you turn the curve the other way?','انظر إلى الابتسامة. ماذا يحدث إذا عكست انحناءها؟','Make a cloud that rains hearts.','ارسم غيمة تمطر قلوبًا.'],
 fox:[4,'Follow the edge of the tail. Where does it cover the body?','تتبّع طرف الذيل. أين يغطّي الجسم؟','Draw a little fox asleep in a slipper.','ارسم ثعلبًا صغيرًا نائمًا في خفّ.'],
 cupcake:[4,'Follow one swirl at a time. A curve stops where the next layer covers it.','تتبّع كل لفة وحدها. ينتهي المنحنى حيث تغطّيه الطبقة التالية.','Decorate a cupcake for a friend.','زيّن كب كيك لصديق.'],
 toucan:[2,'Compare the beak with the head. How big would a berry look beside them?','قارن المنقار بالرأس. ما حجم حبّة توت بجانبهما؟','Give your toucan a striped rainbow beak.','ارسم لطائرك منقارًا مخطّطًا بألوان قوس قزح.'],
 robot:[7,'Look at the arms and legs. Which arm swings towards the front foot?','انظر إلى الذراعين والساقين. أيّ ذراع تتأرجح نحو القدم الأمامية؟','Invent a robot that waters your plants.','اخترع روبوتًا يسقي نباتاتك.'],
 sneaker:[2,'Compare the height of the heel with the toe. Notice how the top slopes down.','قارن ارتفاع الكعب بمقدّمة الحذاء. لاحظ ميل الحافة العليا.','Design a shoe that lets you fly.','صمّم حذاءً يتيح لك الطيران.'],
 macaw:[7,'Trace the wings in the air with both hands. Where do the feathers spread apart?','تتبّع الجناحين في الهواء بكلتا يديك. أين تتباعد الريشات؟','Draw a parrot delivering a letter.','ارسم ببغاءً يوصل رسالة.'],
 tiger:[3,'Start at the nose. Compare each stripe with the one on the other side.','ابدأ من الأنف. قارن كلّ خطّ بنظيره في الجانب الآخر.','Give a tiger cub a new pattern.','ارسم صغير نمر بنقوش من خيالك.'],
 cherries:[5,'Find the bright spots. Which side is the light coming from?','ابحث عن اللمعات. من أيّ جهة يأتي الضوء؟','Draw two cherries with tiny faces.','ارسم حبّتَي كرز بوجهين صغيرين.'],
 vase:[5,'Follow the decoration as it bends around the vase. Find the darkest edge.','تتبّع الزخرفة وهي تلتفّ حول المزهريّة. ابحث عن أغمق طرف.','Fill a patterned vase with wildflowers.','املأ مزهريّة مزخرفة بأزهار بريّة.'],
 cabin:[6,'Compare the cabin with its reflection. Which way does the roof point in the water?','قارن الكوخ بانعكاسه. أين تتّجه قمّة السقف في الماء؟','Build a tiny cabin on a floating island.','ارسم كوخًا صغيرًا على جزيرة عائمة.'],
 train:[6,'Follow the rails away from you. See how the space between them gets smaller?','تتبّع السكّتين نحو البعيد. هل تلاحظ كيف تضيق المسافة بينهما؟','Draw a train crossing a bridge in the clouds.','ارسم قطارًا يعبر جسرًا بين السحب.'],
 souk:[6,'Choose two lanterns, one near and one far away. Which did you draw smaller?','اختر فانوسين، أحدهما قريب والآخر بعيد. أيّهما رسمت أصغر؟','Open a little shop in the old souq. What will you sell?','ارسم دكّانك في السوق القديم. ماذا ستبيع؟']
};

const shortPrompts={
 "chick": {
  "5": [
   "Add a wing on each side. Lift one a little higher.",
   "ارسم جناحًا على كلّ جانب وارفع أحدهما قليلًا."
  ],
  "6": [
   "Draw two short legs. Give each foot three toes.",
   "ارسم ساقين قصيرتين وثلاثة أصابع لكلّ قدم."
  ]
 },
 "panda": {
  "3": [
   "Draw two oval patches. Tilt them towards each other.",
   "ارسم بقعتين بيضاويّتين وأمِل أعلاهما نحو بعضهما."
  ],
  "4": [
   "Draw a circle with a dark dot inside each patch.",
   "ارسم في كلّ بقعة دائرة بداخلها نقطة داكنة."
  ],
  "5": [
   "Add a tiny nose just below the eyes.",
   "أضف أنفًا صغيرًا أسفل العينين بقليل."
  ]
 },
 "starfish": {
  "2": [
   "Stretch an arm out to each side. Round the tips.",
   "مدّ ذراعًا إلى كلّ جانب ودوّر الطرفين."
  ],
  "3": [
   "Curve down for two feet. Bring them up to meet in the middle.",
   "انزل بمنحنى لكلّ قدم، ثم اصعد بهما حتى تلتقيا في الوسط."
  ]
 },
 "flower": {
  "1": [
   "Draw a circle just above the middle of the page.",
   "ارسم دائرة فوق وسط الصفحة بقليل."
  ],
  "2": [
   "Draw four round petals around the top half.",
   "ارسم أربع بتلات مستديرة حول النصف العلويّ."
  ],
  "3": [
   "Add four more around the bottom half.",
   "أضف أربع بتلات حول النصف السفليّ."
  ],
  "4": [
   "Curve two lines down together for the stem.",
   "ارسم خطّين متجاورين ينحنيان إلى أسفل للساق."
  ],
  "5": [
   "Draw a leaf on each side. Add a line inside each.",
   "ارسم ورقة على كلّ جانب وخطًّا داخل كلّ ورقة."
  ]
 },
 "rain": {
  "5": [
   "Draw a wide smile and close it across the top.",
   "ارسم ابتسامة عريضة وأغلقها بخطّ من الأعلى."
  ],
  "6": [
   "Draw one pointed drop under the smile.",
   "ارسم قطرة مدبّبة تحت الابتسامة."
  ]
 },
 "berry": {
  "1": [
   "Draw a wide U that narrows at the bottom.",
   "ارسم قوسًا مفتوحًا من الأعلى يضيق في الأسفل."
  ],
  "3": [
   "Draw two leaves on top and a triangle pointing down.",
   "ارسم ورقتين في الأعلى ومثلّثًا يتّجه إلى أسفل."
  ],
  "6": [
   "Draw three little oval seeds, then two below.",
   "ارسم ثلاث بذور بيضاويّة صغيرة وتحتها بذرتين."
  ]
 },
 "boat": {
  "1": [
   "Draw a long line across the lower half of the page.",
   "ارسم خطًّا أفقيًّا طويلًا في النصف السفليّ من الصفحة."
  ],
  "2": [
   "Slant both ends down and in. Join them.",
   "أمِل الطرفين إلى الأسفل ونحو الداخل ثم صِلهما."
  ],
  "3": [
   "Stand a tall pole in the middle.",
   "ارسم عمودًا طويلًا في الوسط."
  ],
  "4": [
   "Draw a big triangle to the left of the pole.",
   "ارسم مثلّثًا كبيرًا على يسار العمود."
  ],
  "5": [
   "Add a smaller sail on the other side.",
   "أضف شراعًا أصغر على الجانب الآخر."
  ],
  "8": [
   "Draw little waves under the boat.",
   "ارسم أمواجًا صغيرة تحت القارب."
  ]
 },
 "flag": {
  "1": [
   "Draw a tall, thin rectangle on the left for the pole.",
   "ارسم مستطيلًا طويلًا ورفيعًا على اليسار للسارية."
  ],
  "3": [
   "Draw a wide rectangle to the right of the pole.",
   "ارسم مستطيلًا عريضًا على يمين السارية."
  ],
  "4": [
   "Start near the pole at the top. Draw two teeth pointing right.",
   "ابدأ من الأعلى قرب السارية وارسم سنّين تتّجهان يمينًا."
  ],
  "5": [
   "Add three teeth down to the bottom. Count all five!",
   "أضف ثلاث أسنان حتى الأسفل. عُدّ الأسنان الخمس!"
  ]
 },
 "cat": {
  "1": [
   "Draw a wide oval near the top. Leave room for ears.",
   "ارسم شكلًا بيضاويًّا عريضًا في الأعلى واترك مكانًا للأذنين."
  ],
  "3": [
   "Draw two little hills for happy eyes.",
   "ارسم قوسين مثل تلّتين صغيرتين للعينين."
  ],
  "5": [
   "Curve down from one cheek and back up to the other.",
   "انزل من أحد الخدّين بمنحنى واصعد إلى الخدّ الآخر."
  ],
  "6": [
   "Draw two small arches for paws at the bottom.",
   "ارسم قوسين صغيرين في الأسفل للكفّين."
  ]
 },
 "fish": {
  "1": [
   "Draw a wide oval for the fish.",
   "ارسم شكلًا بيضاويًا عريضًا للسمكة."
  ],
  "2": [
   "Draw two bumps on the left for the tail.",
   "ارسم قوسين متّصلين على اليسار للذيل."
  ],
  "3": [
   "Draw a fin above and one below.",
   "ارسم زعنفة فوق وأخرى تحت."
  ],
  "4": [
   "Draw a little leaf in the middle for a fin.",
   "ارسم زعنفة مثل ورقة صغيرة في وسط السمكة."
  ],
  "5": [
   "Add an eye and a smile on the right.",
   "أضف عينًا وابتسامة على اليمين."
  ],
  "8": [
   "Draw three bubbles. Make the top one biggest.",
   "ارسم ثلاث فقاعات واجعل العلوية أكبرها."
  ]
 },
 "ladybug": {
  "2": [
   "Draw a line from the top right to the bottom left of the oval.",
   "ارسم خطًّا من أعلى يمين الشكل البيضاوي إلى أسفل يساره."
  ],
  "6": [
   "Draw three spots on the left wing. Make the middle one biggest.",
   "ارسم ثلاث بقع على الجناح الأيسر وكبّر البقعة الوسطى."
  ],
  "7": [
   "Put three spots on the right wing too. Make the middle one biggest.",
   "أضف ثلاث بقع على الجناح الأيمن أيضًا وكبّر الوسطى."
  ]
 },
 "house": {
  "1": [
   "Draw a wide rectangle low on the page.",
   "ارسم مستطيلًا عريضًا في أسفل الصفحة."
  ],
  "2": [
   "Draw a triangle roof a little wider than the house.",
   "ارسم سقفًا مثلّثًا أعرض من البيت بقليل."
  ],
  "3": [
   "Draw a second peak above it. Join the ends.",
   "ارسم قمّة ثانية فوق الأولى وصِل الطرفين."
  ],
  "5": [
   "Draw a door with a round top and a dot for a knob.",
   "ارسم بابًا أعلاه قوس وأضف نقطة للمقبض."
  ],
  "6": [
   "Draw two square windows. Put a plus in each.",
   "ارسم نافذتين مربّعتين وعلامة جمع في كلّ نافذة."
  ],
  "7": [
   "Draw a circle under the roof peak. Add a plus inside.",
   "ارسم دائرة تحت قمّة السقف وعلامة جمع داخلها."
  ]
 },
 "snail": {
  "1": [
   "Draw a big round shell. Leave room on the right.",
   "ارسم صدفة كبيرة مستديرة واترك مكانًا على اليمين."
  ],
  "2": [
   "Start in the middle. Spiral out to the bottom of the shell.",
   "ابدأ من الوسط وارسم لولبًا يكبر حتى يصل إلى أسفل الصدفة."
  ],
  "3": [
   "From the right side, curve up and around for the head.",
   "ابدأ من يمين الصدفة واصعد بمنحنى ثم دوّر الرأس."
  ],
  "4": [
   "From the head, slide under the shell to a pointed tail.",
   "مدّ خطًّا من الرأس تحت الصدفة وأنهِه بذيل مدبّب."
  ]
 },
 "whale": {
  "1": [
   "Draw a big hill. Dip down and curl the right end up.",
   "ارسم تلّة كبيرة، ثم اخفض الخطّ وارفع طرفه الأيمن قليلًا."
  ],
  "2": [
   "Join the ends with a long curve underneath.",
   "صِل الطرفين بمنحنى طويل من الأسفل."
  ],
  "3": [
   "Draw two pointed leaves at the tail.",
   "ارسم ورقتين مدبّبتين عند الذيل."
  ],
  "4": [
   "Draw a smile on the left. Curve down and back to the tail.",
   "ارسم ابتسامة على اليسار، ثم مدّ منحنى تحتها حتى الذيل."
  ],
  "5": [
   "Draw a little flipper above the belly line.",
   "ارسم زعنفة صغيرة فوق خطّ البطن."
  ]
 },
 "cupcake": {
  "1": [
   "Just below the middle, draw a shallow curve for the cup rim.",
   "تحت منتصف الصفحة بقليل، ارسم قوسًا خفيفًا لحافّة الكوب."
  ],
  "5": [
   "Add a smaller swirl on top. Curve down to the right edge of the cup.",
   "أضف لفّة أصغر في الأعلى وانحنِ إلى حافّة الكوب اليمنى."
  ]
 },
 "jelly": {
  "2": [
   "Join the ends with four little waves. Put the middle point under the top.",
   "صِل الطرفين بأربع موجات صغيرة واجعل نقطة الوسط تحت القمّة."
  ],
  "3": [
   "Under the first wave on the left, draw a wavy ribbon. Curve back beside it.",
   "تحت الموجة الأولى يسارًا، ارسم شريطًا متموّجًا وعُد بخطّ بجانبه."
  ],
  "6": [
   "Add a thin wavy line on each side with a tiny circle at the end.",
   "ارسم خطًّا رفيعًا متموّجًا على كلّ جانب ودائرة صغيرة عند طرفه."
  ]
 },
 "icecream": {
  "1": [
   "Draw an upside-down triangle low on the page. Round the tip.",
   "ارسم مثلّثًا مقلوبًا أسفل الصفحة ودوّر طرفه."
  ],
  "4": [
   "Draw a round scoop with a wavy edge over the top of the cone.",
   "ارسم كرة بحافّة متموّجة تغطّي أعلى البسكويت."
  ],
  "5": [
   "Add a smaller scoop in front of the first. Let one drip hang down.",
   "ضع كرة أصغر فوق الأولى واترك قطرة تتدلّى منها."
  ],
  "7": [
   "Scatter short lines in all directions on both scoops.",
   "انثر خطوطًا قصيرة في كل الاتجاهات على الكرتين."
  ]
 },
 "owl": {
  "3": [
   "Curve in from each side for the wings.",
   "ارسم قوسًا للداخل على كلّ جانب للجناحين."
  ],
  "4": [
   "Draw two big circles side by side.",
   "ارسم دائرتين كبيرتين متجاورتين."
  ],
  "5": [
   "Draw two sleepy curves and a tiny triangle beak.",
   "ارسم قوسين لعينين ناعستين ومثلّثًا صغيرًا للمنقار."
  ],
  "6": [
   "Draw three feather curves, then two below.",
   "ارسم ثلاثة أقواس للريش وتحتها قوسين."
  ],
  "9": [
   "Join two curves to make a crescent moon.",
   "صِل طرفَي قوسين لتصنع هلالًا."
  ]
 },
 "bunny": {
  "1": [
   "Draw a wide oval. Leave lots of room above for ears.",
   "ارسم شكلًا بيضاويًّا عريضًا واترك فوقه مكانًا للأذنين الطويلتين."
  ],
  "2": [
   "Draw two long ears. Lean the left one out.",
   "ارسم أذنين طويلتين وأمِل الأذن اليسرى للخارج."
  ],
  "3": [
   "Add two dark eyes. Join a tiny nose to a smile.",
   "ارسم عينين داكنتين وصِل أنفًا صغيرًا بابتسامة."
  ],
  "4": [
   "Draw a big U under the head for the body.",
   "ارسم قوسًا واسعًا تحت الرأس وصِل طرفيه بالرأس."
  ],
  "7": [
   "Let a fluffy tail peek out on the left.",
   "ارسم ذيلًا منفوشًا يطلّ من اليسار."
  ],
  "8": [
   "Beside the bunny, draw a long triangle with three leaves.",
   "بجانب الأرنب، ارسم مثلّثًا طويلًا وفوقه ثلاث ورقات."
  ]
 },
 "fox": {
  "1": [
   "On the left, draw a round face with a little point at the chin.",
   "على اليسار، ارسم وجهًا مستديرًا يضيق عند الذقن."
  ],
  "7": [
   "Sweep down from the back and curl left. End just left of the chin.",
   "من الظهر، انحنِ إلى أسفل ثم يسارًا وانتهِ على يسار الذقن."
  ]
 },
 "toucan": {
  "1": [
   "Draw a tall egg near the top left. Lean it a little to the right.",
   "ارسم بيضة طويلة قرب أعلى اليسار وأمِلها قليلاً إلى اليمين."
  ],
  "7": [
   "Stretch the tail down to the left. Add a stripe near the rounded tip.",
   "مدّ الذيل إلى أسفل اليسار وأضف شريطًا قرب طرفه المستدير."
  ]
 },
 "butterfly": {
  "2": [
   "Draw the left wing. Sweep up and out, then curl back to the body.",
   "ارسم الجناح الأيسر. اصعد نحو الخارج ثم عُد بقوس إلى الجسم."
  ],
  "4": [
   "Draw two smaller wings below. Leave the body tip showing.",
   "ارسم جناحين أصغر في الأسفل واترك طرف الجسم ظاهرًا."
  ],
  "5": [
   "Draw a curved band and a teardrop inside each top wing.",
   "ارسم شريطًا منحنيًا وشكل قطرة داخل كل جناح علوي."
  ],
  "7": [
   "Draw a round head over the body tip. Curl two feelers outwards.",
   "ارسم رأسًا دائريًا يغطّي طرف الجسم وقرنَي استشعار يلتفّان للخارج."
  ]
 },
 "crab": {
  "5": [
   "Round each claw. Cut a deep V into the top.",
   "دوّر كلّ مخلب وارسم فتحة عميقة في أعلاه مثل حرف V."
  ],
  "6": [
   "Draw two short stalks on top. Put a circle on each one.",
   "ارسم ساقين قصيرتين فوق الجسم ودائرة على كلّ منهما."
  ]
 },
 "finjan": {
  "2": [
   "Curve the sides in so the bottom is narrower than the rim.",
   "احْنِ الجانبين للداخل لتصبح القاعدة أضيق من الحافّة."
  ],
  "5": [
   "Draw a shallow arch inside the smaller oval for the coffee.",
   "ارسم قوسًا خفيفًا داخل الشكل البيضاوي الأصغر لسطح القهوة."
  ],
  "6": [
   "Curve two lines around the cup to make one wide band.",
   "ارسم خطّين منحنيين حول الفنجان ليشكّلا شريطًا عريضًا."
  ],
  "7": [
   "Centre a tall diamond on the band. Draw a smaller one inside.",
   "ارسم معيّنًا طويلًا وسط الشريط ومعيّنًا أصغر داخله."
  ],
  "8": [
   "Add two diamonds on each side. Tilt the outer ones with the band.",
   "أضف معيّنين على كلّ جانب وأمِل الخارجيّين مع انحناء الشريط."
  ],
  "9": [
   "Draw two wavy lines of steam rising from the cup.",
   "ارسم خطّين متموّجين للبخار فوق الفنجان."
  ]
 },
 "pearl": {
  "2": [
   "Add three bumps below the oval. Dip lowest in the middle.",
   "ارسم ثلاثة أقواس تحت الشكل البيضاوي واجعل الأوسط أعمقها."
  ],
  "3": [
   "Draw five bumps above the oval. Make the middle one tallest.",
   "ارسم خمسة أقواس فوق الشكل البيضاوي وارفع الأوسط أكثر."
  ],
  "4": [
   "Draw a curve from each upper dip to the oval.",
   "ارسم قوسًا من كلّ ثنية علويّة إلى الشكل البيضاوي."
  ],
  "7": [
   "Draw a round pearl in the middle. Erase the lines inside it.",
   "ارسم لؤلؤة مستديرة في الوسط وامسح الخطوط داخلها."
  ],
  "8": [
   "Leave a small white oval and a white dot at the top left.",
   "اترك شكلاً بيضاويًا صغيرًا ونقطة باللون الأبيض أعلى اليسار."
  ]
 },
 "penguin": {
  "4": [
   "Lift the left flipper. Curve the right one down.",
   "ارفع الزعنفة اليسرى واحنِ اليمنى إلى أسفل."
  ],
  "6": [
   "Wrap a scarf below the beak. Hide the lines behind it.",
   "لفّ وشاحًا تحت المنقار وامسح الخطوط التي يغطّيها."
  ],
  "7": [
   "Hang a curved blade from two short lines under each foot.",
   "ارسم تحت كل قدم خطّين قصيرين يصلهما نصل مقوّس."
  ]
 },
 "rocket": {
  "1": [
   "Draw a drop with a flat base. Point it up and right.",
   "ارسم قطرة بقاعدة مسطّحة ورأس يتّجه إلى أعلى اليمين."
  ],
  "2": [
   "Draw a curve across the rocket just below the point.",
   "ارسم قوسًا بعرض الصاروخ تحت رأسه المدبّب بقليل."
  ],
  "6": [
   "Give the flame a long point and a little notch on each side.",
   "ارسم لهبًا بطرف طويل مدبّب وثنية صغيرة على كل جانب."
  ]
 },
 "sailboat": {
  "2": [
   "Curve down from the left end. Draw a flat bottom, then curve up to the right.",
   "انحنِ من الطرف الأيسر إلى أسفل. ارسم قاعدة مستقيمة ثم اصعد بقوس إلى اليمين."
  ],
  "4": [
   "Draw a big triangle on the right. Curve its long side out.",
   "ارسم مثلّثًا كبيرًا على اليمين واحنِ ضلعه الطويل إلى الخارج."
  ],
  "9": [
   "Draw waves over the bottom of the boat. Add a shorter row below.",
   "ارسم أمواجًا تغطّي أسفل القارب وأضف صفًّا أقصر تحتها."
  ]
 },
 "lion": {
  "3": [
   "Draw two round ears. Add a curve inside each.",
   "ارسم أذنين مستديرتين وقوسًا داخل كل أذن."
  ],
  "6": [
   "Draw two round cheeks over the mouth. Add a dark triangle nose.",
   "ارسم خدّين مستديرين فوق الفم وأضف أنفًا مثلّثًا داكنًا."
  ],
  "7": [
   "Add three dots per cheek and tufts around the mane.",
   "أضف ثلاث نقاط لكل خدّ وخصلات حول لبدة الأسد."
  ],
  "8": [
   "Tilt a three-point crown on the mane. Hide the lines inside it.",
   "ارسم تاجًا مائلاً بثلاث قمم فوق اللّبدة وامسح الخطوط داخله."
  ]
 },
 "dinosaur": {
  "1": [
   "Start at the top right. Draw a round head and snout, open below.",
   "ابدأ أعلى اليمين. ارسم رأسًا وأنفًا مستديرين واترك فتحة في الأسفل."
  ],
  "2": [
   "Draw both sides of the neck. Curve left over the back to the tail.",
   "ارسم جانبَي الرقبة ثم انحنِ يسارًا فوق الظهر إلى الذيل."
  ],
  "3": [
   "Draw two big feet and a curved belly from tail to neck.",
   "ارسم من الذيل قدمين كبيرتين وبطنًا مقوّسًا يصل إلى الرقبة."
  ],
  "4": [
   "Add an eye and a brow, a smile and a tiny nostril.",
   "أضف عينًا وحاجبًا وابتسامة وفتحة أنف صغيرة."
  ],
  "5": [
   "Add three soft triangles pointing out from the neck.",
   "أضف ثلاثة مثلثات مستديرة الأطراف تبرز من الرقبة."
  ]
 },
 "dolphin": {
  "1": [
   "Start low on the left. Curve over the back and down the forehead.",
   "ابدأ من أسفل اليسار واصعد فوق الظهر ثم انزل عند الجبهة."
  ],
  "2": [
   "From the forehead, loop the nose out to the right and back.",
   "من الجبهة، مدّ الأنف بقوس إلى اليمين ثم عُد إلى الداخل."
  ],
  "3": [
   "Curve left under the chin and down to the tail. Leave a small gap.",
   "انحنِ يسارًا تحت الذقن ثم انزل نحو الذيل واترك فتحة صغيرة."
  ],
  "7": [
   "Draw a pointed flipper over the belly. Hide the lines inside it.",
   "ارسم زعنفة مدبّبة فوق البطن وامسح الخطوط داخلها."
  ],
  "8": [
   "Tilt the eye towards the nose. Add a brow and a glint.",
   "أمِل العين نحو الأنف وأضف حاجبًا ولمعة صغيرة."
  ],
  "9": [
   "Draw a splash below. Point each drop towards the water.",
   "ارسم رذاذًا في الأسفل ووجّه أطراف القطرات نحو الماء."
  ]
 },
 "giraffe": {
  "1": [
   "Sketch a light oval near the top. Tilt the eye line up to the right.",
   "ارسم شكلاً بيضاويًا خفيفًا قرب الأعلى وأمِل خط العينين لأعلى اليمين."
  ],
  "3": [
   "Draw a wide oval across the lower half of the face.",
   "ارسم شكلاً بيضاويًا عريضًا في النصف السفلي من الوجه."
  ],
  "6": [
   "Add shiny eyes, two nostrils and a lopsided smile.",
   "أضف عينين لامعتين وفتحتي أنف وابتسامة مائلة."
  ],
  "9": [
   "Erase the guides. Add a twig with two leaves at the smile.",
   "امسح خطوط المساعدة وأضف غصنًا بورقتين عند طرف الابتسامة."
  ]
 },
 "turtle": {
  "1": [
   "Draw a wide hill. End the right side a little higher.",
   "ارسم تلًّا عريضًا واجعل طرفه الأيمن أعلى قليلًا."
  ],
  "2": [
   "Join the ends with a low curve. Copy it just below.",
   "صِل الطرفين بقوس خفيف وكرّره تحته مباشرة."
  ],
  "3": [
   "Round the head on the right. Curve back under the shell for the belly.",
   "دوّر الرأس على اليمين وعُد بقوس تحت الصدفة لرسم البطن."
  ],
  "4": [
   "Draw a long, leaf-shaped flipper over the belly. Point it down and right.",
   "ارسم زعنفة طويلة مثل ورقة تغطّي جزءًا من البطن وتتّجه أسفل اليمين."
  ],
  "8": [
   "Add a shiny eye, a smile and a dot for the nose.",
   "أضف عينًا لامعة وابتسامة ونقطة للأنف."
  ]
 },
 "elephant": {
  "1": [
   "Start in the middle. Round the head and curl the trunk up on the right.",
   "ابدأ من الوسط. دوّر الرأس وارفع الخرطوم بقوس إلى اليمين."
  ],
  "3": [
   "Curve from back to leg. Add a belly and a leg under the chin.",
   "انحنِ من الظهر إلى الساق ثم ارسم البطن وساقًا تحت الذقن."
  ],
  "4": [
   "Draw two shorter legs behind the belly.",
   "ارسم ساقين أقصر خلف البطن."
  ],
  "5": [
   "Draw a big oval ear over the cheek. Hide the lines inside it.",
   "ارسم أذنًا بيضاويّة كبيرة فوق الخدّ وامسح الخطوط داخلها."
  ],
  "6": [
   "Draw an eye, a short brow and a smile beside the trunk.",
   "ارسم عينًا وحاجبًا قصيرًا وابتسامة بجانب الخرطوم."
  ],
  "8": [
   "Draw two small arches on each of the two bigger feet.",
   "ارسم قوسين صغيرين على كلّ من القدمين الكبيرتين."
  ],
  "9": [
   "Draw three drops above the trunk. Point their tips at it.",
   "ارسم ثلاث قطرات فوق الخرطوم ووجّه أطرافها نحوه."
  ]
 },
 "balloon": {
  "1": [
   "Draw a big upside-down pear with a flat base. Leave the bottom third free.",
   "ارسم كمثرى كبيرة مقلوبة بقاعدة مسطّحة واترك الثلث السفلي فارغًا."
  ],
  "2": [
   "Bend two long lines out from the top to the bottom corners.",
   "ارسم قوسين من الأعلى إلى ركنَي القاعدة."
  ],
  "3": [
   "Add two more curves between the first two. Keep a narrow gap at the top.",
   "أضف قوسين بين الأوّلين واترك فتحة صغيرة بينهما في الأعلى."
  ],
  "6": [
   "Thicken the rim. Cross slanted lines to make diamonds.",
   "ارسم حافّة سميكة وخطوطًا مائلة تتقاطع لتصنع معيّنات."
  ],
  "7": [
   "Draw a bear peeking out with a round head and two ears.",
   "ارسم دبًّا يطلّ من السلّة برأس مستدير وأذنين."
  ],
  "8": [
   "Add two dot eyes and a small oval with a nose inside.",
   "ارسم نقطتين للعينين وشكلاً بيضاويًا صغيرًا بداخله أنف."
  ]
 },
 "curious": {
  "1": [
   "Draw a light oval high on the page. Tilt the eye line up to the right.",
   "ارسم شكلًا بيضاويًا بخفّة أعلى الصفحة. أمِل خطّ العينين للأعلى نحو اليمين."
  ],
  "2": [
   "Round out both cheeks along the bottom of the oval.",
   "كبّر الخدّين قليلًا أسفل الشكل البيضاوي."
  ],
  "3": [
   "Join two soft ear tips with a curve. Add a tuft of fur.",
   "صِل طرفَي الأذنين المستديرين بقوس وأضف خصلة في الوسط."
  ],
  "4": [
   "Put both eyes on the line. Make the right eye a little smaller.",
   "ارسم العينين على الخط واجعل العين اليمنى أصغر قليلًا."
  ],
  "5": [
   "Add a tiny nose, two curves and a little U below.",
   "ارسم أنفًا صغيرًا وقوسين وتحتهما قوسًا أصغر للفم."
  ],
  "6": [
   "Curve down from the left cheek. Add a round back paw.",
   "انحنِ من الخد الأيسر نزولًا وأضف قدمًا خلفية مستديرة."
  ],
  "7": [
   "Draw down from the chin, around the paw and back up.",
   "انزل من الذقن والتفّ حول الكفّ ثم اصعد."
  ],
  "8": [
   "Reach up to the right with one paw. Draw three bumps for toes.",
   "مدّ كفًّا نحو أعلى اليمين. ارسم ثلاثة أقواس صغيرة للأصابع."
  ],
  "9": [
   "Curl the tail up behind the foot. Follow it back down.",
   "ارفع الذيل خلف القدم ولفّ طرفه ثم عُد إلى الأسفل."
  ],
  "10": [
   "Add two whiskers per cheek and a pad with three dots on the paw.",
   "أضف شعرتين لكل خدّ، ووسادة بثلاث نقاط على الكفّ."
  ],
  "11": [
   "Above the paw, draw a butterfly with two big loops and two small ones.",
   "فوق الكفّ، ارسم فراشة بحلقتين كبيرتين وحلقتين صغيرتين."
  ],
  "12": [
   "Erase the guides. Add short fur under the chin and on the tail.",
   "امسح الخطوط الخفيفة وأضف شعرًا قصيرًا تحت الذقن وعلى الذيل."
  ]
 },
 "palm": {
  "1": [
   "Mark the top of the trunk with a dot. Curve a light line down to the ground.",
   "حدّد أعلى الجذع بنقطة وارسم خطًّا خفيفًا منحنيًا حتى الأرض."
  ],
  "2": [
   "Draw a trunk three times as wide at the sand as at the top.",
   "ارسم جذعًا عرضه عند الرمل ثلاثة أضعاف عرضه عند القمّة."
  ],
  "3": [
   "Curve bands around the trunk. Space them wider at the bottom.",
   "لفّ أشرطة حول الجذع وباعِد بينها عند القاعدة."
  ],
  "4": [
   "Arch a leaf to the right. Add three little notches and a curved line inside.",
   "ارسم سعفة مقوّسة نحو اليمين. أضف ثلاث فتحات صغيرة أسفلها وخطًّا منحنيًا في وسطها."
  ],
  "6": [
   "Point two short leaves up. Draw a line inside each.",
   "ارسم ورقتين قصيرتين لأعلى وخطًّا داخل كلّ ورقة."
  ],
  "8": [
   "Hang oval dates below the leaves. Erase the guide.",
   "علّق تمرات بيضاويّة تحت الأوراق وامسح الخطّ الخفيف."
  ],
  "9": [
   "Curve the sand out from each side of the trunk. Add two tiny leaves.",
   "ارسم قوسًا للرمل على كلّ جانب من الجذع، ثم أضف ورقتين صغيرتين."
  ]
 },
 "car": {
  "1": [
   "Space equal wheels just over a wheel’s width apart. Mark their centres with crosses.",
   "ارسم عجلتين متساويتين بينهما فراغ يزيد قليلًا عن عرض عجلة. ضع علامة زائد في مركز كلّ منهما."
  ],
  "3": [
   "Join the wheels low down. Curve over each tyre.",
   "صِل العجلتين قرب الأسفل وارسم قوسًا فوق كلّ إطار."
  ],
  "4": [
   "Draw the roof about two wheel widths above the wheel centres. Slope down to the right.",
   "ارسم السقف فوق مركزَي العجلتين بمقدار عرض عجلتين تقريبًا، ثم انزل بميل نحو اليمين."
  ],
  "5": [
   "Curve the windows like the roof. Leave a small gap.",
   "قوّس النافذتين مثل السقف واترك فراغًا صغيرًا بينهما."
  ],
  "6": [
   "Draw the door below the right window. Add a small handle.",
   "ارسم الباب تحت النافذة اليمنى وأضف مقبضًا صغيرًا."
  ],
  "8": [
   "Rest a surfboard on two roof bars. Curve its tip up.",
   "ضع لوح تزلّج على دعامتين فوق السقف وارفع طرفه بقوس."
  ],
  "9": [
   "Erase the guides. Add a triangle fin and straps over both bars.",
   "امسح الخطوط الخفيفة وأضف زعنفة مثلّثة وحزامًا فوق كلّ دعامة."
  ]
 },
 "manta": {
  "1": [
   "Draw a light centre line. Cross it high up with a long line. Add two shorter lines below.",
   "ارسم خطّ الوسط بخفّة. اقطعه بخطّ طويل في الأعلى وخطّين أقصر تحته."
  ],
  "2": [
   "Draw a short forehead on the middle bar. Curl a hook up on the left.",
   "ارسم جبهة قصيرة على الخطّ الأفقي الأوسط، وارفع خطّافًا على اليسار."
  ],
  "4": [
   "Curve out to the left tip and back to the centre below the lowest mark.",
   "انحنِ حتى الطرف الأيسر ثم عُد إلى خطّ الوسط أسفل العلامة الأخيرة بقليل."
  ],
  "8": [
   "Draw a slim crescent inside each wing, close to the top edge.",
   "ارسم هلالًا رفيعًا داخل كلّ جناح قرب حافّته العليا."
  ],
  "9": [
   "Erase the guides. Add spots that get smaller towards the tail.",
   "امسح الخطوط الخفيفة وأضف بقعًا تصغر كلما اقتربت من الذيل."
  ]
 },
 "robot": {
  "1": [
   "Lightly stack two boxes along a centre line. Make the top one wider.",
   "ارسم بخفّة مستطيلين أحدهما فوق الآخر على خطّ الوسط، واجعل العلويّ أعرض."
  ],
  "2": [
   "Leave a gap on the left. Draw the face with round corners, tilted up to the right.",
   "اترك فراغًا على اليسار وارسم وجهًا بزوايا مستديرة يرتفع قليلًا نحو اليمين."
  ],
  "6": [
   "Draw a short neck. Add a box below it showing its top and left side.",
   "ارسم رقبة قصيرة. أضف تحتها صندوقًا يظهر منه السطح والجانب الأيسر."
  ],
  "8": [
   "Start with round elbows. Bend the left arm down and the right one up.",
   "ابدأ بمرفقين مستديرين. اثنِ الذراع على اليسار لأسفل والأخرى على اليمين لأعلى."
  ],
  "11": [
   "Rest the right boot flat. Tilt the left boot so its toe points down.",
   "ضع الحذاء على اليمين أفقيًا وأمِل الحذاء على اليسار لتتّجه مقدّمته لأسفل."
  ]
 },
 "sneaker": {
  "1": [
   "Lightly sketch a tall box on the left. Slope down to a low toe above a ground line.",
   "ارسم بخفّة مستطيلًا طويلًا على اليسار وانزل بميل نحو مقدّمة منخفضة فوق خطّ الأرض."
  ],
  "3": [
   "Follow the bottom curve with a thin strip. Add short slanted marks.",
   "ارسم شريطًا رفيعًا يتبع انحناءة النعل وأضف خطوطًا مائلة قصيرة."
  ],
  "10": [
   "Space five small circles along the strip. Draw one slanted lace from each.",
   "وزّع خمس دوائر صغيرة على الشريط وارسم رباطًا مائلًا من كلّ دائرة."
  ]
 },
 "camel": {
  "1": [
   "Start high on the right. Round the cheek and stretch the nose to the right.",
   "ابدأ أعلى اليمين. دوّر الخدّ ومدّ الأنف نحو اليمين."
  ],
  "4": [
   "Curve both sides of the neck down to the left. Make the front line longer.",
   "احنِ جانبَي الرقبة إلى أسفل اليسار وأطِل الخطّ الأمامي."
  ],
  "5": [
   "Draw a high hump and a round rump. Curve the belly back to the neck.",
   "ارسم سنامًا عاليًا ومؤخّرة مستديرة. صِل البطن بالرقبة بقوس."
  ],
  "7": [
   "Add two legs in front of the belly line. Hide the line inside each leg.",
   "ارسم ساقين أمام خطّ البطن وامسح الجزء من الخطّ داخل كلّ ساق."
  ],
  "9": [
   "Lay a rug just below the hump. Round its lower corners.",
   "ارسم بساطًا تحت قمّة السنام بقليل ودوّر ركنيه السفليّين."
  ],
  "6": [
   "Draw the two far legs. Make each as long as the head is tall.",
   "ارسم الساقين البعيدتين. اجعل طول كل ساق قريبًا من ارتفاع الرأس."
  ]
 },
 "teacup": {
  "1": [
   "Draw a light centre line. Cross it with a long line for the rim and a short one for the base.",
   "ارسم خطًّا خفيفًا في الوسط واقطعه بخطّ طويل للحافّة وآخر قصير للقاعدة."
  ],
  "2": [
   "Draw a wide, flat oval around the top line.",
   "ارسم شكلاً بيضاويًّا عريضًا ومسطّحًا حول الخطّ العلوي."
  ],
  "5": [
   "Draw a handle on the right with one loop inside another.",
   "ارسم المقبض بحلقتين على اليمين إحداهما داخل الأخرى."
  ],
  "7": [
   "Draw a wider oval saucer. Stop where the cup hides it.",
   "ارسم طبقًا بيضاويًا أعرض وتوقّف حيث يحجبه الكوب."
  ],
  "8": [
   "Copy the front curve just below it to thicken the saucer.",
   "كرّر القوس الأمامي تحته مباشرة لإظهار سُمك الطبق."
  ],
  "10": [
   "Start with one diamond in the middle. Add three on each side.",
   "ارسم معيّنًا في الوسط وأضف ثلاثة على كلّ جانب."
  ]
 },
 "fanoos": {
  "1": [
   "Lightly draw a centre line. Mark the top and bottom of the glass.",
   "ارسم بخفّة خطّ الوسط وحدّد أعلى الزجاج وأسفله بخطّين أفقيّين."
  ],
  "2": [
   "Above the top line, draw a small circle inside a larger one.",
   "فوق الخطّ العلوي، ارسم دائرة صغيرة داخل دائرة أكبر."
  ],
  "3": [
   "Draw a short bar under the ring. Curve four lines out to form the roof.",
   "ارسم شريطًا قصيرًا تحت الحلقة، ثم مدّ أربعة خطوط منحنية للخارج لتصنع الغطاء."
  ],
  "5": [
   "Join the rims with four slanted lines. Leave the middle panel wide.",
   "صِل الحافّتين بأربعة خطوط مائلة واترك الجزء الأوسط عريضًا."
  ],
  "6": [
   "Draw a pointed arch in the middle. Tilt its sides in.",
   "ارسم قوسًا مدبّبًا في الوسط وأمِل جانبيه إلى الداخل."
  ],
  "7": [
   "Add a five-point star inside and a slim diamond on each side.",
   "ارسم نجمة خماسية في القوس ومعيّنًا رفيعًا على كلّ جانب."
  ],
  "8": [
   "Narrow the bottom into a small bar below the rim.",
   "ضيّق القاعدة حتى تصل إلى شريط صغير تحت الحافّة السفلى."
  ],
  "10": [
   "Start in the middle. Add seven dots on the top rim and five on the bottom.",
   "ابدأ من الوسط. ارسم سبع نقاط على الحافّة العليا وخمسًا على السفلى."
  ]
 },
 "castle": {
  "1": [
   "Lightly draw a centre line and a ground line. Mark the same distance on each side.",
   "ارسم بخفّة خطّ الوسط وخطّ الأرض. ضع علامتين على بُعد متساوٍ من الوسط."
  ],
  "3": [
   "Set each pointed roof right above its mark on the ground.",
   "ضع قمّة كل سقف فوق علامته على الأرض مباشرة."
  ],
  "4": [
   "Join the towers with a low wall. Cut square gaps along the top.",
   "صِل البرجين بسور منخفض وارسم فتحات مربّعة على حافّته العليا."
  ],
  "5": [
   "Centre a taller tower. Stop its sides at the wall.",
   "ارسم برجًا أطول في الوسط وأوقف جانبيه عند السور."
  ],
  "7": [
   "Split the arched gate down the middle. Add two handles.",
   "ارسم بوابة مقوّسة واقسمها من الوسط ثم أضف مقبضين."
  ],
  "8": [
   "Add a pointed window on each side and two smaller ones between.",
   "أضف نافذة مدبّبة على كل جانب ونافذتين أصغر في الوسط."
  ],
  "9": [
   "Point both flags the same way. Add a strip under each side tower.",
   "وجّه العَلَمين في اتجاه واحد وارسم شريطًا عند قاعدة كلّ برج جانبي."
  ],
  "10": [
   "Erase the guides. Add corner bricks and shade each right edge.",
   "امسح الخطوط الخفيفة وأضف طوبًا عند الأركان وظلّل الحوافّ اليمنى."
  ]
 },
 "mosque": {
  "4": [
   "Curve up from both sides to a point on the centre line.",
   "اصعد بقوسين من الجانبين ليلتقيا عند نقطة على خطّ الوسط."
  ],
  "6": [
   "Draw two matching towers taller than the hall. Give each a wide base.",
   "ارسم مئذنتين متماثلتين أعلى من القاعة وأضف قاعدة عريضة لكلّ منهما."
  ],
  "7": [
   "Add a balcony to each tower, then a narrower top with a tiny window.",
   "أضف شرفة لكلّ مئذنة، ثم ارسم فوقها جزءًا أضيق فيه نافذة صغيرة."
  ],
  "9": [
   "Nest two pointed arches. Split the door down the middle and add two handles.",
   "ارسم قوسين مدبّبين أحدهما داخل الآخر. اقسم الباب من الوسط وأضف مقبضين."
  ],
  "10": [
   "Match the two large windows. Add a tiny window on each tower.",
   "ارسم نافذتين كبيرتين متساويتين، ثم نافذة صغيرة في كلّ مئذنة."
  ],
  "11": [
   "Match the diamonds on both towers. Erase the guides.",
   "ارسم معيّنات متطابقة على المئذنتين وامسح الخطوط الخفيفة."
  ]
 },
 "sunflower": {
  "1": [
   "Lightly draw a large circle above the middle. Add a smaller one inside.",
   "ارسم بخفّة دائرة كبيرة فوق منتصف الورقة وأخرى أصغر داخلها."
  ],
  "2": [
   "Draw a plus through the centre to make four equal parts.",
   "ارسم علامة زائد في المركز لتصنع أربعة أجزاء متساوية."
  ],
  "3": [
   "Start at the bottom of the small circle. Draw two close curves for the stem.",
   "ابدأ عند أسفل الدائرة الصغيرة وارسم خطّين منحنيين متقاربين للساق."
  ],
  "7": [
   "Lightly fit six short petals between the circles on the right.",
   "ارسم بخفّة ستّ بتلات قصيرة بين الدائرتين على اليمين."
  ],
  "9": [
   "Add long, pointed petals over the gaps at the top. Let them overlap the short ones.",
   "أضف بتلات طويلة مدبّبة فوق الفراغات في الأعلى لتغطّي جزءًا من البتلات القصيرة."
  ],
  "10": [
   "Finish the bottom petals. Trace the small circle and tidy the lines inside it.",
   "أكمل البتلات السفلية. تتبّع الدائرة الصغيرة وامسح الخطوط داخلها."
  ],
  "12": [
   "Erase guides and hidden edges. Draw a short line on each long petal.",
   "امسح خطوط المساعدة والحوافّ المخفيّة، ثم ارسم خطًّا قصيرًا على كلّ بتلة طويلة."
  ]
 },
 "chair": {
  "1": [
   "Lightly draw a tilted diamond for the seat. Keep opposite sides nearly parallel.",
   "ارسم بخفّة معيّنًا مائلًا للمقعد واجعل كلّ ضلعين متقابلين متوازيين تقريبًا."
  ],
  "2": [
   "From near the two back corners, draw two light lines leaning left. Join their tops.",
   "ارسم خطّين خفيفين مائلين لليسار قرب الركنين الخلفيّين، ثم صِل طرفيهما العلويّين."
  ],
  "3": [
   "Sketch two back legs lightly. Make them narrower near the floor.",
   "ارسم الرجلين الخلفيّتين بخفّة وضيّقهما عند الأرض."
  ],
  "5": [
   "Join the posts with a backrest that curves up in the middle.",
   "صِل العمودين بمسند ينحني لأعلى في الوسط."
  ],
  "7": [
   "Round the seat corners. Clear any leg lines inside the seat.",
   "دوّر زوايا المقعد وامسح ما يظهر داخله من خطوط الرجلين."
  ],
  "8": [
   "Draw down a little at each corner. Join the ends under the seat.",
   "انزل قليلًا عند كلّ ركن ظاهر وصِل الأطراف تحت المقعد."
  ],
  "9": [
   "Draw the front legs down from the seat. Let them reach lower than the back feet.",
   "ارسم الرجلين الأماميّتين تحت المقعد واجعل نهايتيهما أسفل نهايتَي الرجلين الخلفيّتين."
  ],
  "10": [
   "Add a side line to each front leg. Erase the guides.",
   "أضف خطًّا جانبيًّا لكلّ رجل أمامية وامسح الخطوط الخفيفة."
  ]
 },
 "flamingo": {
  "1": [
   "Lightly draw a wide oval in the middle. Drop a straight line from its centre to the water.",
   "ارسم بخفّة شكلًا بيضاويًا عريضًا في الوسط. أنزل خطًّا مستقيمًا من مركزه إلى الماء."
  ],
  "2": [
   "Circle the head above the left side. Join it with a backward S.",
   "ارسم دائرة للرأس أعلى اليسار وصِلها بالصدر بحرف S معكوس."
  ],
  "3": [
   "Draw the straight leg lightly. Make a small bump halfway down for the joint.",
   "ارسم الساق المستقيمة بخفّة مع نتوء صغير عند المفصل قرب المنتصف."
  ],
  "4": [
   "Bend the other leg to the right, then left across the first leg. Add three toes.",
   "اثنِ الساق الأخرى يمينًا ثم يسارًا أمام الساق الأولى وأضف ثلاثة أصابع."
  ],
  "5": [
   "Round the chest above the legs. End the tail in two points.",
   "دوّر الصدر فوق الساقين وأنهِ الذيل بطرفين مدبّبين."
  ],
  "6": [
   "Curve both sides of the neck. Widen it at the chest.",
   "قوّس جانبَي الرقبة ووسّعها عند الصدر."
  ],
  "7": [
   "Round the head into the neck. Puff the cheek out a bit.",
   "دوّر الرأس حتى الرقبة وأبرِز الخدّ قليلًا."
  ],
  "8": [
   "Draw a broad beak. Bend it sharply down halfway along.",
   "ارسم منقارًا عريضًا واثنِه لأسفل عند منتصفه."
  ],
  "9": [
   "Line up the eye with the beak. Leave a tiny white glint.",
   "حاذِ العين مع أعلى المنقار واترك لمعة بيضاء صغيرة."
  ],
  "10": [
   "Fit a long wing inside the body. Overlap the feathers at its tip.",
   "ارسم جناحًا طويلًا داخل الجسم واجعل الريش يتداخل عند طرفه."
  ],
  "11": [
   "Erase guides and hidden leg lines. Add feather curves and water ripples.",
   "امسح خطوط المساعدة وأجزاء الساقين المخفيّة. أضف أقواس الريش وتموّجات الماء."
  ]
 },
 "chest": {
  "1": [
   "Draw a light upright line. From near the bottom, slope up far to the left and a little to the right.",
   "ارسم خطًّا رأسيًّا خفيفًا. من قرب أسفله، ارفع خطًّا طويلًا لليسار وآخر قصيرًا لليمين."
  ],
  "2": [
   "Draw a wide front. Leave room for the feet below.",
   "ارسم واجهة عريضة واترك مكانًا للأقدام أسفلها."
  ],
  "4": [
   "Draw the lid just above the chest. Copy the slopes below and leave a thin gap.",
   "ارسم الغطاء فوق الصندوق مباشرةً. اتبع ميل الحوافّ تحته واترك فراغًا ضيّقًا."
  ],
  "5": [
   "Fill the gap with the thick edge of the lid. Let it stick out a little.",
   "املأ الفراغ بحافّة الغطاء السميكة واجعلها تبرز قليلًا."
  ],
  "6": [
   "Add short feet under the corners. Match the slope above.",
   "ضع أقدامًا قصيرة تحت الأركان بنفس ميل الحافّة فوقها."
  ],
  "10": [
   "Draw three diamonds under the lock, each a little lower than the last. Dot their centres.",
   "ارسم ثلاثة معيّنات تحت القفل، كلّ واحد أخفض قليلًا من السابق. ضع نقطة في وسط كلّ منها."
  ],
  "11": [
   "Erase the guides. Add two sloping rows of dots below the diamonds.",
   "امسح خطوط المساعدة. ارسم صفّين مائلين من النقاط تحت المعيّنات."
  ]
 },
 "sitting": {
  "1": [
   "Lightly draw a circle for the head. Add a bigger oval below it, a little to the right.",
   "ارسم دائرة خفيفة للرأس، ثم شكلًا بيضاويًا أكبر أسفلها إلى اليمين قليلًا."
  ],
  "2": [
   "Join them with a sloping back. Draw lightly down from the cheek.",
   "صِل الشكلين بظهر مائل ثم ارسم خطًّا خفيفًا من الخدّ للأرض."
  ],
  "3": [
   "Round the forehead. Push the nose left and tuck the chin in.",
   "دوّر الجبهة وأبرِز الأنف يسارًا ثم أعد الذقن للداخل."
  ],
  "4": [
   "Draw one tall, pointed ear. Show just the tip of the other.",
   "ارسم أذنًا طويلة مدبّبة وطرف الأذن الأخرى فقط."
  ],
  "5": [
   "Curve from the ear down the back. Round the bottom.",
   "انحنِ من خلف الأذن على طول الظهر ودوّر مؤخّرة الجسم."
  ],
  "6": [
   "Curve in under the chin and out at the chest. Add two tufts.",
   "انحنِ للداخل تحت الذقن ثم للخارج عند الصدر وأضف خصلتين."
  ],
  "7": [
   "Narrow the front leg at the wrist. Curve the paw to the left.",
   "ضيّق الساق الأمامية عند الرسغ ودوّر الكفّ يسارًا."
  ],
  "8": [
   "Raise the far paws a little. Curve the belly behind the leg.",
   "ارفع الكفّين البعيدين قليلًا وقوّس البطن خلف الساق."
  ],
  "9": [
   "Arch the thigh. Fold the leg under it and flatten the paw.",
   "ارسم قوسًا للفخذ واثنِ الساق تحته وسطّح الكفّ على الأرض."
  ],
  "10": [
   "Hook the tail up. Round the tip and widen it on the way back.",
   "لفّ الذيل لأعلى ودوّر الطرف ثم وسّع الذيل وأنت تعود."
  ],
  "11": [
   "Draw an almond eye with a dark dot, a tiny nose and a smile.",
   "ارسم عينًا كاللوزة بنقطة داكنة وأنفًا صغيرًا وابتسامة."
  ],
  "12": [
   "Use thin lines for the whiskers and toes.",
   "ارسم الشوارب والأصابع بخطوط رفيعة."
  ],
  "13": [
   "Erase the guides. Curve stripes around the face, body, legs and tail.",
   "امسح خطوط المساعدة وارسم خطوط الفرو المنحنية على الوجه والجسم والساقين والذيل."
  ]
 },
 "star": {
  "1": [
   "Draw a large, light circle. Mark its centre.",
   "ارسم دائرة كبيرة بخطّ خفيف وحدّد مركزها."
  ],
  "2": [
   "Draw a plus through the centre to make four equal parts.",
   "ارسم علامة زائد تمرّ بالمركز لتقسيم الدائرة إلى أربعة أجزاء متساوية."
  ],
  "3": [
   "Draw an X to split the four sections into eight equal parts.",
   "ارسم حرف X لتقسّم الأرباع إلى ثمانية أجزاء متساوية."
  ],
  "4": [
   "Join the four ends of the X to make a square.",
   "صِل أطراف حرف X الأربعة لتصنع مربّعًا."
  ],
  "5": [
   "Join the four ends of the plus to make a tilted square.",
   "صِل أطراف علامة الزائد الأربعة لتصنع مربّعًا مائلًا."
  ],
  "6": [
   "Find the eight sides inside the star. Dot the middle of each one.",
   "ابحث عن الأضلاع الثمانية داخل النجمة وضع نقطة في منتصف كلّ ضلع."
  ],
  "7": [
   "Start at the top. Join every other dot to form a diamond.",
   "ابدأ من الأعلى وتخطّ نقطة كلّ مرّة لتصنع معيّنًا."
  ],
  "8": [
   "Join the four dots left over to make a smaller star.",
   "صِل النقاط الأربع الباقية لتصنع نجمة أصغر."
  ],
  "9": [
   "Draw eight diamond petals from the centre, one tip on each inner side.",
   "ارسم من المركز ثماني بتلات كالمعيّنات، يلامس طرف كلّ منها ضلعًا داخليًا."
  ],
  "10": [
   "Draw two circles in the centre. Erase the lines inside them and the light guides.",
   "ارسم دائرتين في الوسط. امسح الخطوط داخلهما وخطوط المساعدة."
  ]
 },
 "bicycle": {
  "1": [
   "Draw a light line near the bottom. Mark the wheel centres a quarter of the way in from each side.",
   "ارسم خطًّا خفيفًا قرب الأسفل. حدّد مركز كلّ عجلة على بُعد ربع عرض الورقة من طرفها."
  ],
  "2": [
   "Draw two equal wheels. Leave half a wheel’s width between them.",
   "ارسم عجلتين متساويتين واترك بينهما فراغًا بعرض نصف عجلة."
  ],
  "4": [
   "Lightly draw a plus and an X through each wheel centre.",
   "ارسم بخفّة علامة زائد وحرف X يمرّان بمركز كلّ عجلة."
  ],
  "5": [
   "Draw a thick triangle from the left wheel centre to just short of the middle.",
   "ارسم من مركز العجلة اليسرى مثلّثًا بخطوط عريضة ينتهي قبل المنتصف بقليل."
  ],
  "6": [
   "Share one side with an upside-down triangle. Keep its top flat.",
   "ارسم مثلّثًا مقلوبًا بضلع مشترك واجعل أعلاه أفقيًا."
  ],
  "7": [
   "Join the frame to the right wheel with a sloping bar. Circle both wheel centres.",
   "صِل الهيكل بمركز العجلة اليمنى بقضيب مائل، ثم ضع دائرة حول مركز كلّ عجلة."
  ],
  "8": [
   "Extend the seat post. Draw a seat that narrows at the front.",
   "مدّ عمود المقعد لأعلى وارسم مقعدًا يضيق من الأمام."
  ],
  "9": [
   "Raise the handlebars above the seat. Curl the grip back.",
   "ارفع المقود فوق المقعد واثنِ طرفه للخلف."
  ],
  "10": [
   "Add a round gear, a slanted arm and a flat pedal below.",
   "أضف بالأسفل ترسًا دائريًا وذراعًا مائلة ودوّاسة أفقيّة."
  ],
  "11": [
   "Draw a basket above the right wheel. Narrow the base and add a grid.",
   "ارسم سلّة فوق العجلة اليمنى. ضيّق قاعدتها وأضف خطوطًا متقاطعة."
  ],
  "12": [
   "Erase guides and lines behind the frame. Add three flowers on stems.",
   "امسح خطوط المساعدة وما يختفي خلف الهيكل. ارسم ثلاث زهرات بسيقانها."
  ]
 },
 "macaw": {
  "1": [
   "Lightly tilt an oval to the right. Mark both wing tips high and wide.",
   "ارسم بخفّة شكلًا بيضاويًا مائلًا لليمين. حدّد طرفَي الجناحين عاليًا ومتباعدَين."
  ],
  "2": [
   "Fan out three tail feathers. Keep their bases light and the middle feather longest.",
   "افرد ثلاث ريشات للذيل بخطوط خفيفة عند قواعدها، واجعل الوسطى أطولها."
  ],
  "3": [
   "Reach to the left wing tip. Step down in five points, drawing lightly near the body.",
   "اصعد لطرف الجناح الأيسر. انزل بخمسة أطراف متدرّجة بخطوط خفيفة قرب الجسم."
  ],
  "5": [
   "Add a shorter row on each wing, overlapping the long feathers.",
   "أضف إلى كلّ جناح صفًّا أقصر يغطّي جزءًا من الريش الطويل."
  ],
  "6": [
   "Draw a third row of small rounded feathers next to the body.",
   "ارسم صفًّا ثالثًا من الريش الصغير المستدير بجانب الجسم."
  ],
  "7": [
   "Round the body over the wing and tail bases. Clear the lines inside it.",
   "ارسم الجسم مستديرًا فوق قواعد الجناحين والذيل وامسح الخطوط داخله."
  ],
  "11": [
   "Erase guides and hidden lines. Add three little curves on the chest.",
   "امسح خطوط المساعدة والخطوط المخفيّة، ثم أضف ثلاثة أقواس صغيرة على الصدر."
  ]
 },
 "falcon": {
  "1": [
   "Lightly slant a line down to the right. Sketch an oval along it.",
   "ارسم بخفّة خطًّا مائلًا لأسفل اليمين وشكلًا بيضاويًا على امتداده."
  ],
  "2": [
   "At the lower right, draw a head circle about a third as wide as the body is long.",
   "عند الطرف الأيمن السفلي ارسم دائرة للرأس بعرض يقارب ثلث طول الجسم."
  ],
  "3": [
   "Sketch a bent line for each wing. Keep the upper wing shorter.",
   "ارسم خطًّا خفيفًا ينثني عند كلّ جناح، واجعل الجناح العلوي أقصر."
  ],
  "4": [
   "Curve the upper wing into two points. Keep its base light.",
   "ارسم الجناح العلوي منحنيًا بطرفين مدبّبين واترك قاعدته خفيفة."
  ],
  "5": [
   "Fan three tail feathers to the upper left. Keep the ends near the body light.",
   "ارسم ثلاث ريشات للذيل كالمروحة نحو أعلى اليسار، بخطوط خفيفة قرب الجسم."
  ],
  "6": [
   "Round the chest under the head. Narrow the body at the tail.",
   "دوّر الصدر تحت الرأس وضيّق الجسم عند الذيل."
  ],
  "7": [
   "Sweep the near wing out to the left. Give it three pointed tips.",
   "مدّ الجناح القريب إلى اليسار وارسم له ثلاثة أطراف مدبّبة."
  ],
  "8": [
   "Layer short feathers over long ones along the wing’s curve.",
   "ضع ريشًا قصيرًا فوق الطويل واتبع انحناءة الجناح."
  ],
  "9": [
   "Round the head. Draw a cap that dips to a point on the cheek.",
   "دوّر الرأس. ارسم غطاءً ينزل بطرف مدبّب على الخدّ."
  ],
  "10": [
   "Hook the beak down and back towards the neck.",
   "اثنِ المنقار لأسفل ثم عُد بطرفه نحو الرقبة."
  ],
  "11": [
   "Draw a round eye under the slanted brow. Leave a glint.",
   "ارسم عينًا مستديرة تحت الحاجب المائل واترك لمعة صغيرة."
  ],
  "12": [
   "Erase guides and hidden lines. Add little marks to the chest and upper wing.",
   "امسح خطوط المساعدة والخطوط المخفيّة. أضف علامات صغيرة على الصدر والجناح العلوي."
  ]
 },
 "cherries": {
  "1": [
   "Sketch two overlapping circles, left one lower. Guide both stems to one tip.",
   "ارسم دائرتين متداخلتين، اليسرى أخفض. مدّ خطّين خفيفين لأعلى حتى يلتقيا."
  ],
  "2": [
   "Trace the right cherry. Give the top a small dip.",
   "حدّد الكرزة اليمنى. ارسم انخفاضًا صغيرًا في أعلاها."
  ],
  "3": [
   "Draw the left cherry in front. Hide the line where they overlap.",
   "ارسم الكرزة اليسرى في المقدّمة. امسح خطّ الكرزة الخلفيّة داخلها."
  ],
  "4": [
   "Add a small smile shape at the top of each cherry.",
   "ارسم قوسًا مثل الابتسامة أعلى كلّ كرزة."
  ],
  "7": [
   "Erase the guides. Draw a line down the leaf and add short branches.",
   "امسح خطوط المساعدة. ارسم خطًّا بطول الورقة تتفرّع منه خطوط قصيرة."
  ],
  "8": [
   "Outline a bright patch and two tiny spots on the left cherry.",
   "حدّد بقعة ضوء ونقطتين صغيرتين على الكرزة اليسرى."
  ],
  "9": [
   "Give the right cherry a smaller shine near its top left.",
   "ارسم لمعة أصغر أعلى الكرزة اليمنى من جهة اليسار."
  ],
  "11": [
   "Shade the lower right of the back cherry with curved strokes.",
   "ظلّل أسفل الكرزة الخلفيّة من اليمين بخطوط منحنية."
  ],
  "13": [
   "Keep a thin curved streak of light inside each shadow.",
   "اترك شريطًا رفيعًا من الضوء ينحني داخل كلّ ظلّ."
  ],
  "14": [
   "Stretch the shadow to the right. Darken it under the cherries.",
   "مدّ الظلّ نحو اليمين. غمّقه مباشرةً تحت الكرزتين."
  ]
 },
 "rose": {
  "1": [
   "Sketch a light oval. Draw a gentle S below it for the stem.",
   "ارسم شكلًا بيضاويًّا بخفّة. مدّ تحته خطًّا متموّجًا كحرف S للساق."
  ],
  "2": [
   "Trace one line on each side of the stem guide. Stop inside the oval.",
   "ارسم خطًّا على كلّ جانب من دليل الساق وتوقّف داخل الشكل البيضاويّ."
  ],
  "3": [
   "Add a leaf on each side. Bring the wide curves to a point.",
   "ارسم ورقة على كل جانب. اجمع القوسين العريضين في طرف مدبّب."
  ],
  "5": [
   "Put three pointed tips under the flower. Add two thorns on the stem.",
   "ارسم ثلاث رؤوس مدبّبة تحت الزهرة. أضف شوكتين على الساق."
  ],
  "6": [
   "Draw a wavy outline around the oval. Keep the lower edge smooth.",
   "ارسم حول الشكل البيضاويّ حافّة متموّجة واترك أسفلها مقوّسًا بنعومة."
  ],
  "7": [
   "Curve a petal in from each side. Cross the tips at the bottom.",
   "ارسم بتلة تنحني للداخل من كلّ جانب. اجعل الطرفين يتقاطعان في الأسفل."
  ],
  "8": [
   "Curve two more petals around the top. Leave the centre open.",
   "قوّس بتلتين أخريين حول أعلى الزهرة واترك الوسط فارغًا."
  ],
  "9": [
   "Start at the open edge. Spiral in towards the centre.",
   "ابدأ من حافّة الفراغ ولفّ الخطّ نحو الوسط بشكل حلزونيّ."
  ],
  "12": [
   "Erase the guides. Shade under the left fold with short slanted lines.",
   "امسح خطوط المساعدة. ظلّل تحت الثنيّة اليسرى بخطوط قصيرة مائلة."
  ],
  "13": [
   "Use longer, closer lines on the right. Keep the folded edge bright.",
   "ارسم خطوطًا أطول ومتقاربة على اليمين. اترك حافّة الثنيّة مضيئة."
  ]
 },
 "vase": {
  "1": [
   "Draw a light centre line. Stack a narrow box over a large circle.",
   "ارسم خطًّا خفيفًا في الوسط ثم مستطيلًا ضيّقًا فوق دائرة كبيرة."
  ],
  "2": [
   "Curve the neck in, then out. Follow the circle down to the base.",
   "قوّس العنق للداخل ثم للخارج. اتبع الدائرة حتى القاعدة."
  ],
  "4": [
   "Draw a smaller oval inside the rim. Leave a gap all around.",
   "ارسم شكلًا بيضاويًّا أصغر داخل الحافّة واترك فراغًا حوله."
  ],
  "6": [
   "Erase the guides. Wrap two curves around the neck and dot the gap.",
   "امسح خطوط المساعدة. ارسم قوسين حول العنق وزيّن ما بينهما بنقاط."
  ],
  "9": [
   "Draw a double petal in the middle. Add two petals on each side.",
   "ارسم بتلة داخل أخرى في الوسط. أضف بتلتين على كلّ جانب."
  ],
  "11": [
   "Put one diamond in the middle of the top band. Add three on each side.",
   "ارسم معيّنًا في وسط الشريط العلويّ. أضف ثلاثة على كلّ جانب."
  ],
  "13": [
   "Darken the bottom right and the shadow just below the rim.",
   "غمّق أسفل المزهريّة من اليمين والظلّ تحت الحافّة."
  ],
  "14": [
   "Leave a bright oval and a dot on the left shoulder.",
   "اترك لمعة بيضاويّة ونقطة مضيئة على الكتف الأيسر."
  ],
  "15": [
   "Stretch a shadow to the right. Make it darkest under the vase.",
   "مدّ ظلًّا نحو اليمين. غمّقه أكثر تحت المزهريّة."
  ]
 },
 "message": {
  "1": [
   "Tilt a light line to the right. Cross it at the top, middle and bottom.",
   "أمِل خطًّا خفيفًا نحو اليمين. اقطعه بثلاثة خطوط عند الأعلى والوسط والأسفل."
  ],
  "2": [
   "Draw an oval above the top mark. Narrow the cork below it.",
   "ارسم شكلًا بيضاويًّا فوق العلامة العليا وضيّق السدّادة تحته."
  ],
  "3": [
   "Wrap a thick glass rim around the bottom of the cork.",
   "ارسم حافّة زجاجيّة سميكة حول أسفل السدّادة."
  ],
  "4": [
   "Draw a narrow neck. Widen the bottle and round the bottom corners.",
   "ارسم عنقًا ضيّقًا. وسّع الزجاجة ودوّر زاويتيها السفليّتين."
  ],
  "5": [
   "Draw two more curves just above the bottom of the bottle.",
   "كرّر قوس قاعدة الزجاجة مرّتين فوقه مباشرة."
  ],
  "6": [
   "Draw a note inside. Let its top and bottom sag a little.",
   "ارسم ورقة في الداخل. اخفض وسط حافّتيها العليا والسفلى قليلًا."
  ],
  "7": [
   "Roll the left edge into a narrow tube. Add three lines of writing.",
   "لفّ طرف الورقة الأيسر على شكل أنبوب رفيع. أضف ثلاثة أسطر للكتابة."
  ],
  "9": [
   "Shade the right side of the note and cork. Add tiny marks on the cork.",
   "ظلّل يمين الورقة والسدّادة. ارسم علامات صغيرة على السدّادة."
  ],
  "10": [
   "Shade down the right side of the bottle. Leave a white streak on the left.",
   "ظلّل الزجاجة على طول جانبها الأيمن. اترك شريطًا أبيض على اليسار."
  ],
  "11": [
   "Erase the guides. Draw a shell on the left and short lines for sand.",
   "امسح خطوط المساعدة. ارسم صدفة يسارًا وخطوطًا قصيرة للرمل."
  ]
 },
 "fountain": {
  "1": [
   "Draw a light upright line. Cross it with a short line above a long one.",
   "ارسم خطًّا رأسيًّا خفيفًا. اقطعه بخطّ قصير في الأعلى وآخر طويل في الأسفل."
  ],
  "2": [
   "Draw a wide oval around the lower line. Keep both halves equal.",
   "ارسم بيضاويًا عريضًا حول الخط السفلي. اجعل نصفيه متساويين."
  ],
  "3": [
   "Curve the pool wall below the rim. Repeat the curve for the stone base.",
   "قوّس جدار الحوض تحت الحافة. كرّر القوس للقاعدة الحجرية."
  ],
  "4": [
   "Draw a smaller oval for the water. Leave a rim all around.",
   "ارسم شكلًا بيضاويًّا أصغر للماء واترك حافّة حوله."
  ],
  "5": [
   "Start with a flat base in the pool. Curve the column in, then out.",
   "ابدأ بقاعدة مسطّحة وسط الحوض. قوّس العمود للداخل ثم للخارج."
  ],
  "6": [
   "Rest a bowl on the column. Draw a small curved band under it.",
   "ضع وعاءً على العمود. ارسم شريطًا صغيرًا مقوّسًا تحته."
  ],
  "7": [
   "Wrap an oval around the short guide. Add a smaller one for the water.",
   "ارسم شكلًا بيضاويًّا حول الخطّ القصير وآخر أصغر داخله للماء."
  ],
  "8": [
   "Draw a flared stand in the middle. Top it with a ball and a small cap.",
   "ارسم قاعدة تتّسع من أسفل في الوسط. ضع فوقها كرة وغطاءً صغيرًا."
  ],
  "9": [
   "Hang seven small U shapes under the rim. Tilt the outer ones.",
   "ارسم سبعة أقواس صغيرة متدلّية تحت الحافّة وأمِل الأقواس عند الطرفين."
  ],
  "10": [
   "Arch water to both sides. Trace a second line beside each arc.",
   "ارسم قوس ماء على كلّ جانب. أضف خطًّا ثانيًا بمحاذاة كلّ قوس."
  ],
  "11": [
   "Let water spill from both sides. Add short ripples where it lands.",
   "ارسم الماء ينسكب من الجانبين وتموّجات قصيرة حيث يلامس الحوض."
  ],
  "12": [
   "Erase the guides. Shade the column just under the bowl with slanted lines.",
   "امسح خطوط المساعدة. ظلّل أعلى العمود تحت الوعاء بخطوط مائلة."
  ],
  "13": [
   "Shade the pool’s right rim with short slanted lines.",
   "ظلّل حافّة الحوض اليمنى بخطوط مائلة قصيرة."
  ],
  "14": [
   "Shade the right of the column. Spread its shadow across the water.",
   "ظلّل يمين العمود ومدّ ظلّه على سطح الماء."
  ]
 },
 "tiger": {
  "1": [
   "Draw a wide oval lightly. Mark the middle and the line for the eyes.",
   "ارسم شكلًا بيضاويًّا عريضًا بخفّة. حدّد المنتصف وخطّ العينين."
  ],
  "4": [
   "Below the eye line, curve two pale patches in towards the middle.",
   "تحت خطّ العينين، ارسم بقعتين فاتحتين تنحنيان نحو الوسط."
  ],
  "5": [
   "Draw two small arches just above the eye line.",
   "ارسم قوسين صغيرين فوق خطّ العينين مباشرة."
  ],
  "6": [
   "Draw almond shapes along the eye line. Thicken the top edges.",
   "ارسم عينين لوزيّتين على خطّ العينين وغلّظ حافّتيهما العلويّتين."
  ],
  "7": [
   "Darken the tall centres of the eyes. Leave a white dot in each.",
   "غمّق وسط كلّ عين بشكل بيضاويّ طويل واترك فيه نقطة بيضاء."
  ],
  "8": [
   "Add a dark tip below each eye. Curve two lines towards the nose.",
   "ارسم طرفًا داكنًا تحت كلّ عين. قوّس خطّين نحو الأنف."
  ],
  "9": [
   "Draw two touching circles for the muzzle. Add a dark smile below.",
   "ارسم دائرتين متلامستين حول الفم. أضف تحتهما ابتسامة داكنة."
  ],
  "11": [
   "Erase the guides. Draw the middle stripe first, then match the pairs.",
   "امسح خطوط المساعدة. ابدأ بخطّ الجبهة الأوسط ثم طابق الخطوط على جانبيه."
  ],
  "12": [
   "Draw three pointed stripes on each cheek. Change their widths.",
   "ارسم ثلاثة خطوط مدبّبة على كلّ خدّ وغيّر عرضها."
  ],
  "13": [
   "Shade the right cheek with short lines. Add a shadow under the chin.",
   "ظلّل الخدّ الأيمن بخطوط قصيرة. أضف ظلًّا تحت الذقن."
  ],
  "14": [
   "Add dots by the nose. Sweep three whiskers out on each side.",
   "أضف نقاطًا قرب الأنف. مدّ ثلاث شعرات طويلة على كلّ جانب."
  ]
 },
 "dhow": {
  "1": [
   "Draw a light waterline. Curve the boat’s bottom just along it.",
   "ارسم خطًّا خفيفًا للماء، ثم ارسم قاع المركب بقوس بسيط بمحاذاته."
  ],
  "2": [
   "Curve up from both ends. Let the left side reach a little farther out.",
   "ارفع الطرفين بقوسين ومدّ القوس الأيسر إلى الخارج أكثر قليلًا."
  ],
  "3": [
   "Join the tips with a dipping curve. Copy it just below for the rail.",
   "صِل الطرفين بقوس يهبط في الوسط. كرّره تحته مباشرة للحاجز."
  ],
  "4": [
   "Draw two curved lines across the boat to make one wide stripe.",
   "ارسم خطّين مقوّسين على طول المركب ليشكّلا شريطًا عريضًا."
  ],
  "5": [
   "Lean the mast a little left. Cross it with a pole rising to the right.",
   "أمِل الصاري يسارًا قليلًا. اقطعه بعارضة ترتفع نحو اليمين."
  ],
  "6": [
   "Curve the sail down from the high tip. Sweep its bottom back to the left.",
   "قوّس الشراع نزولًا من الطرف الأعلى. مدّ أسفله بقوس نحو اليسار."
  ],
  "7": [
   "Curve two lines from the long pole to the bottom corner of the sail.",
   "ارسم خطّين مقوّسين من العارضة إلى ركن الشراع السفليّ."
  ],
  "8": [
   "Join the pole ends to the boat with ropes. Add short ropes below the sail.",
   "صِل طرفَي العارضة بالقارب بحبلين. أضف حبالًا قصيرة تحت الشراع."
  ],
  "9": [
   "Put a short pole on the right. Draw a wavy flag at its tip.",
   "ارسم سارية قصيرة يمينًا. أضف علمًا متموّجًا عند قمّتها."
  ],
  "10": [
   "Draw two rows of waves along the waterline. Leave gaps for reflections.",
   "ارسم صفّين من الأمواج عند سطح الماء. اترك فراغات للانعكاسات."
  ],
  "12": [
   "Curve a line just inside the right edge of the sail for a shadow.",
   "ارسم خطًّا مقوّسًا قرب طرف الشراع الأيمن من الداخل لتحدّد الظلّ."
  ],
  "13": [
   "Shade the narrow fold. Shorten your slanted lines near the bottom.",
   "ظلّل الثنيّة الضيّقة بخطوط مائلة تقصر كلّما نزلت."
  ],
  "14": [
   "Erase the guide. Add short lines under the boat with bright gaps between.",
   "امسح خطّ المساعدة. ارسم خطوطًا قصيرة تحت المركب واترك بينها فراغات مضيئة."
  ],
  "11": [
   "Draw the sun on the left. Make three birds with two curves each.",
   "ارسم الشمس على اليسار. ارسم ثلاثة طيور بقوسين متّصلين لكلّ طائر."
  ]
 },
 "oud": {
  "1": [
   "Tilt a faint line up to the right. Draw a big circle low on it and mark its width.",
   "ارسم خطًّا خفيفًا يصعد يمينًا. ارسم دائرة كبيرة قرب أسفله وخطًّا يعبر وسطها."
  ],
  "2": [
   "Narrow the circle into a pear. Leave a short flat top for the neck.",
   "ضيّق الدائرة لتشبه الكمثرى. اترك جزءًا مسطّحًا قصيرًا في الأعلى للرقبة."
  ],
  "3": [
   "Draw the wooden rim close to the outline, all the way around.",
   "ارسم إطارًا خشبيًا قريبًا من حواف الجسم من كل جانب."
  ],
  "4": [
   "Follow the guide up for the neck. Narrow it slightly and cap it with a strip.",
   "مدّ رقبة العود لأعلى مع خطّ المساعدة. ضيّقها قليلًا وأضف شريطًا في أعلاها."
  ],
  "5": [
   "Bend the top slightly left. Add three little pegs on each side.",
   "أمِل رأس العود قليلًا لليسار. أضف ثلاثة مفاتيح صغيرة على كلّ جانب."
  ],
  "6": [
   "Draw one large circle above two small ones. Give each a narrow rim.",
   "ارسم دائرة كبيرة فوق دائرتين صغيرتين. أضف حافّة رفيعة لكلّ منها."
  ],
  "7": [
   "Draw four petals in the big circle. Tuck four more into the gaps.",
   "ارسم أربع بتلات في الدائرة الكبيرة. أضف أربعًا أخرى في الفراغات."
  ],
  "8": [
   "Repeat the flower in each small circle. Dot the centres.",
   "كرّر الزهرة داخل كلّ دائرة صغيرة. ضع نقطة في وسط كلّ زهرة."
  ],
  "9": [
   "Draw a little arch below the holes. Put a thin bar below it at the same tilt.",
   "ارسم قوسًا صغيرًا تحت الفتحات. ضع تحته شريطًا رفيعًا بالميل نفسه."
  ],
  "10": [
   "Draw six thin strings down to the bar. Spread them slightly at the bottom.",
   "مدّ ستّة أوتار رفيعة إلى الشريط. باعد بينها قليلًا في الأسفل."
  ],
  "11": [
   "Erase the guides. Curve a shadow around the bottom of the oud.",
   "امسح خطوط المساعدة. ارسم ظلًّا يتبع استدارة أسفل العود."
  ],
  "12": [
   "Shade with slanted lines. Make them longer near the middle of the curve.",
   "ظلّل بخطوط مائلة واجعلها أطول قرب منتصف القوس."
  ]
 },
 "eye": {
  "1": [
   "Tilt a light line up to the right. Mark both ends and draw a line down the middle.",
   "ارسم خطًّا خفيفًا يميل لأعلى اليمين. علّم الطرفين وارسم خطًّا رأسيًّا في الوسط."
  ],
  "2": [
   "Curve the upper lid above the line. Make it highest near the middle.",
   "قوّس الجفن العلوي فوق الخط. اجعل أعلى نقطة قرب الوسط."
  ],
  "3": [
   "Join the ends with a shallow curve below. Add a tiny curve inside the left corner.",
   "صِل الطرفين بقوس خفيف في الأسفل وأضف قوسًا صغيرًا داخل الزاوية اليسرى."
  ],
  "4": [
   "Sketch a light circle for the iris. Let it peek above the top lid for now.",
   "ارسم دائرة خفيفة للقزحيّة. دعها تتجاوز الجفن العلويّ قليلًا الآن."
  ],
  "5": [
   "Trace only the part of the circle between the eyelids.",
   "حدّد فقط جزء الدائرة الذي تراه بين الجفنين."
  ],
  "6": [
   "Draw a dark pupil. Leave one large and one tiny white dot near the top left.",
   "ارسم بؤبؤًا داكنًا واترك نقطتين بيضاوين أعلى اليسار، كبيرة وصغيرة."
  ],
  "7": [
   "Draw short lines like sun rays around the pupil. Vary their lengths.",
   "ارسم خطوطًا قصيرة حول البؤبؤ كأشعّة الشمس. نوّع أطوالها."
  ],
  "8": [
   "Darken the upper lash line. Draw a lighter fold above it.",
   "غمّق خط الرموش العليا. ارسم ثنيّة أفتح فوقه."
  ],
  "9": [
   "Curl the top lashes up. Bend the last ones towards the right.",
   "قوّس الرموش العليا إلى أعلى وأمِل آخرها نحو اليمين."
  ],
  "10": [
   "Add a curve under the eye and short lashes along the lower right edge.",
   "ارسم قوسًا تحت العين ورموشًا قصيرة على الطرف السفليّ الأيمن."
  ],
  "11": [
   "Draw a thick, curved eyebrow. Narrow its right end and add fine hairs.",
   "ارسم حاجبًا عريضًا مقوّسًا. ضيّق طرفه الأيمن وأضف شعيرات رفيعة."
  ],
  "12": [
   "Erase the guides. Shade under the top lid with lines. Keep glints white.",
   "امسح خطوط المساعدة. ظلّل تحت الجفن العلوي بخطوط واترك اللمعات بيضاء."
  ]
 },
 "dallah": {
  "1": [
   "Draw a light centre line and a flat oval at the bottom. Mark light from the left.",
   "ارسم خطّ وسط خفيفًا وشكلًا بيضاويًّا مسطّحًا تحته. حدّد جهة الضوء من اليسار."
  ],
  "2": [
   "Sketch a big oval for the belly. Stack two narrow ovals above it.",
   "ارسم شكلًا بيضاويًّا كبيرًا لبطن الدلّة. ضع فوقه شكلين بيضاويّين ضيّقين."
  ],
  "3": [
   "Draw a big loop on the right. Follow it inside to thicken the handle.",
   "ارسم عروة كبيرة على اليمين. كرّر القوس داخلها ليصبح المقبض سميكًا."
  ],
  "4": [
   "Sweep the spout up to the left. Narrow it to a little flat tip.",
   "قوّس المصبّ نحو أعلى اليسار وضيّقه عند طرف صغير مسطّح."
  ],
  "5": [
   "Trace the neck and belly over the handle and spout. Match both sides.",
   "حدّد العنق والبطن أمام المقبض والمصبّ. طابق الجانبين."
  ],
  "7": [
   "Draw a curved band on top. Curve both sides up to a narrow lid tip.",
   "ارسم شريطًا مقوّسًا في الأعلى. ارفع جانبي الغطاء نحو قمّة ضيّقة."
  ],
  "8": [
   "Centre a brass ball and a pointed knob above it. Match both sides.",
   "وسّط كرة نحاسية وفوقها مقبضًا مدبّبًا. طابق بين الجانبين."
  ],
  "9": [
   "Erase the guides. Wrap one band around the neck and one around the belly.",
   "امسح خطوط المساعدة. ارسم شريطًا حول العنق وآخر حول بطن الدلّة."
  ],
  "10": [
   "Shade the right side of the lid and body. Follow the curves.",
   "ظلّل يمين الغطاء وجسم الدلّة متّبعًا الانحناءات."
  ],
  "11": [
   "Darken under the lid, inside the handle and below the lowest band.",
   "غمّق الظلال تحت الغطاء وداخل المقبض وأسفل الشريط السفلي."
  ],
  "12": [
   "Add short slanted strokes on the right. Keep a thin strip bright.",
   "أضف خطوطًا قصيرة مائلة على اليمين واترك شريطًا رفيعًا مضيئًا."
  ],
  "13": [
   "Leave a wide bright strip on the left. Break it at each raised band.",
   "اترك شريط ضوء عريضًا على اليسار. اقطعه عند كل شريط بارز."
  ],
  "14": [
   "Start with a diamond in the middle. Make each one narrower towards the ends.",
   "ابدأ بمعيّن في وسط الشريط. ضيّق المعيّنات تدريجيًّا نحو الطرفين."
  ],
  "15": [
   "Stretch a low shadow to the right. Darken it just under the base.",
   "مدّ ظلًّا مسطّحًا نحو اليمين وغمّقه تحت القاعدة مباشرة."
  ]
 },
 "horse": {
  "1": [
   "Tilt a light line down to the left. Draw a large cheek circle near the top.",
   "أمِل خطًّا خفيفًا إلى أسفل اليسار. ارسم دائرة كبيرة للخدّ قرب أعلاه."
  ],
  "2": [
   "Draw a smaller oval near the bottom for the nose. Join it to the cheek with light lines.",
   "ارسم شكلًا بيضاويًّا أصغر للأنف قرب الأسفل. صِله بدائرة الخدّ بخطوط خفيفة."
  ],
  "3": [
   "Sketch a big arch on the right for the neck. Add an inward curve for the throat.",
   "ارسم بخفّة قوسًا كبيرًا يمينًا للرقبة. أضف منحنى للداخل عند الحلق."
  ],
  "6": [
   "Follow the guides around the neck and face. Round the nose and curve up to the jaw.",
   "اتبع خطوط الرقبة والوجه. دوّر الأنف واصعد بقوس نحو الفكّ."
  ],
  "7": [
   "Draw a tall ear above the cheek. Put a smaller curve inside it.",
   "ارسم أذنًا طويلة فوق الخدّ وأضف داخلها قوسًا أصغر."
  ],
  "8": [
   "Round the cheek. Add a long curve on the neck and a short one by the jaw.",
   "دوّر الخدّ. أضف منحنى طويلًا على الرقبة وآخر قصيرًا عند الفكّ."
  ],
  "9": [
   "Draw an almond eye high on the cheek. Thicken the top lid and leave a glint.",
   "ارسم عينًا لوزيّة أعلى الخدّ. غلّظ الجفن العلويّ واترك لمعة."
  ],
  "10": [
   "Shade the nose. Draw a curled nostril and curve a line between the lips.",
   "ظلّل الأنف. ارسم فتحة أنف ملتفّة وخطًّا مقوّسًا بين الشفتين."
  ],
  "11": [
   "Erase guides. Light is on the left. Shade the neck and jaw on the right.",
   "امسح خطوط المساعدة. الضوء من اليسار. ظلّل يمين الرقبة والفك بدرجة وسطى."
  ],
  "12": [
   "Darken the shadow under the jaw with short slanted lines.",
   "غمّق الظلّ تحت الفكّ بخطوط قصيرة مائلة."
  ],
  "13": [
   "Leave a white streak from brow to nose. Add a glint on the cheek.",
   "اترك شريطًا أبيض من الجبهة إلى الأنف ولمعة على الخدّ."
  ],
  "14": [
   "Sweep hair between the ears. Add thin shadows under its tips on the brow.",
   "ارسم خصلة شعر بين الأذنين. أضف ظلالًا رفيعة لأطرافها على الجبهة."
  ],
  "15": [
   "Curve long lines along the top of the mane. Add shorter ones below.",
   "ارسم خطوطًا طويلة منحنية أعلى العُرف وأضف خطوطًا أقصر أسفلها."
  ],
  "16": [
   "Add tiny strokes of fur on the cheek and nose. Lift the pencil at each tip.",
   "أضف شعيرات قصيرة على الخدّ والأنف. ارفع القلم عند نهاية كلّ شعرة."
  ]
 },
 "reef": {
  "1": [
   "Draw a frame. Add a faint line below halfway and mark its middle.",
   "ارسم إطارًا وخطًّا خفيفًا تحت المنتصف وحدّد وسطه بنقطة."
  ],
  "2": [
   "Draw the far reef on both sides. Dip below the dot in the middle.",
   "ارسم الشعاب البعيدة على الجانبين وانزل تحت النقطة في الوسط."
  ],
  "3": [
   "Start near the dot. Widen a winding sand path towards you.",
   "ابدأ قرب النقطة ووسّع ممرًّا رمليًّا متعرّجًا نحوك."
  ],
  "4": [
   "Draw rocks in front of both sides of the reef. Vary their heights.",
   "ارسم صخورًا بارتفاعات مختلفة أمام الشعاب على الجانبين."
  ],
  "5": [
   "Add three tiny fish on the right. Make the highest one smallest.",
   "أضف ثلاث سمكات صغيرة يمينًا واجعل أعلاها أصغرها."
  ],
  "6": [
   "Draw a bigger fish on the left. Add a fan-shaped tail.",
   "ارسم سمكة أكبر على اليسار وأضف ذيلًا مثل المروحة."
  ],
  "7": [
   "Add two curved stripes, a round eye and a little smile.",
   "أضف شريطين منحنيين وعينًا مستديرة وابتسامة صغيرة."
  ],
  "8": [
   "Draw a fin between the stripes and three bubbles near the mouth.",
   "ارسم زعنفة بين الشريطين وثلاث فقاعات قرب الفم."
  ],
  "9": [
   "On the left, draw coral like a tree with round-tipped branches.",
   "ارسم المرجان يسارًا كشجرة بأغصان مستديرة الأطراف."
  ],
  "10": [
   "Grow three long leaves on the right. Bend their tips apart.",
   "ارسم ثلاث أوراق طويلة على اليمين واثنِ أطرافها في اتجاهات مختلفة."
  ],
  "12": [
   "Shade below the left rocks. Shrink the pebbles up the path.",
   "ظلّل أسفل الصخور اليسرى وصغّر الحصى كلما ابتعد الممرّ."
  ],
  "13": [
   "Erase the guides. Add four ripples at the top and two slanting rays.",
   "امسح خطوط المساعدة وارسم أربع تموّجات في الأعلى وشعاعين مائلين."
  ]
 },
 "window": {
  "1": [
   "Frame the view. Mark the middle and a horizon just above halfway.",
   "ارسم إطارًا وخطّ وسط رأسيًا، ثم خطّ الأفق فوق المنتصف بقليل."
  ],
  "2": [
   "Curve both window sides up to a point on the middle line.",
   "ارسم جانبَي النافذة ثم قوّسهما ليلتقيا عند نقطة على خطّ الوسط."
  ],
  "3": [
   "Trace a wider arch. Add a block where each side starts to bend.",
   "ارسم قوسًا أوسع وضع مستطيلًا صغيرًا عند بداية كلّ انحناءة."
  ],
  "4": [
   "Draw a straight sill. Add a line below it to show its thickness.",
   "ارسم عتبة مستقيمة للنافذة. أضف خطًا تحتها ليظهر سُمكها."
  ],
  "5": [
   "Set the sun high on the right. Draw a level horizon across the window.",
   "ضع الشمس أعلى اليمين. ارسم أفق البحر بخط أفقي مستقيم عبر النافذة."
  ],
  "6": [
   "Line the far shore with small rectangles. Vary their heights.",
   "صفّ مستطيلات صغيرة بارتفاعات مختلفة على خط الأفق للشاطئ البعيد."
  ],
  "7": [
   "Draw a boat below the sun. Lift both ends and tilt the mast.",
   "ارسم قاربًا أسفل الشمس وارفع طرفيه وأمِل الصاري."
  ],
  "8": [
   "Draw a sail on each side of the mast. Curve the edges out.",
   "ارسم شراعًا على جانبي الصاري وقوّس الحوافّ للخارج."
  ],
  "9": [
   "Draw short, flat ripples around the boat. Leave gaps for light.",
   "ارسم خطوطًا أفقية قصيرة حول القارب واترك فراغات للضوء."
  ],
  "10": [
   "Sketch an upright oval on the left sill. Add a head circle above.",
   "ارسم بيضاويًا رأسيًا خفيفًا يسار العتبة ودائرة للرأس فوقه."
  ],
  "11": [
   "Widen the cat’s body at the hips. Narrow it at the neck.",
   "وسّع جسم القطّة عند الوركين وضيّقه عند الرقبة."
  ],
  "12": [
   "Trace the head. Add pointed ears and whiskers on both cheeks.",
   "حدّد الرأس وأضف أذنين مدبّبتين وشوارب على الجانبين."
  ],
  "13": [
   "Curl the tail over the sill and back. Hide the lines inside it.",
   "لفّ الذيل فوق العتبة ثم عُد، وأخفِ الخطوط داخل الذيل."
  ],
  "14": [
   "Draw a pot on the right sill. Fan the leaves out above it.",
   "ارسم أصيصًا يمين العتبة وافرد الأوراق فوقه مثل المروحة."
  ],
  "15": [
   "Erase the guides. Shade the cat on the left and the pot on the right.",
   "امسح خطوط المساعدة وظلّل يسار القطّة ويمين الأصيص."
  ]
 },
 "lighthouse": {
  "1": [
   "Frame a low horizon. Draw a line down the right third.",
   "ارسم إطارًا وأفقًا تحت الوسط بقليل وخطًّا رأسيًا على بُعد ثلث من اليمين."
  ],
  "2": [
   "Draw the sun on the left. Add one cloud across it and one above.",
   "ارسم الشمس يسارًا وسحابة تغطّي طرفها وأخرى فوقها."
  ],
  "4": [
   "Extend a rocky point from the left just below the horizon.",
   "مدّ طرفًا صخريًا من اليسار إلى ما تحت الأفق بقليل."
  ],
  "5": [
   "Draw a jagged cliff on the right. Its base sits much lower.",
   "ارسم جرفًا متكسّر الحوافّ يمينًا واجعل أسفله أخفض بكثير."
  ],
  "6": [
   "Wind a strip of grass over the cliff. Keep a flat spot for the tower.",
   "ارسم شريط عشب متعرّجًا فوق الجرف. اترك مكانًا مستويًا للمنارة."
  ],
  "7": [
   "Centre the tower on the upright line. Widen the bottom.",
   "وسّط المنارة على الخط الرأسي. وسّع قاعدتها أكثر من قمّتها."
  ],
  "8": [
   "Draw two bands across the tower. Follow the sloping sides.",
   "ارسم شريطين بعرض المنارة يتبعان ميل جانبيها."
  ],
  "9": [
   "Draw a wide ledge. Add a lamp behind three panes of glass.",
   "ارسم حافّة عريضة وفوقها مصباحًا خلف ثلاثة ألواح زجاجية."
  ],
  "10": [
   "Add a pointed roof on top, a round window and an arched door below.",
   "أضف سقفًا مدبّبًا فوق المصباح ونافذة مستديرة وبابًا مقوّسًا بالأسفل."
  ],
  "11": [
   "Curve a path from the door. Widen it slowly as it comes towards you.",
   "ارسم طريقًا منحنيًا من الباب. وسّعه تدريجيًا كلما اقترب منك."
  ],
  "12": [
   "Add a tiny boat with two triangle sails on the left.",
   "ارسم قاربًا صغيرًا بشراعين مثلّثين يسار الخليج."
  ],
  "14": [
   "Curve two banks along the bottom. Add flowers at both ends.",
   "ارسم منحنيين أسفل المشهد وأضف أزهارًا عند الطرفين."
  ],
  "15": [
   "Erase guides. Shade the tower’s right side. Slant cracks across the rocks.",
   "امسح خطوط المساعدة. ظلّل يمين المنارة وارسم شقوقًا مائلة في الصخور."
  ]
 },
 "cabin": {
  "2": [
   "Draw the sun on the left. Drop a faint line to the bottom.",
   "ارسم الشمس يسارًا ومدّ تحتها خطًّا رأسيًّا خفيفًا لأسفل الإطار."
  ],
  "3": [
   "Draw three peaks. Put the tallest in the middle and the sun in the gap.",
   "ارسم ثلاث قمم وارفع الوسطى بينها واترك الشمس بين قمّتين."
  ],
  "7": [
   "Build three fir trees. Stack three wider triangles down each trunk.",
   "ارسم ثلاث شجرات صنوبر من ثلاث طبقات مثلّثة تتّسع نزولًا."
  ],
  "8": [
   "Add two trees on the left. Lower their bases towards the water.",
   "أضف شجرتين على اليسار واخفض قاعدتيهما نحو الماء."
  ],
  "9": [
   "Draw the cabin front. Extend both sides and centre into the lake.",
   "ارسم واجهة الكوخ بقمّة مثلّثة ومدّ خطَّي الجانبين والوسط بخفّة إلى الماء."
  ],
  "10": [
   "Extend the side wall to the right. Make the far end shorter.",
   "مدّ الجدار الجانبي يمينًا واجعل حافّته البعيدة أقصر."
  ],
  "13": [
   "Add a door, two front windows and a tilted side window.",
   "ارسم بابًا ونافذتين في الأمام ونافذة مائلة على الجانب."
  ],
  "14": [
   "Flip the cabin below, with shorter walls. Add upside-down trees.",
   "اعكس الكوخ في الماء بجدران أقصر وأضف قمم أشجار مقلوبة."
  ],
  "16": [
   "Draw patches of light under the sun. Leave water between them.",
   "ارسم بقعًا مضيئة تحت الشمس واترك فراغات بينها."
  ]
 },
 "train": {
  "1": [
   "Draw a frame and horizon. Mark a dot near the right end.",
   "ارسم إطارًا وخطّ أفق وضع نقطة قرب طرفه الأيمن."
  ],
  "2": [
   "Draw light lines from the dot to the left edge and the bottom.",
   "مدّ خطَّين خفيفين من النقطة إلى الحافّة اليسرى والسفلى."
  ],
  "3": [
   "Draw planks across the lines. Leave wider gaps near you.",
   "ارسم ألواحًا عبر الخطّين ووسّع الفراغات القريبة منك."
  ],
  "4": [
   "Thicken both rails. Narrow them towards the dot.",
   "زِد سُمك القضيبين وضيّقهما نحو النقطة."
  ],
  "5": [
   "Draw two low hills and the edge of the grass beside the track.",
   "ارسم تلّين منخفضين وحافّة العشب بجوار السكّة."
  ],
  "6": [
   "Draw two carriages by the dot. Make the far one tiny.",
   "ارسم عربتين قرب النقطة وصغّر البعيدة كثيرًا."
  ],
  "7": [
   "Sketch three spoked wheels lightly. Shrink them to the right.",
   "ارسم بخفّة ثلاث عجلات بأسلاك وصغّرها بالتدريج نحو اليمين."
  ],
  "8": [
   "Cover the wheel tops with a platform. Link the centres with a rod.",
   "غطّ أعلى العجلات بمنصّة مائلة وصِل مراكزها بقضيب."
  ],
  "9": [
   "Stand a tall cab on the platform. Curve the roof down to the right.",
   "ارسم مقصورة طويلة على المنصّة وقوّس السقف نزولًا نحو اليمين."
  ],
  "11": [
   "Draw a large oval in front. Curve the boiler back to the cab.",
   "ارسم بيضاويًا كبيرًا في الأمام وصِل المرجل بالمقصورة بأقواس."
  ],
  "13": [
   "Draw four rings, each smaller. Add a round lamp above.",
   "ارسم أربع حلقات تصغر تدريجيًا وأضف مصباحًا مستديرًا فوقها."
  ],
  "14": [
   "Add a wide bumper. Spread the bars below it like a fan.",
   "ارسم حاجزًا عريضًا وافرد القضبان تحته مثل المروحة."
  ],
  "15": [
   "Erase the guides. Curl steam back from the chimney over the train.",
   "امسح خطوط المساعدة ومدّ بخارًا متعرّجًا من المدخنة فوق القطار."
  ],
  "17": [
   "Add flowers on the right. Make those farther away smaller.",
   "أضف أزهارًا يمينًا وصغّر الأزهار البعيدة."
  ]
 },
 "souk": {
  "1": [
   "Frame the lane. Mark a dot on a horizon just below the middle.",
   "ارسم إطار الزقاق وخطّ أفق تحت المنتصف بقليل وضع نقطة وسطه."
  ],
  "3": [
   "Draw a tower just left of the dot. Show a narrow side wall.",
   "ارسم برجًا فوق النقطة يسارًا قليلًا وأظهر جداره الجانبي الضيّق."
  ],
  "7": [
   "Add two shutters high on each wall. Shrink the far pair.",
   "ارسم مصراعين أعلى كلّ جدار وصغّر المصراعين البعيدين."
  ],
  "8": [
   "Draw shop openings below. Make them smaller towards the gate.",
   "ارسم مداخل المتاجر تحتها وصغّرها باتجاه البوّابة."
  ],
  "9": [
   "Stripe the left awning. End each stripe with a little curve.",
   "ارسم مظلّة مخطّطة يسارًا وأنهِ كلّ شريط بقوس صغير."
  ],
  "10": [
   "Copy the awning on the right. Match the bottom edges.",
   "كرّر المظلّة يمينًا وحاذِ الحافّتين السفليّتين."
  ],
  "11": [
   "Curve a cord across the lane. Hang a big lantern in the middle.",
   "ارسم حبلًا مقوّسًا بين السطحين وعلّق فانوسًا كبيرًا وسطه."
  ],
  "13": [
   "Hang three rugs on the left. Draw a diamond on each.",
   "علّق ثلاث سجّادات يسارًا وزيّن كلّ واحدة بمعيّن."
  ],
  "15": [
   "Aim the paving lines at the dot. Narrow the far rows. Erase the guides.",
   "وجّه خطوط البلاط نحو النقطة وضيّق الصفوف البعيدة ثم امسح خطوط المساعدة."
  ],
  "16": [
   "Slant the stall shadows across the paving stones.",
   "مدّ ظلال الدكاكين بميل فوق البلاط."
  ],
  "17": [
   "Group three jars by the rugs. Let two hide part of the back jar.",
   "ارسم ثلاث جرار قرب السجّاد ودع جرّتين تحجبان جزءًا من الخلفية."
  ]
 },
 "skyline": {
  "1": [
   "Draw a frame with round corners. Leave the lower quarter for water.",
   "ارسم إطارًا بزوايا مستديرة واترك الربع السفلي للماء."
  ],
  "2": [
   "Draw the sun on the left. Mark the towers’ centre, tips and base.",
   "ارسم الشمس يسارًا وحدّد خطّ الوسط للبرجين وقمّتيهما والقاعدة."
  ],
  "3": [
   "Step the roofs up and down on both sides. Keep the middle low.",
   "ارسم أسطحًا متدرّجة على الجانبين واترك الوسط منخفضًا."
  ],
  "4": [
   "Start at the left tip. Curve the outside edge and draw the inside straight.",
   "ابدأ من القمّة اليسرى وقوّس الحافّة الخارجية وارسم الداخلية مستقيمة."
  ],
  "5": [
   "Mirror the tower on the right. Match the tips and keep the gap even.",
   "اعكس البرج على اليمين وحاذِ القمّتين وثبّت عرض الفراغ بينهما."
  ],
  "6": [
   "Copy each curved edge inside the tower. Leave a bright strip.",
   "كرّر الحافّة المقوّسة داخل كلّ برج واترك شريطًا فاتحًا."
  ],
  "7": [
   "Draw three short bridges with equal gaps between them.",
   "ارسم ثلاثة جسور متساوية التباعد بين البرجين."
  ],
  "8": [
   "Add a fan with three blades to the middle of each bridge.",
   "ارسم مروحة بثلاث شفرات في وسط كلّ جسر."
  ],
  "9": [
   "Draw level bands across the glass. Match heights on both towers.",
   "ارسم أشرطة أفقية عبر الزجاج. طابق ارتفاعاتها على البرجين."
  ],
  "10": [
   "Keep each curved rim bright. Shade the inner faces with upright lines.",
   "اترك الحواف المقوّسة مضيئة. ظلّل الجوانب الداخلية بخطوط رأسية."
  ],
  "11": [
   "Draw buildings in front. Let them hide the tower bases.",
   "ارسم مباني في المقدّمة تخفي أسفل البرجين."
  ],
  "12": [
   "Draw short, dark lines in the water under each tower.",
   "ارسم خطوطًا قصيرة داكنة في الماء تحت كلّ برج."
  ],
  "13": [
   "Draw a little boat below the sun. Thicken its lower edge.",
   "ارسم قاربًا صغيرًا تحت الشمس وزِد سُمك حافّته السفلى."
  ],
  "14": [
   "Raise a mast past the shore. Add a big left sail and a smaller right one.",
   "مدّ الصاري فوق خطّ الشاطئ وأضف شراعًا يسارًا وآخر أصغر يمينًا."
  ],
  "15": [
   "Shade the sail near the bottom. Add dark ripples under the boat.",
   "ظلّل أسفل الشراع وأضف تموّجات داكنة تحت القارب."
  ],
  "16": [
   "Erase the guides. Draw wider ripples nearby. Leave gaps for sunlight.",
   "امسح الخطوط الخفيفة ووسّع التموّجات القريبة واترك فجوات للضوء."
  ],
  "17": [
   "Draw three birds using two small curves for each.",
   "ارسم ثلاثة طيور بقوسين صغيرين لكلّ طائر."
  ]
 },
 "room": {
  "1": [
   "Draw a frame and a smaller rectangle for the back wall.",
   "ارسم إطارًا ومستطيلًا أصغر داخله للجدار الخلفي."
  ],
  "2": [
   "Mark the wall centre. Draw a faint X through all four corners.",
   "حدّد وسط الجدار وارسم علامة X خفيفة تمرّ بزواياه الأربع."
  ],
  "4": [
   "Aim the floorboards at the dot. Stop at the wall and add seams.",
   "وجّه ألواح الأرضية نحو النقطة وتوقّف عند الجدار. أضف الفواصل."
  ],
  "5": [
   "Draw two nested rectangles for a window on the left.",
   "ارسم مستطيلين أحدهما داخل الآخر للنافذة يسار الجدار الخلفي."
  ],
  "6": [
   "Add the sun and hills. Split the window upright and add a sill.",
   "ارسم الشمس والتلال. اقسم النافذة رأسيًا وأضف عتبة."
  ],
  "7": [
   "Widen the rug towards you. Hide the floor lines inside it.",
   "وسّع السجّادة باتجاهك وأخفِ خطوط الأرضية داخلها."
  ],
  "8": [
   "Add three diamonds at the front. Draw an oval shadow near the back.",
   "أضف ثلاثة معيّنات في مقدّمة السجّادة وظلًّا بيضاويًا في الخلف."
  ],
  "9": [
   "Stand two chair feet on the shadow. Round the back above them.",
   "ارسم قدمَي الكرسي على الظلّ وفوقهما مسندًا مستدير الزوايا."
  ],
  "10": [
   "Draw a thick seat. Round both armrests like little loaves.",
   "ارسم مقعدًا سميكًا ومسندين جانبيين كرغيفين صغيرين."
  ],
  "11": [
   "Tuck a cushion on the left. Add a diamond and two buttons.",
   "ضع وسادة على اليسار وزيّنها بمعيّن. أضف زرّين للمسند."
  ],
  "12": [
   "Draw a bookcase on the right. Aim its side edges at the dot.",
   "ارسم خزانة كتب يمينًا ووجّه حوافّ جانبها نحو النقطة."
  ],
  "13": [
   "Fill both shelves. Lean the last book in each row.",
   "املأ الرفّين بالكتب وأمِل آخر كتاب في كلّ صفّ."
  ],
  "15": [
   "Erase the guides. Add a lamp on the left and shade the right wall.",
   "امسح خطوط المساعدة. ضع مصباحًا يسارًا وظلّل الجدار الأيمن."
  ]
 },
 "street": {
  "1": [
   "Draw a frame. Put a dot midway along a horizon just below centre.",
   "ارسم إطارًا وخطّ أفق أسفل المنتصف قليلًا. ضع نقطة وسط الخطّ."
  ],
  "2": [
   "Draw four light lines from the dot. Two go up and two go down.",
   "مدّ أربعة خطوط خفيفة من النقطة، اثنين لأعلى واثنين لأسفل."
  ],
  "3": [
   "Draw a small house on each side of the dot. Leave a gap for the sea.",
   "ارسم بيتًا صغيرًا على كل جانب من النقطة واترك فراغًا للبحر."
  ],
  "4": [
   "Add a wider house on each side. Follow the same guide lines.",
   "أضف بيتًا أعرض على كل جانب واتبع خطوط المساعدة نفسها."
  ],
  "6": [
   "Join the far houses at the base. Draw a narrow path on each side.",
   "صِل قاعدتَي البيتَين البعيدين وارسم رصيفًا ضيّقًا على كل جانب."
  ],
  "7": [
   "Arch a tall door on each side. Tilt each base to follow the pavement.",
   "ارسم بابًا طويلًا مقوّسًا على كل جانب. أمِل أسفله مع الرصيف."
  ],
  "8": [
   "Arch a window above each door. Aim the bottom edges at the dot.",
   "ارسم نافذة مقوّسة فوق كلّ باب ووجّه حافّتها السفلى نحو النقطة."
  ],
  "9": [
   "Add smaller doors and windows as the houses get farther away.",
   "صغّر الأبواب والنوافذ كلّما ابتعدت البيوت."
  ],
  "10": [
   "Hang a curved string across the lane. Space little triangle flags along it.",
   "علّق خيطًا مقوّسًا عبر الزقاق. وزّع عليه أعلامًا مثلّثة صغيرة."
  ],
  "13": [
   "Aim two lines at the dot. Add cross lines closer together far away.",
   "وجّه خطّين نحو النقطة ثم ارسم خطوطًا عرضية تتقارب كلما ابتعدت."
  ],
  "14": [
   "Erase the guides. Shade a slanting strip from the right wall.",
   "امسح خطوط المساعدة وظلّل شريطًا مائلًا من الجدار الأيمن."
  ],
  "15": [
   "Draw a big pot on the left and a smaller one farther right.",
   "ارسم أصيصًا كبيرًا يسارًا وآخر أصغر وأبعد يمينًا."
  ]
 },
 "tower": {
  "1": [
   "Frame a low horizon. Dot both ends. Draw an upright line between.",
   "ارسم إطارًا وأفقًا منخفضًا بنقطة عند كلّ طرف وخطًّا رأسيًا بينهما."
  ],
  "3": [
   "Draw the left wall between the guides. Keep its outer edge upright.",
   "ارسم الجدار الأيسر بين الخطّين واجعل حافّته الخارجية رأسية."
  ],
  "5": [
   "Draw one band at the roof and one halfway down. Aim at the dots.",
   "ارسم شريطًا أعلى البرج وآخر في وسطه ووجّه الطرفين نحو النقطتين."
  ],
  "6": [
   "Draw two tall openings on the left. Put an X in each.",
   "ارسم فتحتين طويلتين على اليسار وخطّين متقاطعين داخل كلّ منهما."
  ],
  "7": [
   "Repeat two narrower openings with crosses on the right.",
   "كرّر الفتحتين بخطوطهما المتقاطعة يمينًا واجعلهما أضيق."
  ],
  "8": [
   "Draw a base strip and an arch on each side. Split each arch in two.",
   "أضف شريطًا عند القاعدة وقوسًا على كلّ جانب. اقسم كلّ قوس نصفين."
  ],
  "9": [
   "Draw five small diamonds on the left and four on the right.",
   "ارسم خمسة معيّنات صغيرة على اليسار وأربعة على اليمين."
  ],
  "10": [
   "Add four short beams on the left band and three on the right.",
   "أضف أربع عوارض قصيرة على الشريط الأيسر وثلاثًا على الأيمن."
  ],
  "11": [
   "Mark the far edge of the sand with two lines below the horizon.",
   "حدّد حافّة الرمل البعيدة بخطّين تحت الأفق."
  ],
  "12": [
   "Fan leaves from a tall palm on the left and a short one on the right.",
   "ارسم نخلة طويلة يسارًا وأخرى قصيرة يمينًا وافرد السعف."
  ],
  "13": [
   "Add the sun on the left, a cloud on the right and three birds.",
   "ضع الشمس يسارًا وسحابة يمينًا وأضف ثلاثة طيور."
  ],
  "14": [
   "Erase the guides. Shade the right wall and stretch its shadow right.",
   "امسح خطوط المساعدة وظلّل الجدار الأيمن ومدّ ظلّه يمينًا."
  ]
 },
 "bab": {
  "1": [
   "Sketch a wide rectangle. Mark the middle third and draw a line down its centre.",
   "ارسم مستطيلًا عريضًا بخفّة. حدّد الثلث الأوسط وارسم خطًّا رأسيًّا في منتصفه."
  ],
  "3": [
   "Draw the two low sides first. Step the roof up towards the middle.",
   "ارسم الجانبين المنخفضين أوّلًا. ارفع السطح على درجات نحو المنتصف."
  ],
  "4": [
   "Stand two thin pillars on each side. Add a small cap on top of each.",
   "ارسم عمودين رفيعين على كلّ جانب وضع فوق كلّ عمود تاجًا صغيرًا."
  ],
  "5": [
   "Mark the peak of the arch in the middle. Draw four small curves down each side.",
   "حدّد قمّة العقد في الوسط. انزل بأربعة أقواس صغيرة على كلّ جانب."
  ],
  "6": [
   "Repeat the arch inside. Shade the wider gap on the left.",
   "كرّر القوس من الداخل وظلّل الفراغ الأوسع على اليسار."
  ],
  "7": [
   "Add a small arch at the back. Join its sides to the front arch with slanted lines.",
   "ارسم قوسًا صغيرًا في الخلف. صِل جانبيه بالقوس الأماميّ بخطوط مائلة."
  ],
  "8": [
   "Draw four windows above the arch. Curve the tops to a point.",
   "ارسم أربع نوافذ فوق العقد. قوّس أعلى كلّ نافذة حتى يلتقي الجانبان في قمّة."
  ],
  "9": [
   "Add a narrow balcony. Space its bars evenly and darken the bottom.",
   "أضف شرفة ضيّقة. باعد بين قضبانها بالتساوي وغمّق أسفلها."
  ],
  "10": [
   "Draw three tall windows on each side. Line up the bottoms of each pair.",
   "ارسم ثلاث نوافذ طويلة على كلّ جانب. حاذِ أسفل كلّ نافذتين متجاورتين."
  ],
  "11": [
   "Put a pointed door under each window. Shade the openings.",
   "ارسم بابًا مقوّسًا مدبّبًا تحت كلّ نافذة وظلّل الفتحات."
  ],
  "12": [
   "Erase the guides. Shade under the ledges and on the right of each pillar.",
   "امسح خطوط المساعدة. ظلّل تحت الحوافّ وعلى يمين كلّ عمود."
  ],
  "13": [
   "Centre the clock and flagpole. Draw five white points on Bahrain’s flag.",
   "ارسم الساعة وسارية العلم في الوسط. أضف خمسة رؤوس بيضاء إلى علم البحرين."
  ],
  "16": [
   "Draw a wide oval pool in front. Cast its shadow to the right.",
   "ارسم حوضًا بيضاويًّا عريضًا في المقدّمة ومدّ ظلّه إلى اليمين."
  ],
  "17": [
   "Put a smaller bowl on a short stand. Shade the underside with curves.",
   "ارسم حوضًا أصغر فوق قاعدة قصيرة. ظلّل أسفله بخطوط منحنية."
  ],
  "18": [
   "Curve the water jets into the pool. Draw short ripples where they land.",
   "قوّس دفقتَي الماء نحو الحوض وارسم تموّجات قصيرة حيث تلامسان الماء."
  ]
 },
 "fateh": {
  "1": [
   "Draw a frame. Cross two guides three quarters down. Dot the crossing.",
   "ارسم إطارًا. ارسم خطًا رأسيًا في وسطه وآخر أفقيًا عند ثلاثة أرباع الارتفاع. ضع نقطة عند التقاطع."
  ],
  "2": [
   "Link five points along the bottom to the dot. Mark the stairs with a short line.",
   "صِل خمس نقاط أسفل الإطار بنقطة التقاطع وحدّد مكان الدرج بخطّ قصير."
  ],
  "3": [
   "Trace the tile edges up to that line. Narrow the rows farther away.",
   "تتبّع حوافّ البلاط حتى ذلك الخطّ وضيّق الصفوف البعيدة."
  ],
  "4": [
   "Mark the two minarets and their heights. Box in the dome between them.",
   "حدّد مكان المئذنتين وارتفاعهما. ارسم مستطيلاً للقبّة بينهما."
  ],
  "5": [
   "Start both minarets wide. Narrow them halfway up. Add upright lines.",
   "ابدأ المئذنتين عريضتين وضيّقهما عند المنتصف. أضف خطوطًا رأسية."
  ],
  "6": [
   "Draw two tall, thin windows per minaret. Put a ledge below each.",
   "ارسم نافذتين طويلتين ضيّقتين في كلّ مئذنة ورفًّا تحت كلّ نافذة."
  ],
  "7": [
   "Add one wide balcony per minaret. Curve its edges gently.",
   "أضف شرفة عريضة لكل مئذنة وقوّس حوافّها قليلًا."
  ],
  "8": [
   "Draw low arches above each balcony. Extend the roof past both sides.",
   "ارسم صفًا دائريًا من الأقواس القصيرة فوق كل شرفة. مدّ السقف خارج الجانبين."
  ],
  "9": [
   "Narrow each top. Centre a small round dome, two beads and a ring.",
   "ضيّق كل قمّة. وسّط فوقها قبّة صغيرة مستديرة وكرتين وحلقة."
  ],
  "10": [
   "Fit the dome in its box. Curve the ribs more near the sides.",
   "ارسم القبّة داخل المستطيل وزِد انحناء أضلاعها عند الجانبين."
  ],
  "11": [
   "Step the walls down from the dome. Add small windows in pairs.",
   "اخفض الجدران تدريجيًّا من القبّة وأضف نوافذ صغيرة في أزواج."
  ],
  "12": [
   "Draw a low wall in front of both towers, with a small dome at each end.",
   "ارسم جدارًا منخفضًا أمام المئذنتين وقبّة صغيرة عند كل طرف."
  ],
  "13": [
   "Leave a gap in the middle. Draw six tall arches on each side.",
   "اترك فراغًا في الوسط وارسم ستة أقواس طويلة على كل جانب."
  ],
  "14": [
   "Draw a tall entrance rectangle. Let its dome cover the big dome’s base.",
   "ارسم مستطيلًا عاليًا للمدخل. اجعل قبّته الصغيرة تحجب أسفل القبّة الكبيرة."
  ],
  "15": [
   "Draw a pointed arch in the entrance. Draw a smaller one inside.",
   "ارسم قوسًا مدبّبًا في المدخل وآخر أصغر داخله."
  ],
  "16": [
   "Draw double doors and a lamp above. Add squares on both sides.",
   "ارسم بابًا بضلفتين وفانوسًا فوقه ومربّعات على الجانبين."
  ],
  "17": [
   "Draw diamonds in one window. Repeat in the rest. Add dome points.",
   "ارسم معيّنات في نافذة وكرّرها في الباقي. أضف رؤوسًا على القبّة."
  ],
  "18": [
   "Widen three steps towards you. Follow the slope of the tile lines.",
   "وسّع الدرجات الثلاث نحوك وأمِل فواصلها مثل خطوط البلاط."
  ],
  "19": [
   "Erase the guides. Add a lamp on each side and bushes in the corners.",
   "امسح خطوط المساعدة. أضف مصباحًا في كلّ جانب وشجيرات في الركنين."
  ],
  "20": [
   "Shade the right of the dome. Cast shadows to the right.",
   "ظلّل يمين القبّة ومدّ ظلال المصباحين والمدخل إلى اليمين."
  ]
 },
 "fort": {
  "1": [
   "Frame the view. Draw a low horizon and put a dot just right of centre.",
   "ارسم إطارًا وخطّ أفق تحت الوسط بقليل وضع نقطة يمين وسطه قليلًا."
  ],
  "2": [
   "Draw two lines down from the dot. Add a wider pair for the rails.",
   "ارسم خطّين من النقطة نحو الأسفل وخطّين أوسع للسياجين."
  ],
  "3": [
   "Mark a tall left tower and a shorter right tower with lines and flat ovals.",
   "ارسم خطًّا طويلًا يسارًا وأقصر يمينًا وبيضاويًا مسطّحًا أعلى كلّ منهما."
  ],
  "4": [
   "Draw the wall across the frame. Step up above the gate dot.",
   "ارسم سورًا بعرض الإطار وارفعه على درجات فوق نقطة البوّابة."
  ],
  "5": [
   "Widen the gate walls at the base. Add a thin sloping face on the left.",
   "وسّع جدارَي البوّابة عند القاعدة. أظهر السُمك بوجه مائل ضيّق يسارًا."
  ],
  "6": [
   "Draw a round arch over the dot. Repeat inside and mark the stones.",
   "ارسم قوسًا فوق النقطة وكرّره في الداخل ثم حدّد حجارة القوس."
  ],
  "7": [
   "Shift a tiny arch left inside the gate. Shade the tunnel around it.",
   "ارسم قوسًا صغيرًا داخل البوّابة نحو اليسار وظلّل الممرّ حوله."
  ],
  "8": [
   "Widen both tower bases. Curve the left base down more.",
   "وسّع قاعدتي البرجين وزِد انحناء القاعدة اليسرى إلى أسفل."
  ],
  "9": [
   "Curve each top edge upwards. Repeat below for thickness.",
   "قوّس حافّة كل برج لأعلى وكرّر القوس تحتها لإظهار السمك."
  ],
  "10": [
   "Draw slim dark slots around the rims. Narrow them near the sides.",
   "ارسم فتحات داكنة رفيعة حول الحواف. ضيّقها عند الجانبين."
  ],
  "11": [
   "Shade the left third of each tower. Darken under each ledge.",
   "ظلّل الثلث الأيسر لكلّ برج وغمّق أسفل الحافّة."
  ],
  "12": [
   "Add stone joints. Curve them up near the top and down at the base.",
   "أضف فواصل الحجر وقوّسها لأعلى قرب القمّة ولأسفل قرب القاعدة."
  ],
  "13": [
   "Fly a flag on the left tower. Zigzag five white points on it.",
   "ارسم علمًا يرفرف فوق البرج الأيسر وحدّد خمسة رؤوس بيضاء فيه."
  ],
  "14": [
   "Follow the guides out from the gate. Widen the bridge and extend the rails.",
   "اتبع الخطوط من البوّابة ووسّع الجسر ومدّ خطّي السياج."
  ],
  "15": [
   "Draw boards across the bridge. Narrow the gaps as you near the gate.",
   "ارسم ألواحًا بعرض الجسر. قلّل المسافات بينها كلما اقتربت من البوّابة."
  ],
  "16": [
   "Raise posts just above the rail lines. Make near ones taller and wider.",
   "ارسم أعمدة رأسية تتجاوز خطّي السياج قليلًا. اجعل القريبة أطول وأعرض."
  ],
  "17": [
   "Join the posts towards the dot. Cross an X in each gap.",
   "صِل الأعمدة نحو النقطة وارسم خطَّين متقاطعين في كلّ فراغ."
  ],
  "18": [
   "Erase the guides. Stretch the right rail’s shadow left across the boards.",
   "امسح خطوط المساعدة ومدّ ظلّ السياج الأيمن يسارًا على الألواح."
  ],
  "19": [
   "Group rocks below both towers. Leave the tops bright.",
   "ارسم صخورًا تحت البرجين واترك أعلاها فاتحًا."
  ],
  "20": [
   "Draw the sun on the right, two clouds and three distant birds.",
   "ارسم الشمس يمينًا وأضف سحابتين وثلاثة طيور بعيدة."
  ]
 }
};
