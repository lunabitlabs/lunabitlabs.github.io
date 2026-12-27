// Dinosaur World. Start with a track, then build animals and their surroundings.
(()=>{
const {lesson,p,e,c,r,l,fill,guide,group,repeat,shade}=DoodleArt;
const ink='#352942',white='#fffbea',sun='#ffc348',coral='#fe7660',sea='#24857e';
const mirror=s=>group('translate(520 0) scale(-1 1)',s);
const dot=(x,y,n,col)=>c(x,y,n,col,0);
const glint=(d,col,w)=>l(d,w).replace('fill="none"','fill="none" stroke="'+col+'"');
const at=(x,y,a,s)=>group('translate('+x+' '+y+') rotate('+a+')',s);
{
 const heel='M164 310C164 436 356 436 356 310';
 const side='M164 310C133 262 51 213 100 171Q137 139 210 226';
 const middle='M210 226C204 156 199 92 260 92C321 92 316 156 310 226';
 const claw='M206 236C185 204 127 151 102 191Q111 155 151 181Q179 196 206 236Z';
 const sand=fill('M53 249C33 159 141 154 175 99C221 25 314 54 346 117C384 180 486 160 470 273C456 382 345 363 331 403C304 453 190 437 152 364Q68 334 53 249Z','#ffe1a4');
 lesson('footprint',1,['Dinosaur footprint','أثر قدم ديناصور'],[
  ['Draw a wide U near the bottom for the heel.','ارسم قوسًا واسعًا مثل الكوب أسفل الصفحة للكعب.',sand+fill(heel+'C387 262 469 213 420 171Q383 139 310 226C316 156 321 92 260 92C199 92 204 156 210 226Q137 139 100 171C51 213 133 262 164 310Z','#42bfa4')+l(heel,7)],
  ['From the left end, loop a long toe out to the left.','ابدأ من الطرف الأيسر. ارسم إصبعًا طويلة تتّجه إلى اليسار.',l(side,7)],
  ['Draw a matching toe on the right.','ارسم إصبعًا مثلها على اليمين.',mirror(l(side,7))],
  ['Join the toes with a tall arch for the middle toe.','صِل الإصبعين بقوس طويل للإصبع الوسطى.',l(middle,7)],
  ['Draw a little triangle above the middle toe.','ارسم مثلّثًا صغيرًا فوق الإصبع الوسطى.',p('M238 72L260 29L282 72Z',sun,6)],
  ['Tilt a triangle over each side toe.','ارسم مثلّثًا مائلًا فوق كلّ إصبع جانبيّة.',p('M70 172L49 127L98 142Z',sun,6)+mirror(p('M70 172L49 127L98 142Z',sun,6))],
  ['Draw a little smile just inside the heel.','ارسم ابتسامة صغيرة داخل الكعب.',l('M214 337Q260 381 306 337',6)]
 ],l(heel,7)+l(middle,7)+l(side,7)+mirror(l(side,7))+fill(claw,sea)+mirror(fill(claw,sea))+
 fill('M216 207C211 135 222 96 260 96Q293 95 305 140Q269 108 242 140Q226 161 216 207',sea)+
 fill('M173 341Q253 427 345 348Q317 404 256 400Q194 398 173 341','#93e198')+
 glint('M214 337Q260 381 306 337','#dbffac',6)+dot(187,302,8,'#93e198')+dot(201,320,4,'#93e198')+
 dot(69,264,9,'#eba550')+dot(84,279,5,'#eba550')+dot(410,338,7,'#eba550')+dot(426,325,4,'#eba550'),
 [3,'Look at the two side toes. Can you make them point away from each other?','انظر إلى الإصبعين الجانبيّتين. هل يمكنك رسمهما في اتّجاهين متعاكسين؟','Make a trail of footprints. Where does it lead?','ارسم آثار أقدام متتالية. إلى أين تقودك؟']);
}
{
 const leaf='#9ddb6b',dark='#53b778',peach='#ff8957',gold='#ffbe47',chin='#ffefb7';
 const head='M48 245C48 184 82 151 136 153C190 153 222 196 217 250Q216 323 129 326Q28 327 32 275Q32 258 48 245Z';
 const hump='M199 186C245 102 351 121 387 203Q439 299 487 228Q493 313 371 319Q296 359 179 312';
 const foot1='M227 302L226 346Q204 371 237 371H264Q279 370 278 347L274 314';
 const foot2='M303 324Q290 357 316 365H349Q366 365 361 344Q349 310 362 280';
 const patch=(x,y,n)=>c(x,y,n,'#339473',3.6);
 const eye=(x,y,n)=>e(x,y,n,n*1.27,ink,0,'solid')+dot(x-3,y-5,n*.39,white);
 const plate=(d,col)=>p(d,col,4.6);
 lesson('stego',2,['Baby stegosaurus','ستيجوسورس صغير'],[
  ['Draw a round head. Let the cheek bulge out on the left.','ارسم رأسًا مستديرًا واجعل الخدّ يبرز قليلًا على اليسار.',e(276,372,166,12,'#ecd4b9',0)+p(head,leaf,5.5)],
  ['Add two oval eyes. Leave a dot of light in each.','ارسم عينين بيضاويّتين واترك نقطة ضوء في كلّ عين.',eye(83,231,11)+eye(157,228,15)],
  ['Draw two dots for the nose and a smile below.','ارسم نقطتين للأنف وابتسامة تحتهما.',c(71,262,3.7,ink,0,'solid')+c(100,263,3.7,ink,0,'solid')+l('M76 288Q108 307 133 277',5)],
  ['Start behind the head. Draw a high arch for the back.','ابدأ من خلف الرأس وارسم قوسًا عاليًا للظهر.',fill(hump+'Q215 293 217 250Q220 209 199 186Z',leaf)+l('M199 186C245 102 351 121 387 203',5.5)],
  ['Sweep down and up to a point. Curl back under the tail.','انزل ثم اصعد إلى طرف مدبّب. عُد بقوس تحت الذيل.',l('M387 203Q439 299 487 228Q493 313 371 319',5.5)],
  ['Draw a low curve from the tail to the cheek for the tummy.','ارسم قوسًا منخفضًا للبطن يبدأ من الذيل وينتهي عند الخدّ.',l('M371 319Q296 359 179 312',5.5)],
  ['Add two short legs. Erase the tummy line inside them.','أضف ساقين قصيرتين. امسح خطّ البطن داخلهما.',p(foot1,leaf,5.2)+p(foot2,leaf,5.2)],
  ['Put two big triangles on the back. Round the tips.','ارسم مثلّثين كبيرين على الظهر ودوّر قمّتيهما.',plate('M199 186Q161 96 182 97Q219 101 252 139Q219 151 199 186Z',peach)+plate('M247 141Q242 51 269 54Q317 69 326 144Q286 126 247 141Z',gold)],
  ['Add two smaller triangles down the slope.','ارسم مثلّثين أصغر على الجزء المنحدر من الظهر.',plate('M322 142Q363 77 379 98Q392 122 371 176Q351 152 322 142Z',peach)+plate('M370 175Q427 136 430 160Q427 193 398 224L387 203Q377 182 370 175Z',gold)],
  ['Fit two tiny spikes on the tail.','أضف شوكتين صغيرتين فوق الذيل.',plate('M398 224Q453 198 444 218L423 251Q407 239 398 224Z',peach)+plate('M427 253Q464 217 463 236L459 257Q443 263 427 253Z',gold)],
  ['Finish with three round spots on the side.','أضف ثلاث بقع مستديرة على الجانب.',patch(252,201,15)+patch(300,183,10)+patch(331,215,17)]
 ],fill('M35 274C52 246 113 249 152 268Q172 277 200 286Q177 319 127 323Q34 326 35 274Z',chin)+
 fill('M51 238Q52 164 127 157Q76 168 51 238M215 169Q249 128 298 137Q252 139 215 169','#d6f397')+
 fill('M216 221Q250 293 206 320L184 313Q224 290 216 221Z',dark)+l('M217 233Q226 295 179 314',5.5)+
 fill('M364 283Q369 298 365 316Q461 313 479 261Q441 306 364 283M277 311Q288 321 301 321L298 331L279 331Z',dark)+
 fill('M312 363Q299 356 305 329L317 321Q311 351 331 362M228 347L229 311Q242 363 256 368H234Q218 366 228 347Z',dark)+
 e(178,263,16,8,'#ff9b73',0)+c(71,262,3.7,ink,0)+c(100,263,3.7,ink,0)+l('M76 288Q108 307 133 277',5)+
 glint('M192 111L212 128M269 73Q286 84 288 101M373 110L368 130M411 165L400 177','#ffe79b',5),
 [4,'The head hides part of the back. Stop the back line when it reaches the head.','يخفي الرأس جزءًا من الظهر. أوقِف خطّ الظهر عند حافّة الرأس.','Draw a baby stegosaurus playing with a ball.','ارسم ستيجوسورس صغيرًا يلعب بالكرة.']);
}
// The long crest and toothless bill distinguish this flyer from a bird.
{
 const rust='#bb4750',apricot='#ff9955',gold='#ffd158',mint='#41c3b9',dark='#265976';
 const backWing='M210 256Q179 213 174 152Q241 78 394 27Q286 102 302 254Z';
 const beak='M153 229Q110 242 27 310Q121 296 205 254Z';
 const face='M153 229Q160 160 223 168Q287 156 355 139Q342 159 244 206Q238 225 252 235L212 267L196 253Q169 248 153 229Z';
 const trunk='M252 235Q304 245 353 283Q317 322 244 308Q202 294 193 253';
 const wing='M233 271Q277 285 314 259Q376 276 493 414Q377 342 327 342Q310 331 289 331Q252 326 233 271Z';
 const edge='M251 284Q285 301 316 272Q400 322 477 402';
 const highEdge='M190 168L188 156Q272 81 373 37';
 const foot='M0 0L36 9L49 6M36 9L48 12M36 9L45 18';
 const swoop='M42 197Q82 145 137 126M46 165Q81 134 107 125M67 366Q128 387 181 369';
 const lines=(x,y,n)=>at(x,y,n,l(foot,3.8));
 const sky=fill('M61 351C4 219 107 147 192 159C283 129 399 62 456 157Q520 257 418 352Q304 438 239 385Q106 436 61 351Z','#cdeff5');
 lesson('pteranodon',3,['Pteranodon in flight','بتيرانودون طائر'],[
  ['Draw a light oval for the body. Tilt it down to the right.','ارسم بخفّة شكلًا بيضاويًّا للجسم وأمِلْه إلى أسفل اليمين.',sky+at(274,269,15,e(0,0,81,40,'none',2,'guide'))],
  ['Mark a head circle on the left. Extend a guide for the beak.','حدّد الرأس بدائرة يسارًا. مدّ خطًّا خفيفًا للمنقار.',c(196,211,44,'none',2,'guide')+guide('M196 211L27 310')],
  ['Bend the far wing up. Aim its tip at the top right.','اثنِ الجناح البعيد إلى أعلى ومدّ طرفه إلى أعلى اليمين.',fill(backWing,rust)+l('M178 172L174 152Q241 78 394 27',5)],
  ['Curve back to the body. Leave a gap for the crest.','من الطرف، عُد بقوس إلى الجسم واترك فراغًا للعُرف.',l('M394 27Q322 77 306 151M301 176Q298 220 302 254',4.6)],
  ['Trace the back and chest. Leave a gap for the near wing.','تتبّع الظهر والصدر واترك فراغًا للجناح القريب.',fill(trunk+'L205 234Z',mint)+l('M252 235Q304 245 333 269M248 309Q202 294 193 253',5)],
  ['Curve over the head. Sweep the crest back to a point.','ارسم قوس الرأس ثم مدّ العُرف إلى الخلف بطرف مدبّب.',fill(face,mint)+l('M153 229Q160 160 223 168Q287 156 355 139Q342 159 244 206',5)],
  ['Join the head to the body with two short curves.','صِل الرأس بالجسم بقوسين قصيرين.',l('M244 206Q238 225 252 235M153 229Q169 248 196 253',5)],
  ['Make a long pointed beak. Leave it wider near the face.','ارسم منقارًا طويلًا مدبّبًا واجعله عريضًا قرب الوجه.',p(beak,gold,4.8)],
  ['Erase the guides. Draw the mouth line and a tiny nostril.','امسح خطوط المساعدة. ارسم خطّ الفم وفتحة أنف صغيرة.',l('M27 310Q130 277 189 248',3)+e(146,248,5,3,ink,0,'solid')],
  ['Draw a round eye. Shade the pupil around a dot of light.','ارسم عينًا مستديرة. ظلّل البؤبؤ واترك نقطة ضوء.',c(199,211,18,white,4)+c(194,213,12,dark,0,'solid')+c(190,209,4,white,1.5)],
  ['Bend the near wing at the wrist. Reach down to the right.','اثنِ الجناح القريب عند الرسغ ثم مدّه إلى أسفل اليمين.',fill(wing,coral)+l('M233 271Q277 285 314 259Q376 276 493 414',5.5)],
  ['From the tip, sweep back in two curves to close the wing.','من الطرف، عُد بقوسين إلى الجسم وأغلِق الجناح.',l('M493 414Q377 342 327 342Q310 331 289 331Q252 326 233 271',5)],
  ['Draw a narrow strip along the front of each wing.','ارسم شريطًا رفيعًا على طول الحافّة الأماميّة لكلّ جناح.',l(edge,3.6)+l(highEdge,3.4)],
  ['Stretch both feet back. Give each one three little toes.','مدّ القدمين إلى الخلف وارسم لكلٍّ منهما ثلاث أصابع صغيرة.',lines(333,271,-38)+lines(349,282,-26)]
 ],fill('M177 153Q236 85 373 37Q270 79 186 155L188 166L180 169Z',apricot)+
 fill('M200 151L263 161L286 150L228 132L287 141L305 104Z','#ee7156')+
 fill('M173 183Q188 167 223 171L345 143Q284 169 245 195Q223 178 173 183',apricot)+
 fill('M239 171Q312 156 335 145Q284 162 258 182Z',gold)+
 fill('M198 256Q209 286 240 293L245 304Q208 292 198 256Z','#b4f5d8')+
 fill('M54 303Q154 272 190 250L199 254Q127 286 54 303',apricot)+
 fill('M273 276Q303 268 315 262Q381 284 470 393Q351 285 315 270Q294 284 273 286Z',apricot)+
 fill('M258 306Q298 303 317 285Q346 302 369 324L311 308L321 335Q284 321 258 306','#d55252')+
 glint('M69 285Q100 261 135 240',white,3.5)+glint('M190 188Q202 180 216 190','#a7f4dc',4)+glint(swoop,'#6aabc9',4),
 [7,'Compare the tips. The far wing points up and the near wing points down.','قارن بين الطرفين. يتّجه الجناح البعيد إلى أعلى والقريب إلى أسفل.','Draw a pteranodon swooping down to catch a fish.','ارسم بتيرانودون يهبط ليلتقط سمكة.']);
}
// T. rex in profile. A high socket, a deep muzzle and a broad lower jaw.
{
 const skin='#70aa73',bright='#acc95e',light='#dae57c',forest='#41775c',deep='#28605b',cool='#214554',throat='#ffcf7c',ginger='#db8b50',tooth='#fff6cd';
 const nose='M240 76Q222 95 194 97C127 103 104 114 75 128Q37 146 35 199Q34 219 50 231';
 const crown='M240 76Q248 64 255 70Q266 52 278 61Q303 47 315 61Q334 48 348 67C415 75 462 143 470 219Q475 277 499 344';
 const lip='M50 231Q111 215 179 228Q239 238 273 212Q303 194 333 206';
 const jaw='M333 206Q319 252 254 278Q185 301 103 320';
 const chin='M103 320C84 324 105 370 151 369C208 368 284 323 335 316Q385 307 378 228';
 const neck='M287 328Q302 377 324 422Q419 423 499 344';
 const socket='M236 141Q261 112 302 119Q326 127 300 144Q257 163 236 141Z';
 const orbit='M222 141Q238 95 289 94Q322 94 337 119M241 159Q268 177 306 150';
 const joint='M326 156Q350 163 365 189Q369 196 368 204M323 194Q356 202 351 244';
 const nare='M73 163Q82 134 116 143Q113 158 89 163Z';
 const tongue='M154 305Q180 269 237 273Q267 270 307 246Q276 273 250 281Q197 295 154 305Z';
 const down=(x,y,w,h)=>group('translate('+x+' '+y+')',p('M0 0Q0 '+h*.6+' '+w*.66+' '+h+'Q'+w*.77+' '+h*.48+' '+w+' 0',tooth,2.8)+fill('M2 2Q4 5 '+(w-2)+' 4L'+w*.65+' '+(h-5)+'Z','#f2c883'));
 const up=(x,y,w,h)=>group('translate('+x+' '+y+') rotate(-16)',p('M0 0Q0 -'+h*.57+' '+w*.7+' -'+h+'L'+w+' 0',tooth,2.5));
 const back='M301 324Q347 344 370 372Q358 330 369 313Q405 282 390 211Q441 239 455 305L470 365Q414 417 328 418Z';
 const scales=(x,y,n)=>repeat(n,i=>at(x+i*12,y-i%2*3,0,l('M0 0Q4 -7 9 0',1.7)));
 const markings=(x,y,n,col)=>repeat(n,i=>at(x+i*9,y+(i%3)*3,0,dot(0,0,2+i%3,col)));
 const stripes=(x,y,w,h,n)=>repeat(n,i=>l('M'+(x+i*5)+' '+(y-i*1.4)+'l'+w+' '+(h-i*1.2),1.8));
 const skinShape=nose+'Q111 215 179 228Q239 238 273 212Q303 194 333 206Q319 252 254 278Q185 301 103 320C84 324 105 370 151 369C191 369 251 337 287 328Q302 377 324 422Q419 423 499 344Q475 277 470 219C462 143 415 75 348 67Q334 48 315 61Q303 47 278 61Q266 52 255 70Q248 64 240 76Z';
 lesson('trex',4,['T. rex in profile','وجه التيرانوصور من الجانب'],[
  ['Sketch a large circle just right of centre. Mark the eye above its middle.','ارسم دائرة كبيرة يمين الوسط قليلًا. حدّد مكان العين فوق مركزها.',c(303,178,121,'none',2,'guide')+guide('M251 135H291M271 116V151')],
  ['Box in the snout on the left. Slant a jaw guide down to the left.','حدّد الخطم بمستطيل مائل يسارًا. أمِل خطّ الفكّ نحو أسفل اليسار.',guide('M36 226V125L228 92V226ZM347 242L98 339')],
  ['Start above the eye. Slope down to the left and round the nose.','ابدأ فوق العين. انزل بميل إلى اليسار ودوّر طرف الأنف.',fill(skinShape,skin)+l(nose,5)],
  ['Draw a bumpy brow. Curve over the skull and down the neck.','ارسم نتوءات فوق العين. قوّس أعلى الجمجمة وانزل على طول الرقبة.',l(crown,5)],
  ['From the nose, draw a wavy lip. Raise it near the cheek.','من الأنف، ارسم شفة متموّجة وارفعها قرب الخدّ.',l(lip,4.7)],
  ['Curve down from the corner of the mouth. Follow the jaw guide.','من زاوية الفم انزل بقوس واتّبع خطّ الفكّ الخفيف.',fill(lip+'Q319 252 254 278Q185 301 103 320Q186 265 246 227Q194 241 112 235Q71 239 50 231Z','#8d4049')+l(jaw,4.7)],
  ['Round the chin. Sweep back along the jaw, then turn up at the cheek.','دوّر الذقن. ارسم أسفل الفكّ ثم اصعد عند الخدّ.',l(chin,5)],
  ['Curve down from the jaw for the throat. Join the ends of the neck.','ارسم قوسًا من الفكّ إلى أسفل للحلق ثم صِل طرفَي الرقبة.',l(neck,5)],
  ['Draw a dark nostril near the tip. Add a curved fold above it.','ارسم فتحة أنف داكنة قرب الطرف وأضف ثنية مقوّسة فوقها.',p(nare,ink,1.6,'solid')+l('M62 161Q79 126 120 135',2.6)],
  ['Arch a thick brow above the eye mark. Add a short curve below it.','ارسم حاجبًا مقوّسًا سميكًا فوق علامة العين وقوسًا قصيرًا تحتها.',l(orbit,3.7)],
  ['Shape the eye like a leaf. Fit a circle inside it.','ارسم العين مثل ورقة شجر، ثم ارسم دائرة بداخلها.',p(socket,ginger,3.8)+c(271,135,15,sun,2.3)],
  ['Darken the round pupil. Keep a white dot for the light.','لوّن البؤبؤ المستدير بلون داكن واترك نقطة بيضاء للضوء.',c(270,135,9,ink,0,'solid')+c(266,131,3.6,white,1)],
  ['Start with four curved teeth. Make them longer towards the middle.','ابدأ بأربع أسنان مقوّسة وأطِلها كلّما اقتربت من الوسط.',down(53,230,15,18)+down(72,226,17,27)+down(93,224,20,35)+down(117,223,21,42)],
  ['Add smaller teeth along the upper lip. Follow its curve.','أضف أسنانًا أصغر على طول الشفة العليا واتّبع انحناءها.',down(142,224,20,38)+down(166,227,18,30)+down(188,229,16,25)+down(208,230,14,20)+down(225,229,12,15)],
  ['Add a curved tongue. Point the lower teeth up in front of it.','ارسم لسانًا مقوّسًا وأمامه أسنانًا سفلية تتّجه إلى أعلى.',p(tongue,'#fe8582',2.3)+up(112,318,15,18)+up(130,314,17,24)+up(151,308,15,24)+up(170,303,14,22)+up(189,298,12,16)+up(206,293,12,14)],
  ['Erase the guides. Draw two folds where the jaws meet.','امسح خطوط المساعدة. ارسم ثنيتين عند التقاء الفكّين.',l(joint,3)],
  ['Shade under the jaw. Add short slanting strokes for darker areas.','ظلّل تحت الفكّ. أضف خطوطًا مائلة قصيرة للمناطق الأغمق.',shade('M290 330Q353 316 372 290L362 322Q325 343 316 387Z',forest)+stripes(306,331,7,18,7)],
  ['Add little rows of scales on the snout and cheek. Stop when you like.','أضف صفوفًا قصيرة من الحراشف على الخطم والخدّ. توقّف متى شئت.',scales(127,181,4)+scales(139,192,3)+scales(363,134,4)]
 ],fill(back,forest)+
 fill('M340 69Q389 83 401 121L407 156L388 146L415 189Q436 229 417 266Q403 238 385 223Q398 259 376 291Q376 301 375 310L436 379Q469 360 495 343Q474 284 467 211Q449 90 340 69Z',forest)+
 fill('M447 212Q435 228 433 275L452 252L450 297L466 276Q469 329 485 347L494 341Q474 292 466 222L451 173Z',deep)+
 fill('M289 330Q329 331 355 315Q387 302 395 263Q393 307 373 324Q387 375 427 389Q385 420 326 419Z',throat)+
 fill('M293 331Q342 320 367 302Q335 346 323 388Q300 346 293 331Z',ginger)+
 fill('M99 329Q174 347 211 324Q257 310 345 269Q356 272 374 248Q371 301 330 314Q246 335 192 358Q121 383 99 329Z','#e9c172')+
 fill('M100 327Q150 344 246 300Q287 281 317 270Q276 317 199 337Q128 364 100 327Z',forest)+
 fill('M39 207Q63 158 123 134Q149 131 167 132L150 145Q212 137 243 98L258 79L269 67Q256 73 251 71L235 82Q219 99 184 101Q113 107 72 134Q35 155 39 207Z',bright)+
 fill('M80 133Q138 105 203 100Q144 124 80 133M233 100Q263 59 279 64Q301 49 312 65L279 86Q252 82 233 100',light)+
 fill('M129 169Q177 133 203 139L227 164L211 154L206 168L191 156L185 170L176 156L156 166L158 159Z',forest)+
 fill('M42 210Q73 180 114 195L150 204Q194 220 236 195Q278 171 315 199Q289 192 268 213Q236 235 183 226Q104 213 51 229Z','#c6d56a')+
 fill('M229 132Q267 87 316 114Q343 124 350 146L327 140Q286 191 239 155Q279 173 309 139Q339 101 229 132Z',deep)+
 fill('M259 95Q309 81 343 118Q315 74 301 72L284 74Z',bright)+
 fill('M328 99Q392 93 405 160L413 184Q390 164 385 160L365 168Q372 112 328 99Z',bright)+
 fill('M325 154Q365 167 371 201L350 178L353 186Z',deep)+
 fill('M371 198Q400 233 374 252Q375 204 354 186Z',forest)+
 fill('M81 204Q151 217 185 216Q216 213 247 196Q207 202 158 198Z','#ebdc79')+
 fill('M112 321Q144 316 182 304Q167 322 112 321Z',bright)+
 glint('M71 170Q94 178 109 163M242 150Q260 165 286 154M271 91Q310 84 327 102M369 173Q394 197 393 229',light,2.6)+
 glint('M194 128Q225 119 235 96M186 148Q216 149 225 174M279 173Q303 169 319 150M365 317Q381 354 404 370',deep,2.3)+
 glint('M365 102L385 121M379 226Q391 269 372 288M334 348Q343 382 363 398M346 336Q353 360 370 374M361 332Q380 364 393 371',ginger,2.7)+
 l('M117 133Q171 91 204 107M146 140Q188 115 205 126M235 126Q258 108 272 108M276 178Q297 174 321 154M325 185Q347 187 357 215M364 211Q369 237 352 255M300 274Q329 261 334 238M248 315Q281 299 304 298M362 339Q384 380 408 387M378 316Q390 355 421 366',1.8)+
 stripes(306,331,7,18,7)+scales(127,181,4)+scales(139,192,3)+scales(363,134,4)+
 markings(76,210,5,forest)+markings(164,211,4,forest)+markings(147,324,4,'#25534b')+markings(396,179,4,'#88b668')+
 markings(405,260,3,deep)+markings(424,280,4,deep)+markings(419,295,3,deep)+markings(405,315,5,deep)+
 glint('M123 354Q147 373 208 348M292 77L300 71M352 87L375 97',white,2.5)+
 c(266,131,3.5,white,.4),
 [5,'Light comes from above. Check the bright brow and the dark area under the jaw.','يأتي الضوء من أعلى. لاحظ سطوع الحاجب والظلّ تحت الفكّ.','Draw a T. rex looking up at a butterfly.','ارسم تيرانوصورًا يرفع رأسه نحو فراشة.']);
}
// Two dinosaurs, separated by water. The higher bank carries the smaller animal.
{
 const sky='<defs><linearGradient id="valley-sky" x2="0" y2="1"><stop stop-color="#7c649f"/><stop offset=".24" stop-color="#ff9780"/><stop offset=".48" stop-color="#ffdc83"/></linearGradient></defs>';
 const ochre='#e07646',shadeRed='#a84e50',lilac='#a07a98',plum='#765379',aqua='#56c8c3',leaf='#83bc5f',dark='#1f6464',green='#399575';
 const mountain='M140 228Q213 195 274 104H329Q365 161 431 206';
 const vents='M274 104L258 150L279 128L285 141L298 116L329 154L325 129L353 139L329 104Z';
 const smoke='M282 88Q251 62 290 57C280 38 315 28 325 47Q358 35 367 59Q391 57 399 78Q357 58 334 76Q301 68 305 88Z';
 const hills='M23 176L84 127L121 152L142 142Q170 144 219 190Q244 211 306 190Q363 155 414 161L458 127L497 153';
 const crest='M23 201Q74 178 140 213C223 253 269 161 374 180Q440 185 497 164';
 const farBank=crest+'V285C414 310 323 270 251 281Q80 288 23 260Z';
 const nearBank='M21 324Q140 290 298 355Q429 412 499 377V419Q499 441 477 441H43Q21 441 21 419Z';
 const farBack='M342 230Q377 190 423 232Q449 252 479 224Q461 264 418 254L335 256';
 const farHead='M344 230Q321 229 318 242Q304 247 308 255Q319 263 335 256L347 248';
 const leaves=(x,y,a,k,color)=>at(x,y,a,group('scale('+k+')',p('M0 0Q-17 -47 0 -88Q19 -52 0 0Z',color,3)+l('M0 0L1 -57',1.8)));
 const body='#f59b4f',shadow='#bd5951',highlight='#ffd976',rust='#a34646';
 // Opaque paper underneath a new silhouette clears the landscape behind it.
 const layer=(d,col)=>fill(d,col).replace('stroke="none"','class="mask" style="stroke:none" stroke-dasharray="none"');
 const volcano=s=>group('translate(61 -3)',s);
 const distant=s=>group('translate(36 29) scale(.9)',s);
 const top='M87 255Q105 209 168 221Q201 228 210 169Q218 120 240 123';
 const head='M240 123Q257 113 269 126Q292 132 283 147Q276 155 252 148';
 const front='M252 148Q242 150 241 195Q240 246 215 274';
 const tail='M87 255Q60 271 27 235Q41 288 88 292';
 const bodyColor=layer(top+'Q257 113 269 126Q292 132 283 147Q276 155 252 148Q242 150 241 195Q240 246 215 274L193 308Q151 330 88 292Q41 288 27 235Q60 271 87 255Z',body);
 const nearLeg='M114 275Q105 290 114 305L115 348Q137 361 120 365H90Q83 363 87 340L86 288';
 const frontLeg='M215 274Q209 304 212 344Q230 366 214 368H189Q179 365 180 346L173 285';
 
 const reflection='M305 309H392M336 317H403M317 325H354';
 const wings='M155 81Q180 67 191 84Q203 59 228 63M203 107Q212 99 225 106Q234 93 247 96';
 lesson('valley',5,['Volcano valley','وادي البراكين'],[
  ['Draw a frame. Add a light horizon just above the middle.','ارسم إطارًا. أضف خطّ الأفق بخفّة فوق المنتصف بقليل.',r(21,23,478,418,22,'url(#valley-sky)',4)+guide('M22 218H498')],
  ['Set the sun high on the left. Mark the flat top of the volcano.','ارسم الشمس أعلى اليسار. حدّد قمّة البركان بخطّ أفقي قصير.',c(101,106,50,'#ffef9f',3)+volcano(l('M274 104H329',3.5))],
  ['Curve down from both ends. Spread the slopes out wide.','من طرفَي الخطّ انزل بقوسين يتباعدان عند السفح.',volcano(fill(mountain+'Z',plum)+fill('M274 104L297 110L240 177L256 157L239 195L153 222Q231 178 274 104Z',lilac)+l('M274 104Q213 195 140 228M329 104Q365 161 431 206',3.5))],
  ['Zigzag the lava down the slopes. Curl smoke above the top.','ارسم الحمَم بخطّ متعرّج على المنحدرين. أضف دخانًا ملتفًّا فوق القمّة.',volcano(p(vents,'#ff633e',2.5)+p(smoke,'#edb2a9',2.7)+fill('M277 106H321L315 113L305 111L300 107L287 121L289 113L273 120Z',sun))],
  ['Draw a row of hills in front. Hide the bottom of the sun.','ارسم صفًّا من التلال أمام البركان واحجب أسفل الشمس.',layer(hills+'V273H23Z',lilac)+l(hills,3)+fill('M23 177L84 130L66 162L86 153L70 196H23ZM392 193L458 130L432 174L449 169L426 208Z','#f7a082')],
  ['Draw a low hill on the left. Rise higher on the right.','ارسم تلًّا منخفضًا يسارًا ثم اصعد إلى تلّ أعلى يمينًا.',fill('M23 242H497V408H23Z',aqua)+fill('M24 294Q345 303 497 345V421H24Z','#30949b')+layer(farBank,leaf)+l(crest,3)],
  ['Mark the far bank with a long, gentle wave below the hills.','ارسم الضفّة البعيدة بموجة طويلة هادئة أسفل التلال.',l('M21 260Q80 288 251 281C323 270 414 310 499 285',3.5)+fill('M252 279Q320 258 379 261Q467 269 497 240V283Q450 301 368 286Q312 275 252 279',green)],
  ['On the right bank, arch a small back. Lift the tip of the tail.','على الضفّة اليمنى ارسم ظهرًا صغيرًا مقوّسًا وارفع طرف الذيل.',distant(p(farBack,'#68cabc',3.2))],
  ['Add a low head on the left and two short legs underneath.','أضف رأسًا منخفضًا يسارًا وساقين قصيرتين أسفل الجسم.',distant(p(farHead,'#68cabc',3)+c(325,245,2.5,ink,0,'solid')+p('M349 248L343 272H359L364 251M390 251L388 273H407L411 245','#68cabc',3))],
  ['Put four plates along its back. Make the middle two taller.','ارسم أربع صفائح على ظهره واجعل الوسطيّتين أطول.',distant(p('M342 229L337 207L357 219L356 194L377 213L389 190L399 218L419 205L415 227Q380 198 342 229Z',sun,2.8))],
  ['Draw the near bank lower down. Let the water widen on the right.','ارسم الضفّة القريبة أسفل الصفحة. وسّع مجرى الماء يمينًا.',fill(nearBank,'#dcb157')+l('M21 324Q140 290 298 355Q429 412 499 377',4.2)+fill('M23 381Q189 345 306 404Q363 433 497 402V420Q497 439 477 439H43Q23 439 23 419Z',ochre)],
  ['Sketch a big oval on the left. Link it to a small head high on the right.','ارسم شكلًا بيضاويًّا كبيرًا يسارًا. صِله بقوس برأس صغير أعلى اليمين.',e(147,268,66,48,'none',2,'guide')+e(256,135,28,14,'none',2,'guide')+guide('M153 249Q222 274 229 150')],
  ['Arch the back over the oval. Curve up towards the head.','قوّس الظهر فوق الشكل البيضاوي ثم انحنِ صعودًا نحو الرأس.',bodyColor+l(top,4.5)],
  ['Round the snout to the right. Add an eye and a short smile.','دوّر الخطم جهة اليمين. أضف عينًا وابتسامة صغيرة.',l(head,4.3)+c(253,132,3.7,ink,0,'solid')+l('M266 140Q273 145 284 142',2.4)],
  ['Widen the neck as it comes down to the chest.','وسّع الرقبة تدريجيًّا كلّما نزلت نحو الصدر.',l(front,4.3)],
  ['Curve the tail out to the left. Make it thick near the body.','مدّ الذيل بقوس نحو اليسار. اجعله سميكًا قرب الجسم.',l(tail,4.1)],
  ['Draw two far legs. Tilt the back one to show a step.','ارسم الساقين البعيدتين وأمِل الخلفيّة وكأنّ الديناصور يخطو.',p('M86 288L62 337Q60 351 70 351H92L89 341L114 305',shadow,3.5)+p('M151 314L146 340Q146 356 153 356H178Q186 354 175 342L177 310',shadow,3.5)],
  ['Draw the nearer legs. Set their feet a little lower.','ارسم الساقين القريبتين واجعل قدَمَيهما أخفض قليلًا.',p(nearLeg,body,4.2)+p(frontLeg,body,4.2)],
  ['Join the legs with a round tummy. Add spots along the neck.','صِل الساقين ببطن مستدير. أضف بقعًا على طول الرقبة.',l('M114 305Q144 322 177 310',4)+c(225,163,4,'#c4524d',2)+c(218,190,6,'#c4524d',2)+c(206,214,8,'#c4524d',2)],
  ['Erase the guides. Lay a long shadow beneath each dinosaur.','امسح خطوط المساعدة وارسم ظلًّا ممدودًا تحت كلّ ديناصور.',e(158,371,107,5,'#9f4f47',0,'tone')+e(395,278,65,4,dark,0,'tone')],
  ['Draw short, flat ripples under the smaller dinosaur.','أضف تموّجات أفقيّة قصيرة في الماء تحت الديناصور الأصغر.',l(reflection,3)],
  ['Fan three big leaves out of the lower right corner.','ارسم ثلاث أوراق كبيرة تتفرّع من الركن الأيمن السفلي.',leaves(454,433,-56,1.21,green)+leaves(454,433,-16,1.45,leaf)+leaves(454,433,26,.89,green)],
  ['Add two pairs of wings in the sky. Make one pair smaller.','ارسم زوجين من الأجنحة في السماء واجعل أحدهما أصغر.',l(wings,3.3)]
 ],sky+glint('M57 51L122 41M163 51L196 44M413 91H460M449 100H485','#ffca95',2.5)+
 volcano(fill('M248 188L283 143L276 155L291 149L282 165Z','#e28179')+glint('M304 135L314 157M325 150L332 161','#e78a79',2.8))+
 
 fill('M39 225Q48 206 57 216Q66 201 74 218Q80 214 89 229Q61 232 39 225Z',green)+
 fill('M438 209Q435 193 451 194Q459 176 474 189Q486 178 496 191V199Q467 201 438 209Z',green)+
 fill('M96 253L109 242L112 244L121 232L129 240L139 224L152 239L165 224L176 239L182 226L196 246Q143 233 96 253Z',shadow)+
 fill('M201 310Q228 246 238 203Q239 149 250 147Q225 168 229 205Q222 249 187 276Z',highlight)+
 fill('M118 302Q150 300 172 290L174 307Q150 317 118 302Z',shadow)+fill('M89 296Q101 313 96 340L116 362H92Q85 362 90 338ZM181 307Q195 350 209 365H191Q185 364 183 343Z',shadow)+
 glint('M118 239Q125 231 138 229M240 129L246 127M48 261Q65 275 85 263',highlight,3)+
 glint(reflection,'#bcf8ed',3)+glint('M264 318H293M367 351H401M461 313H482M341 301H372M30 300H47',white,3)+
 fill('M23 415Q44 370 55 411Q73 385 82 416Q102 396 110 439H39Q23 435 23 415Z',green)+
 fill('M31 429Q31 403 47 420Q56 403 67 422L86 419L104 439H39Z',dark)+
 glint('M365 224Q373 220 383 223M115 104L135 104M113 109H122',white,2.4)+
 glint('M235 309H251M248 302H263M295 319H309M274 333L335 334M322 338H340M380 364H391','#98ede0',2.5)+
 fill('M362 231Q382 240 407 236Q398 246 361 241Z','#39a199')+
 dot(349,238,2,'#288988')+dot(357,236,2,'#288988')+dot(354,231,1.7,'#288988')+
 repeat(3,i=>glint('M'+(97+i*8)+' 362v-5M'+(191+i*8)+' 364v-5',rust,2.6))+
 
 glint('M252 400L298 405M132 394H177M306 426H351M206 417H226','#fcb661',3)+r(21,23,478,418,22,'none',4),
 [6,'The small dinosaur stands higher on the page. The wide river helps it look far away.','يقف الديناصور الصغير أعلى الصفحة. يساعد اتّساع النهر على إظهاره بعيدًا.','Add a little dinosaur drinking by the river. Where will its shadow go?','أضف ديناصورًا صغيرًا يشرب من النهر. أين سترسم ظلّه؟']);
}
})();
