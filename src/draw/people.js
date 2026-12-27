// People • five studies in shape, overlap, motion, light and distance.
(()=>{
const {lesson,p,e,c,l,fill:paint,shade,guide,solid,group,repeat:rep}=DoodleArt;
const dot=(x,y,a,col)=>c(x,y,a,col,0,'solid'),spot=(x,y,a,col)=>c(x,y,a,col,0);
const cocoa='#533442',ink='#352942',milk='#fff5dd',pink='#f68c80',yellow='#ffbb43',mint='#50c7b5',night='#314372',sea='#3789cd';
const pair=(s,x=260)=>s+'<g transform="translate('+2*x+' 0) scale(-1 1)">'+s+'</g>';
// 1 • A single oval, with each new feature drawn relative to it.
{
const skin='#ffc283',hair='#724033';
const face='M260 87C346 87 407 143 407 246C407 344 347 392 260 392C173 392 113 344 113 246C113 143 174 87 260 87Z';
const cap='M113 224Q50 91 200 68Q189 40 160 42Q208 20 243 60C358 16 474 119 407 224Q360 195 338 134Q270 196 171 164Q156 204 113 224Z';
const smile='M194 306Q260 327 326 306Q312 361 260 361Q208 361 194 306Z';
const boyEyes=[195,325].map(x=>dot(x,248,15,ink)+spot(x-4,241,5,'#fff')).join('');
const boyBlush=pair(e(164,289,22,11,pink,0));
const boyDetails=paint('M119 229Q152 215 175 169Q258 193 327 148Q270 208 180 181Q154 233 119 236Z','#ef9968')+
 paint('M122 296Q158 380 264 378Q357 378 397 304Q375 388 260 388Q149 388 122 296Z','#ec9662')+
 paint('M103 193Q70 98 199 73Q139 97 103 193Z','#ab5d3e')+paint('M247 69Q352 34 394 116Q339 60 247 69Z','#ab5d3e')+
 paint('M222 344Q259 318 298 344Q260 372 222 344Z','#fe8c91')+
 pair(paint('M84 264Q92 237 109 265L113 292Q85 295 84 264Z','#f28d65'));
lesson('boy',1,['Smiling boy','ولد مبتسم'],[
 ['Draw a big oval. Leave a little room above it.','ارسم شكلًا بيضاويًا كبيرًا واترك مسافة صغيرة فوقه.',p(face,skin,7)],
 ['Put a small half circle on each side for an ear.','ارسم نصف دائرة صغيرة على كل جانب للأذنين.',pair(p('M114 228C57 197 49 307 120 306Q110 273 114 228Z',skin,7))],
 ['Draw three curves across the forehead for the hair.','ارسم ثلاثة أقواس على الجبهة للشعر.',l('M113 224Q156 204 171 164Q270 196 338 134Q360 195 407 224',7)],
 ['Round the hair over the head. Add a curl on top.','قوّس الشعر فوق الرأس وأضف خصلة في الأعلى.',p(cap,hair,7)],
 ['Draw two dark dots for eyes.','ارسم نقطتين داكنتين للعينين.',boyEyes],
 ['Draw two little hills for eyebrows.','ارسم قوسين صغيرين للحاجبين.',pair(l('M169 211Q190 195 211 208',6))],
 ['Put a tiny U just below the eyes for the nose.','ارسم قوسًا صغيرًا مفتوحًا للأعلى تحت العينين للأنف.',l('M248 276Q260 288 272 276',6)+boyBlush],
 ['Make a wide smile. Add a deeper curve below it.','ارسم ابتسامة عريضة ثم قوسًا أعمق تحتها.',p(smile,cocoa,6)]
],boyDetails,[1,'His mouth curves up at both ends. Trace the smile in the air with your finger.','يرتفع طرفا الفم. ارسم الابتسامة بإصبعك في الهواء.','Draw the boy laughing with his eyes closed.','ارسم الولد يضحك وعيناه مغمضتان.']);
}
// 2 • Curly locks overlap the face. The round glasses sit on top.
{
const skin='#b8694b',light='#d8885a',hair='#503043',rim='#5bcfc0';

const face='M260 94C354 94 393 162 393 263C393 344 338 401 260 401C182 401 127 344 127 263C127 162 166 94 260 94Z';
const leftCurls='M260 119C252 160 218 181 190 166Q190 204 143 212C170 246 139 280 115 269C136 284 129 319 106 326C96 350 57 337 61 308Q15 296 44 249Q13 208 59 180Q47 132 97 117Q107 69 154 84C168 34 237 44 260 80Z';
const bow='M328 115Q296 67 323 45Q343 34 360 104Q399 64 420 76Q436 108 365 131Z';
const top='M92 176Q103 101 162 124Q175 70 228 104M49 231Q73 185 110 207M62 285Q93 268 110 296';
const eyes=[198,322].map(x=>e(x,262,14,18,ink,0,'solid')+spot(x-4,255,5,'white')).join('');
const specks=pair(spot(172,317,2.9,cocoa)+spot(185,327,2.9,cocoa)+spot(204,324,2.9,cocoa));
const rims=[198,322].map(x=>c(x,262,51,'none',11)+c(x,262,51,'none',5).replace('<circle ','<circle stroke="'+rim+'" ')).join('');
lesson('curls',2,['Curls and glasses','شعر مجعّد ونظّارة'],[
 ['Draw a tall oval. Leave space all around it for curls.','ارسم شكلًا بيضاويًا طويلًا واترك حوله مكانًا للشعر.',p(face,light,6)+paint('M134 253Q143 370 261 384Q348 384 382 313Q350 395 260 398Q135 397 134 253',skin)],
 ['Start at the top. Make bouncy curls down the left side.','ابدأ من الأعلى وارسم خصلًا مستديرة على الجانب الأيسر.',p(leftCurls,hair,5.5)],
 ['Copy the curls on the right. Let them cover the sides of the face.','كرّر الخصل على اليمين ودعها تغطّي جانبي الوجه.',group('translate(520 0) scale(-1 1)',p(leftCurls,hair,5.5))],
 ['Add a few short curves inside the hair on both sides.','أضف منحنيات قصيرة داخل الشعر على الجانبين.',pair(l(top,4))],
 ['Draw two big circles for the glasses. Leave a small gap.','ارسم دائرتين كبيرتين للنظّارة واترك فراغًا صغيرًا بينهما.',pair(c(198,262,51,'none',6))],
 ['Join the circles with a little arch. Add a line on each side.','صِل الدائرتين بقوس صغير وأضف خطًّا على كل جانب.',l('M249 257Q260 246 271 257M147 257L127 249M373 257L393 249',6)],
 ['Add an eye inside each circle. Draw the eyebrows just above.','ارسم عينًا داخل كل دائرة وحاجبًا فوقها.',eyes+pair(l('M170 203Q191 190 209 199',5))],
 ['Draw a little curve for the nose and a smile below it.','ارسم منحنى صغيرًا للأنف وابتسامة تحته.',l('M252 297Q260 304 268 297M222 329Q263 367 298 325',6)],
 ['Loop a ribbon over the curls on the right. Add a round knot.','ارسم حلقتين لشريطة فوق الشعر يمينًا. أضف عقدة مستديرة.',p(bow,pink,5)+c(351,121,14,yellow,5)]
],paint('M252 78Q260 79 268 78L260 125Z',hair)+rims+specks+
 paint('M149 141Q170 103 206 117Q172 112 149 141Z','#965157')+pair(paint('M45 239Q54 194 104 208Q71 211 45 239Z','#965157')+paint('M158 249Q163 222 195 220Q173 225 158 249Z','#fff2d9'))+
 paint('M325 56Q335 48 352 101Q334 74 325 56Z','#ffd0a1'),
 [4,'Every curl hides a bit of the face. Stop the edge of the face where the hair begins.','تخفي كل خصلة جزءًا من الوجه. أوقف خطّ الوجه حيث يبدأ الشعر.','Give her star-shaped glasses and a new hair clip.','ارسم لها نظّارة على شكل نجمتين ومشبك شعر جديدًا.']);
}
// 3 • A ball almost as big as the head, two bent knees and a diagonal line of action.
{
const skin='#d98a57',light='#efab6f',red='#e5464e',blue='#2c4568';
const shirt='M162 118L175 111L200 108Q223 102 249 121L238 156L222 151Q227 177 253 203Q219 228 181 222L179 163L151 177L137 144Z';
const legs=guide('M203 236L176 310L167 393L204 409M235 229L291 246L369 231L401 253');
const arms=guide('M172 132L87 177L38 147M210 123L277 142L311 101');
const boots=p('M151 379L182 384Q182 395 211 404Q224 411 215 422L148 418Q143 404 151 379Z',yellow,4.5)+p('M360 219L382 210Q392 230 404 245Q410 259 399 263L354 245Z',yellow,4.5);
const ball='M433 207L453 214L453 233L434 238L422 220Z';
const patches=solid(ball)+solid('M430 187L420 196L403 195Q414 185 430 187ZM459 193L458 205L472 214L475 207Q470 198 459 193ZM475 240L464 240L462 253Q469 249 475 240ZM432 265L424 252L409 253Q420 264 432 265ZM398 235L407 227L399 214Q395 223 398 235Z');
const hair='M143 95Q129 83 132 60L125 61L137 45L128 41Q152 29 166 32L159 22Q181 19 200 35Q215 37 217 57L210 58Q186 69 166 62Q174 79 158 92Z';
lesson('football',3,['Football kick','ركلة كرة القدم'],[
 ['Sketch a head high on the left. Lean a light body line to the right.','ارسم الرأس أعلى اليسار. ارسم للجسم خطًّا خفيفًا يميل يمينًا.',e(176,74,40,43,light,4.5)+guide('M175 103L220 235')],
 ['Sketch two bent legs lightly. Point one foot down and the other to the right.','حدّد بخفّة ساقين مثنيتين. وجّه قدمًا للأسفل والثانية لليمين.',legs],
 ['Stretch the arms out for balance. Use light lines and bend the elbows.','مدّ الذراعين للتوازن بخطوط خفيفة واثنِ المرفقين.',arms],
 ['Draw a ball to the right of the foot. Make it as wide as the head.','ارسم كرة يمين القدم. اجعل عرضها مثل عرض الرأس.',c(437,226,40,'#fffcf1',4.5)],
 ['Fit a shirt around the body line. Let both sleeves stick out.','ارسم قميصًا حول خطّ الجسم ومدّ الكمّين للخارج.',p(shirt,red,5)+p('M167 116Q183 118 199 108L203 110Q202 135 167 116Z',skin,4)],
 ['Draw the shorts. Tilt the right opening towards the ball.','ارسم السروال القصير. أمِل الفتحة اليمنى نحو الكرة.',p('M181 218Q218 217 250 201L281 215L259 271L229 254L222 292L161 275Z',blue,5)],
 ['Wrap the standing leg around its guide. Narrow it at the ankle.','ارسم الساق الثابتة حول خطّها وضيّقها عند الكاحل.',p('M169 277Q151 313 154 329L152 392L180 394L192 329L216 291Z',light,4.5)+p('M152 322L196 330L180 395L151 392Z',milk,4)],
 ['Follow the other guide to the ball. Add a long sock.','اتبع الخطّ الثاني نحو الكرة وأضف جوربًا طويلًا.',p('M279 220L301 226L371 217L376 242Q325 268 291 266L261 263Z',light,4.5)+p('M308 223L373 217L376 242Q337 261 315 262Z',milk,4)],
 ['Draw both boots. Make the toes point to the right.','ارسم الحذاءين واجعل مقدّمتيهما تتّجهان إلى اليمين.',boots],
 ['Follow the arm guides. Round each hand and add a little thumb.','تتبّع خطّي الذراعين ودوّر اليدين. أضف إبهامًا لكل يد.',p('M139 148L87 166L54 150Q47 132 41 139L43 146Q21 135 23 150Q28 161 48 166L83 190Q91 197 151 173Z',light,4)+p('M247 124L273 132L294 104Q291 90 299 93L301 99Q315 75 323 92Q326 103 311 115L284 153Q277 160 239 151Z',light,4)],
 ['Sweep the hair back. Put a small ear beside the cheek.','اسحب الشعر إلى الخلف وارسم أذنًا صغيرة بجانب الخدّ.',p(hair,cocoa,4)+p('M155 84C132 70 132 106 156 104',light,3.5)],
 ['Look towards the ball. Add eyes, a nose and a smile.','وجّه العينين نحو الكرة. أضف أنفًا وابتسامة.',dot(184,81,4.7,ink)+dot(208,78,4.5,ink)+l('M174 71L184 73M200 70L208 67M197 83L201 88L196 90M181 97Q192 104 202 95',3.1)],
 ['Erase the guides. Draw a five-sided patch on the ball and join it to five edge patches.','امسح خطوط المساعدة. ارسم شكلًا خماسيًا على الكرة وصِل زواياه بخمس بقع على الحافة.',patches+l('M433 207L421 193M453 214L463 201M453 233L468 245M434 238L420 257M422 220L402 226',2.8)]
],e(191,427,100,7,'#efdfc7',0)+
 paint('M183 163L192 205Q209 216 241 209Q204 220 184 216Z','#c82e48')+
 paint('M177 154L207 145L210 153L204 190L193 193L199 157L180 163Z','#fff9de')+
 paint('M141 145L147 141L161 169L153 173ZM236 117L243 121L233 151L226 149Z','#fff9de')+
 paint('M168 264L221 279L220 285L166 270ZM268 215L274 217L254 265L248 262Z',mint)+
 paint('M155 329L190 335L188 343L155 337ZM313 228L322 226L328 256L318 259Z',red)+
 paint('M149 411L216 415L214 420L149 416ZM358 238L403 256L399 261L356 243Z',night)+
 paint('M142 51Q160 32 180 40L174 32Q193 37 202 46Q171 39 142 51Z','#98563d')+
 l('M181 398L189 394M188 402L195 398M377 230L385 226M382 236L389 232',2.6)+
 paint('M399 230Q423 275 474 233Q464 268 430 263Q404 260 399 230Z','#8299c34d')+
 paint('M312 278Q363 280 395 269Q360 292 312 278ZM340 313Q385 308 413 278Q394 312 340 313ZM111 378L97 401L87 391Z',mint)+
 paint('M438 161L427 137L442 134ZM479 183L496 164L502 181ZM398 179L369 166L381 154Z',yellow),
 [7,'The standing knee bends a little. The other foot and the eyes both aim at the ball.','تنثني ركبة الساق الثابتة قليلًا. تتّجه القدم الأخرى والعينان إلى الكرة.','Design your own team shirt. Where will the ball land?','صمّم قميص فريقك. أين ستسقط الكرة؟']);
}
// 4 • Front view. Split the height in halves, then use the width of one eye
// to place the second eye. All the cast shadows fall to the right.
{
const hair='#482b35',amber='#814337',curl='#653636',skin='#f7bb93',deep='#c37157',rose='#ca5e58';
const head='M260 47C182 47 142 106 144 193C146 234 157 276 178 309Q191 329 232 354Q259 371 288 354Q329 329 342 309C363 276 374 234 376 193C378 106 338 47 260 47Z';
const axes=guide('M260 30V376M119 198H401M201 262H319M204 299H316M260 47C177 47 143 103 143 195C143 286 199 361 260 361C321 361 377 286 377 195C377 103 343 47 260 47Z');
const nape='M212 341Q217 372 198 388C167 411 120 390 78 433Q156 459 260 458Q364 459 442 433C400 390 353 411 322 388Q303 372 308 341Q283 363 260 363Q237 363 212 341Z';
const neck=p(nape,skin,3.3)+paint('M214 345Q260 386 306 345Q303 375 236 400L214 367Z','#d8795c')+paint('M309 370Q323 393 339 394Q321 404 273 420Z','#e79975');
const hairR='M223 78Q211 64 205 56Q233 21 271 32C307 13 376 3 407 133C425 193 401 282 429 328Q450 366 477 366Q448 394 411 362L429 390Q362 401 331 345Q322 323 339 289C364 248 355 187 350 162Q273 147 223 78Z';
const hairL='M223 78C217 36 159 33 119 103C84 164 127 253 97 309Q79 344 48 351Q78 369 100 355L79 384Q155 405 188 341L179 307Q142 245 163 161Q212 130 223 78Z';
const brow='M163 178Q178 148 209 156L235 169L229 175Q189 159 163 178Z';
const white='M173 196Q202 169 231 202Q202 217 173 196Z';
const top='M164 188Q172 196 184 188Q213 173 232 203Q207 177 175 199Z';
const irises=[204,316].map(x=>c(x,197,12.3,'#8f6033',1.8)+c(x,196,7.5,ink,0,'solid')+c(x-4,192,3.4,'#fff',.6)).join('');
const lip='M220 296Q235 290 248 287Q254 286 260 290Q266 286 272 287Q285 290 300 296Q281 317 260 315Q239 317 220 296Z';
const shadow='M223 84Q266 149 347 179C358 265 336 311 278 357Q316 340 341 307Q364 266 356 168Q293 149 223 84Z';
const neckShadow=shade('M215 347Q260 385 304 346Q293 369 231 389Z','#b95543');
const hairShine=paint('M238 67C274 16 359 19 391 113Q315 26 238 67Z',curl)+
 paint('M236 77Q305 88 344 135C328 121 286 119 236 77Z','#a85c3e')+
 paint('M232 73Q323 40 373 115Q324 57 232 73Z','#a55d41')+
 paint('M239 62Q309 8 356 66Q305 21 239 62Z','#a5593d')+
 paint('M209 72Q175 42 132 126Q186 68 209 72Z','#a85c3e')+
 paint('M212 80Q147 106 136 158Q174 101 212 80Z','#d87d4d')+
 paint('M116 220Q150 308 83 345Q126 305 116 220Z',amber)+
 paint('M388 191Q377 285 405 338Q356 291 388 191Z',amber)+
 paint('M175 314Q167 356 128 370Q161 354 175 314Z',amber);
const hairLines=l('M133 183Q138 113 208 77M122 237Q133 305 95 336M369 134Q341 72 254 73M386 183Q365 309 417 343',2.1);
const tint=(d,w=1.1)=>l(d,w).replace('<path ','<path stroke="'+deep+'" ');
const hatch=rep(8,i=>tint('M'+(325+i*3.5)+' '+(322-i*6)+'l-7 5'));
const cheeks=pair(paint('M165 233Q181 220 228 230Q199 250 194 275Q177 264 165 233Z','#f3a183')+paint('M187 216Q209 223 228 211Q203 230 187 216Z','#de8265'));
const bright=paint('M180 155Q217 108 245 125Q275 150 268 189Q243 146 180 155Z','#ffce9f')+
 paint('M174 228Q201 219 221 231Q190 233 184 244Z','#ffcfab')+
 paint('M235 329Q256 321 279 328Q263 341 235 329Z','#ffd1b1')+
 paint('M178 169Q191 157 224 172Q190 163 178 169Z','#9b583b')+
 paint('M250 197Q256 187 255 214L250 246Q244 237 250 197Z','#ffdbb1')+
 paint('M247 253Q257 245 266 251Q254 258 247 253Z','#ffddbe');
const irisDetail=[204,316].map(x=>paint('M'+(x-10)+' 199q8 11 20 1q-7 14 -20 -1Z','#e2a652')+spot(x-4,192,3,'#fffef8')+spot(x+5,200,1.4,'#ffeed4')).join('');
const shirt=p('M197 388Q258 461 323 388C357 410 401 388 442 433Q351 458 260 458Q169 458 78 433C119 388 163 410 197 388Z','#318f92',3.4)+
 paint('M117 427Q148 405 195 400Q177 417 163 441Z','#5bc2b1')+
 paint('M409 435Q357 420 346 404Q399 408 430 431Z','#2a6f81');
lesson('face',4,['Portrait in soft light','وجه في ضوء ناعم'],[
 ['Draw a light oval and centre line. Mark eyes halfway down, then nose and mouth.','ارسم بخفّة شكلًا بيضاويًا وخطًّا في وسطه. حدّد العينين في المنتصف ثم الأنف والفم.',axes],
 ['Trace the forehead. Narrow the cheeks towards a rounded chin.','تتبّع الجبهة. ضيّق الخدّين باتجاه ذقن مستديرة.',p(head,skin,3.2)+cheeks+guide('M260 47V360M145 198H375M201 262H319M204 299H316')],
 ['Draw the neck behind the jaw. Slope the shoulders down gently.','ارسم الرقبة خلف الفكّ وأمِل الكتفين قليلًا إلى الأسفل.',neck],
 ['Part the hair just left of centre. Curve the left side down to the shoulder.','افرُق الشعر يسار الوسط قليلًا. قوّس الجانب الأيسر حتى الكتف.',p(hairL,hair,3.1)],
 ['Sweep the hair across the forehead and down on the right.','مدّ الشعر بقوس على الجبهة ثم أنزله على الجانب الأيمن.',p(hairR,hair,3.1)],
 ['Draw two almond eyes on the line. Leave one eye’s width between them.','ارسم عينين لوزيّتين على الخط واترك بينهما مسافة بعرض عين.',pair(p(white,'#fff9e8',1.9))],
 ['Draw each iris and darken its centre. Leave a white dot at the upper left.','ارسم القزحية في كل عين وظلّل وسطها. اترك نقطة بيضاء أعلى اليسار.',irises],
 ['Thicken the upper eyelids. Add a fine crease above each lid.','غلّظ الجفنين العلويّين وأضف منحنى رفيعًا فوق كلّ منهما.',pair(solid(top)+l('M174 188Q199 162 226 188',1.4))],
 ['Arch each eyebrow and taper it towards the hair.','ارسم حاجبين مقوّسين وضيّق الطرف القريب من الشعر.',pair(p(brow,hair,1.6,'solid'))],
 ['Mark the nostrils on the next guide. Curve the tip between them.','حدّد فتحتي الأنف عند الخط التالي. قوّس طرف الأنف بينهما.',l('M238 246Q225 264 245 265M282 246Q295 264 275 265M243 261Q251 261 255 266Q260 270 265 266Q269 261 277 261',1.9)+pair(solid('M237 262Q243 256 252 264Z',cocoa))],
 ['Draw a small dip in the upper lip. Round the lower lip.','ارسم انخفاضًا صغيرًا في وسط الشفة العليا ودوّر الشفة السفلى.',p(lip,rose,1.5)+l('M218 295Q229 299 250 298Q260 302 270 298Q291 299 302 295',1.85)],
 ['Erase the guides. Follow the flow of the hair with long curves.','امسح خطوط المساعدة ثم أضف منحنيات طويلة في اتجاه الشعر.',hairLines],
 ['Light comes from the left. Shade the right cheek under the hair.','يأتي الضوء من اليسار. ظلّل الخدّ الأيمن تحت الشعر.',shade(shadow,'#d97c5c')+hatch],
 ['Shade the right edge of the nose. Keep the tip bright.','ظلّل الجانب الأيمن من الأنف واترك طرفه مضيئًا.',shade('M268 180Q286 181 281 195Q268 209 279 244L268 253Q263 236 268 180Z','#df8866')+tint('M271 213Q273 228 277 237')],
 ['Darken the upper lip. Add a soft shadow just below the lower lip.','عمّق لون الشفة العليا وأضف ظلًّا خفيفًا أسفل الشفة السفلى.',shade('M223 296L248 288L260 291L272 288L297 296L269 297L260 299L251 297Z','#9b4144')+shade('M242 318Q261 323 278 318Q260 330 242 318Z','#d27b59')],
 ['Shade under the chin. Make short strokes along the curve of the jaw.','ظلّل تحت الذقن وارسم خطوطًا قصيرة تتبع انحناء الفكّ.',neckShadow+rep(8,i=>tint('M'+(222+9*i)+' '+(362+6*Math.sin(i*.5))+'l-6 7',1.25))]
],hairShine+bright+irisDetail+shirt+paint('M241 306Q255 308 269 305Q259 311 241 306Z','#ffd6ac'),
 [5,'Look for the shadow below the chin. The face blocks light from reaching the neck.','لاحظ الظلّ تحت الذقن. يحجب الوجه الضوء عن الرقبة.','Draw the same face with the light coming from the right. Which shadows move?','ارسم الوجه نفسه بضوء يأتي من اليمين. أيّ الظلال تتغيّر؟']);
}
// 5 • The horizon runs close to both children's eyes. Their feet land at
// different heights. The path, flowers and shadows widen towards us.
{
const sky='#96dcf7',green='#55b79b',leaf='#9bc95c',skin='#eaa16d',sun='#ffbe46',coral='#ed684d';
const arch='M38 212Q38 30 251 30Q482 30 482 212Z';
const field='M38 205Q232 176 482 205L482 326Q482 372 441 376Q334 424 191 424Q38 424 38 338Z';
const path='M269 192Q367 214 304 268Q250 329 414 388Q324 423 185 424C186 362 217 305 267 265Q331 215 257 192Z';
const far='M38 205Q60 136 109 179Q115 123 170 153Q188 117 224 154Q256 149 268 179Q291 143 320 163Q346 119 374 148Q395 105 421 147Q476 126 482 205Q248 188 38 205Z';
const trunk='M22 327Q62 274 52 211L25 138L49 122L71 182L115 118L134 142L91 213Q74 268 116 318L84 312L73 325L59 314Z';
const canopy='M47 166Q4 155 21 120Q-1 58 66 62Q102 -1 147 41Q201 13 205 79Q237 112 181 138Q170 183 114 158Q68 197 47 166Z';
const cloud='M231 99Q233 76 255 78Q266 43 300 58Q321 62 319 82Q342 79 348 99Z';
const girlHair='M187 203Q165 205 155 197Q154 216 141 223Q130 245 111 243Q130 231 119 211Q119 177 154 177Q186 175 189 210Z';
const pony='M122 199Q114 163 93 175Q81 180 81 202Q79 220 66 222Q96 241 104 213Q108 197 122 203Z';
const girlFace='M129 216Q124 181 158 185Q180 184 184 212L190 221L184 224Q181 248 157 245L154 257L133 254L138 237Z';
const dress='M132 247Q145 255 157 245L175 267L164 283Q163 304 180 323Q141 335 97 306Q121 296 125 270Q118 254 132 247Z';
const girlArms='M151 250L190 234L204 206Q202 195 209 194Q216 193 217 201Q217 207 212 211L200 240Q199 243 195 245L160 264Q148 267 151 250Z';
const nearArm='M159 256L192 247L220 226Q230 215 234 223Q238 229 228 236L201 258L164 270Q152 272 153 262Q153 258 159 256Z';
const boyHead='M348 197Q349 173 371 177Q397 181 383 211L375 220L358 218Q345 218 347 205L343 203Z';
const boyHair='M344 187Q348 162 372 169Q404 167 390 207L382 212L379 200Q372 206 368 188Q358 193 344 187Z';
const boyShirt='M357 215L376 214L392 227L386 240L380 236L387 255L347 261L352 231L341 227L345 214Z';
const boyLegs='M347 269L344 301L351 305L363 268ZM369 269L382 287L407 292L409 285L389 278L383 259Z';
const outline=(d,w=3.2)=>p(d,skin,w);
const blade=(x,y,factor)=>group('translate('+x+' '+y+') scale('+factor+')',p('M0 0Q-12 -1 -14 -14Q-7 -16 -1 -6Q-4 -21 3 -22Q9 -22 6 -9Q15 -18 19 -12Q16 -2 0 0Z',green,2.5));
const flower=(x,y,factor)=>group('translate('+x+' '+y+') scale('+factor+')',l('M0 0V-17',2.5)+blade(0,0,.85)+p('M0 -14C-18 -15 -16 -31 -6 -30C-5 -44 10 -41 8 -30C19 -27 16 -14 0 -14Z',coral,2.5)+c(0,-24,3.5,milk,0));
const leaves=paint('M21 120Q58 159 110 122Q134 151 180 118Q211 115 214 98Q225 119 179 136Q166 178 114 155Q68 194 49 164Q11 149 21 120Z','#41a679')+
 paint('M30 98Q31 68 74 72Q106 25 142 50Q104 45 86 85Q56 73 30 98Z','#d3e77e')+
 paint('M149 48Q190 32 193 73Q172 53 149 48Z','#d3e77e');
lesson('park',5,['Catch in the park','لعبة الكرة في الحديقة'],[
 ['Sketch a light horizon. Add a low line on the left and a higher one on the right.','ارسم أفقًا خفيفًا فوق الوسط. حدّد الأرض بخطّ منخفض يسارًا وآخر أعلى منه يمينًا.',paint(arch,sky)+paint(field,'#b7d86d')+guide('M35 194H484M70 401H209M311 313H426')],
 ['Start a winding path at the horizon. Widen the curves as they come closer.','ابدأ ممرًّا متعرّجًا عند الأفق ووسّع منحنياته كلّما اقترب.',p(path,'#ffd896',3)+paint('M273 265Q328 227 270 195Q355 219 283 274Q199 348 202 421L188 421Q189 347 273 265Z','#f2b76b')],
 ['Line the horizon with small round treetops. Leave the path in front.','ارسم قمم أشجار صغيرة مستديرة على الأفق واترك الممرّ أمامها.',p(far,'#72bfa4',2.6)+paint('M72 196Q153 155 198 179Q254 168 261 190Q175 191 72 196ZM314 192Q354 168 392 180Q445 150 476 201Z','#399d85')],
 ['On the left, draw a broad trunk. Split the top into two branches.','ارسم جذعًا عريضًا على اليسار واقسم أعلاه إلى فرعين.',p(trunk,'#b46e46',3.6)+paint('M57 180L69 193L98 152L113 168L88 211Q77 270 108 313L82 306L73 319L62 313Q84 241 57 180Z','#874037')],
 ['Make a big leafy crown with round bumps. Cover the branch tips.','ارسم أوراق الشجرة بأقواس كبيرة تغطّي أطراف الفرعين.',p(canopy,leaf,3.8)+leaves],
 ['Draw a round sun high on the right. Put a cloud beside it.','ارسم شمسًا مستديرة أعلى اليمين وأضف سحابة بجانبها.',c(406,77,35,sun,3.5)+p(cloud,milk,2.8)+paint('M387 86Q408 101 437 75Q435 103 408 108Q393 104 387 86Z','#f59543')],
 ['Place two light head circles near the horizon. Make the left one much larger.','حدّد الرأسين بدائرتين خفيفتين قرب الأفق. كبّر الدائرة اليسرى كثيرًا.',guide('M122 211a32 32 0 1 0 64 0a32 32 0 1 0 -64 0M347 196a20 20 0 1 0 40 0a20 20 0 1 0 -40 0')],
 ['Draw the smaller face looking left. Add hair and a smile.','ارسم الوجه الأصغر متّجهًا لليسار وأضف الشعر والابتسامة.',outline(boyHead,2.7)+p(boyHair,cocoa,3)+dot(356,199,2.8,ink)+l('M351 208Q355 211 361 207',2.1)],
 ['Fit a short shirt below the head. Reach one arm towards the left.','ارسم قميصًا قصيرًا تحت الرأس ومدّ ذراعًا إلى اليسار.',outline('M350 216L319 207Q310 201 307 208Q303 213 315 216L349 229ZM385 228L407 241L423 235Q436 235 426 243L405 251L383 241Z',2.8)+p(boyShirt,sea,3)],
 ['Add shorts and bent legs. Let one shoe touch the higher ground line.','أضف سروالًا قصيرًا وساقين مثنيتين. ضع حذاءً عند خطّ الأرض الأعلى.',outline(boyLegs,2.9)+p('M347 253L386 249L394 270L374 277L366 266L361 276L343 272Z',night,3)+p('M343 300L353 302L354 312H329Q324 306 343 300ZM404 283L413 280L415 301Q408 306 404 283Z',coral,2.6)],
 ['Draw the larger face looking up to the right. Add an eye and a smile.','ارسم الوجه الأكبر متجهًا لأعلى اليمين. أضف عينًا وابتسامة.',outline(girlFace,3.5)+dot(172,214,3.6,ink)+l('M167 207L175 206M182 229Q172 236 166 226',2.5)],
 ['Sweep the hair back. Tie the ponytail with a little band.','اسحب الشعر إلى الخلف واربطه برباط صغير.',p(pony,cocoa,3.6)+p(girlHair,cocoa,3.6)+p('M118 192L127 195L122 208L113 205Z',sun,3)],
 ['Draw the dress. Swing the skirt out to the left.','ارسم الفستان ومدّ طرفه باتجاه اليسار.',p(dress,coral,3.7)+paint('M167 278Q118 277 123 298L109 305Q137 321 173 321Q154 298 167 278Z','#d8464c')],
 ['Reach both arms up to catch the ball. Round the hands.','مدّ الذراعين إلى الأعلى لالتقاط الكرة ودوّر اليدين.',outline(girlArms,3.2)+outline(nearArm,3.2)],
 ['Draw one leg down to the lower line. Bend the other leg back.','مدّ ساقًا إلى الخطّ السفلي واثنِ الأخرى للخلف.',outline('M113 315L105 343L70 332L66 345L111 363Q118 364 123 357L138 323ZM148 326L163 358L168 393L182 392L182 350L168 326Z',3.5)+p('M69 329L58 325L47 352Q52 364 65 345ZM166 389L183 385Q205 389 203 400L166 401Z',night,3.7)],
 ['Put the ball between the children, above their hands. Add a curved stripe.','ضع الكرة بين الطفلين فوق اليدين وارسم شريطًا منحنيًا حولها.',c(257,142,26,yellow,3.6)+p('M235 129Q258 126 278 156L283 141Q265 119 244 120Z',coral,2.6)+spot(255,134,4,'#ffffdc')],
 ['Erase the guides. Add flat shadows under the children. Make the nearer one larger.','امسح خطوط المساعدة. أضف ظلّين تحت الطفلين واجعل الظلّ القريب أكبر.',shade('M76 402Q84 391 164 400L203 401Q186 412 115 411Q89 409 76 402ZM319 313Q345 308 386 313Q365 324 319 313Z','#5ead7c')],
 ['Add flowers on both sides. Keep the flowers far away small.','أضف زهورًا على الجانبين وصغّر الزهور البعيدة.',flower(432,354,1.1)+blade(461,344,.84)+flower(33,398,1.2)+blade(62,390,.77)+flower(254,244,.52)+flower(470,258,.49)]
],l('M355 135Q357 123 369 125M355 135Q351 128 341 130M280 157Q290 161 293 166M286 148Q299 151 304 160',2.3)+
 paint('M353 235L375 231L377 240L352 244Z','#71c7e9')+paint('M120 293Q144 303 164 296L167 302Q145 309 117 299Z','#ffd28b')+
 paint('M130 200Q145 172 172 186Q148 183 130 200Z','#9d5644')+spot(103,87,4,'#daed75')+spot(153,106,6,'#daed75')+spot(137,111,3,'#daed75')+
 e(372,353,16,3,'#70b678',0)+e(146,371,13,3,'#70b678',0)+e(212,282,13,3,'#70b678',0),
 [6,'Their heads sit near the same line. Look at how much lower the nearer shoes sit on the page.','الرأسان قريبان من الخط نفسه. لاحظ كيف ينخفض الحذاء الأقرب في الصفحة.','Add a third friend far away on the path. How small will their shoes be?','أضف صديقًا ثالثًا بعيدًا على الممر. ما حجم حذائه؟']);
}
})();
