// Sweet treats. A flat ring, a slice with layers, then a stack of ellipses.
(()=>{
const {lesson,p,e,c,r,l,fill,shade,guide,solid,group,repeat}=DoodleArt;
const ink='#352942',cream='#fff9df',gold='#ffbb41',pink='#ff7ca5',red='#e23d60',sky='#8de6ef',green='#2fc5ad';
const dot=(x,y,n,f)=>c(x,y,n,f,0);
const paint=(d,w,col)=>l(d,w).replace('fill="none"','fill="none" stroke="'+col+'"');
const sparkle=(x,y,s,col)=>group('translate('+x+' '+y+') scale('+s+')',fill('M0 -21Q3 -4 16 0Q3 4 0 21Q-3 4 -16 0Q-3 -4 0 -21',col));
{
 const top='M91 233Q83 183 128 157Q144 99 208 104Q249 50 305 89Q375 79 387 143Q445 179 424 233';
 const base='M424 233Q448 297 376 323Q361 383 304 368Q261 415 206 373Q134 386 131 312Q72 285 91 233';
 const sprinkles=['M166 168L187 151M237 125L260 133M315 121L335 141','M141 224L159 238M356 187L385 181M155 275L183 271','M182 316L204 332M265 348L282 326M338 296L367 292'];
 const candy=[sky,cream,gold,green,sky,gold,cream,green,sky];
 lesson('doughnut',1,['Sprinkle doughnut','دونات مزيّنة'],[
  ['Draw a big circle.','ارسم دائرة كبيرة.',e(265,422,148,13,'#f2dac9',0)+c(260,232,191,'#f9ad4d',7)],
  ['Make a small round hole in the middle.','ارسم فتحة دائرية صغيرة في الوسط.',c(260,232,56,'#fff6e4',6)],
  ['Draw a wavy icing line just inside the top half.','ارسم خطًّا متموّجًا للكريمة داخل النصف العلويّ.',fill(top+base.slice(8)+'Z M204 232A56 56 0 1 1 316 232A56 56 0 1 1 204 232Z',pink).replace('stroke="none"','stroke="none" fill-rule="evenodd"')+l(top,5)],
  ['Continue around the bottom. Meet the first wave.','تابع التموجات في الأسفل حتى تصل إلى أوّل موجة.',l(base,5)],
  ['Draw three short sprinkles above the hole.','ارسم ثلاث شرطات قصيرة فوق الفتحة.',l(sprinkles[0],13)],
  ['Add more on the sides. Tip each one a different way.','أضف شرطات على الجانبين. أمِل كلّ واحدة في اتجاه مختلف.',l(sprinkles[1],13)],
  ['Finish with a few sprinkles at the bottom.','أكمل الزينة ببضع شرطات في الأسفل.',l(sprinkles[2],13)]
 ],fill('M94 316Q207 468 366 360Q420 326 443 266Q415 409 272 419Q152 426 94 316','#c97635')+
 fill('M208 221A53 53 0 0 1 312 222Q263 183 208 221Z','#ca6c35')+
 paint('M157 140Q171 121 205 120M105 213Q103 194 126 179',8,'#ffcbd3')+
 sprinkles.join('').match(/M[^M]+/g).map((d,i)=>paint(d,7,candy[i])).join('')+sparkle(70,62,1,gold)+sparkle(454,351,.7,green),
 [0,'Leave room all around the small circle for icing and sprinkles.','اترك مكانًا حول الدائرة الصغيرة للكريمة والزينة.','Invent your own icing and sprinkle shapes.','زيّن الدونات بأشكال من خيالك.']);
}
{
 const top='M66 219L353 129Q433 170 449 263Z';
 const sponge='M66 219V356L449 400V263';
 const icing='M66 219L449 263V292Q431 310 413 293Q395 279 377 295Q357 310 340 288Q323 271 306 286Q286 303 267 279Q251 262 233 280Q215 294 194 270Q177 257 159 271Q138 284 118 262Q95 247 66 259Z';
 const stripe='M66 292L449 336V362L66 318Z';
 lesson('cake',2,['Birthday cake slice','قطعة كعك عيد الميلاد'],[
  ['Draw two lines from one point on the left. Open them to the right.','من نقطة واحدة على اليسار ارسم خطّين يتباعدان نحو اليمين.',group('rotate(6 262 375)',e(262,375,210,16,'#ebc6be',0))+l('M66 219L353 129M66 219L449 263',5.5)],
  ['Join the free ends with a rounded edge.','صِل الطرفين بقوس للخارج.',fill(top,'#ffd7e5')+l('M353 129Q433 170 449 263',5.5)],
  ['Drop two straight sides from the ends of the lower line.','من طرفَي الخطّ السفليّ، ارسم خطّين مستقيمين إلى أسفل.',l('M66 219V356M449 263V400',5.5)],
  ['Join the bottoms. Match the slope above.','صِل الطرفين السفليّين بنفس ميل الخطّ الذي فوقهما.',fill(sponge+'Z','#ab573f')+l('M66 356L449 400',5.5)],
  ['Draw a band of cream across the middle. Keep the same tilt.','ارسم شريط كريمة في الوسط. حافظ على الميل نفسه.',p(stripe,cream,4.2)],
  ['Make the icing drip in little waves along the top edge.','ارسم الكريمة تتدلّى بأمواج صغيرة من الحافّة العليا.',p(icing,pink,4.5)],
  ['Stand one tall candle on top. Round the bottom a little.','ارسم شمعة طويلة فوق الكعكة. قوّس أسفلها قليلًا.',p('M271 189V81H313V189Q292 202 271 189Z',green,5)],
  ['Add three slanted stripes and a short wick.','أضف ثلاثة خطوط مائلة وفتيلًا قصيرًا.',l('M271 122L313 94M271 152L313 124M271 182L313 154M292 81V65',4)],
  ['Draw a flame like a teardrop with a bent tip.','ارسم لهبًا يشبه قطرة بطرف منحنٍ.',p('M292 68C263 67 270 39 302 19C295 44 315 42 309 58Q305 68 292 68Z',gold,4.5)],
  ['Add a round cherry beside the candle. Curl a stem up from it.','ارسم حبّة كرز مستديرة بجوار الشمعة ومدّ منها عودًا منحنيًا.',c(368,195,29,red,4.5)+l('M367 173Q370 136 401 117',4.5)]
 ],fill('M70 263Q97 250 119 270Q143 290 160 277Q180 263 198 282Q219 302 235 288Q252 270 269 288Q292 313 308 294Q325 278 345 298Q364 318 378 302Q395 288 410 301Q431 317 446 300V313Q423 326 406 310L70 272Z','#7c3438')+
 fill('M70 322L446 365V375L70 332Z','#743036')+
 [0,1,2].map(i=>group('translate(0 '+30*i+')',fill('M274 106L310 83V94L274 117Z','#b9f9df'))).join('')+
 fill('M291 65Q280 60 295 43Q304 66 291 65',cream)+paint('M351 190Q352 180 360 179M129 212L230 180',6,cream)+
 repeat(8,i=>dot(95+i*46,344+i*5.2+(i%3)*4,3.2,'#e28558'))+sparkle(158,104,1,gold)+sparkle(446,107,.68,green),
 [2,'Compare the layers at each end. Are the stripes just as wide on the left?','قارن الطبقات عند الطرفين. هل لها السُمك نفسه على اليسار؟','Design a slice with your favourite fruit on top.','زيّن قطعة الكعك بفاكهتك المفضّلة.']);
}
{
 
 const tier='M88 161C76 218 120 268 260 268C400 268 444 218 432 161';
 

 
 const extra='M92 205C49 250 117 308 260 308C402 308 477 250 428 205';
 const last='M84 245C42 291 124 352 260 352C394 352 476 294 438 245';
 const plate='M72 271C-15 284 4 395 260 395C516 395 535 284 449 271';
 const syrup='M296 234Q279 222 254 232V253Q252 275 236 270Q221 269 219 253V220Q186 198 163 195Q109 188 137 148Q169 117 243 127Q286 107 342 134Q408 129 380 173Q360 205 334 220V264Q334 296 314 297Q296 295 296 266V234Z';
 lesson('pancakes',3,['Pancake stack','فطائر البان كيك'],[
  ['Draw a light upright guide. Cross it about a third of the way down.','ارسم خطًّا رأسيًّا خفيفًا. اقطعه بخطّ أفقيّ عند الثلث العلويّ.',fill('M31 312C24 452 496 452 490 312Z',green)+fill(plate+'Z',sky)+fill(last+'Z','#edab59')+fill(extra+'Z','#ffc466')+fill(tier+'Z','#ffcd75')+guide('M260 52V404M65 161H455')],
  ['Fit a wide, flat oval across the guide.','ارسم شكلًا بيضاويًّا عريضًا ومسطّحًا على الخطّ الأفقيّ.',e(260,161,172,67.5,'#db7d32',5)],
  ['Drop round sides from the oval. Follow its bottom curve.','مدّ الجانبين بقوس نحو الأسفل. اتبع انحناءة الشكل من تحت.',l(tier,4.6)],
  ['Tuck another pancake under the first. Show only its front.','أضف فطيرة ثانية تحت الأولى. ارسم ما يظهر منها في الأمام فقط.',l(extra,4.6)],
  ['Add a third pancake. Keep the edges lined up.','أضف فطيرة ثالثة. حافظ على محاذاة الحوافّ.',l(last,4.6)],
  ['Loop a wide plate behind the stack. Erase your guides.','ارسم طبقًا عريضًا حول الفطائر. امسح الخطوط الخفيفة.',l(plate,4.5)],
  ['Curve the plate rim down a little to show its thickness.','ارسم قوسًا آخر أسفل حافّة الطبق ليظهر سُمكها.',l('M26 313C24 452 496 452 494 313',4.5)],
  ['Start a wavy pool of syrup on top. Leave the front open.','ابدأ برسم بقعة شراب متموّجة في الأعلى. اترك المقدّمة مفتوحة.',l('M137 148Q169 117 243 127Q286 107 342 134Q408 129 380 173',4)],
  ['On the right, let a long drip run down and curve back up.','على اليمين، مدّ قطرة طويلة نحو الأسفل ثم عُد بقوس إلى الأعلى.',l('M380 173Q360 205 334 220V264Q334 296 314 297Q296 295 296 266V234',4)],
  ['Add a shorter drip. Close the pool and erase lines inside it.','أضف قطرة أقصر. أغلِق البقعة وامسح الخطوط داخلها.',p(syrup,'#ac4922',4)],
  ['Draw a tilted square of butter. Flatten it to fit the top.','ارسم مربّع زبدة مائلًا. اجعله مسطّحًا مثل سطح الفطيرة.',p('M196 136L255 102L333 123L276 163Z','#fff399',4)],
  ['Give it a thick edge along the two sides facing you.','أضف حافّة سميكة للجانبين القريبين منك.',p('M196 136V158L276 185L333 145V123L276 163Z',gold,4)+l('M276 163V185',4)],
  ['Draw short curved gleams on the syrup.','ارسم لمعات قصيرة منحنية على الشراب.',l('M150 159Q142 182 176 183M354 152Q374 149 355 172M320 238V270',5)]
 ],paint('M150 159Q142 182 176 183M354 152Q374 149 355 172M320 238V270',5,'#ffcd57')+
  paint('M124 221Q146 240 176 242M117 260Q149 282 196 286M121 303Q142 322 190 328M78 343Q94 358 140 367',5,cream)+
  fill('M218 133L255 108L311 123L257 118Z',cream)+dot(320,281,4,'#ffcd57')+sparkle(76,100,.83,gold)+sparkle(419,56,1,green)+sparkle(457,145,.72,pink),
 [4,'The syrup covers the pancake edges. Where do the curved lines start again?','يغطّي الشراب حوافّ الفطائر. أين تظهر الخطوط المقوّسة من جديد؟','Invent a tall stack with berries between the pancakes.','ارسم برجًا من الفطائر وبين طبقاته حبّات توت.']);
}
})();
