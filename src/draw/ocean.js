// A coastal study in five levels. Geometry is shared by the lesson and the finished plate.
(()=>{
const ink='#352942', coral='#ff7657', peach='#ffb078', gold='#ffbf38',cream='#fff0bd',aqua='#63dcd5',sea='#139dab',deep='#185b87',foam='#ecfffa';
const attr=(f,w,k)=>' fill="'+f+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+' class="'+(k||(w&&f!=='none'?'mask':''))+'"';
const p=(d,f='none',w=5,k='')=>'<path d="'+d+'"'+attr(f,w,k)+'/>';
const e=(x,y,a,b,f='none',w=5,k='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attr(f,w,k)+'/>';
const c=(x,y,r,...args)=>e(x,y,r,r,...args),l=(d,w=4)=>p(d,'none',w),flat=(d,f)=>p(d,f,0),tone=(d,f)=>p(d,f,0,'tone'),guide=d=>p(d,'none',2,'guide');
const g=(t,s)=>'<g transform="'+t+'">'+s+'</g>',mirror=s=>g('translate(520 0) scale(-1 1)',s),both=s=>s+mirror(s);
const eye=(x,y,r=13)=>e(x,y,r,r*1.16,ink,1,'solid')+c(x-r*.3,y-r*.44,r*.33,'white',0);
const bubbles=(x,y,r)=>c(x,y,r,'#c0f5f5',3)+c(x-r*.25,y-r*.3,r*.27,'white',0);
const add=(id,level,title,steps,finish='',transform='')=>register({id,level,title,steps:steps.map(([en,ar,s])=>[en,ar,transform?g(transform,s):s]),finish:transform?g(transform,finish):finish});
const top='M196 162 Q232 47 260 47 Q288 47 324 162';
const side=' Q464 152 456 189 Q452 209 361 267';
const foot=' Q412 402 372 403 Q351 405 260 342';
const star=top+side+foot+' Q169 405 148 403 Q108 402 159 267 Q68 209 64 189 Q56 152 196 162Z';
add('starfish',1,['Sunny starfish','نجمة البحر المرحة'],[
 ['Draw a tall hill with a soft, round top.','ارسم تلّة عالية بقمّة مستديرة.',l(top,7)],
 ['Stretch a long arm out to each side. Round the tips.','مدّ ذراعًا طويلة إلى كل جانب ودوّر الطرفين.',both(l('M324 162'+side,7))],
 ['Curve down for two feet. Join them at a point in the middle.','ارسم قدمين بانحناء إلى الأسفل، وصلهما بنقطة في الوسط.',both(l('M361 267'+foot,7))],
 ['Put two dark ovals side by side. Leave a little light in each.','ارسم عينين بيضاويتين داكنتين واترك لمعة صغيرة في كل عين.',both(eye(207,223,14))],
 ['Give the star a wide smile and two little cheeks.','ارسم ابتسامة عريضة وخدّين صغيرين.',l('M233 244 Q260 279 287 244',7)+both(e(180,256,17,9,'#f05953',3))],
 ['Draw a big spot near the top. Add a smaller one below it.','ارسم بقعة كبيرة قرب القمّة وأخرى أصغر تحتها.',c(260,102,9,cream,3)+c(260,130,6,cream,3)],
 ['Want more spots? Copy the pair on each side.','هل تريد المزيد من البقع؟ ارسم بقعتين على كلّ جانب.',both(c(117,190,9,cream,3)+c(144,200,5,cream,3))],
 ['Add a pair to each foot if you like.','أضف بقعتين على كلّ قدم إن شئت.',both(c(168,356,9,cream,3)+c(181,332,5,cream,3))]
]);
// Colour the open outline from behind, keeping each new arm independently traceable.
lessons[lessons.length-1].steps[0][2]=flat(star,'#ff9951')+both(flat('M142 317Q132 392 165 378L260 324V342Q170 405 148 403Q124 403 142 317', '#e96045'))+lessons[lessons.length-1].steps[0][2];
const bell='M97 224C97 7 423 7 423 224';
const hem='Q382 276 342 224Q301 276 260 224Q219 276 178 224Q138 276 97 224';
// Follow the wave at the top of each fill. Only trace the ribbon's free edges.
const ribbon=(path,edge,c)=>flat(path+edge+'Z',c)+l(path,5);
const sideRibbon=ribbon('M178 224C99 290 226 317 141 385Q127 405 150 412C272 329 141 293 211 249','Q194.5 244.93 178 224','#f9a1c3');
const middleRibbon=ribbon('M236 245.53C192 314 310 339 242 411Q232 428 254 430C348 352 230 313 280 243.18','Q270 236.68 260 224Q248 239.22 236 245.53','#a68cf5');
add('jelly',2,['Dancing jellyfish','قنديل البحر الراقص'],[
 ['Draw a wide dome. End both sides at the same height.','ارسم قبّة عريضة وأنهِ الجانبين على الارتفاع نفسه.',flat(bell+hem+'Z','#e3aff9')+l(bell,6)],
 ['Join the ends with four little waves. The middle dip sits under the top.','صِل الطرفين بأربع موجات صغيرة واجعل نقطة الوسط تحت القمّة.',l('M423 224'+hem,6)],
 ['Start where the first two waves on the left meet. Draw a wavy ribbon.','ابدأ حيث تلتقي أوّل موجتين على اليسار. ارسم شريطًا متموّجًا.',sideRibbon],
 ['Repeat on the right, bending the other way.','كرّر الشريط يمينًا واعكس اتجاه الانحناء.',mirror(sideRibbon)],
 ['Let a longer S curve hang from the middle. Give it a round end.','ارسم في الوسط شريطًا أطول على شكل حرف S ودوّر نهايته.',middleRibbon],
 ['Draw two thin trailing threads. Stop at the edge of the bell.','ارسم خيطين رفيعين متدلّيين يتوقّفان عند حافّة القبّة.',both(l('M124 246C53 302 143 324 81 368',5)+c(81,368,7,coral,4))],
 ['Draw oval eyes and a tiny smile between them.','ارسم عينين بيضاويتين وابتسامة صغيرة بينهما.',both(eye(208,174))+l('M244 185Q260 204 276 185',5)],
 ['Group three spots on the dome. Let two bubbles rise beside it.','اجمع ثلاث بقع على القبّة ثم ارسم فقاعتين تصعدان بجانبها.',c(179,120,12,cream,3)+c(206,100,8,cream,3)+c(211,126,5,cream,3)+bubbles(421,91,15)+bubbles(449,53,8)]
],both(e(181,198,15,7,'#fa89b6',0))+p('M281 85Q348 96 367 144','none',10).replace('stroke-width','stroke="#fff3ff" stroke-width'));
const wing='M228 139C167 161 78 153 33 111Q16 100 34 137C70 224 135 258 210 277L260 316';
add('manta',3,['Gliding manta ray','سمكة المانتا'],[
 ['Sketch a centre line. Mark the wing tips one body length apart on each side.','ارسم محورًا خفيفًا وحدّد طرف كل جناح على بُعد طول الجسم من المحور.',guide('M260 46V420M26 109H494M224 139H296M183 277H337')],
 ['Mark a short forehead. Curl the left fin above it like a hook.','حدّد جبهة قصيرة وارسم فوقها زعنفة يسارية كخطّاف.',flat(wing+' L310 277C385 258 450 224 486 137Q504 100 487 111C442 153 353 161 292 139Z','#497dba')+l('M244 139H276')+p('M228 139Q189 102 220 64Q222 112 244 139','#427eb3')],
 ['Mirror the hook. Check the gap between the two ends.','اعكس الخطّاف على اليمين وقارن المسافة بين الطرفين.',mirror(p('M228 139Q189 102 220 64Q222 112 244 139','#427eb3'))],
 ['Sweep left to the tip. Bend the lower edge down to the centre line.','مدّ منحنى إلى الطرف الأيسر ثم اخفض الحافّة السفلى حتى تلتقي بالمحور.',l(wing,5)],
 ['Match the right wing to the left. Compare the two lower curves.','ارسم الجناح الأيمن بالحجم نفسه وقارن الانحناءين السفليين.',mirror(l(wing,5))],
 ['Start the tail narrow. Taper it to a point as it bends away.','ابدأ الذيل رفيعًا ثم ضيّقه تدريجيًا حتى ينتهي بطرف مدبّب.',p('M250 310Q244 376 309 398Q342 409 346 431Q349 402 312 389Q259 367 270 310',deep,4)],
 ['Mark two eyes at the shoulders. Keep them level.','ضع عينين على الكتفين وعلى ارتفاع واحد.',both(c(212,153,8,ink,2,'solid')+c(210,150,3,'white',0))],
 ['Draw a long inner curve on each wing. Narrow the space near the tip.','ارسم منحنى داخليًا طويلًا في كل جناح وضيّق المسافة قرب الطرف.',both(p('M58 153Q111 200 200 180Q144 234 58 153Z',aqua,3))],
 ['Remove the guides. Add a row of spots that get smaller towards the tail.','امسح خطوط الدليل وأضف صفًّا من البقع يصغر باتجاه الذيل.',[9,7,5,3].map((r,i)=>c(260,184+29*i,r,foam,2)).join('')]
],both(flat('M210 258Q180 235 94 211Q140 257 211 274L260 312Q229 290 210 258',deep)));
const bottle='M223 113V171C223 205 159 195 159 254V387Q159 413 260 413Q361 413 361 387V254C361 195 297 205 297 171V113';
const scroll='M211 237Q252 255 320 236V365Q265 391 211 369Z';
add('message',4,['Message in a bottle','رسالة في زجاجة'],[
 ['Draw a light line straight down. Cross it at the top, middle and bottom.','ارسم خطًّا خفيفًا من أعلى إلى أسفل. اقطعه بثلاثة خطوط في الأعلى والوسط والأسفل.',
  flat('M171 398C201 372 462 373 470 394C478 414 272 428 189 411Z','#e5ccbc')+
  flat('M190 402Q269 388 384 397Q347 417 232 414Z','#c6a1a0')+guide('M260 39V425M199 99H321M150 239H370M144 390H376')],
 ['Set a short cork above the top mark. Curve its top into an ellipse.','ضع سدّادة قصيرة فوق العلامة العليا وارسم سطحها البيضاوي.',p('M217 63L226 116H294L303 63Z','#cd8752',4)+e(260,63,43,12,'#faca86',4)],
 ['Wrap a thick lip around the cork. Repeat the shallow arc below it.','ارسم حافّة زجاجية سميكة حول السدّادة وكرّر القوس الخفيف تحتها.',p('M206 93Q260 107 314 93V112Q260 129 206 112Z',aqua,4)+l('M206 93Q209 87 221 87M299 87Q311 87 314 93',3)],
 ['Drop both sides of the neck. Flare the shoulders and round the base.','انزل بجانبي العنق ثم وسّع الكتفين ودوّر القاعدة.',flat(bottle+'Q260 127 223 113Z','#a3eee6')+l(bottle,5)],
 ['Echo the bottom arc twice to show the thickness of the glass.','كرّر قوس القاعدة مرّتين لإظهار سُمك الزجاج.',p('M160 376Q260 410 360 376L360 388Q260 434 160 388Z',sea,3)+l('M176 371Q260 398 344 371',3)],
 ['Fit a rolled note inside. Bow the top and bottom edges the same way.','ضع ورقة ملفوفة في الداخل واجعل حافّتيها تنحنيان بالاتجاه نفسه.',p(scroll,'#ffe4a2',4)],
 ['Double the curled edge. Draw three short lines of writing.','ضاعف الحافّة الملتفّة وأضف ثلاثة أسطر قصيرة.',p('M203 239Q212 231 225 240V371Q213 378 203 368Z',cream,3)+e(214,240,11,4,'#b37953',3)+l('M244 275Q270 280 297 273M244 290Q267 295 286 290M244 305L268 307',3)],
 ['Wrap string around the paper. Add a round wax seal.','لفّ خيطًا حول الورقة ثم أضف ختمًا شمعيًا دائريًا.',l('M203 321Q262 344 320 322M203 327Q270 338 320 316',3)+c(270,332,15,coral,3)+c(270,332,9,'#f25d52',2)],
 ['Light comes from the left. Shade the right edge of the cork and the paper.','الضوء من اليسار. ظلّل يمين السدّادة والورقة.',tone('M282 74L300 68L296 93L278 96ZM299 246L318 240V362L293 371Q310 301 299 246','#ba704960')+l('M231 78L234 85M246 82L247 89M275 79L272 88',2)],
 ['Leave a strip of white on the left. Layer a darker crescent along the right.','اترك شريطًا أبيض على اليسار وأضف ظلًّا هلاليًا أغمق على اليمين.',tone('M276 124L295 119V171Q295 192 329 205Q359 214 359 254V375L331 382V257Q331 223 303 210Q275 197 276 158Z','#167e9d80')+l('M338 249L338 287M344 269V326M337 331V365',2)],
 ['Erase the guides. Shade the sand to the right of the bottle.','امسح خطوط المساعدة. ظلّل الرمل على يمين الزجاجة.',
  tone('M361 387Q478 379 470 394Q462 413 260 413Q361 413 361 387Z','#d9b8af')+l('M376 395l24 -1M351 403l28 -1M312 411l21 -1',2)],
 ['Add a tiny shell and a few short lines in the sand.','أضف صدفة صغيرة وخطوطًا قصيرة على الرمل.',
  p('M149 405Q112 390 127 378Q125 364 142 367Q154 353 164 370Q181 373 158 405Z',peach,3)+l('M150 397L133 381M154 394L146 372M158 393L162 377',2)+l('M96 399L130 397M129 424H210M353 421H396',3)]
],p('M183 342V263Q182 236 204 224','none',10).replace('stroke-width','stroke="#fff" stroke-width')+p('M239 134V164','none',7).replace('stroke-width','stroke="#fff" stroke-width')+c(184,359,5,'white',0));
const fish=(x,y,s,f)=>g('translate('+x+' '+y+') scale('+s+')',p('M40 0L71 -23Q63 0 71 23ZM-48 0Q-15 -49 42 0Q-15 49 -48 0Z',f,3.5)+eye(-25,-3,4));
// Keep the inner ends of the two forks open so they join the stem.
const coralStem=p('M78 382Q95 340 88 306Q85 272 99 241Q105 233 110 242Q102 264 105 295Q116 330 101 381Z',coral,4);
const leftFork=p('M93 336Q58 320 43 295Q39 288 47 286Q56 297 64 300Q53 277 55 256Q59 246 66 253L69 266L78 255Q87 251 86 260L72 280Q74 300 97 315',coral,4);
const rightFork=p('M97 295Q120 282 124 260L121 244Q126 235 132 241L136 260L152 246Q160 243 161 253Q145 267 137 283L162 276Q171 276 169 285Q151 298 134 297Q124 308 100 315',coral,4)+
 flat('M87 358Q101 341 102 318Q109 337 97 358Z','#cf4e55')+
 flat('M60 256Q62 253 64 256L65 265Q63 268 61 266ZM126 245Q128 242 130 245L132 254Q129 257 128 255ZM102 243Q106 241 106 245L102 255Q99 258 99 254Z','#ffd29e');
const rocks='M24 417Q34 354 95 369Q131 338 178 379Q216 377 232 417Z';
const cliff='M24 225Q74 199 112 226T188 239L224 286Q291 331 359 238Q396 182 445 216L496 198V418H24Z';
add('reef',5,['Coral garden','حديقة المرجان'],[
 ['Frame a wide underwater view. Mark a low centre point for the sandy channel.','ارسم إطارًا لمشهد تحت الماء وحدّد نقطة منخفضة في الوسط للممرّ الرملي.',p('M24 48H496V418H24Z','#a8eee8',4)+guide('M24 266H496M260 245V283')],
 ['Build the far reef with low, uneven ridges. Leave the middle low.','ارسم الشعاب البعيدة بخطوط متموّجة واترك الوسط منخفضًا.',p(cliff,'#69c9ce',3)],
 ['Draw a winding path. Keep its banks close together in the distance.','ارسم ممرًّا متعرّجًا واجعل ضفّتيه تتقاربان في البُعد.',p('M249 286C179 329 343 337 153 417H428C378 335 216 336 277 293','#ffda95',3)],
 ['Nearer rocks overlap the far reef on both sides. Vary the heights.','اجعل الصخور الأقرب تحجب بعض الشعاب البعيدة على الجانبين، ونوّع ارتفاعها.',p('M24 237Q83 231 106 295Q175 264 209 343L174 401L24 414Z',sea,3)+p('M495 257Q454 237 423 277Q387 268 357 317L427 417H495Z',deep,3)],
 ['Draw three small fish in the distance. Shrink the one highest in the water.','ارسم ثلاث سمكات بعيدة وصغّر السمكة الأقرب إلى السطح.',fish(362,113,.32,'#70cbce')+fish(424,142,.44,'#73c8d4')+fish(361,180,.46,'#60b4c7')],
 ['Closer to us, draw a large oval fish with pointed ends and a fan tail.','ارسم سمكة أقرب وأكبر بجسم بيضاوي مدبّب الطرفين وذيل كالمروحة.',p('M271 180L321 145Q306 181 321 214Z',gold,4)+p('M102 176Q171 79 277 180Q179 270 102 176Z','#ff9449',5)],
 ['Curve two stripes around its body. Place the eye just above the centre.','لفّ شريطين حول جسمها وضع العين فوق المنتصف بقليل.',p('M151 137Q129 173 152 212L175 220Q148 174 178 132Z',cream,3)+p('M218 142Q204 181 222 212L238 204Q225 174 236 151Z',cream,3)+eye(127,170,7)+l('M110 185Q120 190 127 184',2)],
 ['Fit a fin over the first stripe. Curl a trail of bubbles towards the light.','ضع زعنفة فوق الشريط الأوّل وارسم فقاعات تلتفّ نحو الضوء.',p('M173 175Q206 158 202 191Q182 195 173 175Z',coral,3)+bubbles(87,151,8)+bubbles(69,127,12)+bubbles(87,96,6)],
 ['On the left, draw a thick coral stem. Make its tip thin and round.','ارسم ساقًا سميكة للمرجان على اليسار. اجعل طرفها رفيعًا ومستديرًا.',coralStem],
 ['Curve a branch up to the left. Split it into smaller tips.','ارسم فرعًا ينحني إلى أعلى اليسار. قسّمه إلى فروع صغيرة.',leftFork],
 ['Start higher on the stem. Fan three thin tips out to the right.','ابدأ من مكان أعلى على الساق. مدّ ثلاثة فروع رفيعة إلى اليمين.',rightFork],
 ['On the right, overlap three long seaweed leaves. Bend the tips towards the current.','على اليمين ارسم ثلاث أوراق متداخلة من الأعشاب البحرية واثنِ أطرافها مع التيّار.',p('M440 399Q345 328 364 259Q412 310 440 399Z','#74d890',4)+p('M435 395Q399 252 461 206Q433 278 451 318L451 395Z',aqua,4)+p('M427 397Q458 295 484 304Q459 377 448 397Z','#49c699',4)],
 ['Anchor both plants with large rocks. Hide the bases of their stems.','ثبّت النباتات بصخور كبيرة تخفي أسفل السيقان.',p(rocks,deep,4)+g('translate(108 84) scale(.78 .8)',mirror(p(rocks,'#435486',4)))],
 ['Shade the underside of the rocks. Add short pebbles that get smaller as they recede.','ظلّل أسفل الصخور وأضف حصًى يصغر كلّما ابتعد.',tone('M28 415Q64 371 114 405Q149 361 188 410L223 415Z','#273965')+l('M241 316H247M269 340H278M263 367H278M328 389H353M242 403H271',3)],
 ['Remove the guide. Draw broken ripples above and leave a diagonal shaft of light.','امسح الدليل وارسم تموّجات متقطّعة في الأعلى واترك شعاع ضوء مائلًا.',l('M43 71Q67 66 89 72M114 83Q156 70 199 80M264 72Q296 79 323 70M392 79Q419 68 476 75',3)+tone('M179 51H252L148 135L117 149ZM278 51H309L223 135L206 131Z','#ffffff6e')]
]);
})();
