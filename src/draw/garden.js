// Little garden. The spotted cap becomes the roof of a tiny house at Level 5.
(()=>{
const {lesson,p,e,c,r,l,fill,shade,guide,solid,group,repeat}=DoodleArt;
const ink='#352942',milk='#fffae7',sky='#a1edff',sun='#ffbd35',leaf='#73c855',sea='#158c7d';
const dot=(x,y,n,f)=>c(x,y,n,f,0);
const mirrored=s=>group('translate(520 0) scale(-1 1)',s);
const pair=s=>s+mirrored(s);
const at=(x,y,s,svg)=>group('translate('+x+' '+y+') scale('+s+')',svg);
const paint=(d,w,col)=>l(d,w).replace('fill="none"','fill="none" stroke="'+col+'"');
const spark=(x,y,s,col)=>at(x,y,s,fill('M0 -20Q3 -4 16 0Q3 4 0 20Q-3 4 -16 0Q-3 -4 0 -20',col));
{
 const hat='M66 217C76 123 152 39 260 39C368 39 444 123 454 217';
 const edge='M66 217Q260 271 454 217';
 const stem='M191 242C148 340 145 410 260 410C375 410 372 340 329 242';
 const grass='M114 408Q96 375 65 367Q100 357 124 379Q118 352 127 336Q147 362 147 405';
 lesson('mushroom',1,['Spotted mushroom','فطر منقّط'],[
  ['Draw a big round hill on the top half of the page.','ارسم تلّة مستديرة كبيرة في النصف العلويّ من الصفحة.',
   e(260,406,203,17,'#d3e8a4',0)+fill(hat+'Q260 271 66 217Z','#ff594d')+l(hat,7)],
  ['Join the ends with a gentle dip.','صِل الطرفين بقوس ينزل قليلًا في الوسط.',l(edge,7)],
  ['Under the cap, draw a wide stem like a bell.','تحت القبّعة، ارسم ساقًا عريضة تشبه الجرس.',
   fill(stem+'Q260 249 191 242Z','#ffe8b3')+l(stem,7)],
  ['Put a big round spot near the top.','ارسم بقعة دائرية كبيرة قرب القمّة.',c(260,117,42,milk,5)],
  ['Add a smaller spot on each side.','أضف بقعة أصغر على كلّ جانب.',pair(c(148,175,30,milk,5))],
  ['Give your mushroom two oval eyes.','ارسم للفطر عينين بيضاويّتين.',pair(e(221,316,11,16,ink,0,'solid'))],
  ['Add a little smile between the eyes.','أضف ابتسامة صغيرة بين العينين.',l('M243 333Q260 354 277 333',6)],
  ['Draw a tuft of grass on each side if you like.','إن شئت، ارسم قليلًا من العشب على كلّ جانب.',pair(p(grass,leaf,5))]
 ],fill('M79 213Q202 262 382 215Q426 198 402 122Q438 165 450 215Q266 266 79 213','#d93146')+
 fill('M194 247Q263 253 326 247C364 335 365 404 261 406Q373 373 307 274Q224 269 185 290','#f4b975')+
 paint('M142 107Q164 79 202 72',10,'#ffae75')+dot(127,126,5,'#ffae75')+
 pair(dot(218,310,3.6,'white')+e(204,344,18,8,'#ff8f82',0))+spark(430,75,1,sun)+spark(67,288,.8,sun),
 [0,'The cap is wider than the stem. Can your finger trace its round top?','القبّعة أعرض من الساق. هل يمكنك تتبّع قمّتها بإصبعك؟','Give the mushroom a tiny friend.','ارسم للفطر صديقًا صغيرًا.']);
}
{
 const wing='M213 176C104 23 312 -19 298 154';
 const wing2='M299 154C354 0 504 85 376 167';
 const stripe='M266 157Q309 254 262 350Q285 355 306 354Q353 258 311 154Q291 153 266 157Z';
 const stripe2='M360 162Q403 253 354 347Q381 341 406 323Q433 252 404 184Q379 168 360 162Z';
 const bee=s=>group('rotate(-9 260 247)',s);
 const band=d=>p(d,'#523541',3.5)+shade(d,'#523541');
 lesson('bee',2,['Busy bumblebee','نحلة طَنّانة'],[
  ['Draw a wide oval on the right. Let it tilt up a little.','ارسم شكلًا بيضاويًّا عريضًا على اليمين. أمِله إلى أعلى قليلًا.',bee(e(302,254,146,100,'#ffcc38',6))],
  ['Loop a tall wing up from the back.','ارسم جناحًا طويلًا يرتفع من الظهر بقوس ويعود إليه.',bee(fill(wing+'Q251 154 213 176',sky)+l(wing,5.5))],
  ['Add a shorter wing leaning to the right.','أضف جناحًا أقصر يميل إلى اليمين.',bee(fill(wing2+'Q342 152 299 154','#66cced')+l(wing2,5.5))],
  ['Curve a wide stripe from top to bottom.','ارسم شريطًا عريضًا منحنيًا من أعلى الجسم إلى أسفله.',bee(band(stripe))],
  ['Bend a second stripe the same way. Add a point for the tail.','ارسم شريطًا ثانيًا بالانحناء نفسه. أضف طرفًا مدبّبًا للذيل.',bee(band(stripe2)+p('M444 232L485 250L445 272Q451 254 444 232Z',ink,4))],
  ['Draw a round head on the left. Erase the body line inside it.','ارسم رأسًا مستديرًا يسارًا. امسح خطّ الجسم داخل الرأس.',bee(c(155,246,106,'#ffdb50',6))],
  ['Draw two bent feelers with dots at the ends.','ارسم قرنَي استشعار منحنيين ونقطة في طرف كلّ منهما.',bee(l('M117 147Q95 87 57 87M162 140Q161 83 126 60',5)+c(56,87,11,ink,0,'solid')+c(126,60,11,ink,0,'solid'))],
  ['Draw two oval eyes. Leave a shine in each one.','ارسم عينين بيضاويّتين واترك لمعة في كلّ عين.',bee([104,187].map(x=>e(x,231,16,23,ink,0,'solid')+c(x-4,222,5,'white',1)).join(''))],
  ['Add a smile and two round cheeks.','أضف ابتسامة وخدّين مستديرين.',bee(l('M128 260Q143 283 160 260',5)+e(84,264,15,10,'#fa8767',3)+e(209,264,15,10,'#fa8767',3))],
  ['Hang three little hooked feet under the belly.','ارسم تحت البطن ثلاث أرجل صغيرة تنحني أطرافها.',bee(l('M216 333Q209 376 184 365M282 355Q278 396 251 386M344 350Q348 389 326 389',8))]
 ],bee(fill('M230 321Q341 353 441 270Q405 374 236 342Z','#bf693b60')+
 fill('M70 302C171 378 262 286 243 199Q286 325 164 349Q101 350 70 302','#ffaf29')+
 paint('M84 186Q120 154 157 159M198 115Q193 80 224 65M360 101Q375 92 389 95',7,milk)+dot(172,160,4,milk))+
 spark(448,78,.9,sun)+spark(416,346,1.2,sun)+spark(81,423,.65,sea),
 [4,'The head covers part of the body. Where does the body line stop?','يغطّي الرأس جزءًا من الجسم. أين ينتهي خطّ الجسم؟','Draw a flower where the bee is about to land.','ارسم زهرة تستعدّ النحلة للهبوط عليها.']);
}
{
 // Both sets of wings share the tilted axis.
 const fly=s=>group('rotate(17 260 220)',s);
 const match=s=>fly(pair(s));
 const fore='M239 160C160 116 75 41 42 90C17 143 149 165 236 181Z';
 const hind='M236 183C129 172 37 169 51 219C66 269 167 222 240 197Z';
 const top='M240 174Q130 138 44 93';
 const lower='M237 191Q149 198 52 216';
 const blade='M385 423Q362 375 321 355Q377 360 398 422';
 lesson('dragonfly',3,['Dragonfly on a reed','يعسوب على عود قصب'],[
  ['Tilt a guide down to the left. Cross it near the top.','ارسم خطًّا خفيفًا يميل إلى اليسار نزولًا. اقطعه بخطّ قرب أعلاه.',fly(guide('M260 59V425M57 181H463'))],
  ['Centre a small oval where the lines cross.','ارسم شكلًا بيضاويًّا صغيرًا حول نقطة التقاطع.',fly(e(260,178,25,40,'#008ca6',4))],
  ['Draw a wider head above it. Add two big round eyes.','ارسم رأسًا أعرض فوقه. أضف عينين دائريّتين كبيرتين.',fly(e(260,120,34,24,leaf,4)+pair(c(236,115,19,'#285279',3)))],
  ['Below the oval, taper the long tail to a rounded tip.','تحت الشكل البيضاويّ ارسم ذيلًا طويلًا يضيق وينتهي بطرف مستدير.',fly(p('M246 211Q246 327 254 408Q260 421 266 408Q274 327 274 211Q260 224 246 211Z','#199eba',4))],
  ['Sweep a wing up to the left. Curve back to the body.','مدّ جناحًا إلى أعلى اليسار. عُد بقوس إلى الجسم.',fly(p(fore,sky,4))],
  ['Match it on the right. Keep both tips above the guide.','كرّر الجناح يمينًا. أبقِ طرفَي الجناحين فوق الخطّ الخفيف.',fly(mirrored(p(fore,sky,4)))],
  ['Add a shorter wing just below the first one.','أضف جناحًا أقصر تحت الجناح الأوّل مباشرةً.',fly(p(hind,'#60d8ce',4))],
  ['Copy it on the other side. Keep the wings apart.','كرّره على الجانب الآخر. اترك فراغًا صغيرًا بين الجناحين.',fly(mirrored(p(hind,'#60d8ce',4)))],
  ['Erase the guides. Give each wing a long curved line.','امسح خطوط المساعدة. ارسم خطًّا منحنيًا طويلًا في كلّ جناح.',match(l(top,2.6)+l(lower,2.6))],
  ['Branch short lines from those curves out to the edges.','ارسم من كلّ منحنى خطوطًا قصيرة تمتدّ إلى الحوافّ.',match(l('M96 120L71 136M140 139L118 154M96 208L80 240M151 201L136 233',2.1))],
  ['Draw curved bands down the tail. Make them narrower near the tip.','قسّم الذيل بخطوط مقوّسة. قرّب الخطوط كلّما اقتربت من الطرف.',fly([239,273,304,332,356,376,393].map((y,i)=>{const x=247+i;return l('M'+x+' '+y+'Q260 '+(y+8)+' '+(520-x)+' '+y,3)}).join(''))],
  ['Bend a reed up to the left. Draw its round tip by the body.','ارسم عود قصب ينحني يسارًا. أضف رأسه المستدير قرب الجسم.',l('M398 422Q379 324 337 282',5)+group('rotate(-45 337 282)',r(325,208,24,77,12,'#b96942',3.5))],
  ['Bend two little legs from the body to the reed.','ارسم رجلين صغيرتين تنحنيان من الجسم حتى عود القصب.',l('M287 198L307 220L298 229M279 207L295 218L285 229',3.6)],
  ['Add two pointed leaves at the base.','أضف ورقتين مدبّبتين عند أسفل العود.',p(blade,leaf,4)+p('M400 423Q425 320 482 292Q437 347 415 423',sea,4)]
 ],match(fill('M46 97Q88 145 227 178Q118 160 75 139Q48 123 46 97','#62bde5')+
 fill('M55 219Q80 251 215 201Q82 269 55 219','#38b0b7')+
 paint('M77 89Q108 94 143 114M86 188L121 187',5,milk)+dot(231,109,6,'white')+dot(242,120,3,sky))+
 fly(paint('M251 160Q246 179 255 191M252 225L256 311',5,sky)+
 [245,310,362,397].map((y,i)=>l('M'+(250+i*2)+' '+y+'Q260 '+(y+8)+' '+(270-i*2)+' '+y,5)).join(''))+
 paint('M326 424H476M355 437H433',4,'#5ccac3')+spark(295,320,.9,sun)+spark(64,287,.7,sea),
 [3,'Measure from the middle line to each wing tip. Which pair reaches farther?','قِس من خطّ الوسط إلى طرف كلّ جناح. أيّ جناحين يمتدّان أبعد؟','Draw a second dragonfly flying the other way.','ارسم يعسوبًا آخر يطير في الاتجاه المعاكس.']);
}
{
 // A cooler upper edge, a light lower rim and a displaced shadow give the water volume.
 const green='M78 373C30 153 193 61 464 38C450 291 335 448 78 373Z';
 const spine='M78 373Q277 257 464 38';
 const upper='M128 342Q94 291 91 234M196 294Q135 224 133 160M277 229Q225 166 227 95M355 156Q328 103 330 66';
 const lower='M128 342Q183 377 262 374M196 294Q269 334 342 330M277 229Q348 257 405 245M355 156Q405 167 437 153';
 const water=(x,y,k,s)=>at(x,y,k,s);
 const main=s=>water(208,226,1,s);
 const middle=s=>water(335,148,.51,s);
 const small=s=>water(290,302,.33,s);
 const cast='M-69 43C-27 131 109 105 88 -2Q82 -35 59 -47C109 39 0 105 -69 43Z';
 const bowl=e(0,0,79,72,'url(#droplet)',2.8);
 const light='M-72 -12C-44 -94 52 -78 72 -19C32 -44 -34 -40 -72 -12Z';
 const gleam='M-52 -26Q-42 -49 -18 -48Q-14 -34 -40 -20Q-48 -18 -52 -26Z';
 const inset='M-46 36Q7 76 61 11C54 56 -8 82 -46 36Z';
 const shine=p(gleam,'#fdfff9',1.9)+c(-53,-6,5,milk,1.5);
 const back=shade(cast,'#123c3cba')+l('M-69 43C-27 131 109 105 88 -2Q82 -35 59 -47',1.6);
 const shadow=shade(light,'#11303755');
 const fine='M-51 33Q-8 68 46 29M-35 48Q-1 67 35 45';
 const grad=(id,colors,x1,y1,x2,y2)=>'<linearGradient id="'+id+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'">'+colors.map((col,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="'+col+'"/>').join('')+'</linearGradient>';
 const gloss=fill(inset,'#e0f696')+paint('M-58 -15Q-50 -44 -23 -53',3.2,'#ecffff')+fill(gleam,'white')+dot(-28,-26,3,'white')+dot(48,39,4.5,'white');
 lesson('dewdrops',4,['Dew on a leaf','قطرات الندى على ورقة'],[
  ['Draw a light curve from the lower left to the upper right.','ارسم منحنى خفيفًا من أسفل اليسار إلى أعلى اليمين.',guide(spine)],
  ['Start low. Sweep up and over to the tip of the leaf.','ابدأ من الأسفل. اصعد بقوس عريض حتى طرف الورقة.',l('M78 373C30 153 193 61 464 38',4.2)],
  ['Round the lower edge back to the start. Add a short stem.','عُد بقوس من الأسفل إلى البداية. أضف ساقًا قصيرة.',fill(green,'url(#leafskin)')+l('M464 38C450 291 335 448 78 373',4.2)+p('M82 365L26 405Q22 421 39 423L90 372Z','#759633',3.8)],
  ['Trace the centre curve. Shade the half below it.','تتبّع منحنى الوسط. ظلّل النصف الذي تحته.',shade(spine+'C450 291 335 448 78 373Z','#125b596e')+l(spine,5)],
  ['Branch four veins upwards. Stop just before the leaf edge.','ارسم أربعة عروق تتفرّع إلى أعلى. توقّف قبل حافّة الورقة بقليل.',l(upper,2.7)],
  ['Draw four more veins curving the other way.','أضف أربعة عروق تنحني في الاتجاه الآخر.',l(lower,2.7)],
  ['Draw a wide, almost round drop left of centre. Erase lines inside.','ارسم قطرة شبه دائرية يسار الوسط قليلًا. امسح الخطوط داخلها.',main(bowl)],
  ['Mark a curved gleam at the top left. Leave a white dot below.','ارسم لمعة مقوّسة أعلى اليسار. اترك نقطة بيضاء تحتها.',main(shine)],
  ['Shade a crescent along the top. Keep the gleams white.','ظلّل هلالًا عند الحافّة العليا. اترك اللمعتين بيضاوين.',main(shadow+fill(gleam,'white')+dot(-53,-6,4,'white'))],
  ['Darken the top edge with short curved strokes.','غمّق الحافّة العليا بخطوط قصيرة منحنية.',main(l('M-9 -64Q32 -66 59 -33M0 -59Q33 -58 50 -38M10 -53Q28 -51 39 -43',1.9))],
  ['Add two faint curves low in the drop. Leave the rim light.','ارسم قوسين خفيفين أسفل القطرة. اترك الحافّة فاتحة.',main(l(fine,1.9))],
  ['Shade a narrow shadow outside the drop, down and to the right.','ظلّل شريطًا ضيّقًا خارج القطرة من أسفل جهة اليمين.',main(back)],
  ['Add a drop of half the size above it on the right.','أضف قطرة بنصف الحجم أعلى اليمين.',middle(bowl)],
  ['Repeat the white gleams and shade the top and the shadow.','كرّر اللمعتين البيضاوين. ظلّل أعلى القطرة والظلّ تحتها.',middle(shadow+shine+back)],
  ['Set an even smaller drop below the big one, a little to the right.','ارسم قطرة أصغر تحت القطرة الكبيرة إلى اليمين قليلًا.',small(bowl)],
  ['Give it the same light and shadow. Keep the bottom bright.','كرّر اللمعة والظلّ بالاتجاه نفسه. اترك أسفل القطرة فاتحًا.',small(shadow+shine+back)]
 ],'<defs>'+grad('leafskin',['#d9ed47','#7bcc49','#37af6d','#127874'],.2,0,.85,.85)+grad('droplet',['#113455','#116f72','#25bca1','#8fd658','#eafe91'],.34,.02,.61,.99)+'</defs>'+
 main(gloss)+middle(gloss)+small(gloss)+paint('M90 361Q111 348 126 336M376 131Q407 101 438 66',3,'#d7fb77')+
 paint('M112 292Q97 265 96 234M235 102Q231 115 251 154M381 164Q406 170 434 157',3,'#c7fc75')+
 paint('M339 277Q395 300 429 189M98 186Q97 226 120 260M170 122Q167 158 179 172M270 78L285 123M279 356Q330 342 357 314',1.6,'#15463577')+
 fill('M455 64Q439 213 366 298Q436 228 455 64','#b6df61')+paint('M33 408L69 384',4,'#b9da46'),
 [5,'Light comes from the top left. Find the bright rim opposite each white spot.','يأتي الضوء من أعلى اليسار. أين الحافّة المضيئة المقابلة لكلّ لمعة؟','Draw a ladybug looking at its reflection in a drop.','ارسم دعسوقة ترى صورتها في قطرة ندى.']);
}
{
 // House parts all use the same local coordinates so each roof and door
 // shrinks by the same amount as we move towards the horizon.
 const wall=p('M-56 -102Q-54 -60 -71 -9Q-7 8 71 -9Q54 -60 56 -102Z','#ffd18c',3)+
  fill('M-55 -92Q-52 -85 -55 -66Q14 -80 40 -71Q41 -27 17 -4L69 -11Q54 -53 54 -94Z','#ce7049');
 const cap='M-104 -107C-96 -179 -46 -215 0 -215C46 -215 96 -179 104 -107Q103 -85 0 -89Q-103 -85 -104 -107Z';
 const roof=col=>p(cap,col,3.5)+fill('M-101 -104Q95 -98 69 -179Q96 -149 102 -107Q91 -85 0 -91Q-89 -87 -101 -104','#48275155')+
  paint('M-80 -150Q-67 -176 -45 -184',6,'#ffffff85');
 const spots=c(0,-170,23,milk,3)+pairLocal(c(-57,-133,15,milk,3));
 function pairLocal(s){return s+group('scale(-1 1)',s)}
 const door=p('M-24 -5V-43A24 24 0 0 1 24 -43V-5Q0 0 -24 -5Z','#7a3d56',3)+
   fill('M-22 -34V-43A22 22 0 0 1 22 -43V-36Z','#a95342')+c(11,-32,4,sun,2);
 const lights=pairLocal(c(43,-57,12,'#fffa9c',2.8)+l('M31 -57H55M43 -69V-45',1.8));
 const near=s=>at(135,312,1,s),across=s=>at(419,267,.71,s),far=s=>at(289,214,.45,s);
 const banks='M259 228C359 235 199 275 201 319C206 377 142 389 67 446H453C355 402 344 368 316 319C288 274 402 235 276 228Z';
 const peak='M16 189Q134 142 256 207Q400 111 504 163V446H16Z';
 const bar='M132 352Q254 228 382 352';
 
 const bridge='M132 352Q254 228 382 352L339 366Q252 283 177 366Z';
 const frame='M16 18H504V446H16Z';
 const shrub='M18 309Q27 278 51 290Q57 267 80 286Q104 286 111 317Q68 321 18 319Z';
 const sparkle='M0 -8Q0 0 7 0Q0 0 0 8Q0 0 -7 0Q0 0 0 -8Z';
 const stars=[[56,78],[184,60],[318,72],[445,59],[467,98],[106,58]];
 const bloom=(x,y,s)=>at(x,y,s,p('M0 0C-27 -30 -53 7 -16 13Q-32 52 0 26Q27 52 17 13C49 3 26 -30 0 0Z','#ff8a8a',3)+c(0,10,7,sun,2));
 lesson('village',5,['Moonlit mushroom village','قرية الفطر تحت ضوء القمر'],[
  ['Frame the scene. Mark a light line halfway up for the far bank.','ارسم إطار المشهد. حدّد الضفّة البعيدة بخطّ خفيف في منتصفه.',p(frame,'url(#mushroomsky)',3.5)+guide('M18 228H502M259 222V234')],
  ['Add a round moon. Roll two hills across the middle.','ارسم قمرًا مستديرًا. أضف تلّين متجاورين في وسط المشهد.',c(244,81,39,'#fff1ab',2.4)+p(peak,'#245468',2.6)],
  ['Curve a nearer hill across the page, just below the first hills.','ارسم تلًّا أقرب يمتدّ بعرض المشهد تحت التلّين بقليل.',p('M16 236Q153 182 287 230Q401 188 504 210V446H16Z','#479d77',2.6)],
  ['Start a stream in the middle. Curve its left bank to the near corner.','ابدأ جدولًا من الوسط. مدّ ضفّته اليسرى بقوس نحو الركن القريب.',l('M259 228C359 235 199 275 201 319C206 377 142 389 67 446',2.7)],
  ['Match the bends on the right. Widen the stream towards you.','كرّر الانحناءات يمينًا. وسّع الجدول كلّما اقترب منك.',fill(banks,'url(#brook)')+l('M276 228C402 235 288 274 316 319C344 368 355 402 453 446',2.7)],
  ['On the left, draw a tall stem. Widen it at the bottom.','ارسم ساق فطر طويلة على اليسار. اجعل أسفلها أعرض.',near(wall)],
  ['Give it a domed roof that sticks out on both sides.','ارسم سقفًا مقوّسًا يبرز من الجانبين.',near(roof('#ff554c'))],
  ['Add a big round spot high up and two smaller ones lower down.','ارسم بقعة كبيرة مستديرة في الأعلى وبقعتين أصغر تحتها.',near(spots)],
  ['Set an arched door in the middle. Add a round handle.','ارسم بابًا مقوّسًا في الوسط. أضف مقبضًا مستديرًا.',near(door)],
  ['Draw a round window on each side. Cross two lines in each one.','ارسم نافذة مستديرة على كلّ جانب. ارسم خطّين متقاطعين في كلّ نافذة.',near(lights)],
  ['Across the stream, start a smaller house higher up the bank.','ارسم ساقًا أصغر على الضفّة المقابلة في موضع أعلى قليلًا.',across(wall)],
  ['Add a smaller roof. Shrink all three spots too.','ارسم سقفًا أصغر. صغّر البقع الثلاث أيضًا.',across(roof('#19b7b6')+spots)],
  ['Fit a little door and windows under the roof.','أضف بابًا صغيرًا ونافذتين تحت السقف.',across(door+lights)],
  ['Draw a tiny house beyond the stream. Fit a cap over its stem.','ارسم بيتًا صغيرًا جدًّا خلف الجدول. أضف قبّعة فوق الساق.',far(wall+roof('#bf75d7'))],
  ['Give it just a door and some dots. Erase the guide and hidden lines.','اكتفِ بباب وبضع نقاط. امسح خطّ المساعدة والخطوط المخفيّة.',far(door+spots)],
  ['Sweep a big arch over the stream for the top of a bridge.','مدّ قوسًا كبيرًا فوق الجدول ليكون أعلى الجسر.',l(bar,3.5)],
  ['Trace the arch. Join a smaller arch below it to hide the banks.','تتبّع القوس وصِله بقوس أصغر تحته. امسح الخطوط بينهما.',p(bridge,'#f3b471',3.5)],
  ['Curve a narrow rim along the top edge of the bridge.','ارسم حافّة ضيّقة تتبع القوس العلويّ للجسر.',p('M126 350Q254 216 388 350L383 357Q254 232 131 357Z','#ffde93',2.6)],
  ['Divide the arch into stones. Tilt the lines out like a fan.','قسّم القوس إلى حجارة. أمِل الخطوط نحو الخارج مثل المروحة.',l('M173 324L193 350M211 304L221 332M254 295L255 324M297 301L290 333M339 322L321 350',2.2)],
  ['Add short, flat ripples in the water. Leave gaps between them.','ارسم تموّجات أفقية قصيرة في الماء. اترك فراغات بينها.',l('M235 353H277M262 365H306M213 380H248M236 391H295M305 409H340M180 414H258M276 426H308',2.4)],
  ['Round two bushes into soft bumps near the edges of the picture.','ارسم شجيرتين على طرفَي المشهد بأقواس صغيرة متّصلة.',p(shrub,'#245c54',2.8)+mirrored(p(shrub,'#245c54',2.8))],
  ['Add flowers nearby. Draw one first, then copy it if you like.','ارسم زهرة في المقدّمة. كرّرها إن شئت.',bloom(60,363,.78)+bloom(106,341,.48)+bloom(436,353,.62)+bloom(472,373,.76)],
  ['Scatter a few stars. Keep them smaller than the moon.','وزّع بعض النجوم في السماء. اجعلها أصغر من القمر.',stars.map(([x,y])=>at(x,y,1,p(sparkle,milk,2))).join('')]
 ],'<defs><linearGradient id="mushroomsky" x2="0" y2="1"><stop stop-color="#292451"/><stop offset=".23" stop-color="#785897"/><stop offset=".5" stop-color="#ee936d"/></linearGradient><linearGradient id="brook" x2="0" y2="1"><stop stop-color="#49bec5"/><stop offset=".58" stop-color="#2f70a7"/><stop offset="1" stop-color="#3ac4c9"/></linearGradient></defs>'+
 stars.map(([x,y])=>spark(x,y,.64,milk)).join('')+
 paint('M235 353H277M262 365H306M213 380H248M236 391H295M305 409H340M180 414H258M276 426H308',3,'#ffe498')+
 paint('M209 372H233M280 374H321M177 405H230M181 432H221M293 401H319M254 272H269M278 258H289M294 244H310',2.7,sky)+
 fill('M208 348Q255 301 315 353Q265 332 208 361Z','#1a336c92')+
 fill('M17 413Q66 395 116 414L66 444H18M504 402Q451 396 417 427L454 444H504','#156259')+
 [[95,46],[128,74],[41,130],[360,47],[184,91],[379,109],[401,87],[63,335],[379,294],[118,392],[396,376],[32,340],[464,276],[468,334],[31,379]].map(([x,y])=>dot(x,y,2.8,'#ffea8b')).join('')+dot(222,74,7,'#ffda7b')+dot(238,57,4,'#ffda7b'),
 [6,'Follow the stream into the distance. How do the roofs and windows change?','تتبّع الجدول إلى البعيد. كيف تتغيّر أحجام السقوف والنوافذ؟','Draw the village at sunrise and add a boat under the bridge.','ارسم القرية وقت الشروق وأضف قاربًا تحت الجسر.']);
}
})();
