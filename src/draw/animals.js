(()=>{
const ink='#352942',coral='#ff8275',sun='#ffb441',cream='#fff2d3',mint='#40bcad';
const attr=(fill,w,cl)=>(fill?' fill="'+fill+'"':'')+(w===0?' stroke="none"':w?' stroke-width="'+w+'"':'')+(cl?' class="'+cl+'"':'');
const p=(d,...a)=>'<path d="'+d+'"'+attr(...a)+'/>';
const e=(x,y,rx,ry,...a)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"'+attr(...a)+'/>';
const c=(x,y,r,...a)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+attr(...a)+'/>';
const flat=(d,col)=>p(d,col,0), line=(d,w=4)=>p(d,null,w), dot=(x,y,r,col)=>c(x,y,r,col,0);
const turn=(a,x,y,data)=>'<g transform="rotate('+a+' '+x+' '+y+')">'+data+'</g>';
const eye=(x,y,r=14)=>e(x,y,r,r*1.15,ink,2,'solid')+dot(x-r*.26,y-r*.42,.33*r,'#fff')+dot(x+.38*r,y+.29*r,.14*r,'#fff');
const pink=(x,y,r=14)=>e(x,y,r,.55*r,'#fa8e86',0);
const ground=(x,y,w)=>e(x,y,w,14,'#eee2d3',0)+e(x-6,y,w*.65,7,'#e0cdb5',0);
const grass=(x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+flat('M0 0Q-27 -5 -24 -23Q-14 -26 -5 -7Q-12 -40 0 -36Q7 -33 4 -13Q21 -37 23 -22Q22 -9 0 0Z',mint)+'</g>';
const teach=(id,level,title,steps,finish='')=>register({id,level,title,steps,finish});

teach('fish',1,['Bubble fish','سمكة الفقاعات'],[
 ['Draw a wide oval with a chubby cheek on the right.','ارسم شكلاً بيضاوياً عريضاً بخدّ ممتلئ على اليمين.',p('M140 239C140 164 227 106 308 114C381 121 433 174 433 235C433 311 360 355 289 350C212 345 140 293 140 239Z','#52d3c7')+flat('M149 270C226 331 370 327 427 265C399 365 223 387 149 270','#20b2ad')],
 ['From the left side, draw a tail like a bow with two round ends.','ارسم الذيل على اليسار مثل ربطة لها طرفان مستديران.',p('M143 215C92 143 21 135 62 225Q69 238 62 252C25 349 102 324 144 260Q136 237 143 215Z',coral)],
 ['Add a curved fin on top and a smaller one below.','أضف زعنفة منحنية في الأعلى وأخرى أصغر في الأسفل.',p('M205 141C198 105 232 58 306 61C331 62 284 88 307 114Q253 108 205 141Z',sun)+p('M212 326Q240 407 298 395Q281 370 293 350Q252 348 212 326Z',sun)],
 ['Draw a sideways teardrop for the fin near the cheek.','ارسم قطرة مائلة بجوار الخدّ لتكون زعنفة.',p('M297 250C268 209 195 254 211 268C239 296 303 287 297 250Z',sun)],
 ['Put a big round eye above a curved smile.','ارسم عيناً دائرية كبيرة فوق ابتسامة مقوّسة.',eye(362,196,22)+line('M363 245Q383 277 409 245',6)],
 ['Draw three little curves above the side fin.','ارسم ثلاثة أقواس صغيرة فوق الزعنفة الجانبية.',line('M189 203Q208 214 188 226M222 181Q241 192 221 204M255 166Q275 178 255 190',5)],
 ['Add two short lines inside the tail.','أضف خطّين قصيرين داخل الذيل.',line('M86 202L110 221M86 272L110 253',5)],
 ['Blow three bubbles. Make the highest one the biggest.','ارسم ثلاث فقاعات، واجعل أعلاها أكبرها.',c(462,183,10,'#aceaf7',4)+c(428,132,16,'#b8ecfa',4)+c(458,76,25,'#d1f4fa',4)]
],pink(334,236,18)+dot(451,68,7,'#fff')+dot(423,127,4,'#fff')+dot(461,180,3,'#fff')+flat('M251 135Q292 117 319 133Q311 143 276 145Q246 149 251 135','#acf0d5')+flat('M227 265Q268 268 289 253Q284 286 227 265','#ec852b')+flat('M67 292Q103 291 135 255Q97 313 67 292','#eb605e')+line('M345 155Q356 149 368 153',4));

teach('owl',2,['Moonlit owl','بومة تحت القمر'],[
 ['Draw two pointy ears. Join them with a gentle curve.','ارسم أذنين مدبّبتين وصِل بينهما بقوس خفيف.',flat('M129 80Q154 90 176 110Q228 89 285 110Q315 84 334 81Q337 125 326 149C367 228 351 364 232 364C108 364 91 249 135 152Q123 116 129 80Z','#9b72d9')+line('M135 152Q123 116 129 80Q154 90 176 110Q228 89 285 110Q315 84 334 81Q337 125 326 149',6)],
 ['Draw a big U from one ear to the other for the body.','انزل من أذن وارسم بطنًا مستديرًا ثم اصعد إلى الأذن الأخرى.',flat('M126 287Q229 397 338 278Q311 364 232 361Q149 363 126 287','#7056ba')+flat('M153 246Q228 211 308 246Q301 337 232 342Q166 342 153 246Z','#cbb2f8')+line('M326 149C367 228 351 364 232 364C108 364 91 249 135 152',6)],
 ['For the wings, curve in from each side and back out.','ارسم الجناحين بقوسين يتّجهان إلى داخل الجسم ثم يعودان إلى الخارج.',p('M117 205Q179 236 143 321Q101 280 117 205Z','#674caa')+p('M344 205Q286 236 318 322Q359 281 344 205Z','#674caa')],
 ['Draw two big circles side by side.','ارسم دائرتين كبيرتين متجاورتين.',c(181,186,50,cream,5,'mask')+c(281,186,50,cream,5,'mask')],
 ['Give the owl two sleepy eyes and a little triangle beak.','أضف عينين ناعستين ومنقاراً مثلّثاً صغيراً.',line('M155 180Q181 209 206 180M256 180Q281 209 307 180',7)+p('M213 221Q231 210 249 221L231 248Z',sun,4,'mask')],
 ['Draw five small U shapes for fluffy feathers.','ارسم خمسة أقواس صغيرة على شكل أكواب للريش الناعم.',line('M181 270q12 22 24 0M219 270q12 22 24 0M257 270q12 22 24 0M200 301q12 22 24 0M238 301q12 22 24 0',5)],
 ['Draw a long, thin branch under the owl.','ارسم غصنًا طويلًا ورفيعًا تحت البومة.',p('M65 363Q241 354 430 362L415 385Q240 375 65 390Z','#ce8a5c',5,'mask')],
 ['Add two little feet on the branch. Split each into two toes.','ارسم قدمين صغيرتين فوق الغصن. اقسم كلّ قدم إلى إصبعين.',p('M174 369Q172 340 190 354Q208 339 206 370Q199 383 190 371Q179 383 174 369Z',sun,4,'mask')+p('M255 369Q253 340 271 354Q289 339 287 370Q280 383 271 371Q260 383 255 369Z',sun,4,'mask')+line('M190 354V370M271 354V370',3)],
 ['Draw a crescent with two long curves that meet at the tips.','ارسم هلالاً بقوسين طويلين يلتقيان عند الطرفين.',p('M427 41C348 41 350 149 426 142Q465 138 477 100C433 128 390 76 427 41Z','#ffcd5c',5)]
],pink(168,209,12)+pink(293,209,12)+dot(79,138,8,sun)+dot(62,98,4,sun)+dot(412,206,6,sun)+dot(458,172,4,sun)+flat('M388 358Q380 327 352 326Q355 353 388 358M387 358Q388 313 423 315Q421 345 387 358',mint));

teach('bunny',2,['Carrot bunny','أرنب وجزرة'],[
 ['Draw a wide head. Puff the cheeks out at the bottom.','ارسم رأساً عريضاً واجعل الخدّين ممتلئين في الأسفل.',ground(258,410,178)+p('M215 159C109 159 58 294 215 294C370 294 326 159 215 159Z','#fff1e0')+flat('M121 250Q209 317 311 249Q292 291 216 291Q145 292 121 250','#f9d9bd')],
 ['Add one tall ear and one ear that leans to the side.','ارسم أذناً طويلة وأخرى تميل إلى الجانب.',p('M154 175C65 98 97 16 134 50Q171 80 198 160Q172 164 154 175Z','#fff1e0')+p('M234 160C227 11 314 2 299 91Q294 128 274 173Q259 164 234 160Z','#fff1e0')],
 ['Add two dark eyes. Join the tiny nose to a smile.','أضف عينين داكنتين. صِل الأنف الصغير بالابتسامة.',eye(167,224,11)+eye(264,224,11)+p('M208 230Q217 226 224 230L216 238Z',coral,4)+line('M197 240Q206 251 216 238Q226 251 235 240',4)],
 ['From each cheek, curve down and around to make a soft tummy.','ارسم أسفل الخدّين خطّاً منحنياً يلتفّ حول البطن المستدير.',p('M161 287C83 385 179 420 246 402C317 383 281 315 265 287Q218 301 161 287Z','#fff1e0')+e(219,356,43,42,'#fffef7',0)],
 ['Draw two oval feet, tilted out. Erase the tummy line inside each foot.','ارسم قدمين بيضاويّتين مائلتين للخارج. امسح خطّ البطن داخل كلّ قدم.',turn(-24,152,381,e(152,381,27,34,'#fff7ec',5,'mask'))+turn(24,277,381,e(277,381,27,34,'#fff7ec',5,'mask'))],
 ['Draw two little U shapes above the feet for paws.','ارسم قوسين صغيرين فوق القدمين للكفّين، مفتوحين من الأعلى.',line('M157 322Q174 368 192 342L191 318M273 322Q256 368 238 342L239 318',5)],
 ['Draw a fluffy tail on the left. Stop when you reach the foot.','ارسم ذيلًا منفوشًا على اليسار وتوقّف عند القدم.',flat('M140 320Q126 304 108 317Q75 317 87 346Q75 373 103 374Q111 383 124 378Q122 357 132 351Q132 332 140 320Z','#fff7ec')+line('M140 320Q126 304 108 317Q75 317 87 346Q75 373 103 374Q111 383 124 378',5)],
 ['Give the bunny a carrot. Draw a long triangle with three leaves.','ارسم للأرنب جزرة على شكل مثلّث طويل له ثلاث أوراق.',p('M354 293Q339 252 427 280Q452 290 428 317L355 405Q341 416 343 393Z','#ff903d',5)+p('M389 271Q370 207 400 245C413 178 448 201 421 253Q477 219 449 263L422 278Z',mint,5)]
],flat('M159 156C81 50 123 30 180 150ZM246 149C252 35 302 29 265 155Z','#ffafa2')+pink(149,247)+pink(281,247)+turn(-24,152,383,e(152,383,13,17,'#ffb8aa',0))+turn(24,277,383,e(277,383,13,17,'#ffb8aa',0))+line('M355 306l22 8M410 337l-19 -6M349 361l10 4',4)+grass(315,411,.65));

teach('penguin',2,['Penguin on ice','بطريق على الجليد'],[
 ['Draw a tall egg. Make the bottom a little wider than the top.','ارسم بيضة طويلة أعرض قليلاً من الأسفل.',e(260,406,200,18,'#cdecfa',0)+p('M247 61C127 62 70 365 235 375C436 390 385 55 247 61Z','#343958')+flat('M169 146Q190 66 263 66L295 79Q206 58 169 146','#52577a')],
 ['Add a pale tummy like a heart with a rounded bottom.','ارسم بطناً فاتحاً يشبه القلب، واجعل أسفله مستديراً.',p('M247 141C218 96 156 114 153 243C152 398 349 393 352 253C354 130 288 95 247 141Z','#fff7e6',4)+flat('M162 280Q238 386 341 291Q311 375 228 349Q179 332 162 280','#ffdeb0')],
 ['Put the eyes on either side of a diamond beak.','ضع العينين على جانبي منقار على شكل مُعيّن.',eye(195,181,12)+eye(300,181,12)+p('M221 195Q247 172 274 195L247 214Z',sun,5)],
 ['Stretch one flipper up and the other down.','ارسم زعنفة مرفوعة وأخرى متّجهة إلى الأسفل.',p('M142 170C95 173 68 100 50 138C38 170 85 242 126 243', '#343958')+p('M367 215C445 245 473 346 419 315L365 277','#343958')],
 ['Underneath, draw two flat feet pointing outwards.','ارسم قدمين مسطّحتين تتّجهان إلى الخارج تحت الجسم.',turn(-14,181,377,e(181,377,49,18,sun,5,'mask'))+turn(15,317,379,e(317,379,49,18,sun,5,'mask'))],
 ['Wrap a scarf under the beak. Let one end fly out.','لفّ وشاحاً تحت المنقار واترك طرفاً منه يتطاير.',p('M336 239Q402 226 434 167L470 192Q404 277 338 272Z',coral,5,'mask')+p('M128 225Q245 265 360 220Q381 236 370 259Q261 304 123 263Q114 235 128 225Z','#ec5660',5,'mask')],
 ['Add two short posts below each foot. Join them with a long curved skate blade.','ارسم خطّين قصيرين تحت كلّ قدم. صِل بينهما بشفرة تزلّج طويلة منحنية.',turn(-14,181,377,line('M157 394v12M205 394v12M121 392q0 14 20 14H223',5))+turn(15,317,379,line('M293 396v11M342 396v11M269 407H358Q378 407 378 394',5))]
],pink(176,206,15)+pink(316,206,15)+line('M227 196Q247 201 268 196',3)+flat('M165 239L176 241L172 272L161 270ZM193 245L206 247L203 276L190 275ZM313 237L325 234L331 269L319 272ZM421 191L429 182L458 202L449 213Z',cream)+dot(390,104,9,'#99d6ef')+dot(419,78,6,'#99d6ef')+dot(120,76,6,'#99d6ef')+dot(84,286,10,'#99d6ef')+dot(59,316,6,'#99d6ef'));

const lionFace='M258 129C330 129 377 184 372 264C369 321 322 361 259 361C195 361 144 318 144 262C143 189 184 129 258 129Z';
const maneRight='M252 69Q292 35 331 77Q384 61 400 121Q452 135 435 190Q485 235 438 277Q455 334 397 351Q383 408 324 388Q292 435 250 400';
const maneLeft='M252 69Q211 39 179 81Q126 63 113 116Q50 128 75 188Q28 230 77 272Q51 326 106 342Q108 401 172 386Q201 432 250 400';
const maneColour=flat(maneRight+'Q201 432 172 386Q108 401 106 342Q51 326 77 272Q28 230 75 188Q50 128 113 116Q126 63 179 81Q211 39 252 69Z','#e96b38')+
 flat('M71 263Q121 346 256 352Q380 362 436 268Q450 335 393 348Q382 401 323 385Q286 432 250 396Q200 427 173 381Q116 399 109 340Q48 324 82 271Z','#c74c32');
const crown='M0 0L-9 -58L29 -35L50 -75L70 -37L111 -57L102 0Q50 11 0 0Z';
teach('lion',2,['The little king','الأسد الملك'],[
 ['Draw a round face. Add a larger oval lightly around it.','ارسم وجهًا مستديرًا. ارسم حوله شكلًا بيضاويًّا أكبر بخطّ خفيف.',
  maneColour+p(lionFace,'#ffb94c',6,'mask')+flat('M147 255Q153 179 209 145Q259 132 245 195L233 251L191 286Z','#ffc860')+flat('M163 290Q178 260 226 276Q256 288 292 271Q342 258 355 294Q332 356 258 358Q196 358 163 290Z',cream)+e(256,234,182,165,null,2,'guide')],
 ['Start at the top. Make soft bumps down the right of the oval.','ابدأ من الأعلى وارسم أقواسًا متّصلة نزولًا على يمين الشكل.',line(maneRight,6)],
 ['Start at the top again. Make bumps down the left until the ends meet.','عُد إلى الأعلى. ارسم أقواسًا على اليسار حتى تلتقي بالطرف الآخر في الأسفل.',line(maneLeft,6)],
 ['Erase the light oval. Add round ears with a curve inside each.','امسح الخطّ البيضاويّ الخفيف. ارسم أذنين مستديرتين وقوسًا داخل كلّ أذن.',p('M146 216C89 200 119 107 184 150Q157 173 146 216Z',sun,5)+p('M370 216C430 207 397 107 332 151Q362 176 370 216Z',sun,5)+line('M141 186Q125 151 161 161M375 186Q393 155 356 162',5)],
 ['Give the lion laughing eyes. Draw two arches and smaller brows above.','ارسم عينين ضاحكتين بقوسين، ثم أضف فوقهما حاجبَين أصغر.',line('M176 228Q198 192 222 228M292 228Q316 192 339 228',8)+line('M181 192Q193 182 204 185M310 185Q322 182 335 192',5)],
 ['Draw the open mouth like a deep cup. Put a curved tongue inside.','ارسم الفم المفتوح مثل كوب عميق، ثم أضف لساناً منحنياً داخله.',p('M212 270C220 361 296 361 304 270Z','#6a3041',5)+p('M228 314Q254 287 287 314Q258 356 228 314Z','#ff8173',4)],
 ['Add two soft cheeks over the mouth. Join them with a dark triangle nose.','ارسم خدّين مستديرين فوق الفم، وصِل بينهما بأنف مثلّث داكن.',p('M258 238C202 205 177 286 222 289Q243 292 258 273Q275 292 295 289C338 287 315 210 258 238Z',cream,5,'mask')+p('M236 241Q258 233 280 241Q284 252 258 263Q232 251 236 241Z',ink,4,'solid')+line('M258 262V273',4)],
 ['Sprinkle three whisker dots on each cheek. Add short tufts around the mane.','ارسم ثلاث نقاط على كلّ خدّ. أضف خصلات قصيرة في اللِّبدة.',[0,1].map(i=>[0,1,2].map(j=>c(258+(i?1:-1)*[24,40,32][j],[258,256,269][j],2.5,ink,1,'solid')).join('')).join('')+line('M192 107l12 -3l-2 7M103 249l-8 -12l11 2M412 254l9 -15l-11 3M135 319l14 1l-3 -10M378 319l-12 1l2 -10',5)],
 ['Balance a three-point crown on top. Tilt it for fun.','ارسم تاجاً بثلاث قمم فوق الرأس. أمِله قليلاً للمرح.',turn(17,268,92,'<g transform="translate(268 92)">'+p(crown,'#ffd65c',5,'mask')+'</g>')],
 ['Top each point with a bead and place a diamond in the centre.','زيّن كلّ قمّة بخرزة وضع شكلاً مُعيّناً في الوسط.',turn(17,268,92,'<g transform="translate(268 92)">'+c(-9,-58,7,'#ffe197',4)+c(50,-75,7,'#ffe197',4)+c(111,-57,7,'#ffe197',4)+p('M50 -40L62 -24L50 -11L38 -24Z',mint,4)+'</g>')]
],pink(182,253)+pink(334,253)+flat('M247 134Q257 183 269 134M217 141Q237 175 234 135M286 137Q279 175 303 144','#ee8834')+flat('M148 195Q131 171 161 171L155 183M368 195Q386 171 355 171L361 183',coral)+e(249,245,6,2.6,'#967280',0)+line('M258 307v6',3));

const elephantHead='M172 192C186 117 280 89 336 154C360 183 352 210 381 227C411 246 433 206 416 157Q411 143 433 132Q454 122 460 140C506 273 414 332 339 276C318 338 232 346 183 297C157 271 151 227 172 192Z';
teach('elephant',2,['Splashing elephant','فيل يرشّ الماء'],[
 ['Start with a dome for the head. Curve up on the right for the raised trunk.','ابدأ بقوس كبير للرأس، ثم اتجه إلى أعلى اليمين لرسم الخرطوم المرفوع.',e(226,403,201,16,'#ceecfb',0)+flat('M163 215C83 184 49 270 62 315L55 382Q54 398 80 398H103Q117 398 118 383L123 342Q165 364 225 357L225 390Q225 405 247 405H273Q292 405 290 387L282 326.3C249.3 334 210.4 324.4 183 297Q146 265 163 215Z','#96b8f8')+flat(elephantHead,'#a5c4fa')+flat('M183 285Q283 334 334 259Q430 320 470 202Q466 321 338 273Q283 361 183 285','#81a1ec')+p('M172 192C186 117 280 89 336 154C360 183 352 210 381 227C411 246 433 206 416 157',null,6)],
 ['Round the tip of the trunk and curve back down and around the chin.','دوّر طرف الخرطوم، ثم عُد إلى أسفل وارسم منحنى الذقن.',p('M416 157Q411 143 433 132Q454 122 460 140C506 273 414 332 339 276C318 338 232 346 183 297C157 271 151 227 172 192',null,6)],
 ['Start behind the head. Round the back and draw a wide foot.','ابدأ خلف الرأس. قوّس الظهر إلى أسفل وارسم قدمًا عريضة.',line('M163 215C83 184 49 270 62 315L55 382Q54 398 80 398H103Q117 398 118 383L123 342',6)],
 ['From the foot, curve right for the belly. Stop below the chin.','من القدم ارسم قوسًا نحو اليمين للبطن. توقّف تحت الذقن.',line('M123 342Q165 364 225 357',6)],
 ['Draw another wide foot. Bring the line back up to the chin.','ارسم قدمًا عريضة أخرى ثم اصعد بالخطّ حتى الذقن.',line('M225 357L225 390Q225 405 247 405H273Q292 405 290 387L282 326.3',6)],
 ['Behind the belly, show the two farther legs. Keep them a little shorter.','ارسم الساقين البعيدتين خلف البطن واجعلهما أقصر قليلاً.',p('M136 348L141 377Q141 388 154 388H174Q184 388 183 374L180 356Z','#7296dc',5)+p('M186 358L189 377Q190 389 206 389H225V357Z','#7296dc',5)],
 ['Give the elephant a huge floppy ear. Curve it in like a heart.','ارسم أذناً كبيرة متدلّية تنحني إلى الداخل مثل القلب.',p('M208 170C112 51 37 175 100 265Q158 341 213 253Q237 215 208 170Z','#779de4',6,'mask')+flat('M191 182C118 94 69 181 117 254Q155 304 198 239Q213 209 191 182','#ffaca6')],
 ['Draw one big eye and a happy curve where the trunk meets the face.','ارسم عيناً كبيرة وابتسامة صغيرة عند التقاء الخرطوم بالوجه.',eye(288,213,18)+line('M291 267Q314 288 338 261M270 179Q284 169 297 174',5)],
 ['Add short folds across the trunk. Curve them around its shape.','أضف ثنيات قصيرة على الخرطوم واجعلها تتبع انحناءه.',line('M420 163Q438 163 448 156M425 189Q437 193 449 188M421 212L440 220M402 232L410 245',4)],
 ['Add two little arches to each front-facing foot for toenails.','ارسم قوسين صغيرين على كلّ قدم قريبة لتكوين الأظافر.',p('M66 396Q71 367 87 397Q100 370 109 396','#d8e2ff',4)+p('M239 404Q248 375 261 404Q273 378 282 402','#d8e2ff',4)],
 ['Send three drops of water up from the tip. Point the narrow ends at the trunk.','ارسم ثلاث قطرات تتطاير من طرف الخرطوم. وجّه أطرافها الرفيعة نحوه.',p('M417 113C378 99 369 53 390 56Q414 57 417 113Z','#52c4f5',5)+p('M439 98C427 61 447 20 464 41Q477 60 439 98Z','#7cd6ff',5)+p('M386 125C312 139 326 83 355 102Q368 107 386 125Z','#39b9f2',5)]
],pink(266,250,18)+e(436,144,10,4,'#5671ae',0)+dot(348,64,6,'#70d4fe')+dot(461,101,8,'#89dbfa')+dot(98,77,9,'#89dbfa')+dot(68,98,6,'#89dbfa')+dot(372,382,8,'#89dbfa')+dot(400,360,5,'#89dbfa')+dot(393,66,4,'#dff9fc')+dot(454,49,4,'#dff9fc'));

const dinoFace='M303 169C266 122 295 57 356 60C389 62 409 87 410 102C475 88 495 161 449 187Q426 203 384 192';
teach('dinosaur',2,['A friendly dinosaur','ديناصور ودود'],[
 ['Start with a rounded head. Stretch the snout to the right and leave a gap below.','ارسم رأساً مستديراً ومدّ الخطم إلى اليمين. اترك فتحة من الأسفل.',ground(268,410,184)+flat(dinoFace+'L385 275Q393 334 374 365Q382 406 368 411H338Q311 411 315 391L318 372Q276 393 230 374Q232 411 213 411H192Q154 412 159 392L170 352Q95 386 45 304Q25 262 53 278Q94 310 128 279C159 234 219 175 297 230L303 169Z','#7cd7a0')+flat('M47 302Q131 351 199 315Q223 306 232 341Q299 347 326 304L349 222L381 220L380 307Q357 380 271 379L236 372L230 353Q179 330 144 355Q72 349 47 302','#4fb99e')+flat('M350 182Q367 187 381 187L383 285Q383 343 367 353L363 328Q335 310 319 352L325 302Q353 247 350 189',cream)+line(dinoFace,6)],
 ['Draw two lines down from the head. Make the right one longer.','ارسم خطّين من الرأس إلى أسفل. اجعل الخطّ الأيمن أطول.',line('M303 169L297 230M384 192L385 275',6)],
 ['From the left line, draw a low hill for the back.','من أسفل الخطّ الأيسر ارسم تلّة منخفضة للظهر.',line('M297 230C219 175 159 234 128 279',6)],
 ['Curl the tail up to the left. Round its tip and curve back.','مدّ الذيل إلى اليسار وارفع طرفه. دوّر الطرف وعُد بقوس.',line('M128 279Q94 310 53 278Q25 262 45 304Q95 386 170 352',6)],
 ['Draw a wide foot below the tail and another below the neck.','ارسم قدمًا عريضة تحت الذيل وأخرى تحت الرقبة.',line('M170 352L159 392Q154 412 192 411H213Q232 411 230 374',6)+line('M385 275Q393 334 374 365Q382 406 368 411H338Q311 411 315 391L318 372',6)],
 ['Join the feet with a little smile for the belly.','صِل بين القدمين بقوس مثل ابتسامة صغيرة للبطن.',line('M230 374Q276 393 318 372',6)],
 ['Make the eye round and shiny. Add a curved grin and one tiny nostril.','ارسم عيناً مستديرة لامعة. أضف ابتسامة مقوّسة وفتحة أنف صغيرة.',eye(349,120,16)+line('M336 92Q345 85 357 88M393 155Q423 181 459 153',5)+c(441,127,5,ink,1,'solid')],
 ['Add three rounded triangles down the neck. Keep the tips pointing out.','ارسم ثلاثة مثلّثات مستديرة على طول الرقبة، تتّجه قممها إلى الخارج.',p('M296 159Q236 163 286 122Q287 141 296 159Z',coral,5)+p('M302 194Q249 178 296 159Q303 166 302 194Z',sun,5)+p('M297 227Q241 209 301 194Z',coral,5)],
 ['Repeat the triangles along the back. Make them smaller near the tail.','كرّر المثلّثات على الظهر وصغّرها كلّما اقتربت من الذيل.',p('M201 218Q220 137 253 212Q223 209 201 218Z',sun,5)+p('M160 241Q145 165 201 218Q183 222 160 241Z',coral,5)+p('M127 278Q91 226 160 241Q143 255 127 278Z',sun,5)+p('M86 293Q79 255 122 284Q106 298 86 293Z',coral,4)],
 ['Draw two small toenails on each foot.','ارسم ظفرين صغيرين على كلّ قدم.',p('M170 407Q178 384 192 409Q205 383 218 409',cream,4)+p('M326 408Q331 386 347 410Q360 383 370 408',cream,4)],
 ['Decorate the back with three spots of different sizes.','زيّن الظهر بثلاث بقع بأحجام مختلفة.',c(186,280,12,'#3da489',4)+c(224,253,17,'#3da489',4)+c(261,273,9,'#3da489',4)]
],pink(331,150)+grass(115,409,.78)+grass(438,413,.88)+grass(405,413,.42)+line('M373 321L374 366M231 374L228 353M318 372L322 344',5)+flat('M333 75Q360 64 384 82Q366 76 341 84Z','#c5f2b9')+flat('M355 233L379 235L379 242L354 240ZM349 263L379 265L379 272L347 270Z','#efc769'));

const face='M146 210C145 86 330 85 326 211Q352 241 334 270Q312 317 235 317C142 317 119 263 146 210Z';
const muzzle='M146 235C168 207 296 201 327 234C366 293 293 318 234 317C174 317 116 290 146 235Z';
const headScale=s=>'<g transform="translate(66 0) scale(.79)">'+s+'</g>';
const gira=(...parts)=>headScale(turn(-13,230,227,parts.join('')));
const neck='M226.4 251.4C236 309 229 365 211 413Q278 438 351 404C327 358 314 291 303 235.5';
teach('giraffe',2,['Hungry giraffe','زرافة تحبّ الأوراق'],[
 ['Draw a light oval high on the page. Tilt the eye line up to the right.','ارسم شكلًا بيضاويًّا بخفّة أعلى الصفحة. أمِل خطّ العينين لأعلى اليمين.',
  flat(neck+'Q268 252 226.4 251.4Z','#ffbf57')+flat('M229 243Q267 248 301 229L308 265Q270 282 231 276Z','#f4a942')+gira(e(236,217,97,100,null,3,'guide')+p('M148 181H322',null,2,'guide'))],
 ['Follow the oval, widening the cheeks near the bottom.','اتبع الشكل البيضاوي ووسّع الخدّين بالقرب من الأسفل.',gira(p(face,'#ffbf57',6)+flat('M155 205Q180 122 250 127Q231 163 262 247Q178 261 155 205','#ffc969'))],
 ['Draw a wide, soft muzzle across the lower half.','ارسم خطماً عريضاً ومستديراً في النصف السفلي من الوجه.',gira(p(muzzle,'#ffdfae',5,'mask')+flat('M148 275Q244 322 332 268Q317 312 237 314Q170 313 148 275','#ffca8a'))],
 ['Tuck a leaf-shaped ear behind each side. Add a curved fold inside.','أضف أذناً على شكل ورقة خلف كلّ جانب وارسم ثنية داخلها.',gira(p('M170 147Q96 65 67 104Q65 173 151 177Q156 160 170 147Z','#ffbf57',5)+p('M298 142Q373 71 404 111Q391 177 321 174Q318 160 298 142Z','#ffbf57',5)+flat('M142 159Q96 157 87 116Q122 113 142 159M330 156Q352 117 379 119Q374 153 330 156',coral)+line('M90 120Q117 118 138 149M376 122Q355 118 335 150',4))],
 ['Draw two short horns. Give each one a round, fluffy tip.','ارسم قرنين قصيرين وفي طرف كلّ قرن دائرة صغيرة منفوشة.',gira(p('M194 128L169 77L192 71L216 120Z','#ffbf57',5)+p('M253 119L266 72L291 76L277 127Z','#ffbf57',5)+c(179,70,21,'#9c573f',5,'mask')+c(282,67,21,'#9c573f',5,'mask'))],
 ['Add two shiny eyes and two small nostrils. Curve the smile more on one side.','أضف عينين لامعتين وفتحتَي أنف صغيرتين. ارفع أحد طرفَي الابتسامة أكثر من الآخر.',gira(eye(186,184,16)+eye(285,184,16)+e(197,252,8,6,ink,2,'solid')+e(275,252,8,6,ink,2,'solid')+line('M213 278Q234 295 277 272',5))],
 ['Make the neck as long as the face. Widen it a little at the bottom.','اجعل طول الرقبة مثل طول الوجه. وسّعها قليلًا في الأسفل.',line(neck,6)+flat('M230 254C239 311 232 371 216 412Q228 417 241 418Q265 333 255 254Z',cream)],
 ['Give the giraffe large, uneven patches along the neck.','أضف بقعاً كبيرة غير منتظمة على الرقبة.',p('M269 274L296 265L304 288L285 307L264 297Z','#bb6636',4)+p('M253 340L272 320L298 334L294 360L263 365Z','#bb6636',4)+p('M296 385L322 369L335 397Q322 405 295 408Z','#bb6636',4)],
 ['Erase the guide. Draw a stem from the corner of the mouth with a leaf on each side.','امسح خطوط المساعدة وارسم ساقاً من طرف الفم. أضف ورقة على كلّ جانب.',headScale(line('M281 260Q379 260 431 212',5)+p('M374 246Q359 195 406 181Q429 217 374 246Z',mint,5)+p('M414 225Q466 208 477 251Q421 267 414 225Z','#a1db77',5))]
],gira(pink(166,208,13)+pink(302,208,13)+flat('M208 127Q234 134 253 124Q249 159 210 155ZM153 200L160 166Q178 189 153 200M317 192L311 170Q299 179 317 192','#b86632')+line('M172 174l-9 -8M298 174l9 -9',4))+headScale(line('M374 246L391 212M414 225L448 239',3))+grass(179,408,.85)+grass(375,402,.58));
})();
