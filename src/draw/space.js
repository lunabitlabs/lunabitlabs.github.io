// Space & planets. Keep the pencil paths separate from the flat colour fills.
(()=>{
const {lesson,p,e,c,r,l,fill,shade,guide,solid,group,repeat}=DoodleArt;
const ink='#352942',snow='#fffdfa',aqua='#89e4ef',sky='#528ccf',cool='#b6cfeb',blue='#3559a4',navy='#252c53',gold='#ffc14c',sun='#ffe582',red='#ff6852',white='#fff';
const star=(x,y,h,w=3)=>group('translate('+x+' '+y+')',p('M0 -'+h+'Q2 -2 '+h+' 0Q2 2 0 '+h+'Q-2 2 -'+h+' 0Q-2 -2 0 -'+h+'Z',gold,w));
const pair=svg=>svg+group('translate(520 0) scale(-1 1)',svg);
const dot=(x,y,d,col)=>c(x,y,d,col,0);
{
const pit=(x,y,d)=>c(x,y,d,'#ffd15b',5)+fill('M'+(x-d+3)+' '+y+'a'+(d-3)+' '+(d-3)+' 0 0 1 '+(d*2-6)+' 0q-'+(d-3)+' -'+(d-4)+' -'+(d*2-6)+' 0','#f4ad3d');
lesson('moon',1,['Smiling moon','القمر المبتسم'],[
 ['Draw one big circle.','ارسم دائرة كبيرة.',c(260,231,162,'#fff098',7)+fill('M139 332Q337 434 399 159A157 157 0 0 1 139 332','#ffda67')],
 ['Give the moon two round eyes.','ارسم دائرتين للعينين.',pair(c(197,239,15,ink,4,'solid'))],
 ['Draw a happy smile.','ارسم ابتسامة سعيدة.',l('M234 260Q260 295 286 260',8)],
 ['Add a little oval under each eye.','أضف شكلاً بيضاوياً تحت كل عين.',pair(e(173,277,22,12,'#ff9581',4))],
 ['Draw a circle near the top.','ارسم دائرة قرب الأعلى.',pit(202,150,27)],
 ['Add two smaller moon spots.','أضف دائرتين أصغر على القمر.',pit(258,122,11)+pit(343,319,17)],
 ['Make a little plus on each side.','ارسم علامة زائد صغيرة على كل جانب.',l('M92 88v44',7)+l('M70 110h44',7)+l('M437 318v49',7)+l('M413 343h48',7)]
],pair(dot(192,234,5,snow))+dot(85,306,7,gold)+dot(411,102,9,gold)+dot(144,185,9,'#fffbc9'),
[1,'Keep the eyes level with each other.','ضع العينين على الارتفاع نفسه.','What face does the moon make at bedtime?','كيف يبدو وجه القمر وقت النوم؟']);
}
{
// Two arcs of the planet remain visible between the front and back of the ring.
const tilt=s=>group('rotate(-21 260 232)',s);
const cap='M133 253A129 129 0 1 1 387 253',bottom='M156 308A129 129 0 0 0 364 308';
const near='M133 253C38 225 117 213 132 210M387 253C482 225 403 213 388 210';
const band='M133 253Q260 285 387 253',lip='M38 230C38 348 482 348 482 230';
const ring='M133 253Q260 285 387 253C482 225 403 213 388 210L375 174Q482 190 482 230C482 348 38 348 38 230Q38 190 145 174L132 210C117 213 38 225 133 253Z';
lesson('saturn',2,['Saturn’s rings','حلقات زحل'],[
 ['Draw a long smile that tilts up to the right.','ارسم قوساً طويلاً يرتفع نحو اليمين.',l(band,6)],
 ['Join the ends with a big round top.','صِل الطرفين بقوس كبير من الأعلى.',fill(cap+'Q260 285 133 253Z','#ffb458')+l(cap,6)],
 ['Curl each end back to the planet.','لفّ كل طرف حتى يعود إلى الكوكب.',l(near,5)],
 ['Draw a wider curve outside each curl.','ارسم قوساً أوسع حول كل طرف.',l('M145 174Q38 190 38 230M375 174Q482 190 482 230',5)],
 ['Join the wide ends with a long curved line.','صِل الطرفين بقوس طويل.',fill(ring,'#89e3dc')+l(lip,6)],
 ['Add the round bottom below the ring.','أكمل أسفل الكوكب بقوس تحت الحلقة.',fill(bottom+'Q260 329 156 308Z',red)+l(bottom,6)],
 ['Follow the ring with a thinner line.','اتبع شكل الحلقة بخط أرفع.',l('M140 189C46 210 12 250 149 281Q259 306 371 281C508 250 474 210 380 189',3)],
 ['Bend two stripes across the planet.','ارسم خطّين منحنيين على الكوكب.',fill('M146 173Q255 210 374 173L384 201Q268 236 136 201Z',red)+l('M146 173Q255 210 374 173M136 201Q268 236 384 201',4)],
 ['Add a sparkle above and one below.','أضف نجمة في الأعلى وأخرى في الأسفل.',star(119,54,19,4)+star(365,418,15,4)]
].map(([en,ar,s])=>[en,ar,tilt(s)]),tilt(fill('M166 153Q222 94 304 119Q220 110 166 153',snow)+fill('M319 263Q366 219 356 151Q393 198 384 251Z','#eb753d')+dot(143,373,8,sky)+dot(416,130,7,sky)+l(cap,6)+l(near,5)+l(band,6)+l('M145 174Q38 190 38 230M375 174Q482 190 482 230',5)+l('M146 173Q255 210 374 173M136 201Q268 236 384 201',4)),
[4,'Stop each back curve as soon as it touches Saturn.','أوقف كل قوس خلفي عند حافة زحل.','Invent a planet with two tiny moons.','اخترع كوكباً له قمران صغيران.']);
}
{
const head='M174 133C174 21 350 21 350 133Q350 206 262 206Q174 206 174 133Z';
const window='M192 136C192 57 331 57 331 136Q331 184 262 184Q192 184 192 136Z';
const suit='M206 193Q262 220 318 193L325 294Q261 321 198 294Z';
const wrist='M134 205L123 185L153 162L167 181Z';
const hand='M127 183Q94 176 99 142Q104 112 129 130L135 140Q143 121 153 141Q162 152 152 166Z';
const elbow='M206 202Q193 205 184 196L156 173L134 198Q164 262 202 252Z';
const boot='M205 350L250 371L234 403Q225 416 182 391Q167 381 185 367Z';
const leg='M204 297L202 357L246 375L258 307Z';
const mirror=s=>group('translate(520 0) scale(-1 1)',s);
const raise=s=>group('rotate(-19 315 215)',mirror(s));
const swing=s=>group('rotate(13 260 236)',s);
lesson('astronaut',3,['Floating astronaut','رائد فضاء يطفو'],[
 ['Sketch a tilted line. Mark the head, suit and legs.','ارسم خطاً مائلاً بخفّة. حدّد طول الرأس والبدلة والساقين.',guide('M262 44V412M240 49H284M240 206H284M240 307H284M240 410H284')],
 ['Draw a big round helmet in the top space.','ارسم خوذة مستديرة كبيرة في الجزء العلوي.',p(head,snow,5)],
 ['Fit a curved window inside it.','ارسم نافذة بحواف مستديرة داخلها.',p(window,navy,5)+fill('M195 139Q223 84 318 111Q234 46 195 139',sky)],
 ['Make the suit a little narrower than the helmet.','ارسم البدلة أضيق قليلاً من الخوذة.',p(suit,snow,5)],
 ['Bend one sleeve up. Stretch the other one out.','اثنِ كُمّاً للأعلى ومدّ الآخر جانباً.',p(elbow,snow,5)+raise(p(elbow,snow,5))],
 ['Draw two cuffs like short bands.','ارسم شريطاً عند نهاية كل كُمّ.',p(wrist,red,4)+raise(p(wrist,red,4))],
 ['Add round mittens with little thumbs.','أضف قفّازين مستديرين مع إبهامين صغيرين.',p(hand,snow,5)+raise(p(hand,snow,5))],
 ['Draw two short legs. Leave a gap between them.','ارسم ساقين قصيرتين واترك فراغاً بينهما.',p(leg,snow,5)+mirror(p(leg,snow,5))],
 ['Point the toes away from each other.','ارسم حذاءين يتجهان إلى الخارج.',pair(p(boot,cool,5))],
 ['Erase the guides. Add a box on the chest.','امسح خطوط الدليل وأضف صندوقاً على الصدر.',r(222,224,79,51,10,sky,4)+r(232,235,59,14,3,aqua,3)],
 ['Add three buttons and a belt.','أضف ثلاثة أزرار وحزاماً.',repeat(3,i=>c(239+21*i,262,5,[red,gold,aqua][i],2.5))+p('M200 279Q260 300 324 279L325 294Q261 321 198 294Z',blue,4)],
 ['Give the visor a shine and add two stars.','أضف لمعة على الزجاج ونجمتين في الفضاء.',l('M211 129Q215 110 238 104M252 101l5 0',7)+star(104,257,17)+star(391,327,25)]
].map(([en,ar,s])=>[en,ar,swing(s)]),swing(fill('M182 157Q242 226 343 160Q328 199 262 203Q197 203 182 157',cool)+fill('M218 144Q261 122 324 139Q315 180 262 180Q218 178 205 153Z','#3c639e')+p('M211 129Q215 110 238 104M252 101l5 0','none',7).replace('fill="none"','stroke="#fff" fill="none"')+dot(295,158,5,sun)+dot(245,161,3,white)+pair(fill('M214 309L237 317L209 347Z',cool))+fill('M304 213L315 203L320 277L304 282Z',cool)+dot(442,265,6,red)+dot(85,300,6,sky)),
[2,'Use your helmet to measure the width of the suit.','قارن عرض البدلة بعرض الخوذة.','What is your astronaut reaching for?','ماذا يحاول رائد الفضاء أن يلمس؟']);
}
{
const outer='M77 232C77 112 150 46 260 46S443 112 443 232C443 337 375 381 260 381S77 337 77 232Z';
const rim='M100 229C100 125 167 77 260 77S420 125 420 229C420 320 348 349 260 349S100 320 100 229Z';
const glass='M117 231C117 139 172 94 260 94S403 139 403 231Q403 332 260 332Q117 332 117 231Z';
const earth='M139 291Q291 175 402 251Q390 330 260 332Q177 332 139 291Z';
const glare='M155 193Q157 143 217 127L233 151Q186 164 177 200Z';
const collar='M146 358Q260 400 374 358L384 386Q263 444 136 386Z';
const tube='M71 185Q42 185 42 213V263Q42 281 65 284L84 282Q73 244 81 185Z';
const hatch=repeat(7,i=>l('M'+(317+i*9)+' '+(369-i*2.3)+'l14 -16',2.3));
lesson('helmet',4,['Reflective helmet','خوذة تعكس الأرض'],[
 ['Sketch a wide oval. Mark its centre lightly.','ارسم شكلاً بيضاوياً عريضاً بخفّة وحدّد وسطه.',guide('M77 222a183 172 0 1 0 366 0a183 172 0 1 0 -366 0M260 31V415M55 223H465')],
 ['Round the top. Flatten the curve at the chin.','دوّر أعلى الخوذة واجعل انحناء الذقن أخفّ.',p(outer,snow,4.5)],
 ['Draw a smaller frame inside the shell.','ارسم إطاراً أصغر داخل الخوذة.',p(rim,gold,4)],
 ['Follow the frame to draw the visor.','اتبع الإطار لرسم زجاج الخوذة.',p(glass,navy,4)],
 ['Fit one ear pad on each side.','أضف وسادة أذن على كل جانب.',pair(p(tube,cool,4))],
 ['Add narrow bands at the ears.','ارسم شريطاً رفيعاً عند كل أذن.',pair(r(56,201,17,66,7,red,3))],
 ['Curve the neck ring under the helmet.','ارسم حلقة منحنية تحت الخوذة.',p(collar,cool,4)+l('M144 372Q260 420 377 372',3)],
 ['Erase the guides. Draw Earth’s curve in the glass.','امسح خطوط الدليل وارسم انحناءة الأرض على الزجاج.',fill(earth,sky)+l('M139 291Q291 175 402 251',4)],
 ['Trace two wavy coastlines below it.','ارسم ساحلين متموّجين أسفل القوس.',p('M188 293L207 274L242 259L255 266L242 283L210 290L201 304Z','#59d7bf',2.5)+p('M317 252Q357 249 384 267L365 281L346 276L330 284L341 298L313 311L301 280L323 265Z','#59d7bf',2.5)],
 ['Outline a bright window on the left. Leave it white.','ارسم لمعة كبيرة على اليسار واتركها بيضاء.',p(glare,white,3)+c(246,128,8,white,3)],
 ['Shade the sky. Keep the reflection clear.','ظلّل السماء واترك اللمعة بيضاء.',shade('M139 291Q291 175 402 251C415 144 351 94 260 94C119 94 94 224 139 291Z '+glare+' M246 120a8 8 0 1 1 0 16a8 8 0 1 1 0 -16Z',navy).replace('class="tone"','class="tone" fill-rule="evenodd"')],
 ['Make the top of the glass darker with slanted lines.','عمّق ظلّ أعلى الزجاج بخطوط مائلة.',repeat(9,i=>l('M'+(290+10*i)+' '+(108+.84*i*i)+'l-28 40',2.4))],
 ['Shade the right edge of the shell.','ظلّل الحافة اليمنى للخوذة.',shade('M338 64Q421 107 421 228Q416 361 220 350Q356 407 420 297Q441 250 433 177Q420 103 338 64',cool)],
 ['Darken the space under the chin.','اجعل الظلّ تحت الذقن أغمق.',shade('M149 362Q260 403 371 362L375 370Q260 417 145 370Z',blue)+hatch],
 ['Add two clasps with round bolts.','أضف مشبكين بمسمارين مستديرين.',pair(group('rotate(19 164 346)',r(136,332,56,31,8,gold,3)+c(149,347,5,snow,2.5)+c(178,347,5,snow,2.5)))]
],fill('M125 242Q150 168 287 170Q360 166 396 226Q345 120 220 169Q129 199 125 242',blue)+p(glare,white,0)+dot(246,128,8,white)+fill('M149 286Q291 183 399 252Q282 198 149 286',aqua)+fill('M179 311Q219 319 271 301Q253 316 179 311M271 249Q290 239 313 242Q281 248 271 249',snow)+dot(282,189,3,white)+dot(198,217,3,white)+dot(364,201,2,white)+dot(249,192,2,white),
[5,'Leave a white patch before you shade the visor.','اترك بقعة بيضاء قبل تظليل الزجاج.','Draw your favourite place reflected in the visor.','ارسم مكانك المفضّل منعكساً على زجاج الخوذة.']);
}
{
const ridge='M34 267L80 241L107 247L144 225L193 244L244 234L297 244L343 217L366 224L411 201L486 242';
const far='M34 283Q107 261 218 276T486 255';
const box='M126 231L153 215H278L302 231V275L279 284H150L126 274Z';
const cab='M144 215V166L176 134H253L283 160V215Z';
const leg='M140 273L89 334H103L167 280Z';
const crater=(x,y,scale)=>group('translate('+x+' '+y+') scale('+scale+')',e(0,0,65,17,cool,3)+shade('M-57 4Q-42 -21 53 -5Q-41 -8 -27 14Q-55 11 -57 4',blue)+l('M-42 21Q12 33 56 16',2.5));
const rock=(x,y,s)=>group('translate('+x+' '+y+') scale('+s+')',p('M0 0L6 -14L20 -18L33 -8L36 0Z',cool,2.8)+fill('M20 -16L17 -6L6 -2H33L31 -8Z',blue));
const right=s=>group('translate(428 0) scale(-1 1)',s);
const base=s=>s+right(s);
const shine=(x,y,d)=>l('M'+x+' '+(y-d)+'v'+(d*2)+'M'+(x-d)+' '+y+'h'+(d*2),2.5);
const globe='M349 98L358 81L377 79L382 62L397 67L410 83L404 91L382 90L378 106L360 110ZM389 111L413 110L428 121L417 138L399 141L402 125Z';
lesson('landing',5,['Moon landing','الهبوط على القمر'],[
 ['Draw a frame. Lightly mark the horizon and two lines spreading towards you.','ارسم إطاراً. حدّد الأفق بخفّة ومدّ منه خطّين يتّسعان نحوك.',r(34,33,452,398,24,'url(#lunar-sky)',3.5)+guide('M34 265H486M84 419L347 265L478 421')],
 ['Draw a low ridge. Keep the peaks far apart.','ارسم سلسلة جبال منخفضة وباعِد بين القمم.',fill(ridge+'V404Q486 431 462 431H58Q34 431 34 407Z','#919bc6')+l(ridge,3)],
 ['Curve the ground in front of the hills.','ارسم الأرض بخط منحنٍ أمام التلال.',fill(far+'V406Q486 431 462 431H58Q34 431 34 407Z','#dae5f6')+l(far,3)],
 ['Set a wide box across the ridge. Clip the corners.','ارسم مستطيلاً عريضاً فوق الجبال واجعل زواياه مائلة.',p(box,gold,4)],
 ['Show the narrow sides with two upright lines.','ارسم خطّين رأسيين لإظهار جانبي المركبة.',l('M153 215V284M278 215V284',3)+fill('M280 220L300 232V273L280 281Z','#d78137')],
 ['Add a cabin with a sloping roof.','أضف مقصورة بسقف مائل.',p(cab,snow,4)+fill('M250 136L281 161V213H254Z',cool)],
 ['Tilt the two windows towards the middle.','ارسم نافذتين مائلتين نحو الوسط.',base(p('M153 171L191 153L193 181L154 187Z',navy,3))],
 ['Stand a small hatch between them.','ارسم باباً صغيراً بينهما.',r(201,171,26,44,5,cool,3)+l('M207 197h7',3)],
 ['Perch a dish and an aerial on top.','ارسم طبق استقبال وهوائياً فوق السقف.',l('M188 134L175 109M243 133V87',4)+p('M147 111Q177 131 195 88Z',snow,3)+l('M170 99l-8 -16',3)+c(243,85,4,red,2)],
 ['Spread the legs out for balance.','ارسم ساقين متباعدتين لتثبيت المركبة.',base(p(leg,snow,3.5))],
 ['Set each leg on a small flat oval.','ضع تحت كل ساق شكلاً بيضاوياً مسطّحاً.',base(e(96,334,25,6,gold,3))],
 ['Draw the ladder wider at the bottom.','ارسم جانبَي السلّم واجعلهما يتّسعان في الأسفل.',p('M201 217L190 358H238L227 217Z',cool,3)],
 ['Space the rungs farther apart as they come closer.','زِد المسافة بين الدرجات كلما اقتربت منك.',[226,237,250,266,284,305,329].map((y,i)=>l('M'+(200-i*1.4)+' '+y+'H'+(228+i*1.4),3)).join('')],
 ['Erase the guides. Add a small distant crater.','امسح خطوط الدليل وأضف فوّهة صغيرة بعيدة.',crater(412,289,.56)],
 ['Draw a much wider crater in the foreground.','ارسم فوّهة أعرض بكثير في مقدّمة المشهد.',crater(364,380,1.45)],
 ['Scatter a few rocks nearby.','ارسم بعض الصخور القريبة.',rock(59,389,1.2)+rock(110,404,.7)+rock(431,331,.6)],
 ['Draw Earth above the far hills.','ارسم الأرض فوق التلال البعيدة.',c(391,110,55,'#459fe0',3.5)],
 ['Add two pieces of land on Earth.','ارسم قطعتين من اليابسة على الأرض.',p(globe,'#66dbc1',2.5)],
 ['Shade the cabin side. Stretch a shadow to the right.','ظلّل جانب المقصورة ومدّ الظلّ نحو اليمين.',shade('M252 136L281 162V213H277L277 168L254 162Z','#8193b6')+shade('M116 340L188 345L189 334H122ZM241 349L340 345L427 322L352 329Q359 343 303 340L291 323L277 319L249 320L239 329Z',blue)],
 ['Dot the dark sky with stars.','زيّن السماء الداكنة بنجوم صغيرة.',shine(81,103,9)+shine(306,79,7)+shine(331,177,5)+shine(98,184,4)]
],'<defs><linearGradient id="lunar-sky" x2="0" y2="1"><stop stop-color="#151834"/><stop offset="1" stop-color="#464e94"/></linearGradient></defs>'+
 l('M188 133L178 116M243 133V90M170 98l-8 -15',2).replace('fill="none"','stroke="#ffdc8f" fill="none"')+fill('M343 124Q393 165 444 100Q450 150 395 163Q360 165 343 124','#3478b8')+
 fill('M351 121Q376 111 411 116Q376 116 351 121M380 102Q408 95 432 97Q389 101 380 102',snow)+
 [[81,103,9],[306,79,7],[331,177,5],[98,184,4]].map(([x,y,d])=>shine(x,y,d).replace('fill="none"','fill="none" stroke="#ffedb5"')).join('')+
 repeat(34,i=>{const x=48+93*i%420,y=48+i*61%151;return x<138||x>448||y<70||x>285&&x<335?dot(x,y,i%4===0?1.8:1.1,snow):''})+
 base(fill('M156 174L185 159L173 174Z',aqua)+fill('M158 221H196L189 268L169 229L157 280Z',sun)+r(163,241,26,18,3,red,2))+
 fill('M371 225L411 204L476 239L421 227L405 239L397 222Z','#b8c5e3')+r(34,33,452,398,24,'none',3.5),
[6,'Make the nearest crater wider and give it a heavier outline.','ارسم الفوّهة الأقرب أعرض وبخط أثقل.','Draw a trail of footprints leading away from the lander.','ارسم آثار أقدام تبتعد عن مركبة الهبوط.']);
}
})();
