// Doodle Steps • garden, shore and a treat
(()=>{
  const ink='#352942',peach='#ff9187',melon='#ffb347',gold='#ffcc53',cream='#fff1cc',green='#56c68b',emerald='#269d78',teal='#36bcb9';
  const attrs=(fill,w,cls)=> (fill?' fill="'+fill+'"':'')+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(cls?' class="'+cls+'"':'');
  const P=(d,f,w,c)=>'<path d="'+d+'"'+attrs(f,w,c)+'/>';
  const E=(x,y,a,b,f,w,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attrs(f,w,c)+'/>';
  const M=(d,f,w)=>P(d,f,w,'mask'), shade=(d,f)=>P(d,f,0);
  const dot=(x,y,r,f)=>E(x,y,r,r,f,0),glow=(x,y,r)=>dot(x,y,r,'#fff');
  const eye=(x,y,r)=>E(x,y,r,r*1.18,ink,2,'solid')+glow(x+r*.31,y-r*.5,r*.35);
  const blush=(x,y,a=13)=>E(x,y,a,a*.57,peach,0);
  const tr=(t,s)=>'<g transform="'+t+'">'+s+'</g>';
  const mirror=(s,x=260)=>s+tr('translate('+2*x+' 0) scale(-1 1)',s);
  const floor=(x,y,w)=>E(x,y,w,11,'#ede0c9',0);
  const tuft=(x,y,k)=>tr('translate('+x+' '+y+') scale('+k+')',shade('M0 0Q-23 -3 -25 -21Q-13 -25 -5 -9Q-12 -38 -1 -39Q7 -36 4 -13Q17 -33 25 -26Q27 -14 0 0',teal));
  const bubble=(x,y,r)=>E(x,y,r,r,'#d9f6fc',4)+glow(x-r*.24,y-r*.33,r*.29);

  // One curved outline per petal, joined to the centre at both ends.
  const petal=n=>tr('rotate('+(n*45-11)+' 252 182)',
    P('M225.6 118.25 C186 30 318 30 278.4 118.25',n%2?'#ff9d56':'#ffae65')
    +shade('M226 75Q251 47 279 73Q253 62 226 75','#ffcd88')
    +shade('M231 115Q238 111 243 111L250 91L257 111L273 115Q252 110 231 115','#ee7042'));
  register({
    id:'flower',level:1,title:['Sunny flower','زهرة باسمة'],
    steps:[
      ['Draw a big circle a little above the middle of the page.','ارسم دائرة كبيرة فوق منتصف الورقة بقليل.',floor(263,419,126)+E(252,182,69,69,gold)],
      ['Draw four round petals above the circle. Make them as long as your thumb.','ارسم أربع بتلات مستديرة فوق الدائرة، كلّ منها بطول إبهامك تقريباً.',[7,0,1,2].map(petal).join('')],
      ['Add four more petals to fill the gap below.','أكمل الفراغ في الأسفل بأربع بتلات أخرى.',[3,4,5,6].map(petal).join('')],
      ['Draw two curving lines down from the flower. Join them at the bottom.','من أسفل الزهرة، ارسم خطّين منحنيين وصلهما عند القاعدة.',P('M270 311Q290 363 260 413Q267 420 277 417Q310 365 287 309',green)],
      ['Draw a pointed leaf on each side. Run a line down the middle of each leaf.','ارسم ورقة مدبّبة على كل جانب. أضف خطّاً في وسط كل ورقة.',P('M271 391Q174 418 127 333Q226 315 271 391Z',green)+P('M288 397Q326 305 410 322Q385 407 288 397Z','#9ad864')+shade('M267 390Q201 370 142 344Q190 402 267 390',emerald)+P('M271 391Q218 357 163 346M288 397Q337 351 377 338',null,4)],
      ['Add two happy eyes and a smile in the centre.','أضف عينين سعيدتين وابتسامة في وسط الزهرة.',tr('rotate(-11 252 182)',P('M208 180Q222 155 235 180M268 180Q281 155 295 180',null,6)+P('M236 195Q252 217 268 195',null,5)+blush(213,194,11)+blush(291,194,11))]
    ],
    finish:E(252,182,69,69,null,5)+tuft(205,419,.65)+tuft(329,419,.48)+dot(90,137,6,melon)+dot(76,155,3,gold)+dot(423,184,5,melon)+dot(435,166,3,gold)
  });

  register({
    id:'whale',level:2,title:['Splashy whale','حوت مرح'],
    steps:[
      ['Start with a big upside-down U. Make the right end dip like a slide.','ارسم قوساً كبيراً مقلوباً. اجعل طرفه الأيمن ينحدر مثل الزحليقة.',P('M55 273C55 132 235 97 306 212Q361 300 401 242')],
      ['Swing a long curve under the whale, from the nose to the tail.','ارسم منحنى طويلاً أسفل الحوت من الأنف إلى الذيل.',P('M55 273C55 132 235 97 306 212Q361 300 401 242C387 405 68 435 55 273Z','#56baf2',0)+P('M55 273C68 435 387 405 401 242')+shade('M61 287Q119 410 297 342Q369 314 395 256C367 395 88 425 61 287','#328fd7')],
      ['At the narrow end, draw a tail with two big leaf shapes.','عند الطرف الرفيع، ارسم ذيلاً من ورقتين كبيرتين.',M('M393 250C335 225 361 164 351 152Q403 159 407 207Q432 170 482 185C464 200 471 259 399 256','#56baf2')+shade('M403 252Q454 247 464 206Q440 232 408 235Q380 226 361 174Q369 233 403 252','#328fd7')],
      ['Draw a long smile. Let it bend down and follow the belly.','ارسم ابتسامة طويلة تنحني إلى الأسفل ثم تتبع شكل البطن.',P('M59 292Q103 318 137 285C182 351 300 365 373 310C296 406 93 411 59 292',cream,0)+P('M59 292Q103 318 137 285C180 349 296 366 373 310',null,5)],
      ['Give the whale a little flipper shaped like a bent teardrop.','أضف زعنفة صغيرة على شكل قطرة منحنية.',M('M199 292C215 358 291 334 280 318Q271 291 242 279','#49ade9',5)+shade('M206 301Q227 334 277 320Q265 344 231 327Q216 320 206 301','#2589ca')],
      ['Add one bright eye and a short eyebrow above it.','أضف عيناً لامعة وفوقها حاجباً صغيراً.',eye(125,246,13)+P('M108 212Q119 205 128 211',null,4.5)+blush(151,266,16)],
      ['Make two water drops spring from the top of the head.','ارسم قطرتين من الماء تقفزان من أعلى الرأس.',P('M181 121C152 90 119 109 121 79C124 50 175 58 181 121Z','#4ed4da',5)+P('M196 122C194 77 215 33 248 50C278 70 228 88 196 122Z','#4ed4da',5)+glow(234,62,6)+glow(136,77,5)]
    ],
    finish:P('M55 273C55 132 235 97 306 212Q355 291 393 250M55 273C67.6 431 370.8 406 399 256',null,5)+shade('M120 171Q175 141 220 162Q164 153 120 181Z','#a5e1ff')+E(258,207,12,8,'#88dafa',0)+E(284,222,7,5,'#88dafa',0)+E(258,229,5,4,'#88dafa',0)+dot(270,103,7,teal)+dot(289,90,4,teal)+dot(99,102,6,teal)+shade('M78 406Q96 385 116 400Q128 409 151 398Q132 419 111 407Q94 397 78 406M330 390Q353 370 374 386Q390 395 413 382Q392 406 369 392Q351 382 330 390',teal)
  });

  register({
    id:'snail',level:2,title:['Swirly snail','حلزون صغير'],
    steps:[
      ['Draw a big, almost round shell. Leave space on the right for the head.','ارسم صدفة كبيرة مستديرة تقريباً. اترك مكاناً للرأس على اليمين.',floor(261,383,193)+P('M193 351C115 355 62 302 62 230C62 152 111 91 193 91C274 91 333 152 333 230C333 304 274 350 193 351Z','#ff9c5b')+shade('M68 252Q86 328 181 325Q301 324 323 191C364 381 89 402 68 252','#ef7351')],
      ['Start in the middle. Slowly spiral out until your line meets the bottom of the shell.','ابدأ من الوسط وارسم خطّاً يلتفّ ويتّسع حتى يلامس أسفل الصدفة.',P('M196 216C218 192 243 246 201 255C146 267 131 182 195 169C289 151 314 293 200 310C76 329 51 114 211 116C361 119 366 350 193 351',null,6)],
      ['Draw an upside-down U beside the shell. Make the right side a little longer.','ارسم قوساً مقلوباً بجانب الصدفة، وأطل الجانب الأيمن قليلاً.',P('M320 286C366 272 310 183 389 167C461 152 484 236 439 267Q418 281 422 311',gold)],
      ['Round off the chest. Sweep back under the shell and turn up to make a pointy tail.','دوّر الصدر، ثم مدّ الخطّ أسفل الصدفة وارفعه عند النهاية لتشكّل ذيلاً مدبّباً.',P('M320 286C366 272 310 183 389 167C461 152 484 236 439 267Q418 281 422 311C445 398 314 385 221 382C102 378 68 393 38 341Q78 355 122 334Q188 367 257 335Q295 318 320 286Z',gold,0)+P('M422 311C445 398 314 385 221 382C102 378 68 393 38 341Q78 355 122 334')+shade('M47 349Q95 370 241 364Q394 372 421 331Q417 391 221 379Q83 382 47 349','#ff9b4e')],
      ['Add two long feelers. Put a little circle at the tip of each one.','أضف قرني استشعار طويلين ودائرة صغيرة عند طرف كلّ منهما.',P('M366 176Q362 123 344 108M417 166Q421 118 444 94')+E(334,98,14,14,peach)+E(454,84,14,14,peach)],
      ['Add two dot eyes and a little smile between them.','ارسم نقطتين للعينين وابتسامة صغيرة بينهما.',eye(380,216,8)+eye(438,212,8)+P('M399 231Q411 246 425 229',null,5)+blush(374,235,10)+blush(442,230,9)]
    ],
    finish:P('M122 334Q188 367 257 335Q295 318 320 286',null,5)+shade('M93 167Q110 107 183 103Q122 112 93 167',cream)+dot(351,304,8,'#f98f4f')+dot(369,290,5,'#f98f4f')+dot(341,323,5,'#f98f4f')+tuft(458,384,.8)+tuft(104,390,.65)+tuft(53,386,.38)+dot(127,60,6,teal)+dot(145,45,3.3,teal)
  });

  // Coordinates on both edges of the cone define the diagonal waffle lines.
  const lattice=[-1.38,-.96,-.54,-.12,.3,.72].map(t=>{
    const x=176+(t>0?84:-94)*t, y=249+178*Math.max(t,0);
    const u=(168+94*t)/262;
    return 'M'+x+' '+y+'L'+(344-84*u)+' '+(249+178*u);
  }).join('');
  const coneTilt=s=>tr('rotate(9 260 235)',s);
  register({
    id:'icecream',level:2,title:['Double scoop','مثلّجات بطبقتين'],
    steps:[
      ['Draw a tall, upside-down triangle. Soften the point at the bottom.','ارسم مثلثاً طويلاً مقلوباً. دوّر طرفه السفلي قليلاً.',coneTilt(P('M176 249H344L267 413Q260 428 253 413Z','#f9be66')+shade('M335 252L264 413Q261 419 257 413L250 397Q297 322 303 252','#f79b48'))],
      ['Draw slanting stripes across the cone. Stop each line at the edge.','ارسم خطوطاً مائلة على البسكويت. توقّف عند حافة المثلث.',coneTilt(P(lattice,null,3.6))],
      ['Slant a second set of lines the other way to make little diamonds.','أضف خطوطاً مائلة بالاتجاه الآخر لتحصل على معيّنات صغيرة.',coneTilt(tr('translate(520 0) scale(-1 1)',P(lattice,null,3.6)))],
      ['Draw a mint scoop on the cone. Make a wavy edge where it starts to melt.','ارسم طبقة بالنعناع فوق البسكويت. اجعل حافتها متموّجة كأنّها تذوب.',coneTilt(M('M157 230C157 109 363 109 363 230C400 262 345 281 328 256Q306 285 275 259C248 281 221 274 214 258C181 287 120 258 157 230Z','#70ddba')+shade('M155 251Q184 263 215 246Q243 267 274 247Q306 269 327 245Q352 260 371 244Q367 274 327 252Q304 280 275 255Q236 279 214 254Q185 277 155 251','#37b698'))],
      ['Add a smaller scoop on top. Let a drip cover part of the first scoop.','ضع كرة أصغر فوق الأولى. اجعل قطرة منها تغطّي جزءًا من الكرة الأولى.',coneTilt(M('M173 147C182 42 329 38 344 137C377 169 331 194 313 174C308 202 317 219 302 219C281 220 302 164 279 179Q246 202 226 177C190 198 135 177 173 147Z','#ff99ad')+shade('M175 171Q203 180 227 163Q252 184 278 165Q310 156 302 212Q307 210 309 167Q346 181 350 150Q365 183 311 171Q304 223 298 210Q301 161 277 177Q250 193 225 174Q194 192 175 171','#f56e95'))],
      ['Top it with a small cherry and a curved stem.','أضف حبّة كرز صغيرة وساقاً منحنية فوقها.',coneTilt(E(256,70,26,25,'#ed465c',5,'mask')+P('M257 60Q263 31 289 30',null,5)+glow(244,63,5))],
      ['Scatter short sprinkles over both scoops. Point them in different directions.','وزّع خطوطاً قصيرة فوق الطبقتين للزينة وغيّر اتجاه كلّ خطّ.',coneTilt(P('M203 125l10 -8M227 147l12 5M251 116l6 9M284 117l9 -9M308 144l12 3M186 214l11 5M224 231l6 -11M260 213l11 6M330 213l8 10',null,5))]
    ],
    finish:coneTilt(shade('M188 136Q193 100 225 95Q202 108 188 136',cream)+shade('M139 137Q109 110 118 104Q130 96 139 137M132 150Q94 139 100 155Q107 159 132 150',melon)+shade('M376 235Q390 202 400 213Q405 222 376 235M375 248Q409 237 406 251Q402 261 375 248',teal))+dot(130,286,7,peach)+dot(145,303,4,peach)
  });

  const flutter=s=>tr('rotate(-10 260 232)',s);
  const both=s=>flutter(mirror(s));
  register({
    id:'butterfly',level:2,title:['Painted wings','فراشة ملوّنة'],
    steps:[
      ['Tilt a long narrow oval to one side. This is the body.','ارسم شكلاً بيضاوياً طويلاً ورفيعاً يميل قليلاً إلى أحد الجانبين.',flutter(E(260,268,23,111,'#87527d'))],
      ['Draw one big wing. Sweep up and out, then curl back to the middle.','ارسم جناحاً كبيراً. اصعد نحو الخارج، ثم عُد بخطّ دائري إلى الوسط.',flutter(P('M246 181C125 7 42 58 58 143Q74 249 238 245','#ff967d'))],
      ['Match that wing on the other side. Use the body as a mirror line.','ارسم جناحاً مماثلاً في الجهة الأخرى وكأنّ الجسم مرآة.',flutter(tr('translate(520 0) scale(-1 1)',P('M246 181C125 7 42 58 58 143Q74 249 238 245','#ff967d')))],
      ['Add two smaller, rounder wings below. Leave the tip of the body showing.','أضف جناحين أصغر وأكثر استدارة أسفل الجناحين الكبيرين. اترك طرف الجسم ظاهراً.',both(shade('M166 239C70 255 82 395 168 387Q222 382 241 325Q236 288 238 245Z','#f9ba52')+P('M166 239C70 255 82 395 168 387Q222 382 241 325',null)+shade('M113 326Q141 397 222 349Q151 432 113 326','#f08851'))],
      ['Draw a curved band inside each top wing.','ارسم شريطاً منحنياً داخل كلّ جناح علوي.',both(P('M77 188C58 58 162 106 241 211Q209 120 131 79Q28 41 77 188','#cf517c',0)+P('M77 188C58 58 162 106 241 211',null,5)+P('M109 158Q143 123 221 226Q119 217 109 158Z',gold,4))],
      ['Give each lower wing a big spot with a little circle inside.','أضف بقعة كبيرة إلى كلّ جناح سفلي، وارسم دائرة صغيرة بداخلها.',both(E(172,309,41,44,teal,5)+E(172,309,19,20,cream,4))],
      ['Add the head and two long feelers that curl away from each other.','أضف الرأس وقرني استشعار يلتفّ كلّ منهما بعيداً عن الآخر.',flutter(E(260,158,39,37,'#ffbc69',6,'mask'))+both(P('M247 123C237 60 193 57 202 94Q206 104 214 96',null,5))],
      ['Add a smile and two eyes. Curve three stripes across the body.','أضف ابتسامة وعينين. ارسم ثلاثة خطوط منحنية على الجسم.',flutter(eye(244,155,5)+eye(276,155,5)+P('M253 168Q260 176 267 168',null,4)+P('M239 227Q260 242 281 227M237 268Q260 283 283 268M239 310Q260 325 281 310',null,4))]
    ],
    finish:both(P('M58 143Q74 249 238 245',null,5)+P('M238 245Q236 288 241 325',null,5)+dot(130,96,7,cream)+dot(104,91,6,cream)+dot(82,99,4,cream)+dot(145,261,5,cream)+dot(130,273,3.5,cream)+dot(138,359,5,cream)+dot(153,367,4,cream))
  });

  register({
    id:'crab',level:2,title:['Winking crab','سلطعون يغمز'],
    steps:[
      ['Draw a wide oval below the middle of the page.','ارسم شكلاً بيضاوياً عريضاً أسفل منتصف الورقة.',floor(260,388,172)+E(260,283,145,94,'#ff735b')+shade('M122 296Q247 413 398 296Q381 373 260 374Q145 372 122 296','#ed4f44')],
      ['Add three bent legs on the left. Point the tips down to the sand.','أضف ثلاث أرجل مثنية على اليسار. وجّه أطرافها نحو الرمل.',P('M118 297Q51 267 40 335Q72 297 126 317M132 327Q64 309 70 379Q90 336 153 347M168 355Q104 348 117 400Q141 370 199 368','#ff925c',5)],
      ['Repeat on the right. Start each leg a little lower than the last one.','كرّر ذلك على اليمين. ابدأ كلّ رجل أسفل السابقة بقليل.',tr('translate(520 0) scale(-1 1)',P('M118 297Q51 267 40 335Q72 297 126 317M132 327Q64 309 70 379Q90 336 153 347M168 355Q104 348 117 400Q141 370 199 368','#ff925c',5))],
      ['Draw two short arms reaching up from the sides.','ارسم ذراعين قصيرتين تمتدّان إلى أعلى من الجانبين.',mirror(P('M141 229Q106 207 108 178L81 184Q73 240 121 257','#ff924e'))],
      ['Make each claw like a big heart with a deep V cut out.','ارسم كلّ مخلب كقلب كبير ذي فتحة عميقة في أعلاه.',mirror(M('M92 199C38 196 11 113 59 66Q68 112 102 134Q125 111 128 81C191 121 157 202 92 199Z','#ff6852')+shade('M46 143Q91 206 153 146Q140 193 94 195Q60 190 46 143','#dd4746')+E(58,121,6,12,'#ffb487',0))],
      ['Put two short stalks on the shell, then balance a circle on each stalk.','ارسم ساقين قصيرتين فوق الصدفة تَعلو كلّاً منهما دائرة.',mirror(P('M207 195L202 160H225L228 192','#ff8858')+E(210,131,38,39,'#fff4df',6,'mask'))],
      ['Draw a big pupil on one side and a curved wink on the other.','ارسم بؤبؤاً كبيراً في إحدى العينين وقوساً للغمزة في الأخرى.',eye(216,132,17)+P('M292 135Q307 114 328 135',null,7)],
      ['Give the crab a big open smile. Add a smaller curve for the tongue.','ارسم ابتسامة عريضة مفتوحة. أضف قوساً أصغر للسان.',P('M220 267Q260 282 300 267Q260 352 220 267Z',ink,5)+P('M236 291Q260 276 284 291Q260 325 236 291Z',peach,3)+mirror(E(177,269,19,11,'#ffada0',0))]
    ],
    finish:E(260,283,145,94,null,5)+mirror(dot(161,239,5,'#ffb07d')+dot(179,227,4,'#ffb07d')+dot(182,245,3,'#ffb07d')+dot(91,393,5,'#ffc266')+dot(75,405,3,'#ffc266'))
  });

  const bug=s=>tr('translate(10.4 9.3) scale(.96) rotate(22 260 234)',s);
  const pair=s=>bug(mirror(s));
  const legs=['M145 192Q106 174 100 143','M126 258L90 258L73 240','M140 332L106 351L107 380'].map(d=>P(d,null,8)).join('');
  register({
    id:'ladybug',level:1,title:['Little ladybug','دعسوقة صغيرة'],
    steps:[
      ['Tilt a large oval to one side. Leave room above it for the head.','ارسم شكلاً بيضاوياً كبيراً ومائلاً قليلاً. اترك مكاناً للرأس فوقه.',bug(E(260,267,134,146,'#ff6456')+shade('M130 260Q158 377 265 373Q357 369 386 310C353 460 125 440 130 260','#dc4052'))],
      ['Divide the wings with a line from the top to the bottom. Follow the tilt.','افصل بين الجناحين بخطّ من أعلى إلى أسفل يتبع ميل الشكل.',bug(P('M260 121V413'))],
      ['Draw a small dome on top for the head.','ارسم قبّة صغيرة في الأعلى لتشكّل الرأس.',bug(P('M184 147C176 29 344 29 336 147Q260 99 184 147Z','#554362',5))],
      ['Draw two feelers with round tips.','ارسم قرني استشعار بطرفين مستديرين.',pair(P('M232 64Q222 52 196 42',null,5)+E(190,41,9,9,ink,4,'solid'))],
      ['Add three little legs on the left. Bend the ends.','ارسم ثلاث أرجل قصيرة على اليسار واثنِ أطرافها.',bug(legs)],
      ['Copy the three legs on the right.','ارسم ثلاث أرجل مثلها على اليمين.',bug(tr('translate(520 0) scale(-1 1)',legs))],
      ['Draw three round spots on the left wing. Make the middle one the biggest.','ارسم ثلاث بقع مستديرة على الجناح الأيسر واجعل الوسطى أكبرها.',bug(E(215,182,22,22,ink,3,'solid')+E(179,265,29,29,ink,3,'solid')+E(217,353,19,19,ink,3,'solid'))],
      ['Match the spots on the right wing, like a reflection.','كرّر البقع على الجناح الأيمن كأنّها انعكاس في مرآة.',bug(E(305,182,22,22,ink,3,'solid')+E(341,265,29,29,ink,3,'solid')+E(303,353,19,19,ink,3,'solid'))],
      ['Add two little eyes to the head. Leave a dot of white in each one.','أضف عينين صغيرتين للرأس واترك نقطة بيضاء في كلّ منهما.',pair(E(229,101,15,16,'#fff8e8',3)+eye(231,101,8))]
    ],
    finish:bug(shade('M144 223Q160 161 202 154Q167 177 144 223','#ffb790')+E(227,259,7,12,'#ffb790',0))+tuft(101,363,.84)+tuft(418,367,.73)+dot(426,289,7,melon)+dot(445,271,4,gold)
  });

  register({
    id:'turtle',level:2,title:['Sea turtle','سلحفاة بحرية'],
    steps:[
      ['Draw a broad arch, like a hill. Let it slope down to the right.','ارسم قوساً عريضاً كالتلّ، يميل قليلاً إلى الأسفل من اليمين.',P('M87 290C82 91 338 67 357 266')],
      ['Join both ends with a low curve. Repeat it just below for the shell rim.','صِل الطرفين بمنحنى خفيف. كرّره أسفل الخطّ بقليل لتشكّل حافّة الصدفة.',shade('M87 290C82 91 338 67 357 266Q217 305 87 290Z','#50c796')+P('M87 290Q217 305 357 266Q370 274 359 286Q219 330 88 310Q76 302 87 290Z','#a2db79',5)],
      ['From the rim, draw a round head reaching up. Curve back under the shell for the belly.','من حافّة الصدفة، ارسم رأساً مستديراً يرتفع قليلاً. عُد بمنحنى تحت الصدفة للبطن.',P('M350 230C372 134 474 154 478 225Q481 269 433 277C377 282 392 337 267 348Q150 353 104 313Q242 321 359 286Q370 275 357 266L350 230','#b9df72',5)+shade('M113 314Q267 353 390 294Q294 387 113 314','#fff0b7')],
      ['Draw a leaf-shaped flipper down to the right. Hide the belly line inside.','ارسم زعنفة مثل ورقة تتّجه لأسفل اليمين. امسح خطّ البطن داخلها.',M('M262 323C249 370 297 411 380 406Q399 403 368 385Q328 362 320 320','#79cd87')+shade('M266 349Q288 399 381 401Q284 412 266 349','#41b593')],
      ['Add a smaller flipper over the belly on the left. Draw a tiny tail.','أضف زعنفة أصغر تغطّي جزءًا من البطن يسارًا. ارسم ذيلًا صغيرًا.',M('M139 323Q104 338 71 380Q69 394 116 380Q160 369 182 333','#79cd87',5)+P('M82 301Q44 314 37 292Q59 292 87 277','#a1dc75',5)],
      ['Draw a six-sided patch near the centre of the shell.','ارسم شكلاً سداسياً قرب وسط الصدفة.',P('M181 184L228 165L279 202L267 254L208 269L163 233Z','#249c88',5)],
      ['Extend a line from each corner out to the rim or the arch.','مُدّ خطّاً من كل زاوية إلى الحافّة أو القوس.',P('M181 184L159 148M228 165L231 128M279 202L325 184M267 254L296 281M208 269L201 293M163 233L100 215',null,5)],
      ['Give your turtle a bright eye and a smile. Add a tiny dot for the nostril.','أضف عيناً لامعة وابتسامة للسلحفاة، ونقطة صغيرة للأنف.',eye(409,214,13)+P('M436 242Q455 257 476 235',null,5)+E(462,216,3,3,ink,1,'solid')+blush(396,238,14)],
      ['Draw three bubbles above its nose. Make one bigger than the others.','ارسم ثلاث فقاعات فوق أنفها واجعل إحداها أكبر من البقية.',bubble(459,145,11)+bubble(422,95,24)+bubble(469,56,8)]
    ],
    finish:P('M87 290C82 91 338 67 357 266Q217 305 87 290Q76 302 88 310Q219 330 359 286',null,5)+dot(306,372,8,emerald)+dot(329,385,5,emerald)+dot(284,355,5,emerald)+dot(124,352,5,emerald)+dot(99,369,4,emerald)+shade('M132 191Q140 174 155 168Q144 182 132 191',cream)
  });
})();
