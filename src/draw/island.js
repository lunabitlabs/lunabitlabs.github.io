// Five more Bahrain studies, from paired ovals to a whole desert landscape.
(()=>{
const {lesson,p,e,c,r,l,fill,shade,guide,solid,group,repeat}=DoodleArt;
const ink='#352942',cream='#ffedba',gold='#f7b93d',copper='#be6533',brown='#713837',light='#fff9e6',teal='#238f88',deep='#255569',mint='#7dd996';
const dot=(x,y,n,f)=>c(x,y,n,f,0);
const pair=s=>s+group('translate(520 0) scale(-1 1)',s);
const line=(d,w,col)=>l(d,w).replace('fill="none"','fill="none" stroke="'+col+'"');
{
const left=s=>group('rotate(19 160 251)',s),right=s=>group('rotate(-12 347 278)',s);
const both=draw=>left(group('translate(160 251)',draw))+right(group('translate(347 278)',draw));
const cap='M-49 -89Q-42 -126 0 -121Q40 -126 49 -89Q30 -100 22 -78Q1 -96 -20 -78Q-33 -100 -49 -89Z';
const gleam='M-45 -51Q-59 -27 -53 5';
lesson('dates',1,['Two dates','تمرتان'],[
 ['Draw a tall oval leaning to one side.','ارسم شكلاً بيضاوياً طويلاً ومائلاً.',left(e(160,251,78,116,'#ba5830',7))],
 ['Make another one lean the other way.','ارسم شكلاً آخر يميل للجهة الثانية.',right(e(347,278,78,116,'#99472f',7))],
 ['Give the first date a little wavy cap.','ارسم قبّعة صغيرة متموّجة للتمرة الأولى.',left(group('translate(160 251)',p(cap,gold,5)))],
 ['Put a cap on the other date too.','أضف قبّعة للتمرة الثانية أيضاً.',right(group('translate(347 278)',p(cap,gold,5)))],
 ['Join the caps with an upside-down V.','صِل القبّعتين بخطّين مثل رقم ٨.',l('M199 135L270 70L322 160',9)],
 ['Add a short stem on top.','أضف ساقاً قصيرة في الأعلى.',l('M270 70L283 43',10)],
 ['Draw a short curved shine on each date.','ارسم لمعة منحنية قصيرة على كل تمرة.',both(l(gleam,9))]
],both(fill('M-64 47Q-19 122 42 36Q73 -16 50 -74Q92 -10 58 66Q3 163 -54 78Z',brown)+fill('M-23 -70Q7 -9 -19 59Q-3 -7 -32 -60M28 -45Q48 -4 18 46Q36 -9 28 -45','#de7740')+line(gleam,9,'#ffca76')+dot(-49,23,5,'#f9a45b')+fill('M-32 -106Q-11 -126 22 -113Q-12 -111 -32 -106',cream))+line('M199 135L270 70L322 160M270 70L283 43',4,'#d99227'),
[0,'Leave a little space between the two ovals.','اترك فراغاً صغيراً بين الشكلين.','Add a third date and a little coffee cup.','أضف تمرة ثالثة وفنجان قهوة صغيراً.']);
}
{
const top='M61 195C61 84 459 84 459 195C459 306 61 306 61 195Z';
const bottom='M61 195Q75 379 260 380Q445 379 459 195';
const stripe='M75 267Q120 328 260 330Q400 328 445 267';
const sweet='M82 190Q97 154 139 150Q185 116 231 134Q268 117 310 133Q370 127 390 153Q444 164 438 198Q410 257 260 258Q100 254 82 190Z';
const nut=(x,y,a,f=cream)=>group('translate('+x+' '+y+') rotate('+a+')',p('M0 -28Q25 -3 8 17Q0 23 -8 17Q-25 -3 0 -28Z',f,3.7)+fill('M1 -20Q18 -1 4 15Q9 -5 1 -20',f===cream?'#edb460':'#54924c'));
lesson('halwa',2,['Bahraini halwa','حلوى بحرينية'],[
 ['Draw a wide oval for the rim.','ارسم شكلاً بيضاوياً عريضاً لحافة الوعاء.',p(top,gold,5)],
 ['Curve the sides down into a round bowl.','مدّ الجانبين إلى الأسفل لتكوين وعاء مستدير.',fill(bottom+'C459 306 61 306 61 195Z',teal)+l(bottom,5)],
 ['Tuck a small curved base under the bowl.','أضف قاعدة صغيرة منحنية تحت الوعاء.',p('M174 366Q157 389 187 396Q260 412 333 396Q363 389 346 366Q260 393 174 366Z',gold,5)],
 ['Fill the rim with a wavy mound of halwa.','ارسم الحلوى داخل الحافة بخط متموّج.',p(sweet,'#c8233b',4.5)+fill('M91 203Q223 244 432 200Q397 255 250 254Q140 251 91 203','#8e1936')],
 ['Draw an almond like a little drop.','ارسم حبّة لوز على شكل قطرة.',nut(257,173,-8)],
 ['Tilt one almond to each side.','ارسم حبّة لوز مائلة على كل جانب.',nut(213,188,-56)+nut(305,186,47)],
 ['Put two small pistachios in front.','ضع حبّتَي فستق في الأمام.',group('translate(234 221) scale(.72)',nut(0,0,-129,'#abd34f'))+group('translate(282 219) scale(.72)',nut(0,0,134,'#abd34f'))],
 ['Follow the rim with a curved stripe.','ارسم خطّاً منحنياً يتبع الحافة.',fill(stripe+'Q260 350 75 267Z',gold)+l(stripe,4)],
 ['Decorate the bowl with a row of diamonds.','زيّن الوعاء بصفّ من المعينات.',repeat(5,i=>group('translate('+(260+58*(i-2))+' '+(304-7*(i-2)**2)+') rotate('+(2-i)*12+')',p('M0 -14L17 0L0 14L-17 0Z',gold,3.5)))],
 ['Add two shine marks on the halwa.','أضف لمعتين على الحلوى.',l('M113 184Q127 168 160 167M345 222Q378 220 394 204',6)]
],line('M113 184Q127 168 160 167M345 222Q378 220 394 204',6,'#ffb55d')+line('M99 277Q260 396 420 278',5,'#68ccaf')+fill('M107 298Q210 403 415 304Q310 414 170 358Z','#1b696c')+repeat(12,i=>group('translate('+(126+i*23)+' '+(198+22*Math.sin(i*2.4))+') rotate('+i*37+')',i>=3&&i<=8?'':e(0,0,7,3,i%2?cream:'#ff7642',0)))+line('M150 134Q187 121 216 120',5,light),
[4,'Keep the almonds inside the oval. Tilt them like flower petals.','أبقِ اللوز داخل الحافة ووزّعه مثل بتلات الزهرة.','Invent a new pattern for the bowl.','ابتكر زخرفة جديدة للوعاء.']);
}
{
const slab='#a45031',shadow='#592e31',rim='#d58346',patina='#4b2f37';
const arch='M89 424V186Q89 99 260 38Q431 99 431 186V424Z';
const panels=pair(r(141,155,104,245,3,slab,4));
const bands=(y)=>pair(r(141,y-7,104,14,3,shadow,2.8));
const studs=y=>pair(repeat(4,i=>c(152+27*i,y,4.5,gold,2)));
const medallion=(x,y,a)=>group('translate('+x+' '+y+') scale('+a+')',p('M0 -32L10 -12L32 0L10 12L0 32L-10 12L-32 0L-10 -12Z',rim,3.4)+c(0,0,9,gold,3));
lesson('door',3,['Carved Bahraini door','باب بحريني منقوش'],[
 ['Mark a centre line. Add a guide across it for the top of the door.','ارسم خطّاً خفيفاً في الوسط واقطعه بخط يحدّد أعلى الباب.',guide('M260 26V427M73 133H447')],
 ['Build a tall rectangle under the crossbar.','ارسم مستطيلاً طويلاً تحت الخط الأفقي.',r(119,133,282,289,2,shadow,5)+guide('M260 133V422')],
 ['Start at the top point. Curve down the left side.','ابدأ من القمّة وارسم قوساً ينزل جهة اليسار.',l('M260 38Q89 99 89 186V424',4)],
 ['Copy that curve on the right. Join the bottom ends.','كرّر القوس يميناً وصِل الطرفين في الأسفل.',fill(arch+'M119 133H401V422H119Z','#efbb78').replace('stroke="none"','stroke="none" fill-rule="evenodd"')+l('M260 38Q431 99 431 186V424H89',4)],
 ['Fit two matching panels inside the frame.','ارسم لوحين متساويين داخل الإطار.',panels],
 ['Erase the guides. Draw the narrow centre strip.','امسح خطوط الدليل وارسم شريطاً رفيعاً في المنتصف.',r(251,138,18,282,3,rim,3)],
 ['Lay a short bar near the top of each panel.','أضف عارضة قرب أعلى كل لوح.',bands(179)],
 ['Repeat the bars near the bottom.','كرّر العارضتين قرب الأسفل.',bands(374)],
 ['Space four brass studs along each top bar.','وزّع أربعة مسامير نحاسية على كل عارضة علوية.',studs(179)],
 ['Match the studs on the lower bars.','أضف مثلها على العارضتين السفليتين.',studs(374)],
 ['Carve a four-point star under each top bar.','ارسم نجمة رباعية تحت كل عارضة علوية.',pair(medallion(193,227,1))],
 ['Copy the stars just above the bottom bars.','كرّر النجمتين فوق العارضتين السفليتين.',pair(medallion(193,333,.83))],
 ['Hang a round knocker on each door.','ارسم مطرقة دائرية على كل مصراع.',pair(c(218,287,16,gold,3)+c(218,287,9,shadow,2.4)+c(218,271,6,cream,2.5))],
 ['Crown the arch with one last star.','زيّن القوس بنجمة أخيرة.',medallion(260,93,.94)]
],pair(fill('M144 158H242L150 168V171H144Z','#793d30')+fill('M95 413V177Q97 105 244 50Q109 111 111 183V413Z','#dd9651')+fill('M151 197H155L155 259L151 239ZM233 314H236L235 357H233Z','#c27043')+line('M125 416V140H244',3,rim)+line('M148 391H238',2,rim)+repeat(6,i=>dot(260,159+i*48,3.5,cream)))+e(260,424,199,7,'#6e394223',0),
[3,'Use the middle strip as a mirror. Keep both sides equally wide.','تخيّل الشريط الأوسط مرآة. اجعل الجانبين متساويين في العرض.','Hide a tiny key somewhere on your door.','أخفِ مفتاحاً صغيراً في زخارف الباب.']);
}
{
const charcoal='#392f39',grey='#b8afaf',warm='#e5d5bf';
const skull='M260 198C219 193 185 214 197 263L211 298Q215 310 218 352Q219 385 244 392Q260 397 276 392Q301 385 302 352Q305 310 309 298L323 263C335 214 301 193 260 198Z';
const horn='M223 204C213 130 190 62 173 22C197 47 236 136 246 201Q235 213 223 204Z';
const ear='M197 251Q141 231 122 176Q173 175 207 214Z';
const tuft='M194 236Q165 228 138 189Q159 190 180 209L178 202L201 221Z';
const chest='M216 303Q210 362 131 401L92 419Q244 466 428 419L389 401Q310 367 304 303Z';
const trail='M197 243Q208 252 222 265L212 271L234 345Q231 372 237 381L217 365Q220 321 206 291Q191 278 197 243Z';
const eye='M189 255Q205 244 223 270Q204 276 189 255Z';
const iris=pair(c(205,261,8,'#90502c',2.5)+e(206,261,5,4,ink,0,'solid'));
const mark='M260 256Q231 304 241 336Q251 332 260 323Q269 332 279 336Q289 304 260 256Z';
const muzzle='M235 349Q260 326 285 349Q293 366 274 381Q260 387 246 381Q227 366 235 349Z';
const nose='M237 355Q247 350 260 357Q273 350 283 355L278 368L260 376L242 368Z';
const ridges=repeat(9,i=>{
 const t=i/9,y=192-i*13,x=233-t*27-t*t*10,h=8-4*t;
 return l('M'+(x-h)+' '+(y+2)+'q'+h+' 2 '+(2*h)+' -5',2.6);
});
lesson('oryx',4,['Arabian oryx','المها العربي'],[
 ['Mark a centre line. Leave the top half for the horns.','ارسم خطّاً خفيفاً في المنتصف واترك النصف الأعلى للقرنين.',guide('M260 22V431M151 200H369M172 262H348M211 356H309')],
 ['Draw a broad forehead tapering to a narrow chin.','ارسم جبهة عريضة تَضيق تدريجياً نحو الذقن.',p(skull,light,4)+guide('M260 201V393M198 262H322M220 356H300')],
 ['From the forehead, sweep one long horn up to a fine tip.','ارسم قرناً طويلاً ينتهي بطرف رفيع فوق الجبهة.',p(horn,charcoal,3.2)+shade(horn,charcoal)],
 ['Match the height of the second horn.','ارسم القرن الآخر بالارتفاع نفسه.',group('translate(520 0) scale(-1 1)',p(horn,charcoal,3.2)+shade(horn,charcoal))],
 ['Point the ears out like two long leaves.','مدّ الأذنين إلى الخارج مثل ورقتين طويلتين.',pair(p(ear,cream,3.5))],
 ['Add a slim pointed shape inside each ear.','ارسم شكلاً رفيعاً ومدبّباً داخل كل أذن.',pair(p(tuft,'#94634b',2.6))],
 ['Draw the neck widening into the shoulders.','ارسم الرقبة وهي تتّسع نحو الكتفين.',fill(chest,warm)+pair(l('M216 318Q200 372 131 401L92 419',3.6))],
 ['Erase the guides. Trace a dark stripe down each cheek.','امسح خطوط الدليل وارسم شريطاً داكناً على كل خدّ.',pair(p(trail,charcoal,2.6)+shade(trail,charcoal))],
 ['Set the eyes high on the stripes, near the outer edges.','ضع العينين أعلى الشريطين قرب حافّتَي الوجه.',pair(p(eye,light,3.2))],
 ['Add round irises and dark pupils.','ارسم دائرة في كل عين ثم ظلّل البؤبؤ.',iris],
 ['Add a long pointed patch down the nose.','ارسم بقعة طويلة مدبّبة فوق الأنف.',p(mark,charcoal,3.2)+shade(mark,charcoal)],
 ['Round the muzzle below the patch.','ارسم مقدّمة الفم مستديرة تحت البقعة.',p(muzzle,'#e4cdb8',2.5)+l('M245 385Q260 391 275 385',2.6)],
 ['Shape the nose like a wide, shallow heart.','ارسم الأنف على شكل قلب عريض وقصير.',p(nose,charcoal,3)+shade(nose,charcoal)],
 ['Shade the little triangle between the horns.','ظلّل المثلّث الصغير بين القرنين.',solid('M223 203L243 197L261 200L277 197L297 203Q282 210 274 222L260 231L246 222Q238 208 223 203Z',charcoal)],
 ['Wrap short, curved ridges around each horn.','أضف خطوطاً منحنية قصيرة حول كل قرن.',pair(ridges)],
 ['Shade the right cheek, keeping the centre bright.','ظلّل الخدّ الأيمن واترك وسط الوجه فاتحاً.',shade('M289 211Q317 223 306 249Q290 261 293 290L286 346L275 304L263 235Q289 240 289 211',warm)],
 ['Darken the neck under the jaw.','عمّق ظلّ الرقبة تحت الفكّ.',shade('M217 350Q233 413 286 389L302 347Q319 385 367 402Q313 393 304 437Q246 432 217 350Z','#938581')+repeat(6,i=>l('M'+(245+i*9)+' '+(398-i*.8)+'l9 14',2.2))]
],pair(line('M198 82Q222 138 230 193',2.4,'#ab9690')+ridges.replaceAll('fill="none"','fill="none" stroke="#836969"')+fill('M135 185L162 203L157 193L188 212L164 186Z',light)+fill('M220 246Q216 234 207 231L223 232L227 240L244 250Z',warm)+dot(203,259,2.7,light)+fill('M241 359Q251 354 254 366Z','#0e1825'))+fill('M213 355Q188 402 126 418L198 425L208 415L212 436L256 437Z',light)+fill('M236 230L246 243L260 234L272 245L259 248L248 274Z','#fff')+fill('M247 312L254 291L251 318L265 305L255 321Z','#695454')+line('M245 371Q260 385 275 371',2,'#8b7163'),
[5,'Leave the pale fur bare. Use your darkest marks for the horns, cheeks and nose.','اترك الفرو الأبيض بلا تظليل. اجعل القرنين والخدّين والأنف أغمق الأجزاء.','Draw an oryx looking out over a sand dune.','ارسم مهاً يطلّ على كثيب رملي.']);
}
{
// The low left bough reaches nearly to the sand. Narrow gaps between the
// clusters of leaves keep the long bent branches visible even at card size.
const bark='#6b3935',leaf='#496541',olive='#8b9b45',sage='#b2b958',green='#254944';
const sky='<defs><linearGradient id="hayat-sky" x2="0" y2="1"><stop stop-color="#665390"/><stop offset=".32" stop-color="#ee7c72"/><stop offset=".64" stop-color="#ffcb68"/><stop offset=".8" stop-color="#ffe5a0"/></linearGradient></defs>';
const ground='M27 334Q89 313 186 315Q270 289 344 308Q407 309 493 334';
const path='M299 316C415 327 407 347 325 368Q251 390 383 438H179Q172 382 299 358Q425 331 299 316Z';
const trunk='M221 312Q264 292 246 254L216 206L228 208L262 243Q276 207 260 160L271 164Q292 214 277 244Q310 224 328 179L334 184Q327 223 282 259Q268 288 302 310L268 305L260 316L248 306Z';
const left='M249 272Q214 238 159 258Q125 270 97 291L53 298L100 300Q136 271 172 264Q217 257 250 287Z';
const right='M275 267Q305 248 344 262Q401 291 455 235L448 233Q408 273 345 249Q306 236 278 253Z';
const branch=(d,w=5)=>l(d,w);
const pack=(x,y,w,h,a,colour,variant=0)=>{
 const d=variant?'M-50 1Q-55 -9 -43 -11Q-44 -20 -29 -19Q-22 -30 -5 -22Q13 -31 25 -18Q42 -22 40 -10Q55 -8 49 5Q53 18 31 14Q26 24 7 18Q-11 29 -21 15Q-41 21 -39 12Q-56 12 -50 1Z':
 'M-50 1Q-51 -7 -40 -10Q-42 -22 -25 -17Q-19 -27 -4 -20Q9 -32 23 -17Q42 -18 38 -9Q52 -7 49 6Q45 14 35 12Q35 25 17 19Q5 26 -8 18Q-19 25 -30 14Q-48 20 -44 7Z';
 return group('translate('+x+' '+y+') rotate('+a+') scale('+w/100+' '+h/49+')',p(d,colour,2.6)+fill('M-46 5Q-35 6 -25 -3Q-6 9 2 0Q16 3 20 -6Q30 2 43 -3Q50 6 33 8Q30 19 17 14Q7 23 -9 13Q-18 21 -29 10Q-43 16 -41 5Z',colour===leaf?green:leaf)+fill('M-36 -11Q-27 -16 -20 -11Q-16 -22 -4 -16L-13 -12L-27 -8ZM5 -17Q16 -23 22 -13Z',sage));
};
const rock=(x,y,w)=>group('translate('+x+' '+y+') scale('+w+')',p('M-29 0L-17 -19L5 -24L25 -17L34 2L-5 6Z','#c4664b',2.9)+fill('M-23 -4L-15 -17L4 -21L19 -16L5 -14L-2 -6Z','#ffbd6c'));
lesson('tree',5,['Tree of Life at sunset','شجرة الحياة عند الغروب'],[
 ['Draw a frame. Mark a low horizon with a light line.','ارسم إطاراً وحدّد الأفق بخط خفيف قرب الأسفل.',r(27,26,466,412,26,'url(#hayat-sky)',3.5)+guide('M28 286H492M260 97V316')],
 ['Place the setting sun just above the horizon.','ارسم الشمس قبل أن تغيب خلف الأفق.',c(401,241,49,'#fff3ae',2.5)],
 ['Draw low dunes behind the tree.','ارسم كثباناً منخفضة خلف الشجرة.',fill('M27 295Q136 251 215 284Q307 309 410 276Q457 264 493 271V358H27Z','#dc7952')+l('M27 295Q136 251 215 284Q307 309 410 276Q457 264 493 271',2.5)],
 ['Bring the sandy hill forward with a long curve.','ارسم التلّ الرملي الأمامي بقوس طويل.',fill(ground+'V412Q493 438 467 438H53Q27 438 27 412Z','#f7a653')+l(ground,3.8)],
 ['Sweep a winding path down the hill. Widen it at the front.','ارسم درباً متعرّجاً ينزل من التلّ ويتّسع في المقدّمة.',fill(path,'#ffda89')+l('M299 316C415 327 407 347 325 368Q251 390 383 438M179 438Q172 382 299 358Q425 331 299 316',2.8)],
 ['Erase the guides. Split the short trunk into three branches.','امسح خطوط الدليل وقسّم الجذع القصير إلى ثلاثة أغصان.',p(trunk,bark,3.5)],
 ['Bend a long branch left, almost to the sand.','مدّ غصناً طويلاً يساراً حتى يكاد يلمس الرمل.',p(left,bark,3.5)],
 ['Lift the tip of the branch on the right.','ارسم الغصن الأيمن وارفع طرفه.',p(right,bark,3.5)],
 ['Fork the left branch into smaller twigs.','فرّع الغصن الأيسر إلى أغصان أصغر.',branch('M104 293L104 262L81 230M150 264L180 225L171 200M225 257L196 235L130 201',4.5)],
 ['Split the top branches like a few letter Ys.','ارسم تفرّعات في الأعلى على شكل شوكات.',branch('M267 167L225 125L172 128M225 125L226 89M268 170L290 116L322 96M290 116L273 80M234 220L216 167L173 159',4.5)],
 ['Add short forks along the right branch.','أضف تفرّعات قصيرة على اليمين.',branch('M311 247L341 216L394 204M344 214L334 162L371 132M406 264L429 233L413 207M316 203L308 175L284 154',4.2)],
 ['Draw a bumpy crown above the trunk.','ارسم كتلة أوراق بحواف متموّجة فوق الجذع.',pack(252,97,123,64,-8,olive)],
 ['Group the leaves on the upper left.','اجمع الأوراق في كتلتين أعلى اليسار.',pack(175,144,116,61,-13,leaf,1)+pack(239,162,83,48,10,olive)],
 ['Fill the upper right. Leave gaps for sky.','ارسم أوراق أعلى اليمين واترك فراغات تُظهر السماء.',pack(338,122,106,58,14,olive,1)+pack(321,172,106,53,-11,leaf)],
 ['Let the leaves on the left droop low.','ارسم الأوراق متدلّية على اليسار.',pack(125,206,129,60,-18,olive)+pack(90,255,88,48,-14,leaf,1)],
 ['Add smaller bunches across the lower branches.','أضف مجموعات أوراق أصغر على الأغصان السفلية.',pack(203,218,93,52,7,leaf,1)+pack(396,200,125,59,12,olive,1)+pack(448,235,65,39,9,leaf)],
 ['Stretch the tree’s shadow away from the sun.','مدّ ظلّ الشجرة بعيداً عن الشمس.',shade('M273 313L149 356L170 348L60 361L102 343L53 344L178 322L127 320L247 307Z','#ad5449')+l('M240 314L135 339M198 320L89 342M212 330L153 347',2.4)],
 ['Put two big rocks beside the near end of the path.','ارسم صخرتين كبيرتين قرب بداية الدرب.',rock(92,407,1.32)+rock(145,414,.71)],
 ['Make the rocks smaller in the distance.','ارسم الصخور البعيدة أصغر حجماً.',rock(407,355,.56)+rock(440,349,.32)+rock(300,331,.32)],
 ['Draw two tiny birds against the sunset.','ارسم طائرين صغيرين في سماء الغروب.',l('M66 100Q82 96 91 109Q95 94 113 90M125 79Q135 79 141 86Q145 75 154 74',3.6)]
],sky+line('M37 161Q78 162 112 155M375 86Q420 84 465 79M415 102L462 99',2.6,'#ffb784')+fill('M36 383L113 366L95 374L153 372L84 381ZM396 390Q440 385 480 370L465 383L432 384L444 388Z','#d56d48')+fill('M198 430Q208 397 281 380Q244 393 212 430ZM312 409L288 398L329 416Z','#ffefb1')+fill('M254 297Q264 284 254 246Q271 267 261 294ZM273 257L303 229L278 258ZM215 260L179 258L203 256Z','#e5914c')+repeat(30,i=>{const x=47+(i*107)%425,y=341+(i*33)%83;return x>165&&x<372?'':e(x,y,1+i%5,1+i%2,'#ba6041',0)})+r(27,26,466,412,26,'none',3.5),
[6,'Keep the tree wide and low. Make the path narrow as it reaches the roots.','اجعل الشجرة عريضة ومنخفضة وضيّق الدرب عند الجذور.','What would you see under the Tree of Life at night?','ماذا قد ترى تحت شجرة الحياة ليلاً؟']);
}
})();
