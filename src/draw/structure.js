// Measured shapes, anatomy and value studies. 520 × 464.
(()=>{
const brass="#edaf43",tone=(path,col)=>p(path,col,0,"tone");
const ink='#352942',cream='#fff3d6',ivory='#fffdf2',gold='#ffb943',teal='#199992';
const attr=(c,w,k)=>' fill="'+c+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':'');
const p=(d,c='none',w=4,k)=>'<path d="'+d+'"'+attr(c,w,k)+'/>';
const e=(x,y,a,b,c='none',w=4,k)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attr(c,w,k)+'/>';
const g=d=>p(d,'none',2.4,'guide'), ge=(x,y,a,b)=>e(x,y,a,b,'none',2.4,'guide');
const m=(d,c,w=4.8)=>p(d,c,w,'mask'),o=(x,y,a,b,c,w=4.5)=>e(x,y,a,b,c,w,'mask');
const l=(d,w=3.2)=>p(d,'none',w), c=(d,col)=>p(d,col,0),d=(x,y,r,col)=>e(x,y,r,r,col,0);
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const tr=(tf,content)=>'<g transform="'+tf+'">'+content+'</g>';
const rot=(a,x,y,s)=>tr('rotate('+a+' '+x+' '+y+')',s);
const mark=(path,width=2.5)=>p(path,ink,width,'solid');

{
const blush='#ffa59e',pink='#ff736f',rose='#dc3957',peach='#ffd8bb';
const pool=e(258,402,193,26,'#b4eae0',0)+e(218,428,54,6,'#b4eae0',0)+e(417,386,33,6,'#b4eae0',0);
const body='M184 188C205 144 282 140 339 175Q367 194 398 204L379 209L398 220Q381 225 356 220C300 283 199 257 184 211Z';
register({id:'flamingo',level:3,title:['Balancing flamingo','نحام على ساق واحدة'],steps:[
 ['Sketch a wide oval halfway down. Drop a line just left of its centre.','ارسم شكلًا بيضاويًّا عريضًا وسط الورقة. أنزِل خطًّا مستقيمًا يسار مركزه بقليل.',pool+ge(274,205,94,51)+g('M256 145V406M201 404H313')],
 ['Place a head circle above the left end. Connect it to the chest with a backward S.','ضع دائرة الرأس فوق الطرف الأيسر. صِلها بالصدر بمنحنيين متعاكسين.',ge(190,73,35,35)+g('M190 73C292 55 273 123 205 147Q124 188 211 227')],
 ['Follow the straight guide down from the belly. Widen the leg at the joint just below halfway.','اتبع الخط الرأسي من البطن إلى الأسفل. وسّع الساق عند المفصل أسفل المنتصف بقليل.',m('M246 240L250 322Q240 334 251 341L251 401Q256 407 262 401L261 340Q272 331 262 322L265 241Z',pink,4)+l('M253 329Q257 326 260 330',2.5)],
 ['Angle the second leg back. Fold it forward across the standing leg, ending in three toes.','ارسم الساق الأخرى مائلة للخلف ثم اثنِها للأمام فوق الساق المستقيمة. أضف ثلاثة أصابع.',m('M278 240L314 307Q323 312 326 302L292 235Z',rose,4)+m('M316 296Q333 291 331 305Q330 316 318 313L219 285L188 282Q183 280 189 278L206 276L182 265Q178 261 185 261L210 268L194 251Q192 246 198 248L222 272Z',blush,4)+l('M312 302L321 305',2.5)],
 ['Round the chest over both legs. Taper the oval to two points at the tail.','دوّر الصدر فوق الساقين وضيّق الجسم لينتهي بريشتين مدبّبتين عند الذيل.',m(body,blush)+c('M198 222Q283 268 357 201L381 211L396 220Q373 224 356 219Q296 286 198 222',pink)],
 ['Draw the two edges of the curved neck. Widen them where they join the chest.','ارسم حافّتَي الرقبة على جانبي المنحنى ووسّعهما عند الصدر.',m('M219 236C137 222 140 165 197 134C255 104 257 76 209 88L207 56C298 41 309 119 220 162Q178 186 223 207',blush,5)+c('M213 60Q269 48 278 85Q265 66 214 71ZM169 213Q136 165 220 126Q148 173 190 211Z',peach)],
 ['Round the top of the head into the neck. Keep the cheek fuller than the forehead.','صِل استدارة الرأس بالرقبة واجعل الخد أكثر امتلاءً من الجبهة.',m('M226 85C205 123 146 108 153 66C158 39 199 28 221 56',blush,5)+e(184,79,27,22,peach,0)],
 ['Start a deep, broad beak under the forehead. Hook it down sharply halfway along.','ابدأ بمنقار عريض تحت الجبهة واثنِه بقوة نحو الأسفل عند منتصفه.',m('M157 62Q123 59 107 91Q101 114 121 141Q132 121 142 109Q174 107 174 91Z',cream)+m('M111 83Q95 106 121 141Q129 124 143 109L133 96Z',ink,3.5)+l('M135 97Q152 96 165 88',3)],
 ['Line the golden eye up with the upper beak. Leave a small white glint.','ضع العين الذهبية في مستوى أعلى المنقار واترك فيها لمعة بيضاء صغيرة.',o(184,70,10,10,gold,3.5)+e(185,70,5,6,ink,1,'solid')+d(187,67,2.6,ivory)+l('M181 53Q193 47 201 55',3)],
 ['Fit a long wing inside the body oval. Overlap the dark flight feathers at its tip.','ارسم جناحاً طويلاً داخل الجسم واجعل ريش الطيران الداكن يتداخل عند طرفه.',m('M298 198L387 214Q370 234 344 230L355 236Q299 247 271 221Z',ink,3.6)+m('M226 198C248 153 306 170 363 210Q355 220 325 215Q324 225 299 221Q255 232 226 212',pink,4)+c('M239 215Q308 201 322 191L358 210Q350 216 319 212Q316 223 300 217Q267 227 239 215',rose)],
 ['Repeat smaller feather arcs. Erase the guides and wrap flat ripples around the foot.','كرّر أقواساً أصغر للريش. امسح الخطوط المساعدة وارسم تموّجات مسطّحة حول القدم.',l('M246 193Q251 201 264 195Q268 203 283 196Q289 203 300 200M265 208Q273 214 284 208M224 398Q184 412 266 413Q327 412 282 398M124 400H173M330 407H388M180 424H216',3)]
],finish:c('M114 382Q84 349 100 310Q116 331 118 358Q127 322 159 321Q151 356 114 382ZM405 384Q375 355 377 332Q397 342 404 364Q403 313 436 296Q439 333 405 384',teal)+e(261,403,28,4,'#64c9c2',0)});
}

{
const wood='#bb6040',shade='#763d38';
const upright=x=>tr('translate('+x+' '+(171+0.19*(x-52))+')',m('M0 0L17 3V170L0 167Z',brass,3)+rep(4,i=>d(8,24+i*41,3,ink)));
register({id:'chest',level:3,title:['Bahraini wedding chest','صندوق المبيّت البحريني'],steps:[
 ['Mark the nearest corner with a vertical line. Angle the long face left and the short face right.','حدّد أقرب ركن بخط رأسي. ارسم الضلع الطويل إلى اليسار والقصير إلى اليمين.',g('M340 68V416M32 327L340 392L487 306')+c('M29 323L339 412L499 323L203 282Z','#ead7bf')],
 ['Build a wide front panel. Raise the bottom edge above the floor to leave room for feet.','ارسم الواجهة العريضة واترك فراغاً بين الحافة السفلية والأرض للأقدام.',m('M52 171L340 225V392L52 331Z',wood)],
 ['Draw the narrower side. Keep both upright edges parallel.','ارسم الجانب الأضيق واجعل حافّتيه الرأسيتين متوازيتين.',m('M340 225L467 149V318L340 392Z',shade)],
 ['Complete the top with two receding lines. Keep the back corner above the front one.','أكمل السطح بخطّين يتّجهان إلى الخلف. ضع الركن الخلفي أعلى من الأمامي.',m('M47 156L173 86L474 132L340 209Z','#ef9a53')],
 ['Wrap the thick lid around both faces. Let its lip project a little.','ارسم سماكة الغطاء على الوجهين واترك الحافة تبرز قليلاً.',m('M47 156L340 209L474 132V156L340 234L47 179Z',brass,4)+l('M340 209V234')],
 ['Fit a short foot under each visible corner. Match the slope above each foot.','ضع قدماً قصيرة تحت كل ركن ظاهر واتبع ميل الحافّة فوقها.',m('M63 334L94 340L87 358L65 353ZM320 388L340 392L356 383L352 410L337 418L322 414ZM434 337L462 322V343L441 356Z',shade,4)],
 ['Draw two brass bands across the lid. Continue them down the front.','ارسم شريطين نحاسيّين فوق الغطاء ومدّهما نزولاً على الواجهة.',m('M85 163L213 92L230 95L102 166ZM270 196L402 121L420 124L288 200Z',brass,3)+upright(85)+upright(270)],
 ['Centre a lock plate between the bands. Put a small keyhole in it.','وسّط صفيحة القفل بين الشريطين وضع فيها ثقباً صغيراً للمفتاح.',m('M168 179L215 187L215 246L192 260L168 238Z',brass,4)+mark('M187 227A6 6 0 1 1 196 229L199 240L184 237Z')],
 ['Hang a curved handle on the side. Its far end sits higher.','علّق مقبضاً مقوّساً على الجانب واجعل طرفه البعيد أعلى.',m('M369 270L433 233Q441 278 401 303Q369 318 369 270ZM380 274Q387 302 404 288Q420 277 423 249Z',brass,3.5)+o(374,269,7,9,gold,3)+o(429,237,7,9,gold,3)],
 ['Repeat three diamonds along a sloping line. Follow the angle of the lid.','كرّر ثلاثة معيّنات على خط مائل يوازي الغطاء.',rep(3,i=>tr('translate('+(137+52*i)+' '+(276+11*i)+')',m('M0 -22L22 5L0 22L-22 -5Z',brass,3)+o(0,0,5,5,teal,2)))],
 ['Erase the guides. Add nine dots in a sloping row below the diamonds.','امسح خطوط المساعدة. ارسم تسع نقاط في صفّ مائل تحت المعيّنات.',rep(9,i=>o(119+i*17,309+i*3.6,3.4,3.4,gold,1.8))],
 ['Copy the row. Put one dot below each dot you just drew.','كرّر الصفّ بوضع نقطة تحت كلّ نقطة رسمتها.',rep(9,i=>o(119+i*17,323+i*3.6,3.4,3.4,gold,1.8))]
],finish:l('M126 151L231 170M169 134L263 148M270 123L351 137M373 214L446 171M367 352L450 302',1.7)+c('M56 183L337 237V247L56 193Z','#54293944')});
}

{
const slate='#596585',deep='#354461',tan='#bf793b',light='#edcf91';
register({id:'falcon',level:3,title:['Falcon in a dive','صقر ينقضّ'],steps:[
 ['Aim a diagonal line at the lower right. Build an egg shape along it for the body.','ارسم محوراً نحو أسفل اليمين وارسم حوله جسماً بيضاوياً.',g('M67 74L448 388')+rot(40,281,250,ge(281,250,118,62))],
 ['Sketch a head circle at the lower right, a little over a third as long as the body.','ارسم دائرة للرأس أسفل اليمين. اجعل عرضها أكبر قليلًا من ثلث طول الجسم.',ge(372,319,48,48)],
 ['Tilt a line slightly down across the circle. Its right end marks the beak.','ارسم خطًّا يميل قليلًا لأسفل عبر الدائرة. طرفه الأيمن يحدّد مكان المنقار.',g('M327 308L422 325')],
 ['Map each wing with two straight strokes. Shorten the wing on the far side.','حدّد كل جناح بخطّين مستقيمين واجعل الجناح البعيد أقصر.',g('M323 236L337 124L218 37M245 270L121 302L42 131')],
 ['Sweep the far wing up from the shoulder. Taper the flight feathers to narrow points.','ارفع الجناح البعيد من الكتف وضيّق ريش الطيران حتى ينتهي بأطراف مدبّبة.',m('M266 235Q308 171 294 141L202 28Q261 44 305 92L269 42Q334 82 356 143Q375 193 350 289Z',slate)+c('M204 30Q269 52 306 96L332 159L293 140Z',deep)],
 ['Spread the short tail behind the body. Fan the tips apart.','انشر ريش الذيل القصير خلف الجسم وباعد بين أطرافه.',m('M253 200L137 74L110 84L118 103L98 103L88 124L106 137L94 145L221 229Z',slate)+l('M118 103L210 195M106 137L191 193')+c('M120 157L161 105L168 114L130 163Z',light)],
 ['Round the breast beneath the head. Narrow the body where it joins the tail.','دوّر الصدر تحت الرأس وضيّق الجسم عند اتصاله بالذيل.',m('M158 165Q257 152 330 232Q369 262 390 312Q365 365 294 330Q221 297 158 165Z',cream)+c('M162 168Q257 158 331 234L369 280Q286 232 214 246Z',tan)],
 ['Bring the near wing across the body. Bend its leading edge at the wrist.','مرّر الجناح القريب فوق الجسم واثنِ حافّته الأمامية عند الرسغ.',m('M288 228Q244 191 174 230L42 109Q51 160 82 201L37 164Q49 212 86 246L47 224Q69 285 115 312Q192 350 285 271',slate)+c('M43 113L174 232L122 282L84 249L49 229L86 246L38 166L82 201Z',deep)],
 ['Layer shorter feathers over long ones. Let their points follow the bend of the wing.','ضع الريش القصير فوق الطويل ووجّه أطرافه مع انحناء الجناح.',m('M280 220Q230 190 167 229L140 263L159 259L148 282L176 272L163 293Q225 301 277 273',tan,3.8)+l('M82 201L141 253M86 246L136 283M189 243L225 230M184 268L239 250M204 279L252 263',3)],
 ['Fit a dark hood around the head. Pull a tapered cheek stripe down over the pale throat.','ارسم أعلى الرأس بلون داكن ومدّ شريطاً مستدقاً فوق الحلق الفاتح.',m('M329 272Q380 242 415 301Q434 341 384 362Q339 371 319 324',ivory)+m('M318 277Q368 239 407 288Q429 308 414 331L393 326Q375 327 344 349L360 313Q342 295 315 303',deep,3.8)],
 ['Extend a hooked beak below the brow. Turn the tip back towards the neck.','مدّ المنقار المعقوف أسفل الحاجب واثنِ طرفه نحو الرقبة.',m('M407 318Q456 323 428 380Q426 358 388 347Z',gold,4)+m('M424 326Q457 344 428 380Q429 357 406 354Q424 346 424 326Z',ink,3)+l('M407 331L411 331',4)],
 ['Tuck the round eye just beneath a sloping brow. Leave a pinpoint of light.','ضع العين المستديرة تحت حاجب مائل واترك نقطة ضوء صغيرة.',o(385,307,14,14,gold,3)+o(386,306,9,10,ink,2)+d(390,302,3.5,ivory)+l('M369 287L408 303',5)],
 ['Erase the guides. Curve rows of short feather marks around the breast.','امسح الخطوط المساعدة ووزّع علامات الريش القصيرة في صفوف تلتفّ حول الصدر.',mark('M282 289l17 5 -4 4ZM294 273l20 4 -7 5ZM273 305l17 3 -6 5ZM303 317l15 0 -4 5ZM309 298l11 3 -6 4Z',1.7)+l('M310 143L338 172M315 164L337 188M308 184L332 203',3)]
],finish:c('M153 363L243 389L203 388ZM157 389L294 420L240 418ZM402 173L465 247L439 227Z','#6ebbcf')});
}

{
const bronze='#a25a29',dark='#70372a',light='#ffdd83',shine='#fff6ce';
const pot='M212 159C228 251 142 258 150 328Q152 356 179 377Q261 407 342 377Q370 356 371 328C379 258 293 251 309 159Z';
const lid='M185 144Q240 111 249 71H272Q281 112 336 144Q268 164 185 144Z';
register({id:'dallah',level:4,title:['Polished brass dallah','دلّة نحاسية لامعة'],steps:[
 ['Mark the vertical axis and a wide base oval. Light will come from the upper left.','حدّد المحور الرأسي وارسم قاعدة بيضاوية عريضة. سيأتي الضوء من أعلى اليسار.',g('M260 26V418M139 320H382M192 159H328M58 55L110 107H93M110 107V90')+ge(260,378,82,17)],
 ['Construct the narrow neck between two ovals. Its width is just under half the belly width.','حدّد العنق ببيضاويّين. اجعل عرضه أقلّ بقليل من نصف عرض البطن.',ge(260,159,49,10)+ge(260,211,51,11)+ge(260,320,111,72)],
 ['Draw a loop behind the right side. Leave a generous space for the hand.','ارسم عروة خلف الجانب الأيمن واترك داخلها مساحة واسعة لليد.',m('M293 167C468 29 547 287 358 324L337 294C484 271 453 90 305 198Z',brass,5)+c('M312 178C452 81 477 271 344 304L353 319C518 274 453 63 312 178',bronze)],
 ['Sweep the spout up to the left. The upper edge is shorter and curves more tightly.','ارفع المصبّ إلى اليسار. اجعل حافّته العليا أقصر وأشدّ تقوّساً.',m('M227 190Q117 205 65 111L40 108C97 148 75 281 197 316L246 284Z',brass,5)+c('M59 126Q100 189 192 235L183 302Q128 287 91 202Z',bronze)],
 ['Draw matching curves down from the neck, around the belly and back to the base.','ارسم منحنيين متقابلين من العنق حول البطن حتى القاعدة.',m(pot,brass,5.5)],
 ['Fit a shallow foot onto the base. Bow both edges down in the middle.','ارسم قاعدة قصيرة واجعل حافّتيها تنحنيان إلى الأسفل عند المنتصف.',m('M178 375Q260 404 343 375L351 396Q264 433 169 396Z',bronze,4.4)+c('M186 382Q222 395 264 396L258 411Q216 410 179 396Z',light)],
 ['Draw a curved collar. Above it, sweep two concave lines up to the top of the lid.','ارسم طوقاً منحنياً ثم ارفع من جانبيه منحنيين مقعّرين إلى قمّة الغطاء.',m(lid,light)+m('M185 144Q260 163 336 144L328 164Q260 181 193 164Z',brass,4.5)],
 ['Stack a brass ball and a pointed knob on the axis. Keep the curves symmetrical.','ضع كرة نحاسية وفوقها مقبض مدبّب على المحور. حافظ على تماثل المنحنيات.',m('M250 61Q247 42 260 23Q273 42 270 61Z',brass,4)+o(260,61,20,17,brass,4)+o(260,81,20,6,bronze,3)],
 ['Erase the guides. Wrap two ornamental bands around the neck and the belly.','امسح الخطوط المساعدة ولفّ شريطين مزخرفين حول العنق والبطن.',m('M213 186Q260 199 308 186L310 203Q260 218 210 203Z',light,3.5)+m('M155 292Q260 337 365 292Q370 304 371 318Q260 364 150 318Q150 304 155 292Z',light,3.5)],
 ['Set a middle tone on the right. Bend the edge of the shadow as the metal swells out.','ضع درجة ظل متوسّطة عن اليمين. غيّر انحناء حافّة الظل مع انتفاخ المعدن.',tone('M273 115Q286 137 309 145L330 143Q287 111 272 81L258 88ZM276 170L306 166L305 186L278 190ZM277 212C266 250 310 270 298 309L364 291Q293 235 306 206ZM304 339L368 319Q366 367 334 377Q298 388 263 388Z',bronze)+l('M279 218Q280 242 302 266M303 340Q302 365 283 381',2.2)],
 ['Deepen the contact shadows under the lid, inside the handle and below the bottom band.','عمّق الظل تحت الغطاء وداخل المقبض وأسفل الشريط السفلي.',tone('M215 169Q260 180 307 169L306 179Q262 191 216 179ZM155 322Q259 365 366 323L364 335Q265 381 157 335Z',dark)+l('M308 193C440 88 472 269 367 301M156 329Q259 374 365 329M218 175Q263 185 302 175',3)],
 ['Show reflected light with a narrow strip along the dark side. Hatch beside it.','اترك شريطاً رفيعاً للضوء المنعكس على الجانب الداكن وظلّل بجواره بخطوط متوازية.',c('M314 259L334 275L351 294L338 298ZM340 335L353 332Q351 359 324 372Z',gold)+l('M307 267L320 283M313 267L326 283M320 268L332 281M312 362L325 349M310 371L331 350M314 373L333 355',2)],
 ['Reserve a wide bright reflection on the left. Break it at every raised band.','اترك انعكاساً عريضاً فاتحاً يساراً واقطعه عند كل شريط بارز.',c('M213 140Q240 116 253 92L246 129L237 142ZM227 211L249 214L227 308L179 296Q196 258 227 211ZM182 340L220 349L235 383L204 373Z',shine)+l('M248 98L229 134M232 222L201 289M193 347L207 369',2)+d(254,55,6,shine)+c('M81 141Q122 184 188 193L170 201Q120 194 81 141',shine)],
 ['Fit engraved diamonds to the band. Squeeze the pattern towards both edges.','ارسم معيّنات محفورة على الشريط وضيّقها كلّما اقتربت من الطرفين.',[4,3,5,2,6,1,7,0,8].map(i=>{const a=i-4,x=260+27*a-.2*a*a*a,y=330-1.32*a*a,w=11-.28*a*a;return m('M'+x+' '+(y-7)+'l'+w+' 7 -'+w+' 7 -'+w+' -7Z',i%2?bronze:teal,2.1)}).join('')],
 ['Cast a low shadow to the right. Press hardest directly under the foot.','مدّ ظلاً مسطّحاً نحو اليمين وزِد قتامة الظل تحت القاعدة مباشرةً.',tone('M165 398Q251 425 351 395Q449 390 487 413Q296 454 165 406Z','#b69b8c')+l('M169 402Q253 437 351 402Q415 394 467 411M224 422Q312 442 468 419M275 425Q323 427 357 418',2.8)]
],finish:c('M99 57Q102 85 122 87Q103 92 99 112Q96 90 77 87Q98 83 99 57ZM392 33Q394 58 413 59Q396 61 392 84Q387 62 371 59Q391 53 392 33Z',gold)});
}

{
const coat='#cf7349',lit='#f3a55e',dark='#864032',mane='#392840',lock='#643c49';
const profile='M253 106Q174 74 154 163Q153 208 99 267Q62 288 75 332Q79 354 115 348Q145 373 171 322L236 252Q275 255 291 223';
const neck='C323 315 221 327 225 394Q289 438 386 418Q439 229 303 125L253 106';
register({id:'horse',level:4,title:['Arabian horse','رأس حصان عربي'],steps:[
 ['Tilt a long axis down to the left. Place a large cheek circle just below the top of the axis.','ارسم محوراً طويلاً مائلاً نحو أسفل اليسار وضع دائرة خد كبيرة قرب طرفه العلوي.',g('M256 69L83 355M156 134L287 229')+ge(226,179,78,78)],
 ['Place the muzzle about one cheek diameter away. Make it a little over half the size.','ضع الخطم على بُعد قطر الخد تقريباً. اجعله أكبر قليلاً من نصف حجم الخد.',ge(119,310,47,42)+g('M87 271L163 338M155 155Q136 230 80 286M176 316L240 255')],
 ['Map the high arch of the neck. The throat turns inward before the chest opens out.','حدّد تقوّس الرقبة العالي. ينحني الحلق إلى الداخل قبل أن يتّسع الصدر.',g('M251 98Q424 155 389 419M284 204Q333 271 236 362')],
 ['Draw the far ear above the cheek circle. Make its tip point left.','ارسم الأذن البعيدة فوق دائرة الخدّ واجعل طرفها يميل يسارًا.',m('M218 126Q181 75 195 34Q244 72 244 118Z',dark)],
 ['Sweep the mane over the neck. End three long locks in points.','مدّ العُرف بقوس فوق الرقبة. اجعل أطراف الخصلات الثلاث مدبّبة.',p('M231 117C365 53 462 191 458 287Q442 259 425 253Q479 315 438 391L423 343Q424 398 388 419',mane,5)],
 ['Start below the ear. Round the nose and curve up to the jaw.','ابدأ تحت الأذن. ارسم الأنف بقوس ثم اصعد إلى الفكّ.',
  c(profile+neck+'Z',coat)+l(profile,5.5)],
 ['From the jaw, curve down the neck. Sweep back up to the ear.','من الفكّ، ارسم قوسًا نزولًا على طول الرقبة ثم عُد إلى الأذن.',l('M291 223'+neck,5.5)],
 ['Add the near ear above the cheek. Cup its inner edge and turn the tip forward.','ارسم الأذن القريبة فوق الخد واجعل باطنها مقعّراً وطرفها مائلاً للأمام.',m('M259 115Q240 77 287 27Q306 80 282 124',coat,5)+m('M271 106Q261 82 284 49Q291 87 271 106Z',dark,2.8)],
 ['Curve the near cheek over the throat. Give the neck muscle a long taper towards the chest.','دوّر الخد القريب فوق الحلق وضيّق عضلة الرقبة تدريجياً باتجاه الصدر.',l('M209 220Q247 286 291 223Q313 181 280 154M329 246Q330 298 275 348M156 322L215 252',4)],
 ['Keep the eye above the cheek centre. Build an almond with a heavy upper lid and a bright glint.','ضع العين فوق مركز الخد وارسمها كاللوزة بجفن علوي ثقيل ولمعة واضحة.',m('M172 178Q183 142 220 161Q203 191 172 178Z',cream,3.8)+o(194,168,12,13,'#693835',2.2)+o(194,169,8,10,ink,2)+d(190,163,4.2,ivory)+l('M170 177Q183 147 222 161L228 158M178 146Q197 134 214 146M189 188Q204 188 213 180',3.5)],
 ['Open a nostril like a curled comma. Separate the soft lips with a rising line.','ارسم منخراً كفاصلة ملتفّة وافصل الشفتين الناعمتين بخط يرتفع قليلاً.',tone('M79 289Q113 276 146 298L165 324Q142 368 115 346Q63 356 79 289Z',dark)+mark('M102 302C92 288 131 275 131 301Q121 291 113 307Q105 316 102 302Z',3)+l('M82 333Q116 343 149 317M117 345Q126 348 134 345M97 296Q105 278 124 281',3)],
 ['Erase the guides. With light from the left, lay a middle tone along the right of the neck and jaw.','امسح الخطوط المساعدة. يأتي الضوء من اليسار فضع درجة ظل متوسّطة على يمين الرقبة والفك.',tone('M309 138Q433 246 385 415Q335 427 305 418Q395 327 309 138ZM171 311Q228 220 223 205Q269 247 294 180Q313 243 241 257ZM142 298Q190 269 196 220L158 293Z',dark)+l('M335 195Q406 328 332 405M175 290Q216 236 211 210',2.5)],
 ['Deepen the cast shadow under the jaw. Follow the muscle with short, slanted hatching.','عمّق الظل الذي يلقيه الفك على الرقبة. ظلّل بخطوط مائلة قصيرة تتبع العضلة.',tone('M294 225Q318 232 317 279L263 338Q307 283 294 225Z',lock)+l('M300 233L311 245M302 243L316 260M302 254L314 272M300 266L310 280M297 278L304 287M293 289L299 295M288 298L294 304',2.5)],
 ['Pick out the forehead and bridge with a narrow white blaze. Let the light catch the cheek too.','أضف غُرّة بيضاء ضيقة تمتدّ من الجبهة إلى الأنف واترك لمعة على الخد أيضاً.',c('M177 119L194 126L169 157Q147 231 104 268L88 278Q147 215 155 159Z',ivory)+c('M225 164Q266 129 284 184Q260 159 230 189ZM239 389Q252 352 322 308L268 394Z',lit)+l('M178 128L167 149M151 204Q135 241 108 264M239 163Q252 155 269 166',2.1)],
 ['Sweep the forelock between the ears. Let its tips cast thin shadows over the forehead.','اسحب الناصية بين الأذنين واجعل أطرافها تلقي ظلالاً رفيعة على الجبهة.',tone('M161 143Q200 141 228 120L253 118L229 90Z',dark)+m('M257 104Q221 54 173 95Q134 121 121 167Q148 132 185 122L166 142Q205 138 235 104L227 122Q251 114 257 104Z',mane,4)+c('M169 105Q203 75 237 96Q215 89 169 105ZM184 127Q206 102 224 102Z',lock)],
 ['Vary the widths of the mane highlights. Use long curves on top and broken marks underneath.','نوّع عرض اللمعات في العرف. ارسم منحنيات طويلة في الأعلى وخطوطاً متقطّعة أسفلها.',c('M297 104Q410 115 446 251Q390 139 297 104ZM389 234Q440 281 429 342Q410 276 389 234Z',lock)+l('M298 111Q373 125 406 200M343 113Q392 132 423 181M399 255Q427 288 423 321M421 256L434 275M438 291L441 309',2.8)],
 ['Taper the fur marks along the cheek and muzzle. Keep the edge of the nose soft.','اجعل خطوط الشعر على الخد والخطم رفيعة الأطراف واترك حافّة الأنف ناعمة.',l('M243 226L258 229M252 233L265 233M266 222L277 216M271 226L284 216M139 305L145 301M143 311L149 307M96 317L91 320M103 321L98 325M338 375L345 364M330 376L336 365',2.1)]
],finish:c('M126 315Q144 299 155 315Q141 310 126 315ZM275 56L281 47L282 65Z',lit)+c('M305 115Q381 128 426 220Q374 140 305 115ZM401 242Q437 289 430 315Z','#b66b55')});
}
})();
