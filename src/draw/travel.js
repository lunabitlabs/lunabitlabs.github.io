(()=>{
const ink='#352942', coral='#ff7160',sun='#ffc249',teal='#27b9ae',mint='#8ee0cf',navy='#40527e',cream='#fff0cc',white='#fffff8',sky='#85d6e6';
const element=(name,attrs,fill='none',width=6,cl='')=>'<'+name+' '+attrs+' fill="'+fill+'" '+(width?'stroke-width="'+width+'"':'stroke="none"')+(cl?' class="'+cl+'"':'')+'/>';
const p=(d,...args)=>element('path','d="'+d+'"',...args);
const c=(x,y,r,...args)=>element('circle','cx="'+x+'" cy="'+y+'" r="'+r+'"',...args);
const r=(x,y,w,h,k,...args)=>element('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+k+'"',...args);
const line=(d,w=4)=>p(d,'none',w);
const color=(d,f)=>p(d,f,0);
const group=(t,s)=>'<g transform="'+t+'">'+s+'</g>';
const dot=(x,y,z,f=ink)=>c(x,y,z,f,1,'solid');
const cloud=(x,y,k)=>group('translate('+x+' '+y+') scale('+k+')',color('M-48 0C-69 0 -57 -25 -34 -19C-28 -49 10 -44 14 -24Q30 -34 39 -17C63 -21 70 0 45 0Z','#d2eef5'));
const grass=(x,y,k)=>group('translate('+x+' '+y+') scale('+k+')',color('M-2 0Q-24 -8 -23 -22Q-16 -27 -7 -11Q-14 -34 -4 -35Q4 -35 1 -12Q12 -34 21 -25Q23 -9 1 0',teal));
const ground=(x,y,w,h=12)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="#eddfc9" stroke="none"/>';
const bird=(x,y,k)=>group('translate('+x+' '+y+') scale('+k+')',line('M-18 -5Q-7 -9 0 3Q7 -9 18 -5',4.5));
const star=(x,y,k,a=0)=>group('translate('+x+' '+y+') scale('+k+') rotate('+a+')',p('M0 -23L7 -7L24 -5L11 6L15 23L0 14L-15 23L-11 6L-24 -5L-7 -7Z',sun,4));
const rep=(arr,fn)=>arr.map(fn).join('');
const rocket=t=>group('translate(260 230) rotate(39)',t);
register({id:'rocket',level:2,title:['Blast off','انطلاق الصاروخ'],steps:[
 ['Draw a long, plump teardrop pointing up to the right. Give it a flat base.','ارسم قطرة طويلة مائلة إلى أعلى اليمين واجعل قاعدتها مسطّحة.',rocket(p('M0 -233C-62 -184 -91 -65 -57 82H57C91 -65 62 -184 0 -233Z',teal,6.5))],
 ['Round off the tip with a curved line. This is the nose cone.','افصل رأس الصاروخ عن جسمه بخطّ مقوّس.',rocket(p('M-49 -157C-38 -187 -19 -218 0 -233C19 -218 38 -187 49 -157Q0 -140 -49 -157Z',coral,0)+line('M-50 -157Q0 -140 50 -157',5))],
 ['For the window, draw a big circle and a smaller one inside it.','ارسم دائرة كبيرة للنافذة ودائرة أصغر بداخلها.',rocket(c(0,-51,44,cream,5.5)+c(0,-51,31,navy,5))],
 ['On each side, add a fin that sweeps back like a little wing.','ارسم زعنفة على كل جانب تمتدّ إلى الخلف مثل جناح صغير.',rocket(p('M-69 4Q-123 35 -108 130Q-96 95 -57 82',coral)+p('M69 4Q123 35 108 130Q96 95 57 82',coral))],
 ['Add a narrow band at the base. Draw a short, flared tube below it.','ارسم شريطاً ضيّقاً عند القاعدة وتحته أنبوباً قصيراً يتّسع عند طرفه.',rocket(r(-59,72,118,24,9,cream,5.5,'mask')+p('M-35 96L-44 119Q0 128 44 119L35 96',navy,5.5))],
 ['Sweep two wavy lines from the tube. Join them in a long point for the flame.','ارسم خطّين متموّجين من طرف الأنبوب واجمعهما في رأس مدبّب لتشكيل اللهب.',rocket(p('M-29 122Q-44 147 -30 178L-23 165Q-21 199 0 236Q22 200 23 165L30 178Q44 147 29 122Q0 126 -29 122Z','#ff9740',5))],
 ['Add a small flame inside the big one.','أضف شعلة صغيرة داخل الشعلة الكبيرة.',rocket(p('M0 144Q-22 164 0 199Q22 164 0 144Z','#ffeb7a',4.4))]
],finish:rocket(color('M28 -198C68 -127 58 -26 28 69H57C79 -30 76 -125 28 -198','#158e9b')+line('M57 72Q63 40 69 4M-57 72Q-63 40 -69 4',5)+color('M-44 -146Q-58 -102 -56 -72Q-48 -90 -35 -144','#83edd9')+color('M-35 -172Q-24 -201 -4 -218Q-22 -188 -22 -176','#ffb296')+color('M-22 -59A23 23 0 0 1 14 -70L-18 -40Z',sky)+c(7,-62,6,white,0)+c(20,-53,3,white,0)+rep([-24,0,24],x=>c(x,39,5,cream,0))+color('M-34 100H33L30 108H-37Z','#283659')+color('M-101 107Q-92 83 -65 75L-65 80Q-94 92 -101 107M101 107Q92 83 65 75L65 80Q94 92 101 107','#d84349'))+star(114,106,1.1,-15)+star(435,290,.78,14)+star(360,393,.66,8)+c(193,48,5,'#ffbd37',0)+c(57,242,8,teal,0)+c(464,199,6,'#ff9455',0)+c(86,134,4,sun,0)+c(330,369,6,sky,0)+group('rotate(39 260 230)',color('M181 404L191 351L194 404Q187 423 181 404M336 405L331 351L323 404Q327 422 336 405',sun))});
const houseWindow=x=>r(x,259,64,74,9,sky,5)+line('M'+(x+32)+' 259v74M'+x+' 292h64',4.5);
register({id:'house',level:1,title:['Little cottage','بيت صغير'],steps:[
 ['Start with a wide rectangle. Leave room above for a tall roof.','ارسم مستطيلاً عريضاً واترك فوقه مكاناً لسقف مرتفع.',ground(262,392,211)+r(105,215,310,174,6,'#ffd78b')],
 ['Put the roof peak over the middle. Let both ends stick out past the walls.','ضع قمّة السقف فوق منتصف البيت ومدّ طرفيه إلى ما بعد الجدارين.',p('M68 215L260 56L452 215Z',cream)],
 ['Draw a second peak above the first one. Connect the ends to make a thick roof.','ارسم قمّة ثانية أعلى الأولى ثم صِل الأطراف لتجعل السقف سميكاً.',p('M68 215L53 196L251 33Q260 26 269 33L467 196L452 215L260 56Z',coral,5.5)],
 ['Add a chimney behind the roof. Cap it with a small rectangle.','أضف مدخنة خلف السقف وارسم على رأسها مستطيلاً صغيراً.',p('M357 105L357 57H399V140','#e88853',5)+r(350,40,56,20,5,coral,5,'mask')],
 ['Draw a tall door with a rounded top. Add a dot for the handle.','ارسم باباً طويلاً له قمّة مستديرة وضع نقطة للمقبض.',p('M221 389V300A39 39 0 0 1 299 300V389Z',teal)+dot(282,338,5.5)],
 ['Draw a window on the left. Put a plus sign inside.','ارسم نافذة على اليسار وضع علامة جمع داخلها.',houseWindow(132)],
 ['Copy the window on the right at the same height.','ارسم نافذة مثلها على اليمين وعلى الارتفاع نفسه.',houseWindow(324)],
 ['Add a round attic window just below the peak. Divide it into four.','أضف نافذة مستديرة تحت قمّة السقف وقسّمها إلى أربعة أجزاء.',c(260,152,31,sky,5.5)+line('M260 121V183M229 152H291',4.5)]
],finish:color('M109 219H411V236H109Z','#edac62')+color('M224 328V300A36 36 0 0 1 295 297Q269 268 243 297L242 386H224Z','#159499')+rep([132,324],x=>group('translate('+x+' 0)',r(-7,334,78,10,4,coral,3.6)+color('M4 284L21 262H30L4 290M35 283L51 262H59L35 289',white)))+r(200,389,120,14,6,'#c39574',4)+grass(78,390,.84)+grass(434,392,.93)+grass(106,397,.6)+grass(407,397,.6)+rep([77,434],x=>c(x,354,9,coral,0)+c(x,354,4,sun,0))+cloud(100,90,.65)});
const carRoof='M82 338H58Q43 338 43 318C43 273 64 241 88 223C118 200 131 131 220 131C312 131 332 183 361 226';
const carNose='Q474 233 474 312Q474 338 458 338H437';
const wheels=fn=>rep([137,382],fn);
register({id:'car',level:3,title:['Surf trip','رحلة إلى الشاطئ'],steps:[
 ['Draw two equal circles on the same baseline. Leave just over a wheel’s width between them.','ارسم دائرتين متساويتين على الخطّ نفسه واترك بينهما مسافة تزيد قليلاً عن عرض إحداهما.',ground(260,386,219,13)+p('M44 384H474M62 329H458M137 257V390M382 257V390','none',2,'guide')+wheels(x=>c(x,329,55,navy,6))],
 ['Use the crosses to centre two smaller circles in each tyre.','استخدم تقاطع الخطّين لتحديد مركز دائرتين أصغر داخل كلّ إطار.',wheels(x=>c(x,329,34,cream,5)+c(x,329,14,coral,4.5))],
 ['Join the wheels near the bottom. Draw a curve around the top of each tyre.','صِل بين العجلتين من الأسفل ثم ارسم قوساً فوق كلّ إطار.',line('M191 338H328',6)+wheels(x=>p('M'+(x-67)+' 338a67 67 0 1 1 134 0','none',5))],
 ['Start at the left wheel. Arch the roof two wheels high.','ابدأ عند العجلة اليسرى. قوّس السقف بارتفاع عجلتين.',color(carRoof+carNose+'A55 55 0 1 0 327 338H192A55 55 0 1 0 82 338Z',sun)+line(carRoof,6)],
 ['From the end of the roof, curve the bonnet down to the right wheel.','من نهاية السقف، قوّس مقدّمة السيّارة حتى تصل إلى العجلة اليمنى.',line('M361 226'+carNose,6)],
 ['Curve the windows to match the roof. Leave a narrow strip between them.','اجعل النوافذ تتبع انحناء السقف واترك شريطاً ضيّقاً بينهما.',p('M129 223Q165 153 219 154V223Z',sky,5)+p('M238 154Q295 153 333 223H238Z',sky,5)],
 ['Draw a door below the front window and add a little handle.','ارسم باباً تحت النافذة الأمامية وأضف مقبضاً صغيراً.',line('M229 223V306Q229 316 240 316H298Q307 316 308 306L338 232',4.6)+r(243,244,30,8,4,cream,4)],
 ['Add a headlight, a tail light and two short bumpers.','أضف مصباحاً أمامياً وآخر خلفياً ثم ارسم مصدّين قصيرين.',p('M452 256Q471 272 472 294H460Q441 284 452 256Z',white,4.6,'mask')+r(48,266,13,27,6,coral,4.5,'mask')+r(35,311,39,17,7,cream,5,'mask')+r(446,311,39,17,7,cream,5,'mask')],
 ['Balance a long surfboard above the roof on two supports. Curve the tip upward.','ارسم لوح تزلّج طويلاً على دعامتين فوق السقف وارفع طرفه إلى الأعلى قليلاً.',line('M174 139L174 112M283 143L283 111',9)+p('M84 87Q79 75 96 76C172 76 312 95 385 56Q398 49 393 65Q373 119 230 114Q90 113 84 87Z',teal,5.5)],
 ['Erase the guides. Add a triangular fin and align two straps with the supports.','امسح خطوط المساعدة. أضف زعنفة مثلّثة وحزامَين فوق الدعامتَين مباشرةً.',p('M120 76Q126 65 107 38Q143 43 158 78Z',coral,5)+line('M173 81V111M285 79L289 112',5)]
],finish:line('M191 338H328',6)+wheels(x=>p('M'+(x-67)+' 338a67 67 0 1 1 134 0','none',5))+color('M73 266Q104 229 133 211Q90 223 73 266','#ffdb88')+color('M212 334H307V324H211ZM393 234Q445 243 456 259L429 250Z','#e99133')+color('M149 213L183 168Q194 162 204 160L162 214M248 199L275 166L283 170L248 214M279 214L301 186L306 192L288 214',white)+color('M100 88Q305 116 371 73Q327 114 187 105Q121 102 100 88',mint)+line('M173 81V111M285 79L289 112',5)+wheels(x=>group('translate('+x+' 329)',color('M-46 0Q-32 44 0 44Q32 44 46 0A46 46 0 0 1 -46 0',ink)+c(-4,-5,4,white,0)))+cloud(411,155,.79)+cloud(72,194,.53)+grass(62,388,.62)+grass(447,389,.81)});
const balloonBody='M207 298C158 252 103 201 127 117C160 0 360 0 393 117C417 201 362 252 313 298Z';
const belly='M207 298C151 217 157 62 244 30C187 103 217 248 244 298ZM313 298C369 217 363 62 276 30C333 103 303 248 276 298Z';
register({id:'balloon',level:2,title:['Sky explorer','مستكشف السماء'],steps:[
 ['Draw a big upside-down pear. Keep its bottom flat and leave space below for the basket.','ارسم كمثرى كبيرة مقلوبة بقاعدة مسطّحة واترك مكاناً للسلّة تحتها.',p(balloonBody,coral,6.5)],
 ['Start near the top and bow two long curves out to the corners at the base.','ابدأ قرب القمّة وارسم منحنيين طويلين يتّجهان إلى زاويتي القاعدة.',line('M244 30C157 62 151 217 207 298',5)+line('M276 30C363 62 369 217 313 298',5)],
 ['Draw two more curves closer to the middle. Keep the wide parts at the same height.','ارسم منحنيين أقرب إلى الوسط واجعل أعرض أجزائهما على الارتفاع نفسه.',color(belly,sun)+line('M244 30C187 103 217 248 244 298M276 30C333 103 303 248 276 298',5)],
 ['Wrap a short band around the base of the balloon.','ارسم شريطاً قصيراً حول قاعدة المنطاد.',r(201,285,118,23,8,teal,5,'mask')],
 ['Hang the basket from two ropes. Make the bottom a little narrower.','علّق السلّة بحبلين واجعل قاعدتها أضيق قليلاً.',line('M213 308L205 369M307 308L315 369',5)+p('M203 369H317L303 424Q301 431 291 431H229Q219 431 217 424Z','#eaa453',5)],
 ['Add a thick rim. Weave a diamond pattern on the basket with sloping lines.','أضف حافّة سميكة ثم ارسم خطوطاً مائلة متقاطعة على السلّة لتكوين أشكال معيّنة.',r(195,362,130,18,8,'#ffcd7c',5,'mask')+line('M212 395L246 430M228 381L275 430M257 381L301 426M286 381L308 404',3.1)+line('M308 395L274 430M292 381L245 430M263 381L219 426M234 381L212 404',3.1)],
 ['Draw a little bear peeking over the rim. Start with a rounded head, then add two ears.','ارسم رأس دبّ صغير يطلّ من السلّة. اجعل رأسه مستديراً وأضف أذنين.',p('M228 362Q221 345 231 335C217 318 238 309 245 324Q260 318 275 324C284 309 303 318 289 335Q299 345 292 362Z','#b77a51',4.6)],
 ['Give the bear two dot eyes and an oval muzzle with a tiny nose.','ارسم نقطتين للعينين وشكلاً بيضاوياً للفم تتوسّطه نقطة للأنف.',dot(245,342,3.4)+dot(275,342,3.4)+p('M248 361Q246 345 260 345Q274 345 272 361Z',cream,2.7)+dot(260,351,3.5)],
 ['Add a paw on each side. Draw three birds far away.','أضف كفّاً على كلّ جانب وارسم ثلاثة طيور بعيدة.',c(225,366,9,'#d4996a',4,'mask')+c(295,366,9,'#d4996a',4,'mask')+bird(67,123,.96)+bird(103,96,.7)+bird(81,77,.54)]
],finish:color('M130 122Q146 68 207 45Q151 87 143 158Q134 156 130 122','#ff9b80')+color('M257 35Q227 116 247 204Q209 94 257 35','#ff9680')+color('M388 130Q391 204 340 250Q384 216 388 130','#d64948')+color('M204 291H314V296H204Z',mint)+cloud(415,274,.93)+cloud(97,332,1.09)+cloud(392,383,.48)+c(239,351,4,coral,0)+c(281,351,4,coral,0)});
const waves=(x,y,n)=>'M'+x+' '+y+'q22 20 44 0'.repeat(n);
register({id:'sailboat',level:2,title:['Wind in the sails','رياح في الأشرعة'],steps:[
 ['Draw a long line low on the page. Bend both ends up just a little.','ارسم خطّاً طويلاً قرب أسفل الصفحة وارفع طرفيه قليلاً.',line('M57 308Q262 325 465 300',6)],
 ['Curve down on the left and up to a point on the right to make the hull.','انزل بمنحنى من اليسار ثم اصعد إلى طرف مدبّب على اليمين لتشكيل جسم القارب.',color('M57 308Q74 367 126 382L365 382Q430 361 465 300Q262 325 57 308Z',teal)+line('M57 308Q74 367 126 382L365 382Q430 361 465 300',6)],
 ['Stand a narrow mast just left of the middle. Leave space for a flag.','ارسم سارية رفيعة إلى يسار المنتصف بقليل واترك مساحة للعلم.',p('M221 313V40Q227 34 233 40V313Z','#c27b45',5)],
 ['On the right, draw a big triangle. Bow the long edge out so the sail catches the wind.','ارسم مثلّثاً كبيراً إلى اليمين وقوّس ضلعه الطويل إلى الخارج ليبدو الشراع ممتلئاً بالهواء.',p('M247 81Q399 163 439 278Q341 266 247 289Z',cream)],
 ['Make a smaller sail on the left. Point both sails towards the mast.','ارسم شراعاً أصغر على اليسار ووجّه قمّتي الشراعين نحو السارية.',p('M205 112Q95 189 71 285Q140 276 205 289Z',coral,5.5)],
 ['Draw two curved lines across the big sail to make a stripe.','ارسم خطّين منحنِيَين عبر الشراع الكبير لتكوّن شريطاً.',color('M250 172Q302 157 355 164Q379 191 396 206Q328 196 250 211Z',sun)+line('M247 172Q302 157 357 164M247 211Q328 196 398 206',4.5)],
 ['Add a wavy pennant at the top. Let it point to the right.','أضف علماً متموّجاً في الأعلى يتّجه نحو اليمين.',p('M233 42Q261 25 286 41Q305 54 327 49Q307 76 272 65Q257 57 233 75Z',coral,5)],
 ['Space three round windows evenly along the hull.','وزّع ثلاث نوافذ مستديرة بالتساوي على جسم القارب.',rep([170,244,318],x=>c(x,344,13,cream,5))],
 ['Draw a row of waves in front of the boat. Let their tops cover the lowest edge.','ارسم صفّاً من الأمواج أمام القارب لتغطّي قممها حافّته السفليّة.',p(waves(40,374,10)+'Q467 413 262 421Q53 413 40 374Z',sky,5,'mask')+line(waves(128,394,6),4.2)]
],finish:line('M57 308Q262 325 465 300',6)+color('M371 208Q392 233 407 271L434 275Q420 238 394 208Z','#f4d59b')+color('M199 120L199 279Q169 274 146 274Q198 232 199 120','#dc4f45')+color('M79 325Q269 338 436 319L440 313Q248 331 73 319Z',mint)+rep([170,244,318],x=>c(x,344,6,navy,0))+cloud(95,127,.66)+bird(421,90,1)+bird(387,60,.73)+color('M95 396Q247 418 422 396Q334 422 263 417Q132 410 95 396','#4faac7')});
const both=fn=>rep([112,408],fn);
const battlements='M166 259V224H193V240H222V224H246V240H274V224H298V240H327V224H354V259Z';
const slit=(x,y,w,h)=>group('translate('+x+' '+y+')',p('M-'+w+' '+h+'V0Q-'+w+' -'+w+' 0 -'+(w*1.6)+'Q'+w+' -'+w+' '+w+' 0V'+h+'Z',navy,4.5));
const towerShade=x=>group('translate('+x+' 0)',rep([210,223,236,249,262,275,288,301],y=>line('M31 '+(y+10)+'l18 -12',2.2)));
register({id:'castle',level:3,title:['Castle on the hill','قلعة على التلّ'],steps:[
 ['Sketch a light centre line and a baseline. Mark equal distances from the centre for the two towers.','ارسم بخطّ خفيف محوراً عموديّاً وخطّاً للأرض. حدّد موضعي البرجين على بُعد متساوٍ من المحور.',p('M260 38V415M31 398H489M112 391V408M408 391V408','none',3,'guide')],
 ['Draw two matching towers. Their height is about twice their width.','ارسم برجين متماثلين يكون ارتفاع كلّ منهما نحو ضعف عرضه.',ground(260,401,230,18)+both(x=>r(x-54,181,108,216,3,'#ffdda1',5.5))],
 ['Make tall pointed roofs. Keep both peaks directly above the marks on the baseline.','ارسم سقفين مدبّبين فوق البرجين. اجعل كلّ قمّة فوق علامتها على خطّ الأرض مباشرة.',both(x=>group('translate('+x+' 0)',p('M-71 182Q-25 138 0 62Q25 138 71 182Z',teal,5.5)))],
 ['Join the towers with a lower wall. Draw a band of square notches along its top.','صِل بين البرجين بسور أقصر ثم ارسم صفّاً من الفتحات المربّعة في أعلاه.',p('M166 259H354V397H166Z',cream,5)+p(battlements,'#ffca74',5)],
 ['Place a taller tower halfway between them. Stop its sides when they meet the wall.','ارسم برجاً أطول في المنتصف وأوقف جانبَيه عند التقائهما بالسور.',p('M195 240V130H325V240H298V224H274V240H246V224H222V240Z',cream,5,'mask')],
 ['Add a roof to the middle tower. Set its peak on the centre line.','ارسم سقف البرج الأوسط واجعل قمّته على محور المنتصف.',p('M180 130Q227 100 260 29Q293 100 340 130Z',coral,6)],
 ['Centre an arched gate. Divide the doors down the middle and add a pair of handles.','ارسم بوّابة مقوّسة في الوسط. افصل مصراعَيها بخطّ عموديّ وأضف مقبضين.',p('M210 397V331A50 50 0 0 1 310 331V397Z','#b57353',5.5)+line('M260 281V396',4)+dot(245,354,5)+dot(275,354,5)],
 ['Add a pointed window to each side tower and two smaller ones in the middle.','أضف نافذة مدبّبة على كلّ برج جانبي ونافذتين أصغر في الوسط.',both(x=>slit(x,239,14,32))+slit(235,170,10,25)+slit(285,170,10,25)],
 ['Fly two flags in the same direction. Draw a band around the base of each tower.','ارسم علمين يرفرفان في اتّجاه واحد ثم أضف شريطاً حول قاعدة كلّ برج.',both(x=>group('translate('+x+' 0)',line('M0 62V28',4.6)+p('M0 28Q33 16 57 41Q31 29 0 53Z',coral,4)+r(-60,374,120,23,4,'#e6a564',5,'mask')))],
 ['Erase the guides. Draw a few bricks at the corners of both towers.','امسح خطوط المساعدة. ارسم بعض الطوب عند زوايا البرجين.',both(x=>group('translate('+x+' 0)',line('M-53 291H-25V307H-53M-25 307H-14M53 333H23V317H53M23 333H13',3.2)))],
 ['Try short slanting lines for shade on the right edge of the left tower.','جرّب تظليل الحافّة اليمنى للبرج الأيسر بخطوط مائلة قصيرة.',towerShade(112)],
 ['If you like, shade the same edge of the other tower.','إن أردت، ظلّل الحافّة نفسها من البرج الآخر.',towerShade(408)]
],finish:both(x=>group('translate('+x+' 0)',color('M-50 185H50V370H29V201H-50Z','#efb970')+color('M-59 179Q-19 131 -4 85Q-7 143 -31 179Z',mint)+color('M6 89Q31 144 60 179H32Q11 140 6 89','#198c91')+r(-62,179,124,17,6,'#ffc370',4.5)+line('M53 333H23V317H53M23 333H13',3.2)+rep([210,223,236,249,262,275,288,301],y=>line('M31 '+(y+10)+'l18 -12',2.2))))+color('M264 41Q291 94 330 126H296Q273 95 264 41','#db5348')+color('M198 134H322V148H198ZM169 262H351V275H169Z','#f4c485')+rep([225,238,280,292],x=>r(x,315,3,77,1,'#91533f',0))+grass(41,395,.91)+grass(479,395,.75)+grass(177,406,.77)+grass(355,405,.75)+cloud(50,110,.5)+cloud(463,103,.45)});
const bikeW=fn=>rep([126,394],fn);
const spokeSet=(x,angle)=>group('translate('+x+' 319) rotate('+angle+')',line('M-78 0H78M0 -78V78',2.3));
const tube=(x,y,a,b,width,colour=teal)=>{
 const len=Math.hypot(a-x,b-y);
 return group('translate('+x+' '+y+') rotate('+(Math.atan2(b-y,a-x)*180/Math.PI).toFixed(2)+')',r(-width/2,-width/2,+(len+width).toFixed(2),width,width/2,colour,4.1,'mask'));
};
const daisy=(x,y,k,f)=>group('translate('+x+' '+y+') scale('+k+')',p('M0 -14C11 -34 31 -14 16 -5C38 1 25 23 11 14C12 33 -12 33 -11 14C-27 25 -36 0 -16 -5C-30 -14 -12 -34 0 -14Z',f,4.4,'mask')+c(0,1,7,sun,3.5));
register({id:'bicycle',level:3,title:['Flower delivery','درّاجة الزهور'],steps:[
 ['Mark two wheel centres on a light horizontal line. Space them about three wheel radii apart.','ارسم خطّاً أفقيّاً خفيفاً وحدّد عليه مركزَي العجلتين. اجعل المسافة بينهما نحو ثلاثة أضعاف نصف قطر العجلة.',p('M31 319H489M126 310V328M394 310V328','none',3,'guide')],
 ['Draw equal circles around the marks. With a compass, use the same opening twice.','ارسم دائرتين متساويتين حول العلامتين. إذا استخدمت الفرجار فأبقِ فتحته كما هي.',ground(262,412,215,15)+bikeW(x=>c(x,319,92,navy,6))],
 ['Draw another circle inside each wheel. Keep an even gap for the tyre.','ارسم دائرة داخل كلّ عجلة. اترك مسافة متساوية بين الدائرتين للإطار.',bikeW(x=>c(x,319,79,white,4.5))],
 ['Use the centres to divide the wheels into quarters. Then halve each quarter with a diagonal spoke.','مرّر خطّين متعامدين بمركز كلّ عجلة لتقسيمها إلى أرباع. اقسم كلّ ربع إلى نصفين بخطّ مائل.',bikeW(x=>spokeSet(x,0)+spokeSet(x,45))],
 ['Make a triangle above the baseline. Start at the back wheel and end at the crank, a little left of halfway.','ارسم مثلّثاً فوق خطّ المساعدة. ابدأ من مركز العجلة الخلفيّة وانتهِ عند محور الدوّاستين قبل منتصف الخطّ بقليل.',tube(126,319,195,176,11)+tube(195,176,236,319,13)+tube(126,319,236,319,11)],
 ['Add an upside-down triangle. Share one side with the first triangle and keep the top tube level.','أضف مثلّثاً مقلوباً يشترك في ضلع مع المثلّث الأوّل. اجعل الأنبوب العلويّ أفقيّاً.',tube(195,176,342,176,13)+tube(236,319,342,176,13)],
 ['Join the front wheel to the frame with a sloping fork. Add a small hub at each wheel centre.','صِل العجلة الأماميّة بالهيكل بشوكة مائلة ثم أضف دائرة صغيرة عند مركز كلّ عجلة.',tube(394,319,335,156,12)+bikeW(x=>c(x,319,9,sun,4,'mask'))],
 ['Extend the seat tube upwards. Give the saddle a wide back and a narrow front.','مدّ أنبوب المقعد إلى الأعلى. اجعل مؤخّرة المقعد عريضة ومقدّمته ضيّقة.',tube(195,176,181,127,9,sky)+p('M145 116C165 108 192 117 218 116Q230 116 230 126Q230 133 211 134C184 133 175 148 152 140Q137 137 145 116Z','#b86a45',5,'mask')],
 ['Raise the handlebars above the saddle. Curve the grip back towards the rider.','ارفع المقود فوق مستوى المقعد واجعل طرفه ينحني نحو الراكب.',p('M329 156L317 122Q287 122 287 90H298Q299 112 323 111L342 156Z',sky,4.3,'mask')+r(265,82,38,15,7,'#b86a45',4.5,'mask')],
 ['Add a round gear at the bottom of the frame. Give it a sloping arm and a flat pedal.','عند قاعدة الهيكل ارسم ترساً مستديراً. أضف ذراعاً مائلة ودوّاسة أفقيّة.',c(236,319,30,cream,5,'mask')+c(236,319,21,teal,3.5)+tube(236,319,269,356,7,'#b5dbe4')+r(252,351,35,11,5,coral,4,'mask')],
 ['Hang a basket above the front wheel. Make the bottom narrower than the rim.','علّق سلّة فوق العجلة الأماميّة. اجعل قاعدتها أضيق من حافّتها.',line('M335 146H366M350 191L378 190',5)+p('M354 132H465L451 196Q449 204 443 204H380Q374 204 372 196Z','#efad56',5,'mask')+r(347,123,124,16,7,'#ffce7f',4.5,'mask')+line('M363 163H458M370 184H453M382 140L392 203M409 140L411 203M438 140L430 203',3.1)],
 ['Erase guides and hidden lines. Draw three flower stems, tallest in the middle.','امسح خطوط المساعدة والخطوط المخفيّة. ارسم ثلاث سيقان للزهور وأطِل الوسطى.',line('M401 122L377 87M411 122L413 60M420 122L452 90',4)],
 ['Draw five petals on the tall stem. Add a small circle in the middle.','ارسم خمس بتلات على الساق الطويلة. أضف دائرة صغيرة في الوسط.',daisy(413,59,1.04,cream)],
 ['Draw a smaller flower on each short stem.','ارسم زهرة أصغر على كلّ ساق قصيرة.',daisy(377,88,.93,coral)+daisy(452,88,.84,'#ff99af')]
],finish:color('M406 120Q380 127 380 115Q391 110 406 120M416 119Q435 107 444 116Q431 126 416 119M417 110Q426 87 433 86Q432 98 417 110',teal)+bikeW(x=>group('translate('+x+' 319)',color('M-87 0Q-85 -54 -31 -81Q-77 -53 -87 0','#aec9ec')))+grass(43,411,.64)+grass(475,411,.77)+grass(457,418,.34)+cloud(80,155,.77)});
})();
