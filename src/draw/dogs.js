// Five dog studies, from a round face to a game of fetch on the beach.
(()=>{
const {lesson,p,e,c,l,fill,shade,guide,solid,group,repeat}=DoodleArt;
const ink='#352942',white='#fff9e9',butter='#ffe4b6',honey='#ffb34f',ginger='#ee8234',rust='#af5030',rose='#ff6477',sky='#40cdd2';
const flip=(s,x=260)=>group('translate('+2*x+' 0) scale(-1 1)',s);
const pair=(s,x)=>s+flip(s,x);
const dot=(x,y,r,f)=>c(x,y,r,f,0);
const shine=(x,y,r)=>dot(x,y,r,'#ffffff');
const eye=(x,y,n)=>e(x,y,n,n*1.14,ink,1.5,'solid')+shine(x-n*.29,y-n*.42,n*.34)+shine(x+n*.37,y+n*.25,n*.17);
const ge=(x,y,a,b)=>e(x,y,a,b,'none',2,'guide');
const under=(d,back,col,w=5)=>fill(d+back+'Z',col)+l(d,w);
const move=(x,y,art)=>group('translate('+x+' '+y+')',art);
// 1. Round shapes. Keep the smile clear even in the smallest thumbnail.
{
const ear='M156 84C108 66 57 110 31 183C13 234 83 273 112 227Q141 181 156 84Z';
const patch='M286 217C284 154 364 145 380 211C395 278 293 296 286 217Z';
const tongue='M225 336C219 430 301 430 295 336';
lesson('puppy',1,['Happy puppy','جرو سعيد'],[
 ['Draw a big circle. Leave room on both sides.','ارسم دائرة كبيرة واترك فراغًا على الجانبين.',c(260,224,175,white,7)+fill('M100 291Q245 473 415 294C357 430 157 428 100 291Z','#f6dfc3')],
 ['Loop a floppy ear down the left side.','ارسم أذنًا متدلّية على اليسار بخطّ يلتفّ ويعود.',p(ear,'#d48440',7)],
 ['Add a matching ear on the right.','ارسم أذنًا مثلها على اليمين.',flip(p(ear,'#d48440',7))],
 ['Draw an oval spot for the right eye.','ارسم بقعة بيضاويّة مكان العين اليمنى.',p(patch,honey,4)],
 ['Draw two round eyes. Keep a tiny white dot in each.','ارسم عينين مستديرتين واترك نقطة بيضاء في كلّ عين.',e(188,219,23,26,ink,1.5,'solid')+c(181,209,8,'white',1)+shine(196,225,4)+e(332,219,23,26,ink,1.5,'solid')+c(325,209,8,'white',1)+shine(340,225,4)],
 ['Below the eyes, draw a small, wide nose.','تحت العينين، ارسم أنفًا صغيرًا عريضًا.',e(260,275,36,24,ink,4,'solid')+e(249,266,14,6,'#867087',0)],
 ['From the nose, draw two little smiles that meet.','من الأنف، ارسم قوسين متّصلين كابتسامتين.',l('M260 299V320M260 320Q223 360 189 317M260 320Q297 360 331 317',7)],
 ['Hang a round tongue below the smile.','أضف لسانًا مستديرًا تحت الابتسامة.',p(tongue+'Q278 338 260 320Q242 338 225 336Z',rose,5.5)]
], pair(fill('M50 230Q103 242 147 114Q127 226 96 235Q72 247 50 230Z','#a74b31')+
 fill('M63 133Q103 78 146 92Q109 94 63 133Z','#ffd278')+e(148,282,26,13,'#ff9f87',0)+fill('M147 179Q153 151 182 157Q160 159 147 179Z',ink))+
 fill('M229 339Q245 340 260 325Q275 340 291 339L292 351Q260 340 228 351Z','#e64063')+
 l('M260 346V365',3)+e(241,371,4,10,'#ffc9ae',0),
 [1,'Two little curves make a smile. What happens if you turn them over?','قوسان صغيران يصنعان ابتسامة. ماذا يحدث إذا قلبتهما؟','Give the puppy a spot on the other eye and a funny hat.','أضف بقعة حول العين الأخرى وقبّعة مضحكة للجرو.']);
}
// 2. A corgi sits with its back paws peeking out from behind the front legs.
{
const ear='M195 100C162 61 99 8 87 31C76 52 87 130 122 175';
const head='M122 175Q112 201 100 218L121 215L112 233C169 309 353 305 408 233L399 215L420 218Q408 201 398 175';
const cheek='M242 102Q243 179 199 193C160 207 165 256 211 268Q260 280 309 268C355 256 360 207 321 193Q278 179 278 102';
const thigh='M163 287C154 324 94 341 113 394Q121 411 159 406';
const foot='Q185 399 173 404C157 434 226 442 240 426Q248 409 243 376';
const leg='M185 296Q164 315 184 351';
const back='M181 380Q110 363 111 407C111 430 161 424 170 419';
const body=fill('M163 286C151 324 94 341 113 394Q121 411 159 406Q260 429 361 406Q399 411 407 394C426 341 369 324 357 286Q260 323 163 286Z',ginger);
const bib=fill('M185 294Q174 331 260 402Q346 332 335 294Q260 331 185 294Z',white);
const folds='M173 128Q143 88 116 75Q114 113 138 154Q152 136 173 128Z';
lesson('corgi',2,['Sitting corgi','كلب كورغي جالس'],[
 ['Draw a short arch high on the page. Leave space for tall ears.','ارسم قوسًا قصيرًا في أعلى الصفحة واترك مكانًا لأذنين طويلتين.',fill(head+'L355 76L325 100Q260 82 195 100L165 76Z',honey)+l('M195 100Q260 82 325 100',6)],
 ['From the left end, go up to a soft point. Curve down the outside.','من الطرف الأيسر، اصعد إلى قمّة مستديرة ثم انزل بقوس من الخارج.',under(ear,'L193 104L195 100',honey,6)],
 ['Draw the other ear. Put a smaller triangle in each ear.','ارسم الأذن الثانية. ضع مثلّثًا أصغر في كلّ أذن.',flip(under(ear,'L193 104L195 100',honey,6))+pair(p(folds,'#ff9680',4))],
 ['Join the ears with a wide U. Give each cheek a little tuft.','صِل بين الأذنين بقوس واسع من أسفل. أضف خصلة على كلّ خدّ.',
 l(head,6)],
 ['Draw a stripe down the middle. Widen it around the mouth.','ارسم شريطًا في الوسط ووسّعه عند الفم.',under(cheek,'Q260 97 242 102',white,3.6)],
 ['Draw two eyes and a little nose shaped like a rounded triangle.','ارسم العينين وأنفًا صغيرًا مثل مثلّث مستدير الزوايا.',eye(186,170,15)+eye(334,170,15)+p('M239 204C232 184 288 184 281 204Q260 237 239 204Z',ink,2,'solid')],
 ['Curve a smile below the nose. Give it a little tongue.','ارسم ابتسامة بقوس تحت الأنف. أضف لسانًا صغيرًا.',l('M260 218V229M216 224Q233 246 260 229Q287 246 304 224',5)+p('M235 236Q260 293 285 236Q272 236 260 229Q248 236 235 236Z',rose,4)],
 ['Add a curved collar and a round tag below the chin.','تحت الذقن، ارسم طوقًا منحنيًا تتدلّى منه قلادة مستديرة.',e(260,416,188,18,'#e9d5bc',0)+body+bib+p('M163 269Q260 308 357 269V287Q260 332 163 287Z',sky,5)+c(260,309,18,'#ffbf39',4)],
 ['Bend both sides out to make the back legs.','من طرفي الطوق، ارسم قوسين للخارج للساقين الخلفيّتين.',pair(l(thigh,5.5))],
 ['Draw two short front legs. Round the paws at the bottom.','ارسم ساقين أماميّتين قصيرتين. اجعل الكفّين مستديرتين من أسفل.',
 pair(fill('M181 392Q211 400 244 392L242 421Q235 434 199 430Q160 428 181 392Z',white))+pair(l(leg+foot,5.5))],
 ['Peek two paws out at the sides. Add short toe marks.','أظهر كفّين صغيرتين على الجانبين. ارسم خطوطًا قصيرة للأصابع.',l('M245 417Q260 422 275 417',5)+pair(p(back+'Q168 413 178 400L181 380Z',white,4.5)+l('M133 421L134 411M195 431L196 419M216 431L216 421',3.6))]
],pair(fill('M111 213Q141 231 159 216Q133 235 190 273Q146 260 117 232L132 209Z',ginger)+e(205,138,14,7,white,0)+e(152,208,19,10,'#ff9473',0)+fill('M114 393Q123 362 167 371Q161 343 170 320Q134 351 114 393',rust))+
 e(253,199,8,4,'#948298',0)+shine(255,304,6),
 [4,'Look at the paws. Which pair reaches farther down the page?','انظر إلى الكفوف. أيّ زوج يصل إلى أسفل أكثر؟','Draw the corgi in a striped scarf on a snowy day.','ارسم الكورغي بوشاح مخطّط في يوم مثلج.']);
}
// 3. A running beagle. The oval, ball of the head and small muzzle plan the leap.
{
const cream='#fff8dc',cinnamon='#dc7131',black='#473346',dark='#3c2a3d';
const back='M119 225C145 182 193 206 263 159';
const rear='M119 225Q110 239 111 270L46 330C23 337 33 370 51 361Q59 359 64 342L145 298Q176 283 176 258';
const belly='M169 277C210 271 223 306 266 285';
const farHind='M181 276L160 318L196 370Q194 395 229 382Q239 364 216 354L200 317L227 291';
const farLeg='M344 255L379 269Q403 268 403 288Q399 304 371 295L280 278';
const fore='M301 212Q346 224 403 193C433 164 456 213 423 215L350 252Q323 266 303 262Q290 290 258 286';
const tail='M125 216C100 204 70 175 68 120Q31 207 111 255';
const head='M251 168L248 153M271 83C311 62 350 78 364 118L401 117Q414 119 410 141Q408 174 367 181Q351 202 310 202';
const ear='M291 116C286 69 260 78 231 94C189 115 159 93 165 123C169 163 247 186 265 131';
const collar='M246 164Q273 198 313 193L311 214Q267 219 235 178Z';
const patch='M123 220Q159 234 177 212Q218 235 254 197L282 212Q264 267 222 252Q150 222 111 263';
const ball=c(454,96,37,'#bcdb48',5)+l('M431 68Q464 79 445 131M475 67Q461 94 487 113',3);
lesson('beagle',3,['Beagle on the run','كلب بيغل يركض'],[
 ['Tilt a light oval up to the right. Leave room for the head.','ارسم شكلًا بيضاويًّا خفيفًا يميل لأعلى اليمين واترك مكانًا للرأس.',group('rotate(-13 208 233)',ge(208,233,102,58))+guide('M58 346L351 121')],
 ['Put a circle above the right end. Add a small oval for the snout.','ارسم دائرة فوق الطرف الأيمن وشكلًا بيضاويًّا صغيرًا للخطم.',ge(304,136,66,66)+ge(369,148,42,31)],
 ['Start on the left. Sweep the back up to the head.','ابدأ من اليسار. ارسم الظهر بقوس يصعد إلى الرأس.',
 e(205,418,157,11,'#e8cfaf',0)+fill(back+'L310 201L316 235L274 279Q244 302 209 285L123 271Z',cream)+l(back,5.2)],
 ['Round the hip. Stretch one back leg to the left and curl the paw.','قوّس الورك. مدّ ساقًا خلفيّة إلى اليسار ودوّر طرفها.',under(rear,'L182 243L119 225',cinnamon,5.2)+fill('M57 324L84 330L61 341Q48 370 38 350Q32 337 57 324Z',cream)],
 ['From the hip, curve the tummy up a little and then down.','من الورك، ارسم البطن بقوس يرتفع قليلًا ثم ينخفض.',l(belly,5)],
 ['Bend the other back leg under the belly. Point the paw forward.','اثنِ الساق الخلفيّة الأخرى تحت البطن. وجّه الكفّ للأمام.',under(farHind,'Q207 280 181 276',rust)+fill('M188 355L210 345L214 355Q233 365 226 380L201 379V368Z',butter)],
 ['Stretch the far front leg out to the right. Give it a round paw.','مدّ الساق الأماميّة البعيدة إلى اليمين ودوّر الكفّ.',under(farLeg,'L303 237L344 255','#e4b480')],
 ['Reach higher with the nearer leg. Bend it at the shoulder.','ارسم الساق الأقرب وهي تمتدّ لأعلى. اثنِها عند الكتف.',under(fore,'L287 226',cream,5.2)],
 ['Sweep the tail up in two curves. Make the tip narrow.','ارسم الذيل بقوسين صاعدين يلتقيان عند طرف رفيع.',under(tail,'Q114 233 125 216',dark,5)+fill('M68 126Q68 148 79 174L63 177Q58 154 68 126',cream)],
 ['Round the head. Follow the small oval out and back to the chin.','دوّر الرأس. تتبّع الشكل الصغير من الخارج وعُد إلى الذقن.',
 fill('M251 168Q229 112 274 80C311 62 350 78 364 118L401 117Q414 119 410 141Q408 174 367 181Q351 202 310 202L277 204Z',cinnamon)+l(head,5.3)+fill('M319 77Q339 91 334 115C337 152 316 151 320 198Q350 196 366 178Q407 175 409 130L400 120H362Q355 89 319 77',cream)],
 ['Loop the long ear back over the neck as if the wind lifts it.','ارسم الأذن الطويلة بقوس فوق الرقبة كأنّ الريح ترفعها.',under(ear,'L271 119','#974029',5)],
 ['Add one bright eye, a dark nose and a smile.','أضف عينًا لامعة وأنفًا داكنًا وابتسامة.',eye(316,124,12)+p('M390 116Q412 107 416 120Q413 137 401 139Q390 137 390 116Z',ink,3,'solid')+l('M348 157Q359 172 385 168',4.2)],
 ['Erase the guides. Draw a collar and a wavy patch on the back.','امسح خطوط المساعدة. ارسم طوقًا وبقعة متموّجة على الظهر.',p(collar,rose,4)+under(patch,'Q113 233 123 220',black,3.1)],
 ['Draw a ball just past the nose. Add two curved seams.','ارسم كرة أمام الأنف بقليل. أضف خطّين مقوّسين عليها.',ball]]
,fill('M119 225C145 182 193 206 240 173L252 198Q218 236 177 216Q157 237 118 226','#675066')+
 fill('M175 124Q216 159 270 100Q245 162 205 150Q186 145 175 124','#c35b2c')+
 fill('M303 101Q306 90 324 97Q308 94 303 101Z',dark)+fill('M73 327Q114 295 139 274Q116 303 84 329Z','#fca345')+
 e(400,121,5,3,'#b8a6a5',0)+e(315,147,12,6,'#ff965f',0)+c(286,213,9,'#ffc853',3)+
 fill('M421 99Q446 139 489 96Q482 130 456 130Q429 129 421 99','#7cbb50')+shine(444,78,6)+
 l('M38 235L70 224M35 255L85 239M72 262L95 254',3.2),
 [7,'The nose, back and outstretched leg all point to the ball. Where will the dog land?','الأنف والظهر والساق الممدودة تتّجه كلّها نحو الكرة. أين سيهبط الكلب؟','Draw a beagle leaping over a puddle. Where will the drops fly?','ارسم كلبًا يقفز فوق بركة صغيرة. أين سيتطاير الماء؟']);
}
// 4. Golden retriever. Short fur on the forehead fans into long feathering on the neck.
{
const hair='#f2aa49',caramel='#c06628',deep='#954321',chestnut='#673229',light='#ffdf99',glow='#fff0bb',lip='#492836';
const chest='M111 301Q97 322 91 350L101 337Q73 367 65 400C168 458 352 458 455 400Q447 367 419 337L429 350Q423 322 409 301';
const cranium='M129 142C133 74 173 24 252 31Q355 21 391 142';
const cheeks='M132 120Q110 175 120 210L113 203Q118 256 154 284L146 282Q175 314 209 326';
const ear='M160 65C124 60 99 97 87 139C74 183 29 239 47 289Q55 313 83 311Q119 308 126 276L122 287Q142 270 135 215Q110 157 151 97';
const mouth='M174 259Q179 307 219 341Q259 375 301 341Q341 307 346 259';
const tongue='M220 295C211 316 216 351 227 365C243 388 280 386 295 363Q312 339 300 295Q277 280 260 289Q244 281 220 295Z';
const snout='M214 191C191 206 177 231 179 258C175 290 208 298 233 283Q253 277 260 264Q267 277 287 283C312 298 345 290 341 258C343 231 329 206 306 191';
const nose='M215 228C205 197 230 193 260 194C290 193 315 197 305 228Q297 249 270 254Q260 257 250 254Q223 249 215 228Z';
const lid='M166 153Q187 124 213 150L218 161Q191 171 166 153Z';
const col=(d,color,w)=>l(d,w).replace('fill="none"','fill="none" stroke="'+color+'"');
const tuft=(x,y,m,n,a,width,f)=>fill('M'+x+' '+y+'q'+a+' '+n*.45+' '+m+' '+n+'q'+(-m+a+width)+' '+(-n*.6)+' '+(-m)+' '+(-n)+'Z',f);
const fur=pair(
 fill('M170 61Q225 29 254 41Q186 66 184 106L179 96L154 125Q158 86 170 61Z',light)+
 fill('M142 120Q169 57 235 46L192 77L204 74Q159 95 133 161Z','#ffc460')+
 fill('M136 154Q139 211 194 222Q169 274 191 293Q144 267 132 236L143 244Q125 211 136 154',light)+
 fill('M155 135Q180 92 214 127Q190 115 155 135Z',glow)+
 fill('M204 124Q228 132 235 165Q222 142 204 124Z','#c7792d')+
 fill('M159 157Q183 189 223 167Q196 203 159 157Z','#cf7432')+
 fill('M175 182Q196 194 216 182Q200 206 175 182Z','#ffd478'));
const portraitLight=pair(
 fill('M127 252Q143 304 194 334L167 324L195 351Q131 331 127 252Z',caramel)+
 fill('M110 304Q125 301 132 280Q129 346 184 368L151 349Q180 400 231 429Q168 403 118 363L122 376Q102 359 110 304',hair)+
 fill('M91 360Q106 405 167 427Q113 420 68 399Z','#d78933')+
 fill('M146 309Q181 344 202 336Q212 392 245 423Q188 395 146 309Z',glow));
const earLight=pair(
 fill('M57 270C58 201 103 178 103 136Q118 92 151 77Q105 121 100 184C99 224 75 233 57 270Z',hair)+
 fill('M73 306Q127 290 111 210Q117 143 145 117Q116 167 132 231Q136 299 73 306Z',deep)+
 fill('M79 298Q97 274 96 253Q106 268 79 298Z',chestnut)+
 fill('M86 200Q105 149 116 114Q105 176 86 200Z','#ffd67c'));
const shadow=pair(shade('M134 137Q111 202 128 250Q133 291 100 299C127 277 107 203 115 184Z',deep)+shade('M161 164Q190 183 209 168Q185 197 161 164Z','#bf692a'));
lesson('retriever',4,['Golden retriever portrait','وجه الكلب الذهبي'],[
 ['Sketch a large circle lightly. Leave space for a chest below.','ارسم دائرة كبيرة بخطّ خفيف. اترك مكانًا للصدر أسفلها.',ge(260,170,140,140)],
 ['Mark the middle. Draw an eye line just above the centre.','حدّد الوسط بخطّ رأسي. ارسم خطّ العينين فوق المنتصف بقليل.',guide('M260 18V389M106 152H414')],
 ['Add a wide oval for the muzzle. Mark the nose near its top.','ارسم شكلًا بيضاويًّا عريضًا للخطم وحدّد مكان الأنف قرب أعلاه.',ge(260,240,81,60)+ge(260,224,47,31)],
 ['Arch the top of the head. Flick the cheeks out in short tufts.','قوّس أعلى الرأس. ارسم خصلًا قصيرة بارزة على الخدّين.',
   fill(chest+'L260 104Z',light)+portraitLight+
   fill(cranium+'L389 149Q416 274 311 326H209Q107 273 131 148Z',hair)+fur+l(cranium,4.3)+pair(l(cheeks,3.8))],
 ['Start high on the left. Hang a long ear almost down to the chin.','ابدأ من أعلى اليسار. مدّ أذنًا طويلة تكاد تصل إلى الذقن.',p(ear+'L160 65Z',caramel,4.2)],
 ['Match the other ear. Keep the lower ends soft and round.','كرّر الأذن على اليمين. اجعل طرفَي الأذنين مستديرين.',flip(p(ear+'L160 65Z',caramel,4.2))+earLight],
 ['Draw almond eyes. Leave about an eye and a half between them.','ارسم عينين لوزيّتين واترك بينهما مسافة بعرض عين ونصف.',pair(p(lid,'#58332c',3.8)+l('M161 142Q187 113 218 143',2.6))],
 ['Shade both pupils. Leave a bright dot high on the left of each.','ظلّل البؤبؤين. اترك نقطة لامعة أعلى يسار كلّ بؤبؤ.',
  pair(c(192,151,13,'#ab5724',1.9)+c(192,150,9,ink,1.4,'solid'))+c(188,145,3.8,'white',1.3)+c(324,145,3.8,'white',1.3)],
 ['Curve the open mouth below the oval. Give it a rounded chin.','ارسم الفم المفتوح أسفل الشكل البيضاوي ثم دوّر الذقن.',
  under(mouth,'Q260 210 174 259',lip,4)+pair(p('M194 286Q200 299 210 294L212 284Z',white,2.3))],
 ['Let the tongue hang over the chin. Mark a shallow fold.','مدّ اللسان فوق الذقن. ارسم ثنية خفيفة في الوسط.',p(tongue,'#eb7070',3.5)+l('M260 296Q256 318 259 337',2)],
 ['Follow the muzzle oval on each side. Bring both curves up in the middle.','تتبّع جانبي الخطم. ارفع القوسين ليلتقيا في الوسط.',p(snout+'Q260 154 214 191Z',light,3.2)],
 ['Round the nose like a triangle. Join its tip to the mouth.','ارسم الأنف مثل مثلّث مستدير الزوايا. صِل طرفه بالفم.',p(nose,'#453340',3.5)+l('M260 254V265',4)],
 ['Add a dark curl inside each nostril. Leave the top of the nose light.','ارسم قوسًا داكنًا داخل كلّ فتحة أنف. اترك أعلى الأنف فاتحًا.',pair(p('M222 223Q223 208 240 216Q254 226 245 233Q245 222 233 226Q222 231 222 223Z','#241d2c',1.7,'solid'))],
 ['Flare the shoulders out below the ears. Curve the base down.','وسّع الكتفين أسفل الأذنين. قوّس الحافّة السفليّة إلى أسفل.',l(chest,4.2)],
 ['Erase the guides. Shade inside the ears and beneath the eyes.','امسح خطوط المساعدة. ظلّل داخل الأذنين وتحت العينين.',shadow],
 ['Follow the fur with short lines above the eyes and long ones on the ears.','تتبّع الفرو بخطوط قصيرة فوق العينين وأطول على الأذنين.',pair(l('M166 115Q174 109 185 109M179 113L190 111M213 115L223 123M103 145Q100 176 81 210M103 174Q99 196 89 208M75 236L67 259',1.9))],
 ['Sweep longer tufts down the chest. Add a few whisker dots.','ارسم خصلًا أطول تنساب على الصدر. أضف بضع نقاط للشوارب.',pair(l('M119 319Q128 354 160 378M136 351L158 371M166 348Q172 366 190 382M187 361L207 387',2.4)+c(201,249,1.8,chestnut,.8,'solid')+c(213,256,1.8,chestnut,.8,'solid')+c(199,264,1.6,chestnut,.8,'solid'))]
],pair(
 fill('M167 153Q182 124 214 147Q188 136 167 153Z',ink)+
 fill('M240 77Q247 99 243 151Q251 133 250 122Q250 160 244 171Q251 169 260 168L260 68Q257 88 254 87Q249 73 240 77','#ffbc60')+
 fill('M189 232Q202 182 246 187Q210 196 189 232Z',glow)+
 fill('M188 277Q201 288 224 277L218 282Q240 272 253 268Q201 303 188 277Z','#d08c45')+
 fill('M225 300Q234 286 259 291L259 303Q236 293 225 300','#bf4954')+
 fill('M224 319Q222 352 242 367Q222 357 224 319Z','#ff9990')+
 repeat(7,i=>tuft(137+i*7,320+i*5,19+i*2,38-i,-3,5,i%2?'#e79839':'#ffedbd'))+
 repeat(6,i=>tuft(109-i*5,151+i*11,-12-i,36+i,0,4,i%2?'#fdad42':'#d77d2b'))+
 repeat(5,i=>tuft(148+i*6,209+i*5,18-i,27,-1,4,i%2?'#ffedbd':'#ffc861'))+
 repeat(5,i=>tuft(164+i*8,89-i*4,14+i*3,-24,5,5,'#ffe698')))+
 fill('M226 207Q252 186 293 206Q255 196 226 207','#918091')+
 col('M224 209Q232 201 249 199','#baa5a0',3)+
 shine(188,145,4.4)+shine(324,145,4.4)+shine(197,151,1.7)+shine(333,151,1.7)+e(259,362,15,4,'#ff978b',0),
 [5,'Keep the brightest dots on the same side of both eyes. Which way is the light coming from?','اجعل اللمعة في الجهة نفسها في العينين. من أيّ جهة يأتي الضوء؟','Try a portrait of the same dog with wet fur after a swim.','ارسم وجه الكلب نفسه بفرو مبلّل بعد السباحة.']);
}
// 5. A beach game. The distant dog stands higher in the picture, on the wet sand.
{
// White masks lift only the lines behind each dog. Their visible contours are drawn separately.
const cover=(d,col)=>p(d,col,1,'mask').replace('stroke-width="1"','style="stroke:none"');
const water='#21b5cb',surf='#7ae0dc',sand='#ffd48c',paw='#c77a41',dark='#525071',pale='#fff7d6';
const frame='M16 17H504V447H16Z';
const horizon='M16 153H504';
const cape='M298 153Q331 93 375 110Q439 56 504 88V153Z';
const shore='M17 329C96 288 172 337 235 292C310 245 398 263 503 211';
const near='M17 345C99 304 180 353 242 306C324 256 407 275 503 221';
const smallHead='M404 225Q376 193 354 226L334 225Q328 248 356 249Q366 260 391 254Z';
const smallBody='M392 218Q414 220 430 207Q460 190 463 219L469 254Q480 269 451 265L442 241Q419 253 389 249';
const smallLegs='M397 247L371 267Q353 267 360 278H383L416 249M424 247L407 264Q395 275 418 273L444 245';
const smallTail='M450 202Q470 193 477 171Q488 202 460 212';
const bigHead='M173 230C159 179 219 143 249 182L273 171Q286 163 289 181Q299 210 272 217Q255 241 224 239';
const bigEar='M206 186C178 155 161 203 121 182C122 223 176 248 197 210Z';
const neck='M171 221Q193 245 226 235L225 253Q184 262 159 235Z';
const front='M215 252Q261 244 285 225Q304 209 310 231Q312 242 298 242Q265 278 222 281Q213 295 193 301';
const farFront='M240 277L279 300C292 313 261 324 255 309L211 291';
const back='M100 288Q115 262 161 231';
const leg='M100 288Q88 311 98 333L72 376C50 397 91 407 96 384L132 350Q161 341 154 315';
const farLeg='M143 345L137 365L165 384C164 405 206 392 189 378L166 359L183 305';
const tummy='M154 320Q169 309 193 301';
const tail='M95 308Q53 308 39 240Q32 283 58 311Q76 332 96 329';
const disc=group('translate(-45 -42) rotate(-14 325 149)',p('M284 149V156C284 172 366 172 366 156V149Z','#b6374b',3)+e(325,149,41,10,'#fa5057',3.4)+e(325,149,27,5,'#ff9944',1.8));
const print=(x,y,s)=>group('translate('+x+' '+y+') rotate(42) scale('+s+')',
 p('M-11 1Q-1 -13 10 0Q19 9 8 9H-9Q-18 9 -11 1Z',paw,2.5)+[-12,0,12].map(i=>e(i,i===0?-13:-9,3.5,5,paw,2)).join(''));
lesson('beachdogs',5,['Fetch on the beach','كلبان على الشاطئ'],[
 ['Frame the beach. Place a level horizon one third of the way down.','ارسم إطار الشاطئ. ضع خطّ الأفق عند الثلث العلوي من الإطار.',
  p(frame,'#75d5ff',4)+fill('M18 92Q245 126 502 69V153H18Z','#a5e6fb')+fill('M18 153H502V445H18Z',water)+l(horizon,3.4)],
 ['Draw low hills on the right. Let the nearer one hide part of the other.','ارسم تلّين منخفضين يمينًا. اجعل القريب يخفي جزءًا من البعيد.',
  p(cape,'#7c9caa',3)+p('M375 153Q448 106 503 121V153Z','#459596',3)],
 ['Put a round sun high on the left. Loop a cloud near it.','ارسم شمسًا مستديرة أعلى اليسار وسحابة بقربها بأقواس متّصلة.',
  c(127,82,41,'#ffd556',3.3)+p('M33 110Q39 93 58 98C55 63 109 63 113 94Q141 86 152 110Z',white,2.7)],
 ['Bend the shore from low on the left up to the right.','ابدأ من أسفل اليسار. ارسم حافّة الشاطئ بقوس يصعد إلى اليمين.',
  fill('M18 198Q198 156 330 197L502 177V311L18 368Z',surf)+under(shore,'V446H17',white,3.5)],
 ['Follow that curve with a second line for the foam.','تتبّع الانحناءة بخطّ ثانٍ لتُظهر زَبَد الماء.',under(near,'V446H17',sand,3)],
 ['Add short ripples. Keep them closer together near the horizon.','أضف تموّجات قصيرة وقلّل المسافة بينها قرب الأفق.',l('M55 164H94M99 169H151M78 178H133M66 191H164M215 161H251M397 167H439M65 253H105',2.3)],
 ['Plan the far dog on the right. Draw a small oval and a head circle.','حدّد مكان الكلب البعيد يمينًا. ارسم شكلًا بيضاويًّا صغيرًا ودائرة للرأس.',ge(422,226,43,23)+ge(376,230,27,27)],
 ['Arch its back. Draw one back leg and curve a tail up.','قوّس ظهره. ارسم ساقًا خلفيّة وذيلًا يتّجه لأعلى.',
  e(415,274,64,7,'#eb9b5e',0)+under(smallTail,'L446 212',dark,3.6)+cover(smallBody+'L383 225Z',dark)+l(smallBody,3.6)],
 ['Stretch two front legs to the left. Flatten the paws on the sand.','مدّ الساقين الأماميّتين إلى اليسار. اجعل الكفّين مسطّحتين على الرمل.',
  cover(smallLegs.replace('249M424','249Z M424')+'Z',dark)+l(smallLegs,3.6)],
 ['Follow the head circle. Point the nose left and add a floppy ear.','تتبّع دائرة الرأس. وجّه الأنف يسارًا وأضف أذنًا متدلّية.',p(smallHead,white,3.4)+p('M383 219Q408 206 416 242Q389 250 383 219Z',dark,3.2)+eye(366,228,4.2)+c(337,227,5,ink,1,'solid')],
 ['Tilt a thin oval above the horizon, left of the dog. Add a rim.','ارسم شكلًا بيضاويًّا رفيعًا مائلًا فوق الأفق يسار الكلب. أضف حافّة.',disc],
 ['Plan a larger dog below the disc. Tilt a long oval up to the right.','حدّد مكان كلب أكبر أسفل القرص. أمِل شكلًا بيضاويًّا طويلًا لأعلى اليمين.',
  group('rotate(-40 162 284)',ge(162,284,83,42))+guide('M70 392L274 170')],
 ['Add a big head circle. Aim a smaller muzzle oval at the disc.','أضف دائرة كبيرة للرأس. وجّه شكل الخطم البيضاويّ نحو القرص.',
  ge(213,206,43,43)+group('rotate(-23 263 193)',ge(263,193,30,18))],
 ['Follow the back down to the hip. Push one leg towards the sand.','اتبع الظهر نزولًا إلى الورك. مدّ ساقًا نحو الرمل.',
  e(142,400,104,13,'#e7a261',0)+cover(back+'L225 246L212 293L137 332L99 317Z',honey)+l('M161 231Q115 262 100 288',4.4)+cover(leg+'L124 281Z',honey)+l(leg,4.4)],
 ['Curve the belly up. Bend the far back leg under it.','قوّس البطن لأعلى. اثنِ الساق الخلفيّة البعيدة تحته.',
  cover('M145 344L158 312L183 298L206 289L198 301L181 309L145 344Z',honey)+l(tummy,4)+cover(farLeg+'L154 320Q156 337 143 345Z','#c66330')+l(farLeg,4)+l('M143 345Q159 331 154 315',4.4)],
 ['Swing the tail out to the left. Taper it to a tip.','مدّ الذيل نحو اليسار وضيّقه ليصبح طرفه مدبّبًا.',cover(tail+'Z',ginger)+l(tail,4.3)],
 ['Reach one front paw towards the disc. Widen the leg at the chest.','مدّ كفًّا أماميّة نحو القرص. وسّع الساق عند الصدر.',cover(front+'L194 256Z',honey)+l(front,4.3)],
 ['Draw the other front paw lower down, behind the first.','ارسم الكفّ الأماميّة الأخرى خلف الأولى وأسفلها بقليل.',cover(farFront+'L238 277Z','#c66330')+l(farFront,4.2)],
 ['Trace the round head and raised snout. Add a dark nose.','تتبّع الرأس المستدير والخطم المرفوع. أضف أنفًا داكنًا.',
  under(bigHead,'L180 225',honey,4.2)+p('M270 173Q293 153 292 179L283 188Q270 188 270 173Z',ink,2,'solid')],
 ['Sweep the ear back. Add a collar under the jaw.','ارسم الأذن مندفعة للخلف. أضف طوقًا تحت الفكّ.',p(bigEar,ginger,4)+p(neck,'#08a5a6',3.6)],
 ['Erase the guides. Add an eye and a smile on the big dog.','امسح خطوط المساعدة. ارسم عينًا وابتسامة للكلب الكبير.',eye(236,200,7.5)+l('M248 214Q259 224 271 216',3.3)],
 ['Draw a paw print in the sand. Repeat it smaller towards the sea.','ارسم أثر كفّ في الرمل. كرّر الأثر بحجم أصغر باتّجاه البحر.',print(293,409,1.11)+print(339,371,.9)+print(363,327,.7)],
 ['Add two distant birds. Make each one from two quick curves.','أضف طائرين بعيدين. ارسم كلّ طائر بقوسين سريعين.',l('M244 62Q264 58 272 74Q283 60 300 64M339 80Q350 78 358 87Q364 80 377 83',3)]
],fill('M180 289Q199 275 217 274Q205 293 182 302L158 314Q174 288 185 267Z',butter)+
 fill('M144 192Q165 220 191 197Q167 238 144 192Z',rust)+fill('M217 225Q219 212 236 214Q252 231 268 218Q256 234 230 236Z',pale)+
 fill('M349 242Q366 245 378 234Q386 239 373 249Z',butter)+
 fill('M173 237L219 247Q192 251 173 237Z',sky)+shine(234,197,2.8)+shine(282,171,2.7)+
 fill('M81 366L96 377Q82 402 67 392Q60 383 74 377Z',pale)+
 fill('M168 110Q194 92 225 106Q207 100 168 110M198 120Q212 110 227 114Q213 114 198 120',white)+
 [ [55,167,23],[122,182,32],[66,219,23],[379,195,27],[365,177,15],[313,194,15],[447,182,16] ].map(([x,y,w])=>e(x,y,w,1.8,white,0)).join('')+
 [[230,418],[227,362],[317,301],[118,434],[394,405],[472,366],[445,305],[40,425],[254,364],[449,344],[329,342],[312,431],[52,356],[220,350],[255,386],[253,332],[168,426],[78,420],[390,371]].map(([x,y])=>e(x,y,4,2,'#ed9f51',0)).join('')+
 fill('M407 446Q416 419 387 389Q424 404 428 431Q425 372 455 341Q453 404 444 423Q476 392 502 400L502 445Z','#2e876d')+
 fill('M439 446Q458 412 490 408Q468 429 466 446M433 446Q433 413 448 384Q440 419 443 446','#9cc55b')+l(frame,4),
 [6,'Compare the heads. Which dog is smaller and closer to the horizon?','قارن بين الرأسين. أيّ كلب أصغر وأقرب إلى خطّ الأفق؟','Invent a beach game for two dogs. Show which dog is closer to you.','ابتكر لعبة لكلبين على الشاطئ. أظهر أيّهما أقرب إليك.']);
}
})();
