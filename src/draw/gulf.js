// Gulf sketchbook. Each layer adds marks in the same 520 × 464 drawing space.
(()=>{
const ink='#352942', cream='#fff0ce', teal='#19b7ad', sea='#147685', orange='#f69a40', coral='#f36051', gold='#ffc54c', sun='#ffe57f', sand='#ecb271', ivory='#fffaf0', plum='#50334a';
const shape=(tag,spec,c,w,cl='')=>'<'+tag+' '+spec+' fill="'+c+'" '+(w===0?'stroke="none"':w?'stroke-width="'+w+'"':'')+(cl?' class="'+cl+'"':'')+'/>';
const p=(d,c='none',w,cl)=>shape('path','d="'+d+'"',c,w,cl);
const e=(x,y,rx,ry,c='none',w,cl)=>shape('ellipse','cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"',c,w,cl);
const circ=(x,y,r,c='none',w,cl)=>shape('circle','cx="'+x+'" cy="'+y+'" r="'+r+'"',c,w,cl);
const r=(x,y,w,h,c,rad=0,sw,cl)=>shape('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'"',c,sw,cl);
const g=(tr,body)=>'<g transform="'+tr+'">'+body+'</g>';
const paint=(d,c)=>p(d,c,0), line=(d,w=4)=>p(d,'none',w), guide=d=>p(d,'none',null,'guide'), mask=(d,c,w)=>p(d,c,w,'mask');
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''), pair=a=>a+g('translate(520 0) scale(-1 1)',a);
const tuft=(x,y,k)=>g('translate('+x+' '+y+') scale('+k+')',paint('M0 0Q-24 -7 -19 -20Q-12 -23 -4 -10Q-9 -38 2 -36Q10 -31 5 -13Q23 -34 22 -21Q20 -9 0 0',teal));
const sparkle=(x,y,k)=>g('translate('+x+' '+y+') scale('+k+')',paint('M0 -14Q2 -2 11 0Q2 2 0 14Q-2 2 -11 0Q-2 -2 0 -14Z',gold));
const dots=(x,y,col)=>e(x,y,6,2.7,col,0)+e(x+13,y-3,3,2,col,0);

register({id:'camel',level:3,title:['Desert camel','جمل الصحراء'],steps:[
 ['Lightly draw a wide oval. Add a smaller oval high on the right.','ارسم بخفّة شكلًا بيضاويًّا عريضًا. أضف شكلًا أصغر أعلى اليمين.',
  e(210,259,114,65,'none',2.4,'guide')+g('rotate(17 390 118)',e(390,118,75,48,'none',2.4,'guide'))],
 ['Follow the small oval. Round the cheek and stretch the nose to the right.','اتبع الشكل الصغير. دوّر الخدّ ومدّ الأنف نحو اليمين.',
  e(248,404,197,18,'#f3dfbe',0)+p('M327 136C309 113 318 71 354 66Q391 58 405 95C422 106 455 95 462 121Q473 163 423 168Q363 177 327 136Z',sand)+paint('M397 111C415 99 452 104 459 123Q466 156 426 165Q396 168 386 153Q378 128 397 111',cream)],
 ['Give the camel a small ear and a tuft of hair.','أضف أذناً صغيرة وخصلة شعر فوق الرأس.',
  mask('M343 95Q308 99 303 63Q332 52 349 83',sand,5)+paint('M313 70Q332 69 339 88Q321 89 313 70','#e88762')+mask('M349 69Q342 53 332 51Q351 44 363 56Q365 45 363 39Q386 43 383 68','#ad6241',5)],
 ['Add an eye with a white dot. Draw a nostril and a smile.','ارسم عيناً واترك فيها نقطة بيضاء، ثم أضف فتحة الأنف والابتسامة.',
  e(372,113,13,16,ink,0,'solid')+circ(376,107,4.5,ivory,0)+e(354,134,12,6,'#fc8e72',0)+line('M360 90Q365 86 372 88M361 107Q356 106 354 102M426 124Q430 119 435 122M404 146Q412 157 427 147',4.5)],
 ['Sweep two curves down from the head for a long neck.','ابدأ من الرأس وارسم خطّين منحنِيَين طويلين للرقبة.',
  p('M327 136C318 177 322 211 279 215L299 310Q378 299 374 162',sand,0)+paint('M355 157Q357 253 317 269L310 305Q378 289 374 162Z','#d48647')+line('M327 136C318 177 322 211 279 215M374 163Q379 276 322 303',6)],
 ['From the neck, curve up for the hump. Round the back of the big oval.','ابدأ من الرقبة وارتفع بقوس للسنام. ثم انزل حول الطرف الأيسر للشكل الكبير.',
  p('M113 302Q67 226 132 204C169 195 167 129 217 135C260 138 247 212 287 215L322 303Q229 346 113 302Z',sand,0)+paint('M97 263Q138 307 224 291Q304 289 340 262L322 302Q249 345 113 302Z','#d48647')+
  line('M287 215C247 212 260 138 217 135C167 129 169 195 132 204Q67 226 113 302',6)],
 ['Follow the bottom of the oval back to the neck for the belly.','اتبع أسفل الشكل البيضاوي حتى تعود إلى الرقبة لترسم البطن.',
  line('M113 302Q229 346 322 303',6)],
 ['Draw the two far legs first. Bend each knee a little.','ارسم الساقين البعيدتين أولاً، مع ثنية صغيرة عند كلّ ركبة.',
  p('M157 316L167 347L162 389Q156 404 177 404H209Q217 386 192 381L201 349L192 323Z','#c07949',5)+p('M248 323L253 352L251 391Q250 403 261 403H297Q302 386 279 381L284 317Z','#c07949',5)],
 ['Add the nearer legs. Let each foot spread out on the sand.','أضف الساقين القريبتين ووسّع الخفّين عند ملامسة الرمل.',
  mask('M120 277Q119 322 98 343L107 391Q100 412 120 412H153Q159 394 135 390L131 354Q161 328 166 288',sand,6)+mask('M282 290Q298 319 300 348L314 394Q310 410 323 410H360Q360 392 337 388L333 350Q340 322 338 285',sand,6)+paint('M110 389L134 387L134 371L107 372Z M314 389L336 386L334 369L309 371Z',cream)+line('M107 391L135 390M314 394L337 388',4)],
 ['Hang a curved tail behind the back legs. Finish with a dark tuft.','ارسم ذيلاً منحنياً خلف الساقين وأنهِه بخصلة داكنة.',
  line('M102 226Q68 236 67 281',6)+p('M67 277Q85 291 56 318Q46 290 67 277Z',plum,4)],
 ['Erase the guides. Draw a rug below the hump with round bottom corners.','امسح خطوط المساعدة. ارسم بساطًا تحت السنام ودوّر ركنيه السفليّين.',
  mask('M143 201Q206 225 271 205L277 258Q277 279 260 282Q206 296 155 280Q137 277 137 260Z',coral,5.8)+paint('M142 253Q210 270 272 255L273 264Q267 291 158 278Q142 273 142 263Z','#c13c54')],
 ['Follow the curve of the rug with stripes and three diamonds.','اتبع انحناءة البساط بخطوط متوازية وثلاثة أشكال معيّنة.',
  p('M141 217Q208 238 273 221L276 257Q205 274 137 253Z',teal,4)+repeat(3,i=>g('translate('+(166+i*41)+' '+[241,245,243][i]+')',p('M-14 0L0 -12L14 0L0 12Z',sun,3)))]
],finish:tuft(65,404,.82)+tuft(405,402,.55)+dots(222,413,'#c99256')+circ(115,104,38,'#ffe697',0)+sparkle(176,77,.72)});

const arch=(x,y,w,h,c,sw=4)=>p('M'+x+' '+y+'v-'+h*.57+'q0 -'+h*.27+' '+w*.5+' -'+h*.43+'q'+w*.5+' '+h*.16+' '+w*.5+' '+h*.43+'V'+y+'Z',c,sw);
register({id:'mosque',level:3,title:['The turquoise dome','القبّة الفيروزية'],steps:[
 ['Draw a light middle line. Mark the ground and two equal sides.','ارسم خطّاً خفيفاً في الوسط، ثم حدّد الأرض وجانبين متساويين.',
  guide('M260 44V410M64 400H456M105 244V400M415 244V400')+e(260,407,223,13,'#e5e7ce',0)],
 ['Centre the long rectangular hall on the ground line.','ارسم مستطيلاً عريضاً لقاعة الصلاة في منتصف خطّ الأرض.',
  r(105,244,310,156,cream,3,5)+paint('M108 264H412V276H108Z M317 268H343V397H317Z M382 275H412V397H382Z','#e9bb88')],
 ['Add a narrow band across the roof, then a shorter one for the dome.','ارسم شريطاً رفيعاً فوق السطح، ثم شريطاً أقصر لقاعدة القبّة.',
  mask('M98 244H422V262H98Z',orange,4.5)+r(161,220,198,24,teal,5,5)+paint('M304 223H355V241H304Z',sea)],
 ['Sweep matching curves up from the band. Join them at a point on the middle line.','ارسم قوسين متقابلين من طرفَي القاعدة واجمعهما في نقطة على خطّ الوسط.',
  p('M175 220C144 137 235 126 260 88C285 126 376 137 345 220Z',teal,5.5)+paint('M265 98Q350 178 284 217H343C369 140 297 139 265 98',sea)+paint('M236 116Q170 162 191 197Q188 164 236 116','#9cf2cf')],
 ['Curve two ribs down the dome, then add the crescent on its tip.','أضف قوسين طوليّين على القبّة، ثم ضع الهلال على قمّتها.',
  pair(line('M260 88Q201 165 225 220',3.5))+line('M260 88V73',4)+p('M261 34A21 21 0 1 0 279 62Q249 68 261 34Z',gold,4)],
 ['Make the two minarets the same width. Both stand a little taller than the hall.','ارسم مئذنتين بالعرض نفسه، واجعلهما أعلى من القاعة.',
  pair(mask('M60 400V178H109V400Z','#ffdda0',5)+paint('M88 181H106V397H88Z','#d89662')+r(54,377,61,23,orange,2,4,'mask'))],
 ['Draw a projecting balcony, then a narrower tower above it. Repeat on the other side.','أضف شرفة بارزة ثم برجاً أضيق فوقها، وكرّر ذلك على الجانب الآخر.',
  pair(r(49,168,71,21,teal,4,5,'mask')+r(66,113,37,55,cream,2,4)+arch(78,155,13,28,sea,3))],
 ['Top each minaret with a small pointed roof and a golden bead.','أضف سقفاً مدبّباً وكرَة ذهبية في أعلى كلّ مئذنة.',
  pair(p('M59 113Q62 94 84 68Q106 94 110 113Z',teal,4.5)+circ(84,65,6,gold,3))],
 ['On the middle line, draw a tall doorway shaped like a pointed arch. Add a smaller arch inside.','ارسم باباً عالياً بعقد مدبّب على خطّ الوسط، ثم أضف عقداً أصغر داخله.',
  arch(199,400,122,128,sand,5)+arch(215,400,90,109,sea,4)+paint('M218 397V339Q218 313 260 294Q302 312 302 339V397H286V339Q286 322 260 309Q232 322 232 339V397Z','#28536b')+line('M260 292V400',3.5)+pair(circ(249,361,4,gold,1.8))],
 ['Draw two matching windows beside the door. Add a tiny one below each balcony.','ارسم نافذتين متماثلتين على جانبَي الباب، ثم نافذة صغيرة تحت كلّ شرفة.',
  pair(arch(134,359,39,65,sea,4)+line('M153.5 295V358M135 332H172',3)+r(127,357,52,10,sand,2,3,'mask')+arch(77,252,16,36,sea,3))],
 ['Match the two rows of small diamonds on the minarets. Erase the guides.','زيّن المئذنتين بصفّين متطابقين من المعيّنات الصغيرة، ثم امسح خطوط المساعدة.',
  pair(repeat(3,i=>g('translate(84 '+(284+i*32)+')',p('M0 -10L9 0L0 10L-9 0Z',ivory,3))))]
],finish:pair(tuft(44,404,.72))+repeat(9,i=>r(174+i*20,228,12,8,ivory,4,0))+sparkle(136,110,1)+sparkle(376,80,.75)});

const frond=(x,y,scaleX,scaleY,angle,col)=>g('translate('+x+' '+y+') rotate('+angle+') scale('+scaleX+' '+scaleY+')',
 mask('M0 0C61 -87 164 -64 206 44Q179 18 156 11L156 -3L148 9Q130 2 113 -1L109 -18L104 -3L80 -6L70 -21L72 -5Q30 -8 0 0Z',col,5)+line('M0 0Q93 -67 178 14',3.2));
register({id:'palm',level:3,title:['Date palm','نخلة التمر'],steps:[
 ['Mark a dot for the crown. Sketch a curved guide down to the ground.','ضع نقطة لتاج النخلة، ثم ارسم خطّاً خفيفاً منحنياً إلى الأرض.',
  guide('M255 166Q251 304 185 399M62 399H445M251 166H259M255 162V170')],
 ['Taper the trunk from the sand to the crown. Make the base about three times as wide as the top.','ضيّق الجذع من الرمل نحو القمّة. اجعل عرض القاعدة نحو ثلاثة أمثال عرض القمّة.',
  e(235,402,168,20,'#f1d394',0)+p('M240 166Q226 310 143 397Q171 412 223 404Q262 290 269 166Z','#c57b46',5)+paint('M250 184Q231 325 170 399Q191 407 220 402Q260 278 267 170Z','#98503a')],
 ['Wrap curved bands around the trunk. Space them farther apart near the bottom.','ارسم أقواساً حول الجذع وزِد المسافات بينها كلّما اقتربت من القاعدة.',
  line('M233 210Q249 221 264 213M228 234Q242 248 260 240M221 262Q240 274 256 268M211 291Q229 304 250 298M197 321Q218 337 241 332M177 355Q197 374 232 367',4)],
 ['Draw a long arch to the right. Bring the bottom edge back in small notches.','ارسم قوساً طويلاً نحو اليمين، ثم عُد بحافّة فيها شقوق صغيرة.',
  frond(255,166,1,1,1,'#359971')],
 ['Balance it with a leaf curving out to the left.','ارسم على اليسار سعفة مقوّسة توازن السعفة اليمنى.',
  frond(255,166,-1,1,4,'#30afa0')],
 ['Angle two shorter leaves up from the crown. Draw a rib inside each one.','ارفع سعفتين أقصر من التاج. ارسم عرقاً منحنياً وسط كلّ سعفة.',
  frond(255,166,.85,1,-39,'#81c855')+frond(255,166,-.87,.92,39,'#9ec844')],
 ['Add two drooping leaves in front. Cover the top of the trunk.','أضف سعفتين متدلّيتين في الأمام لتغطية قمّة الجذع.',
  frond(255,166,.78,.9,34,'#48b96f')+frond(255,166,-.78,.9,-28,'#66b949')],
 ['Hang a cluster of small oval dates under the leaves. Erase your guide.','علّق عذقاً من التمر البيضاوي تحت السعف، ثم امسح خطّ المساعدة.',
  line('M254 166Q274 172 282 209',4)+repeat(6,i=>e([273,289,302,280,294,286][i],[196,198,205,210,215,225][i],10,13,[orange,orange,gold,coral,'#ed7731',orange][i],3.5,'mask'))],
 ['Add two gentle slopes for the sand and small grasses at the base.','ارسم منحنيين لطيفين للرمل وأضف بعض العشب عند القاعدة.',
  line('M56 413Q84 395 148 391M226 397Q318 378 411 408',4)+p('M289 392Q266 386 267 371Q283 370 290 382Q291 356 312 357Q311 379 296 391Z',teal,4)]
],finish:tuft(121,398,.62)+dots(238,410,'#bd8245')+dots(97,410,'#db9451')+circ(406,314,35,'#ffce52',0)+sparkle(93,298,.7)});

const radial=(n,body,angle=0)=>repeat(n,i=>g('rotate('+(angle+i*360/n)+' 260 232)',body));
const point=(rad,a)=>[260+rad*Math.sin(a*Math.PI/180),232-rad*Math.cos(a*Math.PI/180)].map(q=>Math.round(q*100)/100).join(' ');
const octagon=radius=>'M'+Array.from({length:8},(_,i)=>point(radius,22.5+45*i)).join('L')+'Z';
const square=offset=>'M'+[0,90,180,270].map(a=>point(184,a+offset)).join('L')+'Z';
register({id:'star',level:3,title:['Eight-point star','نجمة ثمانية'],steps:[
 ['Draw a light circle with a compass. Keep the compass point marked at the centre.','ارسم دائرة خفيفة بالفِرجار واترك علامة في مركزها.',
  circ(260,232,184,'none',null,'guide')+guide('M255 232H265M260 227V237')],
 ['Draw a cross through the centre to divide the circle into quarters.','ارسم قطرين متعامدين يمرّان بالمركز لتقسيم الدائرة إلى أرباع.',
  guide('M260 48V416M76 232H444')],
 ['Halve the four quarters with two diagonal lines to get eight evenly spaced marks.','ارسم قطرين مائلين لتنصيف الأرباع. صار لدينا ثماني نقاط متساوية التباعد.',
  guide('M129.89 101.89L390.11 362.11M390.11 101.89L129.89 362.11')],
 ['Join the four diagonal marks with a ruler to make a square.','صِل النقاط الأربع على القطرين المائلين بالمسطرة لتكوين مربّع.',
  p(square(45),teal,5)],
 ['Join the other four marks to make a second square, tilted like a diamond.','صِل النقاط الأربع الباقية لتكوين مربّع ثانٍ مائل.',
  p(square(0),teal,5)],
 ['Look for an octagon inside the star. Mark the middle of each side with a light dot.','ابحث عن مثمّن داخل النجمة. ضع نقطة خفيفة في منتصف كلّ ضلع.',
  p(octagon(140.83),'#203f70',4)+radial(8,circ(260,101.89,4,'none',null,'guide'))],
 ['Start at the top dot. Skip one dot each time you join the dots to make a diamond.','ابدأ من النقطة العليا، ثم تجاوز نقطة واحدة كلّ مرّة وارسم معيّناً.',
  p('M260 101.89L390.11 232L260 362.11L129.89 232Z',gold,4)],
 ['Join the four remaining dots. This makes a second, smaller star with an octagon inside.','صِل النقاط الأربع المتبقّية لتحصل على نجمة أصغر بداخلها مثمّن.',
  r(168,140,184,184,gold,0,4)+p(octagon(99.58),cream,4)],
 ['Repeat a pointed petal eight times. Each tip touches the middle of an octagon side.','كرّر بتلة مدبّبة ثماني مرّات حتى تلامس كلّ قمّة منتصف ضلع من أضلاع المثمّن.',
  radial(8,p('M260 232L239 180L260 140L281 180Z',teal,3.5))],
 ['Draw two small circles at the centre and erase the guide lines.','ارسم دائرتين صغيرتين في المركز وامسح الخطوط المساعدة.',
  circ(260,232,34,coral,4,'mask')+circ(260,232,18,sun,3)]
],finish:radial(8,p('M260 70L242 92H278Z',ivory,2.5)+p('M260 171L252 185L260 200L268 185Z',sea,0))+radial(8,circ(260,118,4.5,coral,0),22.5)});

register({id:'fanoos',level:3,title:['Ramadan lantern','فانوس رمضان'],steps:[
 ['Sketch a centre line and two horizontal guides for the ends of the glass.','ارسم خطّ الوسط وخطّين أفقيّين خفيفين لتحديد طرفَي الزجاج.',
  guide('M260 25V439M124 166H396M124 324H396')],
 ['Hang two circles around the same point to make a metal ring.','ارسم دائرتين لهما المركز نفسه لتكوين حلقة معدنية.',
  circ(260,61,30,gold,5)+circ(260,61,18,ivory,4)],
 ['Draw a short bar across the bottom of the ring.','ارسم شريطًا قصيرًا يمرّ بأسفل الحلقة.',
  r(226,78,68,16,orange,7,4,'mask')],
 ['From the bar, curve four lines out to the top guide.','ابدأ من الشريط ومدّ أربعة خطوط منحنية للخارج نحو خطّ المساعدة العلوي.',
  paint('M229 94H291Q320 140 373 155H147Q200 140 229 94Z',teal)+paint('M270 94H289Q315 137 360 153H305Z',sea)+paint('M246 94H274Q285 130 313 155H207Q235 130 246 94Z',gold)+
  pair(line('M229 94Q200 140 147 155',5.5)+line('M246 94Q235 130 207 155',4))],
 ['Add a wide rim. Draw a smaller parallel rim on the lower guide.','أضف حافّة عريضة ثم ارسم حافّة موازية أصغر عند الخطّ السفلي.',
  r(131,153,258,24,gold,8,5,'mask')+r(153,312,214,24,gold,8,5)],
 ['Connect the rims with sloping lines. Mark a wide glass panel in the middle.','صِل الحافّتين بخطّين مائلين وحدّد لوحاً زجاجيّاً عريضاً في الوسط.',
  p('M145 177H375L353 312H167Z',coral,5)+p('M193 177H327L315 312H205Z',teal,4.5)],
 ['Frame the middle pane with a pointed arch. Make its sides slope gently inwards.','أحِط اللوح الأوسط بعقد مدبّب وأمِل الجانبين قليلاً نحو الداخل.',
  p('M220 297L214 227Q242 216 260 189Q278 216 306 227L300 297Z',sun,4)+paint('M218 231Q268 216 297 270L296 294H224Z','#fff6bc')],
 ['Fit a five-point star into the arch. Add a slim diamond on each side panel.','ارسم نجمة خماسية داخل العقد ومعيّناً رفيعاً على كلّ لوح جانبي.',
  p('M260 222L269 242L291 244L275 260L279 282L260 271L241 282L245 260L229 244L251 242Z',gold,3.8)+pair(p('M174 198L191 241L186 288L168 243Z',sun,3))],
 ['Taper the bottom to a point below the lower rim.','ضيّق القاعدة تدريجيّاً حتى تنتهي بنقطة تحت الحافّة السفلى.',
  p('M167 336H353Q305 351 276 383H244Q215 351 167 336Z',sea,5)+p('M222 336L251 383H269L298 336Z',teal,4)+r(237,379,46,15,gold,6,4,'mask')],
 ['Hang a bead and a tassel from the tip. Remove the guides.','علّق خرزة وشرّابة صغيرة عند الطرف، ثم امسح خطوط المساعدة.',
  circ(260,401,8,orange,4)+p('M260 409Q245 417 244 431Q260 438 276 431Q275 417 260 409Z',coral,4)],
 ['Put a dot in the middle of the top rim. Add three more on each side.','ضع نقطة في وسط الحافّة العليا. أضف ثلاث نقاط على كلّ جانب.',
  [0,-1,1,-2,2,-3,3].map(i=>circ(260+35*i,165,3.6,ivory,2.4)).join('')],
 ['Put a dot in the middle of the lower rim. Add two dots on each side.','ضع نقطة في وسط الحافّة السفلى، ثم نقطتين على كلّ جانب.',
  [0,-1,1,-2,2].map(i=>circ(260+36*i,324,3.6,ivory,2.4)).join('')]
],finish:pair(sparkle(90,254,1.2)+sparkle(132,106,.6)+sparkle(141,365,.75))});
register({id:'dhow',level:4,title:['Dhow at sunset','محمل عند الغروب'],steps:[
 ['Mark the waterline. Draw a shallow curve along it for the bottom of the hull.','حدّد سطح الماء وارسم بمحاذاته خطّاً منحنياً قليلاً لقاع المحمل.',
  guide('M34 366H486')+line('M137 360Q268 380 371 357',5)],
 ['Lift the bow to a long sharp point on the left. Make the stern shorter and steeper.','ارفع المقدّمة إلى طرف مدبّب طويل يساراً، واجعل المؤخّرة أقصر وأشدّ ميلاً.',
  line('M137 360Q77 338 46 269M371 357Q424 336 446 267',5)],
 ['Connect the tips with a dipping curve. Repeat just below it for the rail.','صِل الطرفين بخطّ يهبط في الوسط. كرّره أسفله مباشرة لرسم حافّة المركب.',
  paint('M46 269Q236 342 446 267Q424 336 371 357Q268 380 137 360Q77 338 46 269','#ae543c')+p('M46 269Q236 342 446 267L439 286Q221 358 55 286Z',orange,5)],
 ['Draw two long planks following the curve of the rail.','ارسم لوحين طويلين يتبعان انحناءة الحافّة.',
  p('M66 302Q239 366 431 304L421 319Q235 379 81 319Z',teal,3.7)+paint('M102 338Q235 389 406 333Q393 346 370 354Q263 377 138 357Q114 348 102 338','#713c3e')],
 ['Lean the mast slightly towards the bow. Cross its top with a long slanting spar.','أمِل الصاري قليلاً نحو المقدّمة. ارسم عارضة طويلة مائلة تمرّ بأعلى الصاري.',
  p('M245 304L229 102L238 101L256 304Z','#894337',3.8)+mask('M80 221L396 34L401 42L85 229Z',sand,4.5)],
 ['Hang the sail from the spar. Curve the bottom edge out in the wind, then up to the high end.','علّق الشراع بالعارضة. ارسم الحافّة السفلى منتفخة مع الريح ثم اصعد إلى الطرف الأعلى.',
  mask('M98 221L381 54Q350 206 294 283Q177 277 98 221Z',cream,5)],
 ['Draw two bowed seams from the spar to the low corner. Keep the canvas looking full.','ارسم خطّين مقوّسين من العارضة إلى الركن السفلي ليبدو الشراع منتفخاً.',
  line('M170 179Q218 247 294 283M284 112Q280 213 294 283',3.3)+paint('M110 219L163 188Q197 244 269 272Q175 262 110 219M178 180L273 125Q246 171 253 232Q214 220 178 180',ivory)],
 ['Pull one rope from each end of the spar to the hull. Tie the low corner to the deck.','صِل طرفَي العارضة بالحبل إلى المركب واربط الركن السفلي للشراع بالسطح.',
  line('M84 226L60 274M399 39L425 274M294 283L334 298',3)+line('M256 281L272 300M244 280L237 304',2.6)],
 ['Add a short pole on the right. Wave the flag out from its tip.','ارسم سارية قصيرة على اليمين. أضف علمًا يرفرف من أعلاها.',
  line('M428 273L446 183',4)+p('M445 188Q460 185 474 190Q486 194 504 185L496 223Q482 232 466 228Q452 223 437 226Z','#dc1743',3)],
 ['Start at the top. Make five little points facing right.','ابدأ من الأعلى. ارسم خمسة رؤوس صغيرة تتّجه إلى اليمين.',
  paint('M446 189Q451 188 456 188L463 191.8L454.4 195.6L461.4 199.4L452.8 203.2L459.8 207L451.2 210.8L458.2 214.6L449.6 218.4L456.6 222.2L448 225L439 225Z',ivory)+
  line('M456 188L463 191.8L454.4 195.6L461.4 199.4L452.8 203.2L459.8 207L451.2 210.8L458.2 214.6L449.6 218.4L456.6 222.2L448 225',1.4)],
 ['Draw two loose rows of waves along the waterline. Leave gaps for reflections.','ارسم صفّين من الأمواج على سطح الماء، واترك بعض الفراغات للانعكاسات.',
  paint('M36 358Q82 380 128 358Q174 380 215 362Q258 380 305 362Q344 375 386 354Q430 375 481 353Q452 421 257 422Q74 418 36 358','#b8ede3')+line('M36 358Q82 380 128 358Q174 380 215 362Q258 380 305 362Q344 375 386 354Q430 375 481 353',4)+line('M92 387Q130 404 169 388Q200 401 251 388M320 388Q357 401 399 382',4)],
 ['Draw a round sun on the left. Pair two curves for each of three birds.','ارسم شمسًا مستديرة يسارًا. أضف ثلاثة طيور بقوسين لكلّ طائر.',
  circ(119,112,44,'#ffce60',2.7,'mask')+line('M34 79Q46 76 53 89Q56 75 72 73M146 54Q157 52 165 65Q172 48 187 50M44 146Q54 146 61 156Q67 143 78 143',3.6)],
 ['Light comes from the left. Draw a long curved fold down the shaded edge of the sail.','يأتي الضوء من اليسار. ارسم طيّة طويلة مقوّسة على حافّة الشراع المظلّلة.',
  p('M381 54Q350 206 294 283Q326 207 336 81Z','#f2c883',3)+paint('M371 103Q352 194 304 264Q347 175 352 132','#dd9157')],
 ['Shade the fold with diagonal lines. Draw them closer together as the sail narrows.','ظلّل الطيّة بخطوط مائلة. قرّب الخطوط بعضها من بعض حيث يضيق الشراع.',
  repeat(10,i=>{let t=(i+1)/11;let a=(1-t)**2,b=2*t*(1-t),c=t*t;let x=a*336+b*326+c*294,y=a*81+b*207+c*283;let xx=a*381+b*350+c*294,yy=a*54+b*206+c*283;return line('M'+x.toFixed(1)+' '+y.toFixed(1)+'L'+xx.toFixed(1)+' '+yy.toFixed(1),1.8)})],
 ['Erase the guide. Break the dark reflection below the hull into short lines, leaving bright water between them.','امسح خطّ المساعدة. قسّم انعكاس المركب الداكن إلى خطوط قصيرة تتخلّلها لمعات الماء.',line('M205 377H263M278 377H335M269 384H306M214 405H247M253 405H286M266 411H291',3)]
],finish: e(153,414,21,2.7,teal,0)+e(322,398,19,3,sea,0)+e(66,386,16,3,teal,0)+e(298,398,11,2.4,ivory,0)+e(100,375,21,3,ivory,0)+e(347,383,22,2.3,ivory,0)+e(377,378,7,2.3,ivory,0)});

const lean=svg=>g('rotate(24 260 232)',svg);
const petals=offset=>repeat(4,i=>g('rotate('+(i*90+offset)+')',p('M0 -37Q23 -19 0 0Q-23 -19 0 -37Z',cream,2.5)));
const rosette=(x,y,s,art=petals(0)+petals(45)+circ(0,0,9,gold,2.5,'mask'))=>g('translate('+x+' '+y+') scale('+s+')',art);
register({id:'oud',level:4,title:['The oud','آلة العود'],steps:[
 ['Draw a light slanting axis. Mark a broad circle low on the line for the round bowl.','ارسم محوراً مائلاً بخطّ خفيف وحدّد دائرة واسعة في أسفله لجسم العود.',
  lean(guide('M260 25V442M140 314H380')+circ(260,314,119,'none',null,'guide'))],
 ['Taper both sides of the circle into a pear shape. Keep a short flat edge for the neck.','مدّ جانبي الدائرة إلى أعلى على شكل كمثرى. اترك حافّة قصيرة مستقيمة للرقبة.',
  lean(p('M241 147C224 186 141 202 140 314C139 383 187 436 260 436C333 436 381 383 380 314C379 202 296 186 279 147Z','#f1b663',5.5)+paint('M246 157Q205 212 170 278C141 380 249 446 324 390Q397 299 310 215Q282 176 273 157Z','#ffdb94'))],
 ['Outline the wooden rim. Follow the first shape closely all the way around.','حدّد الإطار الخشبي بخطّ يتبع انحناءات الجسم من الداخل.',
  lean(line('M245 158C222 200 150 205 150 314C150 383 197 426 260 426C323 426 370 383 370 314C370 205 298 200 275 158Z',3))],
 ['Extend the short neck along your guide. Make it a little narrower at the top.','مدّ الرقبة القصيرة على طول خطّ المساعدة وضيّقها قليلاً في الأعلى.',
  lean(p('M241 147L246 82H274L279 147Z','#764139',4.5)+r(243,81,34,8,cream,1,3,'mask'))],
 ['Angle the pegbox to one side. Draw three short tuning pegs on either side.','أمِل صندوق المفاتيح إلى جانب واحد وارسم على كلّ جانب ثلاثة مفاتيح قصيرة.',
  lean(p('M246 81L236 25Q243 16 257 19L273 81Z','#804138',4)+repeat(3,i=>g('translate('+(237+i*3.4)+' '+(32+i*16)+') rotate(-11)',line('M-12 0H35',3)+e(-12,0,6.5,4.5,orange,2.8)+e(35,0,6.5,4.5,orange,2.8))))],
 ['Set a large sound hole on the axis. Draw two smaller ones just below it at equal distances.','ارسم فتحة صوت كبيرة على المحور وفتحتين صغيرتين أسفلها على بُعدين متساويين.',
  lean(circ(260,247,46,plum,4)+circ(260,247,41,sand,2)+pair(circ(195,304,21,plum,3.5)+circ(195,304,18,sand,2)))],
 ['In the big circle, draw four petals like a plus sign. Tilt it with the oud.','ارسم أربع بتلات كعلامة جمع في الدائرة الكبيرة. أمِلها مع العود.',
  lean(rosette(260,247,1,petals(0)))],
 ['Tuck a petal in each gap. Draw a small circle in the middle.','ارسم بتلة في كلّ فراغ. أضف دائرة صغيرة في الوسط.',
  lean(rosette(260,247,1,petals(45)+circ(0,0,9,gold,2.5,'mask')))],
 ['Copy the flower in the small circle on the left.','ارسم الزهرة نفسها في الدائرة الصغيرة على اليسار.',lean(rosette(195,304,.43))],
 ['Add a matching flower on the right.','ارسم زهرة مثلها على اليمين.',lean(rosette(325,304,.43))],
 ['Below the holes, draw a curved pickguard. Add a horizontal bridge across the strings’ path.','ارسم واقية منحنية تحت الفتحات، ثم أضف فرساً خشبيّاً يعترض مسار الأوتار.',
  lean(p('M210 342Q226 308 260 308Q294 308 310 342Q260 333 210 342Z','#8d473a',3.7)+r(212,365,96,17,plum,6,4)+r(227,362,66,10,ivory,2,2.5,'mask'))],
 ['Pull fine straight strings from the top of the neck down to the bridge. Spread them slightly as you go.','ارسم الأوتار بخطوط مستقيمة رفيعة من أعلى الرقبة إلى الفرس وباعِد بينها تدريجيّاً.',
  lean(repeat(6,i=>line('M'+(249+i*4.4)+' 88L'+(235+i*10)+' 366',1.6)))],
 ['Erase the guides. Mark the edge of the shadow as the bowl curves away from the light.','امسح خطوط المساعدة. حدّد حافّة الظلّ حيث ينحني جسم العود بعيداً عن الضوء.',
  lean(p('M161 363Q251 459 369 313C369 383 323 426 260 426Q184 426 161 363Z','#cb7944',2.5)+p('M161 363Q251 459 369 313C369 383 323 426 260 426Q184 426 161 363Z','#cb7944',0,'tone'))],
 ['Hatch inside the shadow. Lengthen the strokes around the deepest part of the bowl and shorten them near the ends.','ظلّل بخطوط مائلة داخل الظلّ. أطِل الخطوط في أعمق جزء من جسم العود وقصّرها عند الطرفين.',lean(repeat(14,i=>{
    const t=(i+2)/17,a=t*t,b=2*t*(1-t),c=(1-t)**2;
    const x=161*c+251*b+369*a,y=363*c+459*b+313*a;
    return line('M'+x.toFixed(1)+' '+y.toFixed(1)+'l-3 '+(4+Math.round(10*Math.sin(t*Math.PI))),1.7);
  }))]
],finish:sparkle(105,128,1)+sparkle(364,357,1)+sparkle(384,341,.54)+g('translate(400 201) rotate(8)',p('M0 31V-22L49 -34V19', 'none',5)+p('M0 -22L49 -34V-22L0 -10Z',teal,4)+e(-10,30,13,10,teal,4)+e(39,19,13,10,teal,4))});
})();
