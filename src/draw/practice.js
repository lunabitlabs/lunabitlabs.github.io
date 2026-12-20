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
 "curious": {
  "1": [
   "Tilt a faint oval up. Tilt the eye line the same way.",
   "أمِل شكلاً بيضاويًا خفيفًا لأعلى، وأمِل خط العينين مثله."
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
   "Set the eyes a bit right on the line. Make the far one smaller.",
   "ضع العينين يمينًا قليلًا على الخط وصغّر العين البعيدة."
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
   "Reach up to the butterfly. Draw three bumps for toes.",
   "ارفع الكفّ نحو الفراشة وارسم ثلاث حدبات للأصابع."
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
   "Draw a big loop and a little loop on each side of the butterfly.",
   "ارسم حلقة كبيرة وأخرى صغيرة على جانبي الفراشة."
  ],
  "12": [
   "Erase the guides. Add short fur under the chin and on the tail.",
   "امسح الخطوط الخفيفة وأضف شعرًا قصيرًا تحت الذقن وعلى الذيل."
  ]
 },
 "penguin": {
  "7": [
   "Hang a curved blade from two short lines under each foot.",
   "ارسم تحت كل قدم خطّين قصيرين يصلهما نصل مقوّس."
  ]
 },
 "lion": {
  "3": [
   "Draw two round ears. Add a curve inside each.",
   "ارسم أذنين مستديرتين وقوسًا داخل كل أذن."
  ],
  "6": [
   "Join two round cheeks with a dark triangle nose.",
   "صِل الخدّين المستديرين بأنف مثلّث داكن."
  ],
  "7": [
   "Add three dots per cheek and tufts around the mane.",
   "أضف ثلاث نقاط لكل خدّ وخصلات حول لبدة الأسد."
  ]
 },
 "elephant": {
  "1": [
   "Round the head, then curl the trunk up on the right.",
   "دوّر الرأس ثم ارفع الخرطوم بقوس على اليمين."
  ],
  "3": [
   "Curve from back to leg. Add a belly and a leg under the chin.",
   "انحنِ من الظهر إلى الساق ثم ارسم البطن وساقًا تحت الذقن."
  ],
  "4": [
   "Draw two shorter legs behind the belly.",
   "ارسم ساقين أقصر خلف البطن."
  ],
  "9": [
   "Draw three drops above the trunk. Point their tips at it.",
   "ارسم ثلاث قطرات فوق الخرطوم ووجّه أطرافها نحوه."
  ]
 },
 "dinosaur": {
  "1": [
   "Round the head. Stretch the snout right and leave a gap below.",
   "دوّر الرأس ومدّ الأنف يمينًا واترك فتحة تحته."
  ],
  "2": [
   "Draw the long neck, then curve left over the back to the tail.",
   "ارسم رقبة طويلة وانحنِ يسارًا فوق الظهر حتى الذيل."
  ],
  "3": [
   "Draw two big feet and a curved belly from tail to neck.",
   "ارسم من الذيل قدمين كبيرتين وبطنًا مقوّسًا يصل إلى الرقبة."
  ],
  "5": [
   "Add three soft triangles pointing out from the neck.",
   "أضف ثلاثة مثلثات مستديرة الأطراف تبرز من الرقبة."
  ]
 },
 "giraffe": {
  "1": [
   "Sketch a light oval. Tilt the eye line up to the right.",
   "ارسم شكلاً بيضاويًا خفيفًا وأمِل خط العينين لأعلى يمينًا."
  ],
  "6": [
   "Add shiny eyes, two nostrils and a lopsided smile.",
   "أضف عينين لامعتين وفتحتي أنف وابتسامة مائلة."
  ],
  "9": [
   "Erase the guide. Draw a twig with two leaves in the mouth.",
   "امسح الخط الخفيف وارسم غصنًا بورقتين من طرف الفم."
  ]
 },
 "icecream": {
  "4": [
   "Draw a scoop with a wavy bottom on the cone.",
   "ارسم فوق البسكويت كرة آيس كريم بحافّة سفلية متموّجة."
  ],
  "7": [
   "Scatter short lines in all directions on both scoops.",
   "انثر خطوطًا قصيرة في كل الاتجاهات على الكرتين."
  ]
 },
 "butterfly": {
  "4": [
   "Draw two smaller wings below. Leave the body tip showing.",
   "ارسم جناحين أصغر في الأسفل واترك طرف الجسم ظاهرًا."
  ]
 },
 "crab": {
  "6": [
   "Draw two short lines on top, each with a circle.",
   "ارسم خطّين قصيرين فوق الصدفة ودائرة فوق كل خطّ."
  ]
 },
 "ladybug": {
  "2": [
   "Split the wings with a slanted line from top to bottom.",
   "افصل الجناحين بخطّ مائل من الأعلى إلى الأسفل."
  ],
  "6": [
   "Draw three spots on the left wing. Make the middle one biggest.",
   "ارسم ثلاث بقع على الجناح الأيسر وكبّر البقعة الوسطى."
  ]
 },
 "turtle": {
  "2": [
   "Join the ends with a low curve. Copy it just below.",
   "صِل الطرفين بقوس خفيف وكرّره تحته مباشرة."
  ],
  "3": [
   "Curve up for the head, then back under the shell for the belly.",
   "ارفع الرأس بقوس ثم ارجع تحت الصدفة لرسم البطن."
  ],
  "8": [
   "Add a shiny eye, a smile and a dot for the nose.",
   "أضف عينًا لامعة وابتسامة ونقطة للأنف."
  ]
 },
 "rocket": {
  "1": [
   "Draw a drop with a flat base. Point it up and right.",
   "ارسم قطرة بقاعدة مسطّحة ورأس يتّجه إلى أعلى اليمين."
  ],
  "6": [
   "Draw two wavy lines from the tube to a point for the flame.",
   "ارسم اللهب بخطّين متموّجين يلتقيان عند طرف مدبّب."
  ]
 },
 "balloon": {
  "1": [
   "Draw an upside-down pear. Flatten the base and leave room below.",
   "ارسم كمثرى مقلوبة بقاعدة مسطّحة واترك مكانًا للسلّة تحتها."
  ],
  "2": [
   "Bend two long lines out from the top to the bottom corners.",
   "ارسم قوسين من الأعلى إلى ركنَي القاعدة."
  ],
  "3": [
   "Add two curves near the middle. Match their widest points.",
   "أضف قوسين وسط المنطاد وحاذِ أعرض جزء منهما."
  ],
  "6": [
   "Thicken the rim. Cross slanted lines to make diamonds.",
   "ارسم حافّة سميكة وخطوطًا مائلة تتقاطع لتصنع معيّنات."
  ],
  "7": [
   "Draw a bear peeking out with a round head and two ears.",
   "ارسم دبًّا يطلّ من السلّة برأس مستدير وأذنين."
  ]
 },
 "sailboat": {
  "2": [
   "Curve down on the left, then up to a point on the right.",
   "انحنِ يسارًا إلى الأسفل ثم اصعد إلى طرف مدبّب يمينًا."
  ],
  "4": [
   "Draw a big triangle on the right. Bow its long side out.",
   "ارسم مثلّثًا كبيرًا يمينًا واثنِ ضلعه الطويل للخارج."
  ],
  "9": [
   "Draw waves across the bottom edge of the boat.",
   "ارسم أمواجًا تغطّي أسفل القارب."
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
   "Curve in from each dip. Stop when you reach the oval.",
   "انحنِ من كل ثنية نحو الوسط وتوقّف عند الشكل البيضاوي."
  ],
  "8": [
   "Leave a small white oval and a white dot at the top left.",
   "اترك شكلاً بيضاويًا صغيرًا ونقطة باللون الأبيض أعلى اليسار."
  ]
 },
 "dolphin": {
  "1": [
   "Start low on the left. Curve over the back and down the forehead.",
   "ابدأ من أسفل اليسار واصعد فوق الظهر ثم انزل عند الجبهة."
  ],
  "3": [
   "Curve under the chin and down. Leave a small gap for the tail.",
   "انحنِ تحت الذقن ثم انزل واترك فتحة صغيرة للذيل."
  ],
  "7": [
   "Draw the flipper over the belly. Curve back up from its tip.",
   "ارسم الزعنفة فوق البطن ثم انحنِ صعودًا من طرفها."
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
 "finjan": {
  "2": [
   "Curve the sides in so the bottom is narrower than the rim.",
   "احْنِ الجانبين للداخل لتصبح القاعدة أضيق من الحافّة."
  ],
  "5": [
   "Draw a coffee curve from side to side inside the rim.",
   "ارسم سطح القهوة بقوس يصل بين جانبَي الفنجان من الداخل."
  ],
  "7": [
   "Centre a tall diamond on the band. Draw a smaller one inside.",
   "ارسم معيّنًا طويلًا وسط الشريط ومعيّنًا أصغر داخله."
  ],
  "8": [
   "Add diamonds on both sides. Tilt the outer ones with the band.",
   "أضف معيّنات على الجانبين وأمِل الطرفيّين مع الشريط."
  ],
  "9": [
   "Draw two wavy lines of steam rising from the cup.",
   "ارسم خطّين متموّجين للبخار فوق الفنجان."
  ]
 },
 "jelly": {
  "2": [
   "Join the ends with four waves. Centre the middle dip.",
   "صِل الطرفين بأربع موجات واجعل الثنية الوسطى تحت القمّة."
  ]
 },
 "sitting": {
  "1": [
   "Draw a head circle and a bigger hip oval one head apart.",
   "ارسم دائرة للرأس وبيضاويًا أكبر للورك واترك مسافة رأس بينهما."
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
   "Erase the guides. Curve stripes around the back and legs.",
   "امسح الخطوط الخفيفة ولفّ خطوط الفرو حول الظهر والساقين."
  ]
 },
 "car": {
  "1": [
   "Draw equal wheels on a line. Leave just over one wheel between.",
   "ارسم عجلتين متساويتين على خطّ وبينهما أكثر من عرض عجلة بقليل."
  ],
  "3": [
   "Join the wheels low down. Curve over each tyre.",
   "صِل العجلتين قرب الأسفل وارسم قوسًا فوق كلّ إطار."
  ],
  "4": [
   "Set the roof two wheel widths above the axle. Slope down right.",
   "ارفع السقف بعرض عجلتين فوق المحور ثم انزل بميل نحو اليمين."
  ],
  "5": [
   "Curve the windows like the roof. Leave a small gap.",
   "قوّس النافذتين مثل السقف واترك فراغًا صغيرًا بينهما."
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
 "castle": {
  "1": [
   "Draw centre and ground lines. Mark both towers equally far out.",
   "ارسم خطّي الوسط والأرض وحدّد البرجين على بُعد متساوٍ من الوسط."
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
   "Fly both flags the same way. Band the base of each tower.",
   "وجّه العَلَمين في اتجاه واحد وارسم شريطًا أسفل كلّ برج."
  ],
  "10": [
   "Erase the guides. Add corner bricks and shade each right edge.",
   "امسح الخطوط الخفيفة وأضف طوبًا عند الأركان وظلّل الحوافّ اليمنى."
  ]
 },
 "bicycle": {
  "1": [
   "Mark the hubs on a faint line, one and a half wheels apart.",
   "حدّد مركزَي العجلتين على خطّ خفيف وبينهما عرض عجلة ونصف."
  ],
  "2": [
   "Draw two equal circles. Keep the compass open the same amount.",
   "ارسم دائرتين حول النقطتين بنفس فتحة الفرجار."
  ],
  "4": [
   "Draw a plus and an X through each wheel centre.",
   "ارسم علامة زائد وحرف X يمرّان بمركز كلّ عجلة."
  ],
  "5": [
   "Draw a triangle from the back hub to just left of the middle.",
   "ارسم مثلثًا من مركز العجلة الخلفية إلى يسار المنتصف قليلًا."
  ],
  "6": [
   "Share one side with an upside-down triangle. Keep its top flat.",
   "ارسم مثلّثًا مقلوبًا بضلع مشترك واجعل أعلاه أفقيًا."
  ],
  "7": [
   "Slant the fork to the front wheel. Circle each wheel centre.",
   "أمِل الشوكة نحو العجلة الأمامية وارسم دائرة وسط كلّ عجلة."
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
   "Draw a basket above the front wheel with a narrower base.",
   "ارسم سلّة تضيق عند قاعدتها فوق العجلة الأمامية."
  ],
  "12": [
   "Erase the guides. Add three flowers on long and short stems.",
   "امسح الخطوط الخفيفة وأضف ثلاث زهرات بسيقان مختلفة الطول."
  ]
 },
 "mosque": {
  "4": [
   "Curve up from both sides to a point on the centre line.",
   "اصعد بقوسين من الجانبين ليلتقيا عند نقطة على خطّ الوسط."
  ],
  "6": [
   "Make both minarets equally wide and a bit taller than the hall.",
   "ارسم مئذنتين متساويتين في العرض وأطول قليلًا من القاعة."
  ],
  "7": [
   "On each tower, add a wide balcony and a slimmer top.",
   "أضف لكلّ مئذنة شرفة عريضة وجزءًا أضيق فوقها."
  ],
  "9": [
   "Centre a tall pointed arch. Fit a smaller arch inside.",
   "ارسم قوسًا طويلًا مدبّبًا في الوسط وقوسًا أصغر داخله."
  ],
  "10": [
   "Add arched windows on both sides. Line up their bases.",
   "أضف نوافذ مقوّسة على الجانبين وحاذِ قواعدها."
  ],
  "11": [
   "Match the diamonds on both towers. Erase the guides.",
   "ارسم معيّنات متطابقة على المئذنتين وامسح الخطوط الخفيفة."
  ]
 },
 "palm": {
  "2": [
   "Draw a trunk three times as wide at the sand as at the top.",
   "ارسم جذعًا عرضه عند الرمل ثلاثة أضعاف عرضه عند القمّة."
  ],
  "3": [
   "Curve bands around the trunk. Space them wider at the bottom.",
   "لفّ أشرطة حول الجذع وباعِد بينها عند القاعدة."
  ],
  "4": [
   "Arch to the right. Come back with little zigzags underneath.",
   "ارسم قوسًا نحو اليمين ثم عُد بخطّ متعرّج تحته."
  ],
  "6": [
   "Point two short leaves up. Draw a line inside each.",
   "ارسم ورقتين قصيرتين لأعلى وخطًّا داخل كلّ ورقة."
  ],
  "8": [
   "Hang oval dates below the leaves. Erase the guide.",
   "علّق تمرات بيضاويّة تحت الأوراق وامسح الخطّ الخفيف."
  ]
 },
 "star": {
  "1": [
   "Draw a faint circle with a compass. Mark its centre.",
   "ارسم دائرة خفيفة بالفرجار وحدّد مركزها."
  ],
  "3": [
   "Draw an X to split the four sections into eight equal parts.",
   "ارسم حرف X لتقسّم الأرباع إلى ثمانية أجزاء متساوية."
  ],
  "5": [
   "Join the other four marks to make a tilted square.",
   "صِل النقاط الأربع الباقية لتصنع مربّعًا مائلًا."
  ],
  "6": [
   "Find the eight-sided shape. Dot the middle of each side.",
   "ابحث عن الشكل ذي الأضلاع الثمانية وضع نقطة وسط كلّ ضلع."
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
   "Draw eight petals. Touch the middle of each side with one tip.",
   "ارسم ثماني بتلات يلامس طرف كلّ منها منتصف ضلع."
  ]
 },
 "fanoos": {
  "1": [
   "Draw a centre line. Mark the top and bottom of the glass.",
   "ارسم خطّ الوسط وحدّد أعلى الزجاج وأسفله بخطّين أفقيّين."
  ],
  "5": [
   "Slant lines between the rims. Leave a wide middle pane.",
   "صِل الحافّتين بخطوط مائلة واترك لوحًا عريضًا في الوسط."
  ],
  "6": [
   "Draw a pointed arch in the middle. Tilt its sides in.",
   "ارسم قوسًا مدبّبًا في الوسط وأمِل جانبيه إلى الداخل."
  ],
  "7": [
   "Add a five-point star inside and a slim diamond on each side.",
   "ارسم نجمة خماسية في القوس ومعيّنًا رفيعًا على كلّ جانب."
  ],
  "10": [
   "Dot both rims with round studs. Start in the middle.",
   "ارسم مسامير دائرية على الحافّتين وابدأ من الوسط."
  ]
 },
 "teacup": {
  "1": [
   "Mark the centre line, rim width and cup height lightly.",
   "حدّد خطّ الوسط وعرض الفتحة وارتفاع الكوب بخطوط خفيفة."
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
   "Start in the middle. Repeat a diamond on each side.",
   "ابدأ من الوسط وكرّر شكل المعيّن على الجانبين."
  ]
 },
 "chair": {
  "1": [
   "Tilt a diamond for the seat. Keep opposite sides parallel.",
   "ارسم معيّنًا مائلًا للمقعد واجعل كل ضلعين متقابلين متوازيين."
  ],
  "2": [
   "Raise two posts from the back corners. Lean them left.",
   "مدّ عمودين من الركنين الخلفيّين وأمِلهما يسارًا."
  ],
  "5": [
   "Join the posts with a backrest that curves up in the middle.",
   "صِل العمودين بمسند ينحني لأعلى في الوسط."
  ],
  "8": [
   "Draw down a little at each corner. Join the ends under the seat.",
   "انزل قليلًا عند كلّ ركن ظاهر وصِل الأطراف تحت المقعد."
  ],
  "9": [
   "Draw two front legs longer than the back ones.",
   "ارسم رجلين أماميّتين أطول من الرجلين الخلفيّتين."
  ],
  "10": [
   "Add a side line to each front leg. Erase the guides.",
   "أضف خطًّا جانبيًّا لكلّ رجل أمامية وامسح الخطوط الخفيفة."
  ]
 },
 "sunflower": {
  "1": [
   "Draw a circle above the middle. Add a smaller one inside.",
   "ارسم دائرة فوق منتصف الورقة وأخرى أصغر داخلها."
  ],
  "2": [
   "Draw a plus through the centre to make four equal parts.",
   "ارسم علامة زائد في المركز لتصنع أربعة أجزاء متساوية."
  ],
  "7": [
   "Fit six short petals side by side on the right.",
   "ارسم ست بتلات قصيرة متلاصقة على اليمين."
  ],
  "12": [
   "Erase the guides. Add a short line down each long petal.",
   "امسح الخطوط الخفيفة وأضف خطًّا قصيرًا وسط كل بتلة طويلة."
  ]
 },
 "flamingo": {
  "1": [
   "Draw a wide oval over a long leg line. Leave the top third free.",
   "ارسم بيضاويًا عريضًا فوق خطّ ساق طويل واترك الثلث الأعلى فارغًا."
  ],
  "2": [
   "Circle the head above the left side. Join it with a backward S.",
   "ارسم دائرة للرأس أعلى اليسار وصِلها بالصدر بحرف S معكوس."
  ],
  "3": [
   "Follow the leg line down. Widen the joint just below halfway.",
   "انزل على خطّ الساق ووسّع المفصل أسفل المنتصف قليلًا."
  ],
  "4": [
   "Bend the other leg back, then across the first. Add three toes.",
   "أمِل الساق الأخرى للخلف ثم اثنِها فوق الأولى وأضف ثلاثة أصابع."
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
   "Fit a long wing inside the oval. Layer dark feathers at its tip.",
   "ارسم جناحًا طويلًا داخل الشكل وريشًا داكنًا متداخلًا في طرفه."
  ],
  "11": [
   "Add feather arcs. Erase the guides. Draw ripples at the foot.",
   "أضف أقواس الريش وامسح الخطوط الخفيفة وارسم تموّجات حول القدم."
  ]
 },
 "chest": {
  "1": [
   "Mark a tall corner. Slant a long edge left and a short one right.",
   "ارسم ركنًا رأسيًا وأمِل الضلع الطويل يسارًا والقصير يمينًا."
  ],
  "2": [
   "Draw a wide front. Leave room for the feet below.",
   "ارسم واجهة عريضة واترك مكانًا للأقدام أسفلها."
  ],
  "4": [
   "Join two lines at the back corner, higher than the front one.",
   "صِل خطّين عند الركن الخلفي واجعله أعلى من الأمامي."
  ],
  "6": [
   "Add short feet under the corners. Match the slope above.",
   "ضع أقدامًا قصيرة تحت الأركان بنفس ميل الحافّة فوقها."
  ],
  "10": [
   "Line up three diamonds along the slope of the lid.",
   "ارسم ثلاثة معيّنات على خطّ يتبع ميل الغطاء."
  ],
  "11": [
   "Erase the guides. Frame the diamonds with two rows of studs.",
   "امسح الخطوط الخفيفة وأحط المعيّنات بصفّين من المسامير."
  ]
 },
 "falcon": {
  "1": [
   "Slant a line down to the right. Draw an egg shape along it.",
   "أمِل خطًّا لأسفل اليمين وارسم شكل بيضة على امتداده."
  ],
  "2": [
   "Draw a round head at the wide end, a third of the body length.",
   "ارسم رأسًا مستديرًا عند الطرف العريض بحجم ثلث طول الجسم."
  ],
  "3": [
   "Mark each wing with two lines. Shorten the far wing.",
   "حدّد كلّ جناح بخطّين وقصّر الجناح البعيد."
  ],
  "4": [
   "Curve the far wing up. Give the feathers sharp tips.",
   "ارفع الجناح البعيد بقوس وارسم للريش أطرافًا مدبّبة."
  ],
  "6": [
   "Round the chest under the head. Narrow the body at the tail.",
   "دوّر الصدر تحت الرأس وضيّق الجسم عند الذيل."
  ],
  "7": [
   "Bring the near wing across the body. Bend it at the wrist.",
   "مدّ الجناح القريب فوق الجسم واثنِه عند الرسغ."
  ],
  "8": [
   "Layer short feathers over long ones along the wing’s curve.",
   "ضع ريشًا قصيرًا فوق الطويل واتبع انحناءة الجناح."
  ],
  "9": [
   "Draw a dark cap on the head. Taper a cheek stripe downwards.",
   "ارسم قبّعة داكنة على الرأس وشريطًا يضيق أسفل الخدّ."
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
   "Erase the guides. Curve rows of short feathers over the chest.",
   "امسح الخطوط الخفيفة وارسم صفوفًا مقوّسة من الريش على الصدر."
  ]
 },
 "manta": {
  "1": [
   "Draw a centre line. Mark each wing tip one body length away.",
   "ارسم خطّ الوسط وحدّد طرف كلّ جناح على مسافة بطول الجسم منه."
  ],
  "9": [
   "Erase the guides. Add spots that get smaller towards the tail.",
   "امسح الخطوط الخفيفة وأضف بقعًا تصغر كلما اقتربت من الذيل."
  ]
 },
 "portrait": {
  "1": [
   "Draw a wide oval. Draw a line down its centre and one across for the eyes.",
   "ارسم بيضاويًا عريضًا. حدّد الوسط بخط رأسي والعينين بخط أفقي."
  ],
  "3": [
   "Follow each ear’s inner edge. Add tiny fur tufts near the base.",
   "اتبع حافة الأذن من الداخل. أضف خصلات صغيرة عند القاعدة."
  ],
  "4": [
   "Round the forehead and cheeks. Narrow the jaw to a small round chin.",
   "دوّر الجبهة والخدين. ضيّق الفك حتى تصل إلى ذقن صغير مستدير."
  ],
  "5": [
   "Draw almond eyes on the line. Lift the outer tips. Thicken the top lids.",
   "ارسم عينين لوزيتين على الخط. ارفع طرفيهما الخارجيين وثقّل الجفنين العلويين."
  ],
  "6": [
   "Draw a round iris in each eye. Hide its top behind the lid.",
   "ارسم قزحية مستديرة في كل عين. أخفِ أعلاها خلف الجفن."
  ],
  "7": [
   "Darken both tall pupils. Leave a round white spot at the top left of each.",
   "غمّق البؤبؤين الطويلين. اترك لمعة دائرية أعلى يسار كل منهما."
  ],
  "8": [
   "Draw two soft curves below the eyes. Dip both towards the mouth.",
   "تحت العينين، ارسم قوسين ناعمين ينحنيان نحو الفم."
  ],
  "10": [
   "Taper the brow stripes. Point the middle two down between the eyes.",
   "ارسم خطوطًا مدبّبة على الجبهة. وجّه الخطين الأوسطين لأسفل بين العينين."
  ],
  "11": [
   "Bend three stripes around each cheek. Follow its round shape.",
   "ارسم ثلاثة خطوط على كل خد تتبع استدارته."
  ],
  "13": [
   "Draw three long whiskers on each side of the nose. Spread the tips.",
   "ارسم ثلاث شعرات طويلة على كل جانب من الأنف. باعد بين أطرافها."
  ],
  "14": [
   "Erase guides. Light is top left. Shade the right cheek with short curves.",
   "امسح خطوط المساعدة. الضوء من أعلى اليسار. ظلّل الخد الأيمن بأقواس قصيرة."
  ],
  "15": [
   "Shade under the chin with slanted lines. Keep the gaps even for soft fur.",
   "ظلّل تحت الذقن بخطوط مائلة متساوية التباعد ليبدو الفرو ناعمًا."
  ],
  "16": [
   "Cross lines only in deep shadow. Leave the chin’s bright side bare.",
   "قاطع الخطوط في أغمق الظلال فقط. اترك جانب الذقن المضيء بلا تظليل."
  ]
 },
 "dhow": {
  "1": [
   "Mark the waterline. Draw a gentle curve along it for the boat’s bottom.",
   "حدّد سطح الماء. ارسم قوسًا خفيفًا على طوله لأسفل السفينة."
  ],
  "2": [
   "Raise a long sharp tip on the left. Make the back shorter and steeper.",
   "ارفع المقدّمة يسارًا إلى طرف طويل مدبّب. اجعل المؤخّرة أقصر وأشد ميلًا."
  ],
  "3": [
   "Join the tips with a dipping curve. Copy it just below for the rail.",
   "صِل الطرفين بقوس يهبط في الوسط. كرّره تحته مباشرة للحاجز."
  ],
  "5": [
   "Lean the mast a bit to the left. Cross the top with a long slanted pole.",
   "أمِل الصاري قليلًا لليسار. ارسم عارضة طويلة مائلة تقطع أعلاه."
  ],
  "6": [
   "Hang the sail from the pole. Bow its bottom out, then up to the high tip.",
   "علّق الشراع بالعارضة. قوّس أسفله للخارج ثم ارفعه نحو الطرف الأعلى."
  ],
  "7": [
   "Curve two seams from the pole to the low corner to puff out the sail.",
   "ارسم خطّي خياطة مقوّسين من العارضة إلى الركن السفلي ليبدو الشراع منتفخًا."
  ],
  "8": [
   "Run ropes from both pole ends to the boat. Tie the low corner to the deck.",
   "صِل طرفي العارضة بالسفينة بحبلين. اربط ركن الشراع السفلي بسطح السفينة."
  ],
  "10": [
   "Draw two rows of waves along the waterline. Leave gaps for reflections.",
   "ارسم صفّين من الأمواج عند سطح الماء. اترك فراغات للانعكاسات."
  ],
  "11": [
   "Light is on the left. Curve a long fold down the sail’s darker edge.",
   "الضوء من اليسار. ارسم ثنيّة طويلة منحنية على حافة الشراع المظلّلة."
  ],
  "12": [
   "Shade the fold with slanted lines. Bring them closer as the sail narrows.",
   "ظلّل الثنيّة بخطوط مائلة. قرّبها من بعضها كلما ضاق الشراع."
  ],
  "13": [
   "Erase the guide. Draw short dark lines under the boat with bright gaps.",
   "امسح خط المساعدة. ارسم الانعكاس تحت السفينة بخطوط داكنة قصيرة بينها ضوء."
  ]
 },
 "oud": {
  "1": [
   "Draw a faint sloping line. Place a big circle low on it for the oud’s body.",
   "ارسم خطًا مائلًا خفيفًا. ضع دائرة كبيرة قرب أسفله لجسم العود."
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
   "Draw the short neck along the guide. Narrow it a little at the top.",
   "ارسم الرقبة القصيرة على خط المساعدة. ضيّقها قليلًا في الأعلى."
  ],
  "5": [
   "Tilt the pegbox to one side. Add three short pegs on each side.",
   "أمِل رأس العود جانبًا. ارسم ثلاثة مفاتيح قصيرة على كل جانب."
  ],
  "6": [
   "Centre a large hole on the line. Add two smaller holes evenly below it.",
   "وسّط فتحة كبيرة على الخط. ارسم فتحتين أصغر تحتها على بُعد متساوٍ."
  ],
  "7": [
   "Imagine eight equal slices in the big circle. Curve a petal in each.",
   "تخيّل ثمانية أجزاء متساوية في الدائرة الكبيرة. ارسم بتلة منحنية في كل جزء."
  ],
  "8": [
   "Copy the petals in both small circles. Cover each centre with a tiny dot.",
   "كرّر البتلات في الدائرتين الصغيرتين. ضع نقطة صغيرة فوق ملتقى الخطوط."
  ],
  "9": [
   "Draw a curved guard below the holes. Add a flat bridge across the strings.",
   "ارسم واقية مقوّسة تحت الفتحات. أضف جسرًا أفقيًا يقطع مسار الأوتار."
  ],
  "10": [
   "Fan thin straight strings slightly from the neck’s top to the bridge.",
   "مدّ أوتارًا رفيعة مستقيمة من أعلى الرقبة للجسر. باعد بينها قليلًا."
  ],
  "11": [
   "Erase guides. Curve the shadow’s edge around the oud’s darker side.",
   "امسح خطوط المساعدة. قوّس حافة الظل حول الجانب المظلم من العود."
  ],
  "12": [
   "Shade with long lines at the deepest curve, short ones near the ends.",
   "ظلّل بخطوط طويلة عند أعمق انحناء في الجسم وقصيرة عند الطرفين."
  ]
 },
 "eye": {
  "1": [
   "Tilt a faint line up to the right. Mark the two corners and the middle.",
   "ارسم خطًا خفيفًا يرتفع قليلًا لليمين. حدّد الزاويتين والوسط."
  ],
  "2": [
   "Curve the upper lid above the line. Make it highest near the middle.",
   "قوّس الجفن العلوي فوق الخط. اجعل أعلى نقطة قرب الوسط."
  ],
  "5": [
   "Trace the iris you can see. Let its bottom touch the lower lid.",
   "حدّد ما تراه من القزحية. اجعل أسفلها يلامس الجفن السفلي."
  ],
  "6": [
   "Centre the pupil. Mark a round glint at its top left before shading.",
   "وسّط البؤبؤ. حدّد لمعة دائرية أعلى يساره قبل التظليل."
  ],
  "7": [
   "Draw short rays out from the pupil. Vary their lengths.",
   "ارسم أشعّة قصيرة تخرج من البؤبؤ. نوّع أطوالها."
  ],
  "8": [
   "Darken the upper lash line. Draw a lighter fold above it.",
   "غمّق خط الرموش العليا. ارسم ثنيّة أفتح فوقه."
  ],
  "9": [
   "Curl the top lashes up. Bend the outer ones towards the side of the face.",
   "قوّس الرموش العليا لأعلى. أمِل الرموش الخارجية نحو جانب الوجه."
  ],
  "10": [
   "Curve a line just under the eye. Add a few thin lashes at the outer edge.",
   "ارسم قوسًا تحت العين مباشرة. أضف رموشًا رفيعة عند الطرف الخارجي."
  ],
  "11": [
   "Arch a thick brow. Thin its tip and shade along the hairs.",
   "ارسم حاجبًا عريضًا مقوّسًا. رفّع طرفه وظلّل في اتجاه الشعر."
  ],
  "12": [
   "Erase the guides. Shade under the top lid with lines. Keep glints white.",
   "امسح خطوط المساعدة. ظلّل تحت الجفن العلوي بخطوط واترك اللمعات بيضاء."
  ]
 },
 "rose": {
  "1": [
   "Sketch an oval for the rose. Curve a faint S down for the stem.",
   "ارسم بيضاويًا للوردة. مدّ ساقًا خفيفة للأسفل على شكل S."
  ],
  "2": [
   "Follow the guide with two soft curves. Leave room for petals at the top.",
   "اتبع خط المساعدة بقوسين خفيفين. اترك مكانًا للبتلات في الأعلى."
  ],
  "3": [
   "Add a leaf on each side. Bring the wide curves to a point.",
   "ارسم ورقة على كل جانب. اجمع القوسين العريضين في طرف مدبّب."
  ],
  "5": [
   "Add three thin points under the rose and two small thorns on the stem.",
   "ارسم ثلاثة أطراف رفيعة تحت الوردة وشوكتين صغيرتين على الساق."
  ],
  "6": [
   "Draw a loose bowl around the oval. Give the top edge gentle waves.",
   "ارسم شكل وعاء حول البيضاوي. اجعل حافّته العليا متموّجة قليلًا."
  ],
  "8": [
   "Wrap two soft petals around the centre. Curl their inner edges back.",
   "لفّ بتلتين حول الوسط. اثنِ حافّتيهما الداخليتين للخلف."
  ],
  "12": [
   "Erase the oval. Shade under the left fold. Shorten lines towards the light.",
   "امسح البيضاوي. ظلّل تحت الثنيّة اليسرى وقصّر الخطوط باتجاه الضوء."
  ],
  "13": [
   "Darken under the right fold with longer lines. Leave the curled rim white.",
   "غمّق تحت الثنيّة اليمنى بخطوط أطول. اترك الحافة الملتفّة بيضاء."
  ]
 },
 "fountain": {
  "1": [
   "Cross a faint upright line with a long pool line and a short bowl line.",
   "ارسم خطًا رأسيًا خفيفًا. اقطعه بخط طويل للحوض وآخر قصير للوعاء."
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
   "Draw the water just inside the pool. Leave a dry stone rim all around.",
   "ارسم الماء داخل الحوض. اترك حافة حجرية جافة حوله."
  ],
  "5": [
   "Draw a low base in the pool. Narrow the column, then widen its top.",
   "ارسم قاعدة منخفضة في الحوض. ضيّق العمود ثم وسّع أعلاه."
  ],
  "6": [
   "Set the bowl on the column. Round its base and curve the sides out.",
   "ضع الوعاء فوق العمود. دوّر قاعدته وقوّس جانبيه للخارج."
  ],
  "8": [
   "Centre a bronze spout above the water. Round its top and thin its neck.",
   "وسّط فوهة برونزية صغيرة فوق الماء. دوّر رأسها وضيّق عنقها."
  ],
  "9": [
   "Draw small arches across the bowl. Tilt them around the sides.",
   "زخرف الوعاء بأقواس صغيرة. أمِلها عند الجانبين."
  ],
  "11": [
   "Spill water over both ends. Add ripples where it hits the pool.",
   "ارسم الماء ينسكب من الطرفين. أضف تموّجات قصيرة حيث يلامس الحوض."
  ],
  "12": [
   "Erase guides. Light is left. Hatch below the bowl, longer on the right.",
   "امسح خطوط المساعدة. الضوء يسارًا. ظلّل تحت الوعاء بخطوط أطول يمينًا."
  ],
  "13": [
   "Curve another shadow around the pool. Keep the sunny rim bright.",
   "ارسم شريط ظل ثانٍ يتبع انحناء الحوض. اترك الحافة المضيئة فاتحة."
  ],
  "14": [
   "Darken the column’s right side. Stretch its shadow right across the water.",
   "غمّق يمين العمود. مدّ ظلّه على الماء نحو اليمين بعيدًا عن الضوء."
  ]
 },
 "dallah": {
  "1": [
   "Mark the centre upright and a wide oval base. Light is at the top left.",
   "حدّد الوسط بخط رأسي والقاعدة ببيضاوي عريض. الضوء من أعلى اليسار."
  ],
  "2": [
   "Draw the neck between two ovals, just under half as wide as the belly.",
   "ارسم العنق بين شكلين بيضاويين. اجعل عرضه أقل قليلًا من نصف عرض البطن."
  ],
  "4": [
   "Curve the spout up to the left. Make the top curve shorter and tighter.",
   "قوّس المصبّ لأعلى اليسار. اجعل القوس العلوي أقصر وأشد انحناءً."
  ],
  "5": [
   "Match the curves from the neck around the belly to the base.",
   "ارسم قوسين متطابقين من العنق حول البطن حتى القاعدة."
  ],
  "7": [
   "Draw a curved collar. Bend two lines inward up to the lid’s tip.",
   "ارسم طوقًا مقوّسًا. مدّ خطّين ينحنيان للداخل حتى قمّة الغطاء."
  ],
  "8": [
   "Centre a brass ball and a pointed knob above it. Match both sides.",
   "وسّط كرة نحاسية وفوقها مقبضًا مدبّبًا. طابق بين الجانبين."
  ],
  "10": [
   "Use a medium shade on the right. Curve its edge around the belly.",
   "ظلّل اليمين بدرجة متوسّطة. قوّس حافة الظل حول بطن الدلّة."
  ],
  "11": [
   "Darken under the lid, inside the handle and below the lowest band.",
   "غمّق الظلال تحت الغطاء وداخل المقبض وأسفل الشريط السفلي."
  ],
  "12": [
   "Leave a thin bright strip on the dark side. Shade beside it with lines.",
   "اترك شريط ضوء رفيعًا على الجانب الداكن. ظلّل بجانبه بخطوط."
  ],
  "13": [
   "Leave a wide bright strip on the left. Break it at each raised band.",
   "اترك شريط ضوء عريضًا على اليسار. اقطعه عند كل شريط بارز."
  ],
  "14": [
   "Draw diamonds on the band. Make them narrower near both edges.",
   "ارسم معيّنات على الشريط. ضيّقها قرب الحافّتين."
  ]
 },
 "horse": {
  "1": [
   "Slant a long line down to the left. Draw a big cheek circle near its top.",
   "أمِل خطًا طويلًا نحو أسفل اليسار. ارسم دائرة كبيرة للخد قرب أعلاه."
  ],
  "2": [
   "Set the muzzle one cheek-width away. Make it just over half as big.",
   "اترك عرض خدّ قبل الخطم. ارسمه أكبر قليلًا من نصف حجم الخدّ."
  ],
  "3": [
   "Arch the neck high. Curve in at the throat and out at the chest.",
   "ارسم قوسًا عاليًا للرقبة. انحنِ للداخل عند الحلق وللخارج عند الصدر."
  ],
  "4": [
   "Point the far ear. Add long, uneven locks of dark hair behind the neck.",
   "اجعل الأذن البعيدة مدبّبة. ارسم خصلات داكنة طويلة متفاوتة خلف الرقبة."
  ],
  "5": [
   "Dip in from the forehead. Round the muzzle, then curve up to the jaw.",
   "انحنِ قليلًا للداخل بعد الجبهة. دوّر الخطم ثم اصعد إلى الفك."
  ],
  "6": [
   "Cup the near ear above the cheek. Bend its tip forward.",
   "ارسم الأذن القريبة فوق الخدّ. قوّس داخلها وأمِل طرفها للأمام."
  ],
  "7": [
   "Curve the cheek over the throat. Narrow the long neck muscle to the chest.",
   "قوّس الخدّ فوق الحلق. ضيّق عضلة الرقبة الطويلة نحو الصدر."
  ],
  "8": [
   "Above mid-cheek, draw an almond eye with a thick top lid and a glint.",
   "فوق وسط الخدّ، ارسم عينًا لوزية بجفن علوي سميك ولمعة بيضاء."
  ],
  "9": [
   "Draw a comma-shaped nostril. Curve a line up between the lips.",
   "ارسم فتحة الأنف كفاصلة ملتفّة. قوّس خطًا لأعلى بين الشفتين."
  ],
  "10": [
   "Erase guides. Light is on the left. Shade the neck and jaw on the right.",
   "امسح خطوط المساعدة. الضوء من اليسار. ظلّل يمين الرقبة والفك بدرجة وسطى."
  ],
  "11": [
   "Darken under the jaw. Follow the muscle with short slanted lines.",
   "غمّق الظل تحت الفك. اتبع العضلة بخطوط قصيرة مائلة."
  ],
  "12": [
   "Leave a white streak from brow to nose and a bright spot on the cheek.",
   "اترك خطًا أبيض رفيعًا من الجبهة إلى الأنف وبقعة ضوء على الخدّ."
  ],
  "13": [
   "Sweep hair between the ears. Add thin shadows under its tips on the brow.",
   "ارسم خصلة شعر بين الأذنين. أضف ظلالًا رفيعة لأطرافها على الجبهة."
  ],
  "14": [
   "Vary the mane’s bright streaks. Curve them on top and break them below.",
   "نوّع عرض اللمعات في العُرف. قوّسها في الأعلى وقطّعها في الأسفل."
  ],
  "15": [
   "Taper the fur lines on cheek and muzzle. Keep the nose edge soft.",
   "ارسم شعر الخد والخطم بخطوط مدبّبة. اترك حافة الأنف ناعمة."
  ]
 },
 "bab": {
  "1": [
   "Mark the centre of a wide rectangle. Save its middle third for the gate.",
   "ارسم خط وسط لمستطيل عريض. اترك الثلث الأوسط للبوّابة."
  ],
  "4": [
   "Add a pair of thin pillars on each side. Match the gaps, then cap them.",
   "ارسم عمودين رفيعين على كل جانب. ساوِ الفراغات ثم أضف تيجان الأعمدة."
  ],
  "5": [
   "Mark a peak under mid-roof. Join each post to it with four little curves.",
   "ضع قمّة تحت وسط السقف. صِل كل عمود بها بأربعة أقواس صغيرة."
  ],
  "6": [
   "Repeat the arch just inside. Make the shadow wider on the left.",
   "كرّر القوس من الداخل. وسّع الظل على يساره."
  ],
  "7": [
   "Draw a much smaller, paler arch at the back to show depth.",
   "ارسم قوسًا أصغر بكثير وأفتح في الخلف ليبدو الممر عميقًا."
  ],
  "8": [
   "Draw four equal openings above the arch. Curve each top to a point.",
   "ارسم أربع فتحات متساوية فوق القوس. قوّس أعلى كل فتحة إلى قمّة مدبّبة."
  ],
  "9": [
   "Add a slim balcony across them. Space the bars evenly. Darken its base.",
   "ارسم شرفة رفيعة أمامها. وزّع القضبان بالتساوي وغمّق الحافة السفلية."
  ],
  "10": [
   "Line up three tall windows on each side. Leave pale strips between them.",
   "ارسم ثلاث نوافذ طويلة على كل جانب. حاذِ أسفلها واترك بينها شرائط فاتحة."
  ],
  "11": [
   "Arch the doors under the windows. Shade them as dark as the passage.",
   "ارسم أبوابًا مقوّسة تحت النوافذ. غمّقها مثل أعمق ظل في الممر."
  ],
  "12": [
   "Erase guides. Shade under ledges and right of pillars. Leave fronts light.",
   "امسح خطوط المساعدة. ظلّل تحت الحواف ويمين الأعمدة واترك واجهاتها فاتحة."
  ],
  "13": [
   "Centre the clock and pole. Give Bahrain’s waving flag five white points.",
   "وسّط الساعة والسارية. ارسم خمسة رؤوس بيضاء على أحمر علم البحرين المتموّج."
  ],
  "14": [
   "Draw two palms in front of the outer walls. Darken under the leaves.",
   "ارسم نخلتين أمام الجدارين الخارجيين. غمّق أسفل السعف."
  ],
  "15": [
   "Draw a flat, wide oval pool in front. Shade the right rim and ground below.",
   "ارسم حوضًا بيضاويًا عريضًا ومسطّحًا أمامك. ظلّل حافته اليمنى والأرض تحتها."
  ],
  "16": [
   "Set a small bowl on a short stem. Shade below it with curved lines.",
   "ضع وعاءً أصغر على عمود قصير. ظلّل أسفله بخطوط منحنية."
  ],
  "17": [
   "Arch jets into the pool. Add white glints and short rippled reflections.",
   "قوّس دفْقات الماء نحو الحوض. اترك لمعات بيضاء وانعكاسات متموّجة قصيرة."
  ]
 },
 "message": {
  "10": [
   "Leave a white strip on the left. Add a darker crescent on the right.",
   "اترك شريطًا أبيض على اليسار. أضف هلالًا أغمق على اليمين."
  ]
 },
 "window": {
  "1": [
   "Draw a rectangle, an upright midline and a horizon just above halfway.",
   "ارسم مستطيلًا وخطًا رأسيًا خفيفًا في وسطه. ضع الأفق فوق المنتصف بقليل."
  ],
  "2": [
   "Draw the window sides. Curve them in to meet at a point above the centre.",
   "ارسم جانبي النافذة. قوّسهما للداخل حتى يلتقيا في قمّة فوق الوسط."
  ],
  "3": [
   "Copy the arch just outside it. Add a small block on top of each side.",
   "كرّر القوس من الخارج. ضع كتلة صغيرة أعلى كل جانب."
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
   "Draw a dhow below the sun. Turn up both ends and tilt the mast a little.",
   "ارسم سفينة تحت الشمس. ارفع طرفيها وأمِل الصاري قليلًا."
  ],
  "8": [
   "Join the mast tip to two points above the deck. Bow the sail’s edge out.",
   "صِل قمّة الصاري بنقطتين فوق سطح السفينة. قوّس حافة الشراع للخارج."
  ],
  "9": [
   "Group short flat ripples under the boat. Leave gaps for light.",
   "ارسم تموّجات بخطوط أفقية قصيرة تحت السفينة. اترك فراغات للضوء."
  ],
  "10": [
   "Draw a wide oval on the left sill. Add a smaller circle above for the head.",
   "ارسم بيضاويًا عريضًا يسار العتبة. ضع فوقه دائرة أصغر لرأس القطّة."
  ],
  "11": [
   "Draw the kitten’s back. Curve out at the hips and in at the neck.",
   "ارسم ظهر القطّة. قوّس الجانبين للخارج عند الوركين وللداخل عند الرقبة."
  ],
  "12": [
   "Aim one ear at the boat. Set the other lower. Join with a soft curve.",
   "وجّه أذنًا نحو السفينة. اخفض الأخرى قليلًا. صِل بينهما بقوس خفيف."
  ],
  "13": [
   "Curve a long tail from hip over sill. Follow the curve back to the body.",
   "مدّ ذيلًا طويلًا من الورك فوق العتبة. اتبع القوس عائدًا إلى الجسم."
  ],
  "14": [
   "Add a plant on the right. Overlap the leaves behind the pot.",
   "أضف نبتة صغيرة على اليمين. ارسم أوراقًا متداخلة خلف الأصيص."
  ],
  "15": [
   "Erase guides. Shade the cat’s left and the unlit pot side with short lines.",
   "امسح خطوط المساعدة. ظلّل يسار القطّة وجانب الأصيص المظلم بخطوط قصيرة."
  ]
 },
 "street": {
  "1": [
   "Draw a square. Put the horizon just below halfway. Mark its centre.",
   "ارسم مربّعًا. ضع الأفق تحت المنتصف بقليل. حدّد نقطة التلاشي في وسطه."
  ],
  "2": [
   "From the dot, draw two faint lines up for roofs and two down for the road.",
   "مدّ أربعة خطوط خفيفة من النقطة. اثنان لأعلى للأسطح واثنان لأسفل للطريق."
  ],
  "3": [
   "Leave a sea gap. Draw two far houses with upright walls and sloping roofs.",
   "اترك فتحة للبحر. ارسم بيتين بعيدين بجدران رأسية وأسطح مائلة."
  ],
  "6": [
   "Join the far house bases. Bring a narrow pavement towards you on each side.",
   "صِل قاعدتي البيتين البعيدين. مدّ رصيفًا ضيّقًا نحوك على كل جانب."
  ],
  "7": [
   "Arch a tall door on each side. Tilt each base to follow the pavement.",
   "ارسم بابًا طويلًا مقوّسًا على كل جانب. أمِل أسفله مع الرصيف."
  ],
  "8": [
   "Arch a window above each door. Aim its sill at the vanishing point.",
   "ارسم نافذة مقوّسة فوق كل باب. وجّه عتبتها نحو نقطة التلاشي."
  ],
  "10": [
   "Hang a curved string across the lane. Space little triangle flags along it.",
   "علّق خيطًا مقوّسًا عبر الزقاق. وزّع عليه أعلامًا مثلّثة صغيرة."
  ],
  "13": [
   "Draw lines across the road. Widen the gaps as they come towards you.",
   "ارسم خطوطًا بعرض الطريق. وسّع الفراغات بينها كلما اقتربت منك."
  ],
  "14": [
   "Slant a shadow from the right wall. Shade it lightly. Erase the guides.",
   "مدّ ظلًا مائلًا من الجدار الأيمن. ظلّله بخطوط خفيفة وامسح خطوط المساعدة."
  ]
 },
 "room": {
  "2": [
   "Mark the back wall’s centre. Draw guides from it through all four corners.",
   "حدّد نقطة وسط الجدار الخلفي. مدّ خطوطًا منها عبر الزوايا الأربع."
  ],
  "5": [
   "Draw a window on the back wall. Copy the rectangle just inside it.",
   "ارسم نافذة في الجدار الخلفي. كرّر المستطيل من الداخل."
  ],
  "6": [
   "Draw the sun and two overlapping hills in the window. Divide it vertically.",
   "ارسم الشمس وتلّين متداخلين داخل النافذة. اقسمها بخط رأسي."
  ],
  "7": [
   "Aim the rug’s short sides at the dot. Widen the near edge.",
   "وجّه جانبي السجّادة القصيرين نحو النقطة. وسّع الحافة القريبة."
  ],
  "10": [
   "Add a thick seat in front. Round both armrests like little loaves.",
   "ارسم مقعدًا سميكًا في الأمام. دوّر المسندين مثل رغيفين صغيرين."
  ],
  "12": [
   "Draw a rectangle for the bookcase. Aim its left side back at the dot.",
   "ارسم مستطيلًا للمكتبة. أمِل جانبها الأيسر نحو النقطة."
  ],
  "15": [
   "Add a floor lamp with a wide shade. Erase guides. Shade the right wall.",
   "أضف مصباحًا أرضيًا بغطاء واسع. امسح خطوط المساعدة وظلّل الجدار الأيمن."
  ]
 },
 "tower": {
  "1": [
   "Mark both ends of a low horizon. Draw the near corner upright between them.",
   "ضع نقطة تلاشي عند كل طرف من أفق منخفض. ارسم الزاوية القريبة رأسيًا بينهما."
  ],
  "3": [
   "Pick the left wall’s width. Draw its far edge upright between the guides.",
   "حدّد عرض الجدار الأيسر. ارسم طرفه البعيد رأسيًا بين خطّي المساعدة."
  ],
  "5": [
   "Wrap two bands around the tower. Aim each side at its own dot.",
   "لفّ شريطين حول البرج. وجّه كل جانب نحو النقطة التي في جهته."
  ],
  "6": [
   "Draw two tall vents on the left. Cross two beams in an X inside each.",
   "ارسم فتحتين طويلتين للهواء يسارًا. اجعل عارضتين تتقاطعان داخل كل فتحة."
  ],
  "7": [
   "Add two smaller vents on the right. Match tops and bases at the corner.",
   "أضف فتحتين أصغر يمينًا. حاذِ الحواف العليا والسفلى عند الزاوية."
  ],
  "8": [
   "Draw an arch on each wall. Centre its pointed tip above the base.",
   "ارسم قوسًا على كل جدار. ضع قمّته المدبّبة فوق منتصف القاعدة."
  ],
  "9": [
   "Line up small diamonds between the vents and the band.",
   "ارسم صفًا من المعيّنات الصغيرة بين الفتحات والشريط."
  ],
  "10": [
   "Draw short beams sticking out of the band. Crowd them near the far edges.",
   "أبرِز عوارض خشبية قصيرة من الشريط. قرّبها من بعضها عند الحواف البعيدة."
  ],
  "11": [
   "Draw the courtyard below the horizon, following both sides of the base.",
   "ارسم الساحة تحت الأفق واتبع حافّتَي قاعدة البرج."
  ],
  "12": [
   "Draw a small palm right and a big one left. Fan leaves from each tip.",
   "ارسم نخلة صغيرة يمينًا وكبيرة يسارًا. قوّس سعف كل نخلة من نقطة واحدة."
  ],
  "13": [
   "Put the sun high on the left. Add a cloud and birds on the right.",
   "ضع الشمس أعلى اليسار. أضف غيمة وطيورًا على اليمين."
  ],
  "14": [
   "Erase guides. Hatch the dark wall. Cast its shadow away from the sun.",
   "امسح خطوط المساعدة. ظلّل الجدار الداكن بخطوط ومدّ ظلّه بعيدًا عن الشمس."
  ]
 },
 "lighthouse": {
  "1": [
   "Frame a horizon just below halfway. Draw a vertical at the right third.",
   "ارسم إطارًا. ضع الأفق تحت الوسط بقليل وخطًا رأسيًا خفيفًا عند الثلث الأيمن."
  ],
  "2": [
   "Draw a big morning sun on the left. Cover one edge with a cloud.",
   "ارسم شمس الصباح كبيرة على اليسار. غطّ طرفًا منها بغيمة."
  ],
  "4": [
   "Draw a dark point of land from the left. Stop just below the horizon.",
   "مدّ لسانًا داكنًا من اليابسة من اليسار. توقّف تحت الأفق بقليل."
  ],
  "5": [
   "Zigzag a big cliff in front. Put its base well below the far shore.",
   "ارسم جرفًا قريبًا بخطوط كبيرة متكسّرة. ضع قاعدته أسفل الشاطئ البعيد بكثير."
  ],
  "6": [
   "Wind a strip of grass over the cliff. Keep a flat spot for the tower.",
   "ارسم شريط عشب متعرّجًا فوق الجرف. اترك مكانًا مستويًا للمنارة."
  ],
  "7": [
   "Centre the tower on the upright line. Widen the bottom.",
   "وسّط المنارة على الخط الرأسي. وسّع قاعدتها أكثر من قمّتها."
  ],
  "9": [
   "Draw a small lamp room on a wide ledge. Split its glass into three panes.",
   "ارسم غرفة ضوء صغيرة على حافة عريضة. قسّم زجاجها إلى ثلاثة ألواح."
  ],
  "10": [
   "Add a pointed lamp roof, a small arched door and a round window below.",
   "ارسم سقفًا مدبّبًا للمصباح وتحته بابًا مقوّسًا صغيرًا ونافذة دائرية."
  ],
  "11": [
   "Curve a path from the door. Widen it slowly as it comes towards you.",
   "ارسم طريقًا منحنيًا من الباب. وسّعه تدريجيًا كلما اقترب منك."
  ],
  "12": [
   "Draw a tiny boat in the bay. Use two different triangles for full sails.",
   "ارسم قاربًا صغيرًا في الخليج. ارسم شراعين منتفخين بمثلّثين مختلفين."
  ],
  "14": [
   "Draw the near bank across the bottom. Add tall flowers in front.",
   "ارسم الضفّة القريبة أسفل المشهد. أضف أزهارًا طويلة في المقدّمة."
  ],
  "15": [
   "Erase guides. Shade the tower’s right side. Slant cracks across the rocks.",
   "امسح خطوط المساعدة. ظلّل يمين المنارة وارسم شقوقًا مائلة في الصخور."
  ]
 },
 "fateh": {
  "1": [
   "Draw a frame. Mark the vanishing point three quarters down the centre.",
   "ارسم إطارًا. حدّد نقطة التلاشي بعد ثلاثة أرباع خط الوسط من الأعلى."
  ],
  "2": [
   "Space marks evenly along the bottom. Join them lightly to the dot.",
   "وزّع علامات بالتساوي أسفل الإطار. صِلها بنقطة التلاشي بخطوط خفيفة."
  ],
  "3": [
   "Trace the tile lines up to the steps. Bring distant rows closer together.",
   "حدّد فواصل البلاط حتى الدرج. قرّب الصفوف البعيدة من بعضها."
  ],
  "4": [
   "Space towers evenly. Mark shoulders, balcony bases and a wide dome box.",
   "وازن المئذنتين. حدّد الكتفين وأسفل الشرفتين ومستطيلًا عريضًا للقبّة."
  ],
  "5": [
   "Start both towers wide. Slope in to thinner tops. Add upright edges.",
   "ابدأ المئذنتين عريضتين. أمِل الكتفين للداخل ثم تابع بقسم أضيق وحواف رأسية."
  ],
  "6": [
   "Draw a slim arched window in each part. Add a ledge under the upper one.",
   "ارسم نافذة طويلة مقوّسة في كل جزء. أضف حاملًا حجريًا تحت النافذة العليا."
  ],
  "7": [
   "Widen each tower into one balcony. Curve the lines to make it look round.",
   "وسّع كل مئذنة لتشكّل شرفة واحدة. قوّس الخطوط لتبدو الشرفة مستديرة."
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
   "Fit the dome in its box. Curve ribs from top to rim, more at the sides.",
   "ارسم القبّة في المستطيل. مدّ أضلاعها من القمّة وزد تقوّسها عند الجانبين."
  ],
  "11": [
   "Step walls down on both sides. Pair small arched windows between corners.",
   "اخفض الجدران على درجات من الجانبين. ارسم أزواج نوافذ مقوّسة بين الزوايا."
  ],
  "12": [
   "Draw a low wall in front of both towers, with a small dome at each end.",
   "ارسم جدارًا منخفضًا أمام المئذنتين وقبّة صغيرة عند كل طرف."
  ],
  "13": [
   "Leave the entrance open. Space six tall arches evenly on each side.",
   "اترك مكانًا للمدخل. وزّع ست فتحات مقوّسة طويلة بالتساوي على كل جانب."
  ],
  "14": [
   "Draw a tall entrance rectangle. Let its dome cover the big dome’s base.",
   "ارسم مستطيلًا عاليًا للمدخل. اجعل قبّته الصغيرة تحجب أسفل القبّة الكبيرة."
  ],
  "15": [
   "Join two curves at a point over the door. Repeat inside for depth.",
   "صِل قوسين في قمّة فوق الباب. كرّر القوس من الداخل لإظهار العمق."
  ],
  "16": [
   "Halve the door. Hang a lantern above. Add a row of squares on each side.",
   "اقسم الباب نصفين. علّق فانوسًا فوقه وزيّن الجانبين بصفّ من المربّعات."
  ],
  "17": [
   "Erase guides. Cross lines for diamonds. Add tiny points around the dome.",
   "امسح خطوط المساعدة. قاطع خطوطًا لمعيّنات النوافذ وزخرف القبّة برؤوس صغيرة."
  ],
  "18": [
   "Widen steps towards you. Aim the seams at the vanishing point.",
   "وسّع الدرجات القريبة منك. وجّه فواصلها نحو نقطة التلاشي."
  ],
  "19": [
   "Set a lamp each side below the steps. Curve low bushes around the corners.",
   "ضع مصباحًا على كل جانب أسفل الدرج. ارسم شجيرات منخفضة حول الركنين."
  ],
  "20": [
   "Light is left. Curve the dome shading. Cast lamp and porch shadows right.",
   "الضوء من اليسار. ظلّل القبّة بأقواس ومدّ ظلال المدخل والمصباحين لليمين."
  ]
 },
 "fort": {
  "1": [
   "Frame a horizon just below halfway. Mark its dot just right of centre.",
   "ارسم إطارًا. ضع الأفق تحت الوسط بقليل ونقطة التلاشي إلى يمين الوسط قليلًا."
  ],
  "2": [
   "Join the dot to the bottom twice. Add two gentler slopes for the rails.",
   "مدّ خطّين من النقطة لأسفل الإطار. أضف خطّين أقل ميلًا للسياجين."
  ],
  "3": [
   "Mark a tall axis left, a short one right. Compare widths with flat ovals.",
   "حدّد محورًا طويلًا يسارًا وقصيرًا يمينًا. قارن العرضين ببيضاويين مسطّحين."
  ],
  "4": [
   "Join towers with a low wall. Step up behind the gate. Vary the stone edges.",
   "صِل البرجين بجدار منخفض. ارفعه خلف المدخل ونوّع حواف الحجارة القديمة."
  ],
  "5": [
   "Widen the gate walls at the base. Add a thin sloping face on the left.",
   "وسّع جدارَي البوّابة عند القاعدة. أظهر السُمك بوجه مائل ضيّق يسارًا."
  ],
  "6": [
   "Above the dot, join two upright sides with a round arch. Repeat inside.",
   "فوق النقطة، صِل جانبين رأسيين بقوس مستدير. كرّره من الداخل."
  ],
  "7": [
   "Shift the next arch a bit left. Darken the tunnel. Leave a sliver of light.",
   "حرّك الفتحة التالية قليلًا لليسار. غمّق الممر واترك خيط ضوء في آخره."
  ],
  "8": [
   "Widen both tower bases. Bow them down towards you, more on the near tower.",
   "وسّع قاعدتي البرجين. قوّسهما لأسفل نحوك وزد الانحناء في البرج القريب."
  ],
  "9": [
   "Curve both ledges up above eye level. Repeat below to show thickness.",
   "قوّس الحافّتين فوق مستوى النظر لأعلى. كرّر القوس تحتهما لإظهار السُمك."
  ],
  "10": [
   "Draw slim dark slots around the rims. Narrow them near the sides.",
   "ارسم فتحات داكنة رفيعة حول الحواف. ضيّقها عند الجانبين."
  ],
  "11": [
   "Light is top right. Shade each tower’s left third. Darken under the ledges.",
   "الضوء من أعلى اليمين. ظلّل الثلث الأيسر من كل برج وغمّق تحت الحواف."
  ],
  "12": [
   "Stagger a few seams. Curve them up at the top and down at the base.",
   "نوّع أماكن فواصل الحجارة. قوّسها لأعلى قرب القمّة ولأسفل قرب القاعدة."
  ],
  "13": [
   "Raise a pole. Wave both flag edges alike. Add five white points on red.",
   "ارفع سارية. موّج حافّتَي العلم معًا وأضف خمسة رؤوس بيضاء على الأحمر."
  ],
  "14": [
   "Follow guides. Widen the bridge from gate to frame. Extend the rail lines.",
   "اتبع خطوط المساعدة. وسّع الجسر من البوّابة للإطار ومدّ خطّي السياج."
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
   "Join the posts towards the dot. Fit an X into each shrinking gap.",
   "صِل الأعمدة باتجاه نقطة التلاشي. ارسم دعامتين متقاطعتين في كل فراغ يضيق."
  ],
  "18": [
   "Erase guides. Cast the right rail’s shadow left. Widen it near you.",
   "امسح خطوط المساعدة. مدّ ظل السياج الأيمن يسارًا على الألواح ووسّعه قربك."
  ],
  "19": [
   "Overlap stones below the tower. Light each top and darken one side.",
   "ارسم أحجارًا متداخلة تحت البرج. أضئ أعلاها وغمّق جانبًا من كل حجر."
  ],
  "20": [
   "Put a low sun on the right. Draw each distant bird with two short curves.",
   "ضع الشمس منخفضة يمينًا. ارسم كل طائر بعيد بقوسين قصيرين."
  ]
 },
 "skyline": {
  "1": [
   "Draw a wide frame. Leave the bottom quarter below the shore for water.",
   "ارسم إطارًا عريضًا. ضع الشاطئ بحيث تترك الربع السفلي للماء."
  ],
  "2": [
   "Set a low sun on the left. Mark a faint upright line just right of centre.",
   "ضع شمسًا منخفضة يسارًا. ارسم خطًا رأسيًا خفيفًا للبرجين يمين الوسط قليلًا."
  ],
  "3": [
   "Sketch the distant roofs lightly. Vary their heights behind the towers.",
   "ارسم الأسطح البعيدة بخطوط خفيفة. نوّع ارتفاعاتها خلف البرجين."
  ],
  "4": [
   "From the left mark, bow the tower out. Draw its inner edge straight down.",
   "ابدأ من العلامة اليسرى. قوّس حافة البرج الخارجية وأنزل الداخلية باستقامة."
  ],
  "5": [
   "Mirror the sail. Match both tips. Keep a narrow gap all the way down.",
   "اعكس شكل الشراع حول الخط. حاذِ القمّتين واترك فراغًا ضيّقًا حتى الأسفل."
  ],
  "6": [
   "Start the glass below each tip. Go to the base. Leave the outer rim bright.",
   "ابدأ الزجاج تحت كل قمّة ومدّه للقاعدة. اترك الحافة الخارجية مضيئة."
  ],
  "7": [
   "Add three short bridges. Check their spacing against the towers’ height.",
   "ارسم ثلاثة جسور قصيرة. قارن المسافات بينها بارتفاع البرجين."
  ],
  "8": [
   "Centre three blades per bridge. Turn each set a bit. Keep clear of glass.",
   "وسّط مروحة بثلاث شفرات على كل جسر. أدِر كلًا قليلًا دون لمس الزجاج."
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
   "Overlap the bases with bigger buildings in front. Use bold outlines.",
   "ارسم مباني أقرب وأكبر تحجب القاعدتين. ثقّل خطوطها الخارجية."
  ],
  "12": [
   "Reflect each tower straight below it in short, staggered dark strips.",
   "ارسم انعكاس كل برج تحته مباشرة بشرائط داكنة قصيرة ومتفاوتة المواضع."
  ],
  "13": [
   "Draw a small boat over the sun’s reflection. Thicken the near side.",
   "ارسم قاربًا صغيرًا أمام انعكاس الشمس. زِد سُمك الجانب القريب."
  ],
  "14": [
   "Raise the mast past the shore. Curve a big sail with a smaller one behind.",
   "مدّ الصاري فوق خط الشاطئ. قوّس شراعًا كبيرًا وضع آخر أصغر خلفه."
  ],
  "15": [
   "Shade the sail’s low fold. Warm the sunlit edge. Add a dark reflection.",
   "ظلّل ثنيّة الشراع السفلى. دفّئ لون الحافة المشمسة وأضف انعكاسًا داكنًا."
  ],
  "16": [
   "Erase guides. Widen ripples near you. Leave broken light under the sun.",
   "امسح خطوط المساعدة. وسّع التموجات القريبة. اترك شريط ضوء متقطّع تحت الشمس."
  ],
  "17": [
   "Add birds in the open sky. Check the boat stands out from the pale roofs.",
   "أضف طيورًا في السماء. تأكّد أن القارب يبرز أمام الأسطح البعيدة الفاتحة."
  ]
 },
 "reef": {
  "1": [
   "Draw a wide frame underwater. Mark a low central dot for the sand path.",
   "ارسم إطارًا عريضًا تحت الماء. ضع نقطة منخفضة في الوسط للممر الرملي."
  ],
  "5": [
   "Draw three small fish far away. Make the highest one smallest.",
   "ارسم ثلاث سمكات صغيرة بعيدة. اجعل أعلاها أصغرها."
  ],
  "8": [
   "Add a fin over the first stripe. Curve bubbles up towards the light.",
   "ارسم زعنفة فوق الخط الأول. مدّ صفّ فقاعات منحنيًا نحو الضوء."
  ],
  "10": [
   "Overlap three long leaves on the right. Bend their tips with the current.",
   "ارسم ثلاث أوراق طحالب طويلة متداخلة يمينًا. اثنِ أطرافها مع التيّار."
  ],
  "12": [
   "Shade under the rocks. Add pebbles that get smaller in the distance.",
   "ظلّل أسفل الصخور. ارسم حصًى يصغر كلما ابتعد."
  ],
  "13": [
   "Erase the guide. Break up the ripples above. Leave a slanting ray of light.",
   "امسح خط المساعدة. ارسم تموّجات متقطّعة في الأعلى واترك شعاع ضوء مائلًا."
  ]
 }
};
