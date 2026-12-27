// Fantasy & Magic. A jade hatchling grows into the dragon above the castle.
(()=>{
const ink='#352942',berry='#71334e',milk='#fff8e4',sun='#ffc04b',pink='#ff8978';
const {lesson,p,e,c,r,l,fill,shade,guide,solid,group,repeat}=DoodleArt;
const mirror=(s,x=260)=>s+group('translate('+x*2+' 0) scale(-1 1)',s);
const turn=(a,x,y,s)=>group('rotate('+a+' '+x+' '+y+')',s);
// A round, one-eyed monster.
{
 const plum='#a882ff',light='#cdb7ff',grape='#7953d8';
 const horn='M148 146Q118 105 138 46Q153 81 204 105';
 const flipper='M117 262C30 179 4 297 143 324';
 const smile='M189 278Q260 306 331 278C319 358 202 358 189 278Z';
 const foot='M160 343C52 411 183 448 235 381';
 const base=e(260,415,170,14,'#ebdac8',0);
 const under=(d,inside,col)=>fill(d+inside+'Z',col)+l(d,6.8);
 lesson('monster',1,['Little moon monster','وحش القمر الصغير'],[
  ['Draw a big circle. Leave room above and below.','ارسم دائرة كبيرة واترك فراغًا فوقها وتحتها.',base+c(260,238,145,plum,7)],
  ['On top, draw two horns like bent triangles.','ارسم قرنين في الأعلى مثل مثلثين منحنيين.',mirror(under(horn,'Q165 120 148 146',sun))],
  ['Draw a round eye just above the middle.','ارسم عينًا مستديرة فوق الوسط بقليل.',c(260,198,67,milk,6.5)],
  ['Colour a smaller circle inside. Leave a white dot.','لوّن دائرة أصغر في الداخل واترك نقطة بيضاء.',c(260,196,40,ink,0,'solid')+c(247,181,11,'white',1.5)],
  ['Make a wide smile. Add a deeper curve below it.','ارسم ابتسامة عريضة وقوسًا أعمق أسفلها.',p(smile,berry,6)],
  ['Loop an arm out from each side.','ارسم ذراعًا بقوس يخرج من كل جانب ويعود إليه.',mirror(under(flipper,'Q122 298 117 262',plum))],
  ['Draw two round feet under the tummy.','ارسم قدمين مستديرتين تحت البطن.',mirror(under(foot,'Q187 371 160 343',plum))]
 ],mirror(
  fill('M138 100L168 88L179 94L143 114Z','#ff8d38')+
  fill('M128 269Q142 333 246 377Q160 373 128 269',grape)+
  fill('M127 225Q126 155 204 119Q156 146 145 204Z',light)+
  e(164,251,22,13,'#ff9ca4',0)+
  c(162,186,8,light,0)+c(152,207,5,light,0)+
  fill('M111 262Q91 235 63 244Q79 239 114 275Z',light)+
  fill('M130 384Q149 424 218 387Q180 420 145 408Q126 400 130 384',grape)
 )+c(269,211,5,'white',0)+fill('M213 313Q235 297 259 314Q287 300 307 312Q259 352 213 313','#ff8297'),
 [1,'The lower curve makes an open smile. Push it down to make your monster laugh.','القوس السفلي يفتح الفم. أنزله أكثر ليضحك وحشك.','Give your monster three eyes and silly socks.','ارسم لوحشك ثلاث عيون وجوارب مضحكة.']);
}
// Gentle curves change to sharp corners along the shell. Draw the hands last.
{
 const jade='#4ad4b2',aqua='#158f91',cream='#ffe594',coral='#ff735c';
 const horn='M156 106Q128 54 146 26Q163 62 210 73';
 const fin='M137 143Q112 122 66 131Q96 149 73 175Q107 177 102 210Q130 209 147 197';
 const neck='M193 236Q164 248 165 292';
 const rim='M102 259L145 305L187 281L230 307L266 263L309 309L354 288L398 306L419 257';
 const shell='M419 257C417 363 345 427 260 427C174 427 105 368 102 259';
 const paw='M182 302C162 308 161 263 187 261Q212 258 215 282Q217 303 202 301Q191 314 182 302Z';
 const side=(d,fold,col,w=5.7)=>fill(d+fold+'Z',col)+l(d,w);
 lesson('hatching',2,['Hatching dragon','تنين يفقس من بيضة'],[
  ['Draw a wide oval in the top half of the page.','ارسم شكلًا بيضاويًا عريضًا في النصف العلوي من الصفحة.',
   e(260,423,177,15,'#ecdecd',0)+e(260,158,125,93,jade,6)],
  ['Curve two little horns up behind the head.','ارسم قرنين صغيرين منحنيين للأعلى خلف الرأس.',mirror(side(horn,'Q175 86 156 106',sun))],
  ['Give each cheek a fin with three points.','ارسم زعنفة لها ثلاث قمم على كل خدّ.',mirror(side(fin,'Q135 171 137 143',coral))],
  ['Draw two dark, oval eyes. Leave a dot of light in each.','ارسم عينين بيضاويتين داكنتين واترك نقطة لامعة في كلّ منهما.',
   mirror(e(202,151,18,25,ink,0,'solid'))+c(196,141,6,'#fff',1)+c(312,141,6,'#fff',1)],
  ['Put a wide oval below the eyes for the nose.','ارسم شكلًا بيضاويًا عريضًا أسفل العينين للأنف.',e(260,212,69,41,cream,5.2)],
  ['Add two tiny nostrils and a curved smile.','أضف فتحتين صغيرتين للأنف وابتسامة منحنية.',
   mirror(turn(-32,237,201,e(237,201,4,6,ink,0,'solid')))+l('M219 218Q260 250 301 218',4.8)],
  ['From under each cheek, curve out and down for the body.','ابدأ من أسفل كل خدّ وارسم قوسًا للخارج ثم للأسفل للجسم.',
   fill(neck+'V314H355V292Q355 250 327 236Q261 280 193 236',jade)+mirror(l(neck,6))],
  ['Zigzag across the body. Go higher at both ends.','ارسم خطًا متعرّجًا يقطع الجسم وارفع طرفيه للأعلى.',l(rim,6)],
  ['Join the ends with a deep U for the eggshell.','صِل الطرفين بقوس عميق لتشكيل قشرة البيضة.',
   fill(rim+shell.slice(8),'#ffded0')+l(shell,6)],
  ['Hook two paws over the edge. Give each three toes.','ارسم كفّين فوق الحافّة ولكلّ منهما ثلاثة أصابع.',
   mirror(p(paw,jade,5)+l('M182 302Q178 298 180 288M202 301Q205 296 202 287',3.5))]
 ],mirror(
   fill('M148 67L170 59L179 65L152 79Z','#ef8a3c')+
   fill('M136 151L96 145Q117 151 134 166L89 172Q115 171 136 184L113 201L148 194Z',sun)+
   fill('M142 156Q153 110 214 82Q151 96 142 156','#b8f5ca')+
   fill('M148 193Q161 212 184 213L200 237Q171 225 148 193','#21ada4')+
   fill('M184 116Q201 102 220 112Q201 96 184 116',aqua)+
   e(174,185,16,9,'#ff9a80',0)+c(215,113,3,'#ffec96',0)+c(230,115,4,'#ffec96',0)+
   fill('M196 213Q204 241 252 248Q200 248 196 213','#f6ba68')
 )+
 fill('M234 76Q260 90 286 76Q276 96 260 109Q250 100 234 76',aqua)+
 fill('M242 78Q260 83 278 78Q260 92 242 78',cream)+
 fill('M224 250Q262 267 293 251L299 294L266 258L230 301Z',cream)+
 fill('M114 311Q222 432 406 305C370 448 164 463 114 311','#ff9d79')+
 fill('M129 305Q149 338 186 347Q162 348 129 305','#fff7db')+
 e(250,350,23,24,'#f98c6a',0)+e(316,373,14,13,'#fff1c1',0)+e(187,369,11,10,'#fff1c1',0)+
 turn(16,372,334,e(372,334,12,16,'#f98c6a',0))+
 mirror(fill('M172 277Q183 257 204 273Q185 267 172 286','#baf4c1')),
 [4,'The shell covers the tummy. The paws sit in front of the shell. Look for where each line stops.','تغطّي القشرة البطن، وتظهر الكفّان أمامها. لاحظ أين ينتهي كل خطّ.','Design a spotted egg. What other creature could hatch from it?','زيّن بيضة بالنقاط. أيّ مخلوق آخر قد يخرج منها؟']);
}
// The two round guides are in a 2:1 ratio. Locks wrap the outside of the neck.
{
 const pearl='#fffdf6',mist='#c4d9f5',violet='#9671e9',sky='#55cde4',rose='#ff729f',peach='#ffae83';
 const guides=guide('M138 212a79 79 0 1 0 158 0a79 79 0 1 0 -158 0')+
  guide('M71 286a40 40 0 1 0 80 0a40 40 0 1 0 -80 0M111 286L217 212');
 const top='M236 137Q183 98 143 187Q124 230 83 258';
 const jaw='M83 258C48 291 90 356 145 311Q163 296 200 287Q252 279 256 237';
 const chest='M190 290Q224 354 145 405Q211 437 304 398';
 const neck='M269 175C349 239 380 355 304 398';
 const ear='M236 137Q257 74 310 64C304 115 308 165 256 180';
 const horn='M163 158L111 22Q163 72 205 131';
 const bangs='M248 147C190 131 221 220 105 194C134 189 135 160 150 139C176 102 225 107 248 147Z';
 const low='M271 228C243 324 341 359 247 419C330 440 382 389 348 310Q324 261 271 228Z';
 const mid='M273 183C228 325 373 293 352 392C405 375 392 291 356 247Z';
 const loose='M287 144C401 111 386 292 473 222C456 345 254 291 287 144Z';
 const flare=(x,y,s)=>group('translate('+x+' '+y+') scale('+s+')',p('M0 -24Q3 -3 19 0Q3 3 0 24Q-3 3 -19 0Q-3 -3 0 -24Z',sun,3.6));
 const eyelid='M146 210Q173 235 204 203Q179 252 146 210Z';
 const lashes='M187 223Q200 228 207 218M177 226Q185 235 196 234';
 lesson('unicorn',3,['Rainbow unicorn','وحيد القرن الملوّن'],[
  ['Sketch a light circle and one half its size below left. Join the centres.','ارسم بخفّة دائرة ثمّ أخرى بنصف حجمها أسفل اليسار. صِل المركزين.',guides],
  ['Curve over the big circle. Slide down to the smaller one.','ابدأ بقوس فوق الدائرة الكبيرة وانزل حتى تلامس الصغيرة.',l(top,5.4)],
  ['Round the nose. Curve back up to make a cheek.','اتبع استدارة الأنف ثمّ اصعد بقوس لتشكّل الخدّ.',
   fill(top+jaw.slice(7)+'L289 213L278 146Z',pearl)+
   fill('M143 196Q126 236 85 260Q69 277 77 294Q93 270 116 263Q137 252 161 187Z','#f8e6fd')+
   fill('M74 274Q95 243 125 267Q152 294 128 318Q92 339 75 305Z','#ffc7cc')+
   fill('M85 310Q113 322 137 289Q142 306 121 323Q97 325 85 310','#f9a5b4')+
   fill('M141 306Q173 268 213 269Q239 267 251 251Q237 279 198 285L155 300Z',mist)+l(jaw,5.4)],
  ['Start under the cheek. Bend the neck out, then back to the left.','ابدأ تحت الخدّ. قوّس الرقبة للخارج ثمّ أعدها نحو اليسار.',
   fill(chest+'Q362 326 277 193L259 240Q246 277 190 290Z',pearl)+l(chest,5.4)],
  ['Make a long arc down the back. Keep the neck wide at the base.','ارسم قوسًا طويلًا للظهر واترك قاعدة الرقبة عريضة.',
   fill(neck+'L214 395L217 306Q268 257 269 175Z',pearl)+
   fill('M197 292Q222 285 238 276Q203 353 285 377Q203 387 197 292',mist)+
   fill('M222 399Q278 372 293 320Q321 359 275 393L223 413Q168 417 154 405Q195 415 222 399Z','#dcd8fa')+
   fill('M270 211Q253 299 288 326L271 309L253 277Z',mist)+l(neck,5.4)],
  ['Add a leaf-shaped ear. Draw a smaller leaf inside it.','ارسم أذنًا كورقة شجر ثمّ ورقة أصغر داخلها.',
   fill(ear+'Z',pearl)+l(ear,5.2)+p('M257 145Q267 109 292 92Q289 139 263 155Z',peach,3.2)],
  ['Lean the horn to the left. Make it as long as the big circle is wide.','أمِل القرن إلى اليسار. اجعل طوله مثل عرض الدائرة الكبيرة.',
   fill(horn+'Z',sun)+l(horn,5.2)],
  ['Wrap three slanted curves around the horn.','لفّ حول القرن ثلاثة خطوط مائلة مقوّسة.',
   l('M130 72Q145 75 153 65M141 101Q162 105 173 90M152 129Q176 134 192 114',3.6)],
  ['Sweep a curl over the horn’s base. Turn the tip to the left.','ارسم خصلة فوق قاعدة القرن واجعل طرفها يلتفّ نحو اليسار.',
   p(bangs,rose,5)],
  ['Curve a closed eye above the slanted guide. Flick out two lashes.','ارسم عينًا مغمضة فوق الخط المائل ومدّ منها رمشين.',
   solid(eyelid)+l(lashes,3.6)],
  ['Erase the guides. Add a nostril and a little smile.','امسح خطوط المساعدة. أضف فتحة أنف وابتسامة صغيرة.',
   turn(34,95,278,e(95,278,5,8,ink,0,'solid'))+l('M91 317Q117 321 123 300',4)],
  ['Curve a long lock down the neck. Curl the end towards the left.','ارسم خصلة طويلة تنسدل على الرقبة ويلتفّ طرفها لليسار.',p(low,violet,5)],
  ['Above it, bend another lock like an S. Let it cover the first.','ارسم فوقها خصلة متعرّجة تغطّي جزءًا من الأولى.',p(mid,sky,5)],
  ['From behind the ear, sweep a wave out to the right. Curl the tip up.','ابدأ خلف الأذن وارسم موجة نحو اليمين وارفع طرفها للأعلى.',p(loose,rose,5)]
 ],fill('M145 99L136 78L142 77L152 98Z','#ffe396')+
  fill('M129 192C176 191 183 111 230 135C163 107 162 178 129 192','#ffd4c3')+
  fill('M152 191Q192 186 211 149Q195 185 152 191','#c44d9d')+
  e(191,248,18,8,'#ffb7bc',0)+
  fill('M249 143Q258 99 292 79Q267 104 249 143','#c5e9fd')+
  fill('M277 415C315 400 312 357 294 321Q319 362 345 365Q346 412 277 415','#d8a4ff')+
  fill('M284 244C270 295 396 292 358 379Q384 324 315 309Q273 283 284 244','#acfff2')+
  fill('M302 263Q330 281 364 283L369 296Q319 292 302 263Z','#457bc9')+
  fill('M287 161C337 111 381 318 462 241C367 349 337 155 287 161','#ffaf7f')+
  fill('M289 181Q320 243 376 270Q307 260 289 181','#be4d9c')+
  fill('M294 157Q316 149 351 191Q307 163 294 157','#ffc6d3')+
  flare(97,133,.68)+flare(389,113,1)+flare(416,86,.5)+flare(435,352,.73)+
  c(427,141,5,'#e596bc',0)+c(421,307,8,'#9bbcf2',0)+c(85,380,5,sun,0),
 [2,'Use the big circle as a ruler. Its width gives you the horn’s length.','استعن بالدائرة الكبيرة كمسطرة. عرضها يحدّد طول القرن.','Give your unicorn a mane made of ocean waves.','تخيّل أن شعر وحيد القرن موجات بحر. ارسم كيف ينساب.']);
}
// Light from upper left. Repeat the curved plates on the neck at two scales.
{
 const jade='#44d2b2',light='#a0f7cd',deep='#127b84',ocean='#194d6f',mint='#74e3bd',saffron='#ffbc4c';
 const first=guide('M126 198a104 104 0 1 0 208 0a104 104 0 1 0 -208 0M32 256a45 45 0 1 0 90 0a45 45 0 1 0 -90 0M77 256L230 198');
 const face='M303 121C241 69 150 92 126 176C122 194 112 207 84 211C45 211 20 248 46 278';
 const jaw='C52 310 90 330 147 303Q166 294 187 297C261 308 308 264 322 207';
 const smile='M45 277C91 311 158 240 209 261';
 const crown='M166 112Q155 48 277 25Q225 53 218 94';
 const horn='M234 116C281 55 384 73 449 25C409 111 335 82 294 144Q261 160 234 116Z';
 const fin='M286 160Q356 99 467 122Q409 141 429 181Q383 188 399 229Q362 229 351 273Q301 249 275 215Z';
 const ridges='M336 196Q398 144 491 200Q418 205 475 269Q405 263 479 350Q417 333 474 402L427 399';
 const neck='M200 298C273 338 222 397 185 427Q306 451 441 423Q418 397 416 333C415 256 375 201 309 183';
 const throat='M237 296C323 334 309 416 286 438';
 const iris='M158 195C177 160 220 165 243 191C233 225 174 241 158 195Z';
 const irisClip='M173 181C159 220 200 245 225 212Q243 191 222 177Q196 164 173 181Z';
 const scales=(x,y,n,s=1)=>group('translate('+x+' '+y+') rotate(-22) scale('+s+')',
  repeat(n,i=>group('translate('+(i*24)+' 0)',l('M0 0Q9 6 12 17Q15 6 24 0',2.6))));
 const glaze=(x,y,n,s=1)=>group('translate('+x+' '+y+') rotate(-22) scale('+s+')',
  repeat(n,i=>group('translate('+(i*24)+' 0)',fill('M2 -1Q9 3 12 13Q17 3 22 -1Q11 -12 2 -1','#48bea3')+fill('M4 -2Q13 -11 19 -2Q12 -4 7 3Z',light))));
 const hatch=(n,x,y,a,b,dx,dy)=>repeat(n,i=>l('M'+(x+i*dx)+' '+(y+i*dy)+'q'+(a*.3)+' '+(b*.7)+' '+a+' '+b,1.8));
 lesson('dragon',4,['Jade dragon','تنين اليشم'],[
  ['Sketch a big circle and a smaller one down to the left. Join their centres lightly.','ارسم دائرة كبيرة وأخرى أصغر أسفل اليسار. صِل المركزين بخط خفيف.',first],
  ['Round the forehead. Dip down to the little circle and curve round the nose.','قوّس الجبهة. انزل نحو الدائرة الصغيرة ثم التفّ حول الأنف.',l(face,4.8)],
  ['Bend the jaw below the circles. Round the cheek up on the right.','قوّس الفك أسفل الدائرتين. استدر بالخدّ إلى الأعلى يمينًا.',
   fill(face+jaw+'Z',jade)+fill('M44 259Q44 214 105 211Q132 205 151 143Q215 69 277 110Q209 95 176 148L133 225L97 230Q71 213 44 259',mint)+
   fill('M42 270Q112 281 159 244Q185 237 215 255Q258 253 298 201Q257 296 202 294L152 296Q70 340 42 270','#29b0a0')+
   fill('M50 279Q94 299 158 267Q192 251 215 261L241 248Q202 289 166 287Q83 330 50 279','#ffe396')+l('M46 278'+jaw,4.8)],
  ['Curve the smile up from the nose. Turn the end down just a little.','ابدأ الابتسامة من الأنف بقوس صاعد. اخفض طرفه قليلًا.',l(smile,4.5)+l('M202 255Q215 259 214 269',3.2)],
  ['Make a dark nostril. Arch a small ridge above it.','ارسم فتحة أنف داكنة وقوسًا صغيرًا فوقها.',
   solid('M70 257Q65 233 89 235Q99 236 93 245Q85 252 70 257Z')+
   l('M61 244Q67 221 93 227',3.5)],
  ['For the neck, bend two long lines to the right. Join them at the bottom.','لرسم الرقبة، مدّ خطّين طويلين نحو اليمين. صِلهما عند القاعدة.',
   fill(neck+'Q279 292 200 298Z','#2fb6a1')+fill('M204 302C276 345 227 393 190 426Q232 432 286 436C314 403 317 347 237 298Z','#ffdd7c')+l(neck,4.7)],
  ['Curve a stripe down the throat. Divide it into four plates.','ارسم شريطًا منحنيًا على الرقبة. قسّمه إلى أربع صفائح.',
   l(throat,3.7)+l('M234 330Q257 329 272 317M235 362Q265 370 296 350M216 397Q255 414 303 391',3.1)],
  ['Add four curved spikes behind the neck. Leave a dip between them.','ارسم أربع شوكات منحنية خلف الرقبة. اترك تقوّسًا بين كلّ شوكتين.',
   fill(ridges+'Q417 369 416 333C415 261 381 220 336 196Z','#f47450')+fill('M387 228Q407 179 468 196Q410 193 397 244L457 259Q411 251 411 270L460 340Q416 300 418 319Q423 357 459 394L429 391Z','#ffae4a')+
   l(ridges,4.1)],
  ['Draw a short horn above the brow. Give the near horn a longer sweep.','ارسم قرنًا قصيرًا فوق الحاجب. اجعل انحناءة القرن الأقرب أطول.',
   fill(crown+'Q189 98 166 112Z',saffron)+l(crown,4.3)+p(horn,sun,4.6)],
  ['Wrap short arcs around each horn. Make them smaller towards the tips.','ارسم أقواسًا قصيرة حول القرنين. صغّر الأقواس باتجاه الطرفين.',
   l('M171 77Q196 73 220 86M188 58Q206 55 228 67M254 96Q281 95 311 124M289 79Q311 82 330 111M335 66Q347 72 355 100M383 54Q394 66 397 82',2.9)],
  ['Fan a fin out behind the cheek. Join its four tips with scoops.','افرد زعنفة خلف الخدّ. صِل أطرافها الأربعة بأقواس للداخل.',p(fin,'#ff8662',4.7)],
  ['From one point on the cheek, sweep a rib to each tip.','من نقطة واحدة على الخدّ، مدّ قوسًا إلى كلّ طرف.',
   l('M289 192Q356 131 462 122M289 192Q354 166 429 181M289 192Q344 194 399 229M289 192Q328 222 351 273',3.3)+
   p('M255 173C274 183 302 175 326 149Q313 177 296 191L321 191Q304 207 284 211L298 217Q272 239 242 227',jade,3.4)],
  ['Draw an almond eye. Thicken the top lid. Bend a brow over it.','ارسم عينًا لوزية وغلّظ الجفن العلوي. قوّس حاجبًا فوقه.',
   p(iris,'#ffefb5',4.5)+solid('M151 196Q184 138 255 180Q248 187 239 190Q197 150 151 196Z')+l('M151 168Q192 117 258 162',4.5)],
  ['Curve the iris inside the eye. Darken a narrow pupil and leave a white glint.','ارسم القزحية داخل العين. ظلّل بؤبؤًا ضيّقًا واترك لمعة بيضاء.',
   p(irisClip,'#ffa62f',3.2)+solid('M193 174C182 186 181 208 194 220Q208 195 193 174Z')+c(183,186,7.4,'#fff',1.6)],
  ['Erase the guides. Stagger two rows of scales on the neck like roof tiles.','امسح خطوط المساعدة. ارسم صفّين من الحراشف، وضع كل حرشفة بين اثنتين فوقها.',
   scales(293,321,4)+scales(312,341,4)],
  ['Light comes from the left. Slant short strokes under the jaw, then shade the right side.','الضوء من اليسار. ارسم خطوطًا مائلة تحت الفك ثمّ ظلّل الجانب الأيمن.',
   shade('M215 300Q260 296 286 266L324 273Q276 287 249 319Z','#175e77')+
   shade('M383 247Q414 288 414 339Q419 404 436 422L329 432Q400 368 383 247',deep)+
   hatch(9,229,298,12,13,5,-2)+hatch(8,407,339,-24,15,1,8)],
  ['Darken the underside of each horn. Leave the top edges bright.','ظلّل أسفل كلّ قرن واترك الحوافّ العليا مضيئة.',
   shade('M180 101Q215 48 260 34Q226 59 217 92Z','#e67d3d')+
   shade('M254 132Q300 95 350 88Q411 73 443 37Q415 77 372 94Q316 110 294 144Q273 152 254 132','#dc7134')+hatch(7,275,123,7,13,7,-4)]
 ],l('M449 25C409 111 335 82 294 144Q261 160 234 116',4.6)+
  l('M166 112Q155 48 277 25Q225 53 218 94',4.3)+
  glaze(293,321,4)+glaze(312,341,4)+glaze(329,359,3,.86)+glaze(343,374,2,.74)+
  l('M189 297C247 305 285 282 301 254',3.8)+
  fill('M304 277L320 294L345 280L352 291L378 265L364 259L350 277L308 250L288 263Z','#219996')+
  fill('M45 246Q53 214 95 216Q62 224 45 246M114 218Q137 183 144 164L138 188Q159 149 195 140Q153 166 145 203Z',light)+
  fill('M97 234Q140 227 152 208Q160 238 205 236Q188 232 176 220Q202 238 224 229Q213 249 178 248L152 243Q119 266 70 274Z','#76e6bb')+
  fill('M206 225Q231 216 244 194L242 214L264 192Q250 223 220 231Z',deep)+
  fill('M168 145Q180 126 226 134L212 125Q234 132 248 149Q197 116 168 145',light)+
  fill('M184 114Q196 99 227 99Q213 109 205 121Z','#278e91')+
  fill('M112 290Q123 280 153 274Q146 294 116 304Z','#e9a33f')+
  fill('M60 287Q92 298 120 287Q108 305 83 304Z','#fff1af')+
  fill('M245 112Q273 84 285 86Q267 99 256 119Z','#fff2a2')+
  fill('M195 55Q218 40 257 32Q225 41 207 54Z','#fff4a5')+
  fill('M299 174Q364 123 442 124Q353 136 299 174M310 190Q355 179 407 184L383 193Q349 184 310 190M313 208Q351 219 388 228L365 237Z','#ffcd68')+
  fill('M273 181Q295 184 315 162L300 186L308 181Q306 199 270 208L278 200Q245 214 272 181',mint)+
  fill('M198 219Q211 210 207 184Q228 183 231 196Q225 218 198 219','#ffe968')+
  c(183,186,7.5,'white',0)+c(205,202,3.1,'#fff',0)+
  repeat(4,i=>turn(-25,124+i*12,238-i*5,e(124+i*12,238-i*5,3.8,2.8,deep,0)))+
  repeat(3,i=>c(236+i*10,252-i*7,3.2,light,0))+
  fill('M241 333Q253 340 254 360L248 357Z M240 369L253 372L242 399L230 398Z M224 403L239 407L225 428L211 426Z','#fff5ad'),
 [5,'Light catches the top of the horns and the eye. The dark side of the neck makes the head stand out.','يلمع أعلى القرنين والعين في الضوء. يُبرز ظلّ الرقبة شكل الرأس.','Draw an ice dragon. Make the horns look like icicles catching the moonlight.','ارسم تنينًا جليديًا بقرنين مثل بلّورات الثلج في ضوء القمر.']);
}
// One vanishing point at the gate. Roofs and firs shrink towards the centre.
// The dragon's nearer wing covers its back, while the smaller wing disappears behind it.
{
 const navy='#404271',warm='#ffe09a',stone='#fff3ce',red='#e74551',brick='#ad324c',gold='#ffbd3c';
 const jade='#49d8b3',blue='#167586',teal='#176078';
 const frame='M24 437V187Q24 25 190 25H330Q496 25 496 187V437Z';
 const horizon=guide('M27 279H493M259 279H265M262 276V282',2.5)+c(262,279,4,'none',2,'guide');
 const range='M24 260L89 192L124 223L157 210L210 248L312 229L337 233L405 177L451 210L466 199L496 226';
 const frost='M57 226L80 218L88 228L104 206M364 211L392 202L411 219L430 195';
 const ridge='M24 278Q100 242 209 285Q253 296 337 263L396 250L446 258L496 244';
 const land='M24 367Q108 298 215 307H318Q413 306 496 353V437H24Z';
 const road='M233 311L118 436H410L292 311Z';
 const gate='M180 310V261H205V270H219V261H234V270H248V261H262V270H276V261H291V270H305V261H320V270H345V310Z';
 const arch='M234 310V296Q234 283 262 273Q290 283 290 296V310Z';
 const roof=(x,y,s)=>group('translate('+x+' '+y+') scale('+s+')',p('M-28 0Q-13 -18 0 -59Q12 -19 28 0Z',red,3.1)+fill('M0 -48Q7 -24 24 -2H8Z',brick)+fill('M-6 -26L-20 -3H-15Z','#ff9c4a'));
 const tower=(x,y,s,h)=>group('translate('+x+' '+y+') scale('+s+')',
   p('M-18 '+h+'V12L-22 8V0H22V8L18 12V'+h+'Z',stone,3.2)+
   fill('M-20 2H19V8L16 14V'+(h-2)+'H3V11H-16Z','#e7a66b'));
 const win=(x,y,s)=>group('translate('+x+' '+y+') scale('+s+')',
   solid('M-5 0V-13Q0 -23 5 -13V0Z',navy));
 const leftPine=(x,y,k,color)=>group('translate('+x+' '+y+') scale('+k+')',p('M0 0L-40 0L-20 -30H-34L-14 -63H-24L0 -113L24 -63H14L34 -30H20L40 0Z',color,3.1)+fill('M-2 -101L-18 -66L-8 -69L-23 -36L-11 -39L-31 -6L-1 -8Z','#3a959a'));
 const flight=guide('M85 131C101 66 173 143 232 144Q387 178 433 76M87 122a25 25 0 1 0 50 0a25 25 0 1 0 -50 0M169 134a63 25 0 1 0 126 0a63 25 0 1 0 -126 0');
 const farWing='M180 126Q196 50 147 56Q218 15 241 110L264 130Z';
 const body='M115 103C156 80 175 128 213 112C276 97 283 157 355 141Q407 128 409 92Q415 144 350 159C289 176 284 151 252 159Q213 185 172 143Q145 120 123 138Z';
 const tail='M409 95Q402 77 447 70Q437 103 409 95Z';
 const arm='M188 137Q186 166 162 164L143 164Q139 170 126 168Q130 155 140 153L161 151L164 132';
 const leg='M257 129Q281 131 276 154L303 159Q315 157 323 169L302 171Q277 169 264 167Q249 165 247 152';
 const head='M61 134Q55 117 81 116Q93 85 132 97L153 87L143 113L156 118L132 134Q124 147 97 143Q73 157 61 134Z';
 const wing='M206 132C237 93 260 51 287 51Q319 47 375 105Q319 83 317 121Q285 104 267 139Q249 126 232 143';
 const ribs='M285 55Q307 84 317 120M285 55Q263 96 267 138';
 const light='#ffce64';
 const fly=s=>group('translate(0 -9)',s);
 lesson('castleflight',5,['Flight over the castle','التحليق فوق القلعة'],[
  ['Arch the top of a frame. Mark a dot on a light horizon below the middle.','ارسم إطارًا مقوّسًا من الأعلى. ضع نقطة على خط أفق خفيف أسفل الوسط.',
   p(frame,'#fcb782',3.7)+fill('M26 183Q27 28 191 28H330Q493 28 494 183L432 152L364 133L213 152L103 124Z','#9186d1')+
   fill('M27 184L102 122Q196 147 306 125Q420 107 493 172V209Q283 158 26 212Z','#e99397')+horizon],
  ['Above the horizon on the right, draw a round setting sun.','ارسم شمسًا مستديرة تغرب فوق الأفق جهة اليمين.',c(401,198,53,'#fff3b0',2.6)],
  ['Draw jagged peaks through the sun. Add snow caps to the tallest two.','ارسم قممًا متعرّجة تمرّ أمام الشمس. أضف الثلج فوق أعلى قمّتين.',
   fill(range+'V436H24Z','#a873a8')+p(range+'V265','#a873a8',3.4)+
   fill('M89 193L97 212L69 253L112 234L81 263L26 279V263Z M158 212L143 250L120 260Z M404 179L389 219L407 212L367 253L310 270L338 236Z','#6767a7')+
   fill('M58 225L89 194L103 206L88 228L80 218Z M365 211L405 179L429 195L411 219L392 202Z','#fff3d9')+l(frost,2.4)],
  ['Add a low ridge below the peaks. Draw a closer hill with a flat top.','ارسم تلًّا منخفضًا تحت القمم. أضف تلًّا أقرب له قمّة مسطّحة.',
   p(ridge+'V436H24Z','#636597',2.9)+
   p(land,'#64ae89',3)+fill('M27 373Q94 313 210 311H349Q433 316 488 354L457 377Q312 299 27 416Z','#eacf7f')+horizon],
  ['Aim two lines from the bottom edge at the dot. Stop on the hill.','ارسم خطّين من أسفل الإطار باتجاه النقطة وتوقّف عند التلّ.',
   guide('M118 436L262 279L410 436')+p(road,'#f8c181',3.3)],
  ['Stand a tall tower in the middle. Put two shorter towers beside it.','ارسم برجًا طويلًا في الوسط وبرجين أقصر على جانبيه.',
   tower(261,220,1,86)+tower(223,234,.68,101)+tower(298,234,.68,101)],
  ['Sweep a pointed roof over each tower. Let the edges stick out.','ارسم سقفًا مدبّبًا لكل برج. اجعل حوافّ السقوف بارزة قليلًا.',
   roof(261,220,.96)+roof(223,234,.68)+roof(298,234,.68)],
  ['Draw a low wall with square notches. Arch the gate over the path.','ارسم سورًا قصيرًا بفتحات مربّعة أعلاه. قوّس البوابة فوق الطريق.',
   p(gate,warm,3.3)+p(arch,navy,3.2)+fill('M252 305V298Q253 289 262 286Q274 291 274 300V309H252Z','#ffa96b')],
  ['Add a tower at each end of the wall. Give each a pointed roof.','أضف برجًا عند كلّ طرف من السور. ارسم سقفًا مدبّبًا لكلّ منهما.',
   tower(183,250,.95,68)+tower(343,250,.95,68)+roof(183,250,.95)+roof(343,250,.95)],
  ['Add dark windows. Make the distant ones small and narrow.','ارسم نوافذ داكنة واجعل البعيدة صغيرة وضيّقة.',
   win(261,253,1.05)+win(223,258,.7)+win(298,258,.7)+win(183,288,1.1)+win(343,288,1.1)],
  ['Cross the path with paving lines. Widen the spaces as you come closer.','ارسم خطوط البلاط عبر الطريق وباعِد بينها كلّما اقتربت منك.',
   l('M228 317H298M218 329H309M199 348H327M171 378H355M135 417H392',2.6)],
  ['Draw a small pine on each side of the path. Stack three pointed layers.','ارسم شجرة صنوبر صغيرة على كلّ جانب من الطريق. اجعل لها ثلاث طبقات مدبّبة.',
   leftPine(129,360,.58,'#24647d')+leftPine(401,369,.64,'#24647d')],
  ['Repeat the trees at the front. Make them twice as tall.','كرّر رسم الشجرتين في الأمام واجعل ارتفاعهما ضعف الارتفاع السابق.',
   leftPine(73,436,1.16,navy)+leftPine(441,436,1.28,navy)],
  ['High in the sky, sketch a curving flight path. Mark a head circle and a body oval.','ارسم مسار طيران منحنيًا بخفّة في السماء. حدّد الرأس بدائرة والجسم بشكل بيضاوي.',fly(flight)],
  ['Sweep the far wing up behind the body. Curl its tip to the left.','مدّ الجناح البعيد للأعلى خلف الجسم. لفّ طرفه نحو اليسار.',fly(p(farWing,brick,3.3))],
  ['Follow the guide around the body. Taper the tail up to a leaf-shaped tip.','اتبع الخطّ حول الجسم. ضيّق الذيل وارفعه نحو طرف يشبه الورقة.',
   fly(p(body,jade,3.6)+p(tail,red,3.4))],
  ['Bend the front leg forwards. Stretch the back leg out behind the dragon.','اثنِ الساق الأمامية للأمام. مدّ الساق الخلفية وراء التنين.',
   fly(p(arm,jade,3.2)+p(leg,jade,3.3))],
  ['Give the head a long nose, two spikes and a bright eye.','أضف إلى الرأس أنفًا طويلًا وشوكتين وعينًا لامعة.',
   fly(p(head,jade,3.5)+p('M111 102L143 78L126 106Z',light,2.8)+e(100,119,6,7,ink,0,'solid')+c(98,116,2.5,'white',1)+c(69,127,2.6,ink,0,'solid')+l('M66 139Q81 143 89 133',2.6))],
  ['Stretch the nearer wing out to the right. Draw ribs from the bend to each point.','مدّ الجناح الأقرب نحو اليمين. ارسم خطوطًا من ثنيته إلى أطرافه.',
   fly(p(wing,'#ff8852',3.8)+l(ribs,3))],
  ['Erase the guides. Shade the belly and the right side of the path.','امسح خطوط المساعدة. ظلّل البطن والجانب الأيمن للطريق.',
   fly(shade('M187 153Q220 159 250 144L253 156Q223 175 187 153Z',blue))+
   shade('M278 311H291L404 434H349Z','#d78365')+l('M283 317H298M288 329H309M300 348H327M318 378H355M340 417H392',2.6)+
   fly(repeat(6,i=>l('M'+(203+i*6)+' '+(155-i)+'l4 6',1.6)))+
   repeat(7,i=>l('M'+(302+i*12)+' '+(330+i*13)+'l-11 7',1.6))]
 ],fly(fill('M209 130C240 97 264 56 288 54Q310 51 358 90Q312 71 284 62Q255 75 209 130Z',light)+
  fill('M268 132Q275 84 285 72L298 103Q281 109 268 132M319 107L302 68L347 94Q322 86 319 107Z','#e65349')+
  fill('M71 142Q91 142 101 134Q130 133 138 123Q124 149 99 140Q87 147 71 142Z',light)+
  fill('M283 153Q387 169 402 120Q392 154 340 159Z',blue)+
  fill('M111 112Q122 112 126 116Q119 119 114 125Z',gold)+
  c(108,132,4,'#ff9690',0)+fill('M139 93L146 90L139 109L129 112Z','#e99347')+
  fill('M146 129Q160 125 172 133Q164 119 147 120Z','#d4f396')+
  fill('M193 113Q204 116 218 113L224 117L218 122L212 119L195 127Z','#7de6c5')+
  fill('M193 76Q174 57 160 56Q178 42 201 57L221 92Z','#ff8a56')+
  fill('M286 116L293 97L300 107L293 106L281 117Z','#ffed97'))+
  fill('M163 319H222L219 324H151Z M302 319H358L370 322L341 324H306Z','#bd8867')+
  repeat(4,i=>c(214+i*30,368+i*3,1.8,'#fff4cc',0))+
  fill('M46 183Q51 171 67 178Q78 158 107 180H133Q133 181 105 183Z M168 190Q180 180 196 186L211 189Z M436 163Q445 152 454 158Q466 144 479 163Z','#ffe5b5')+
  repeat(5,i=>c(61+i*14,163+i%2*8,2.6-i%2,'#fff4bc',0))+
  fill('M261 172L270 212L261 212Z M237 282H222L207 301L226 299Z M304 280L320 297L297 296Z','#ffac50')+
  fill('M109 368Q164 367 167 351L188 356L150 362L172 364L115 377Z M391 375L354 370L339 377L377 377L368 383Z','#347b7a')+
  fill('M32 414L87 390L67 410L100 431H30Z M448 428L461 404L478 429Z','#1c3b61')+
  repeat(3,i=>c(417+i*16,298-i*5,2+i%2,'#91c0c2',0))+
  repeat(5,i=>c(188+i*26,402+i%2*12,2.7-i*.21,'#ffefb0',0))+
  fill('M234 329Q233 331 260 333L286 331Z M173 417Q203 414 248 421L305 423L242 427Z','#ffdf95'),
 [6,'The path and paving lines get narrower towards the gate. Compare the little pines with the trees at the front.','يضيق الطريق والبلاط قرب البوابة. قارن أشجار الصنوبر الصغيرة بالأشجار الأمامية.','Imagine a dragon gliding over your town. What would look tiny from above?','تخيّل تنينًا يحلّق فوق مدينتك. ماذا سيبدو صغيرًا من الأعلى؟']);
}
})();
