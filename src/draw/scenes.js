(()=>{
const ink='#352942',cream='#fff2cf',white='#fffdf3',gold='#ffbd42',rose='#ee6950',mint='#48c1ac',teal='#167f81',deep='#2f4b65',blue='#80dce4',plum='#82475a',tan='#f6c18c';
const tint=(d,c,opacity)=>'<path d="'+d+'" fill="'+c+'" opacity="'+opacity+'" stroke="none"/>';
const n=x=>+x.toFixed(2), a=(f,s,c)=>' fill="'+(f||'none')+'" '+(s===0?'stroke="none"':'stroke-width="'+s+'"')+(c?' class="'+c+'"':'');
const p=(d,f,s=3,c=f&&s?'mask':'')=>'<path d="'+d+'"'+a(f,s,c)+'/>';
const e=(x,y,r,h,f,s=3,c=f&&s?'mask':'')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'"'+a(f,s,c)+'/>';
const r=(x,y,w,h,f,s=3,b=0,c=f&&s?'mask':'')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+b+'"'+a(f,s,c)+'/>';
const l=(d,s=2.5)=>p(d,null,s),q=(d,f)=>p(d,f,0),path=(...pts)=>'M'+pts.map(pt=>pt.map(n).join(' ')).join('L');
const poly=(pts,f,s=3,c)=>p(path(...pts)+'Z',f,s,c),g=(content,x,y,s=1)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+content+'</g>';
const guide=d=>p(d,null,2,'guide'),vp=(x,y)=>e(x,y,4,4,ink,2,'guide');
const loop=(m,fn)=>Array.from({length:m},(_,i)=>fn(i)).join('');
const cloud=(x,y,s)=>g(p('M-50 0Q-48 -22 -25 -16C-22 -45 20 -48 24 -20Q47 -24 51 0Z',white,2),x,y,s);
const gull=(x,y,s)=>g(l('M-12 -4Q-4 -6 0 2Q5 -7 13 -5',2.7),x,y,s);
const sun=(x,y,s)=>e(x,y,s,s,gold,2.5)+e(x-s*.3,y-s*.3,s*.2,s*.17,'#ffe496',0);
const plant=(x,y,s)=>g(
 p('M-7 -9Q-35 -11 -37 -36Q-19 -37 -6 -23Q-20 -50 -3 -66Q11 -52 6 -30Q23 -52 34 -45Q35 -26 17 -19Q37 -25 41 -15Q23 -3 8 -6Z',mint,3)+
 l('M-3 -50L1 -9M24 -36L4 -9M-27 -30L-7 -9',2)+
 p('M-27 -10H28L20 29Q0 34 -19 29Z','#ed8c52',3.5)+q('M-24 -7L-17 27L-3 28L-10 -5Z',rose)+
 r(-31,-14,62,12,'#ffcc75',3.5,4)+l('M-19 8L-12 15L-4 8L4 15L12 8L19 15',2.2),x,y,s);
const frame=()=>r(21,20,478,424,null,4,2);
const lesson=(id,title,steps,finish='')=>register({id,level:5,title,steps,finish});

// One-point perspective. Distances from the horizon scale with distance from the vanishing point.
{
 const Y=250, side=(dir,d,v)=>[260+dir*d,Y+v*d];
 const block=(dir,d0,d1,top,bottom,c,w=3)=>poly([side(dir,d0,top),side(dir,d1,top),side(dir,d1,bottom),side(dir,d0,bottom)],c,w);
 function opening(dir,d0,d1,t,b,c,bars=false) {
  const m=(d0+d1)/2;
  const z=(d,v)=>side(dir,d,v).map(n).join(' ');
  const w=d0>130?3:2;
  return p('M'+z(d0,b)+'L'+z(d0,t+.14)+'C'+z(d0,t-.07)+' '+z(d1,t-.07)+' '+z(d1,t+.14)+'L'+z(d1,b)+'Z',c,w)+
    (bars?l('M'+z(m,t)+'L'+z(m,b)+'M'+z(d0,t+.17)+'L'+z(d1,t+.17),w*.85):'');
 }
 const roof=(dir,d0,d1,t)=>block(dir,d0,d1,t,t+.06,cream)+block(dir,d0,d1,t+.06,t+.13,'#79445b',0).replace('stroke="none"','stroke="none" opacity=".25"');
 const house=(dir,d0,d1,t,c)=>block(dir,d0,d1,t,.608,c)+roof(dir,d0,d1,t);
 const mid=(dir)=>opening(dir,108,133,-.69,-.29,deep,true)+opening(dir,92,115,-.06,.608,teal)+opening(dir,62,76,-.68,-.25,deep)+opening(dir,65,79,.01,.608,plum);
 const flags=()=>{
  let out=l('M64 80Q274 136 484 78',2.4);
  const pos=t=>[64+420*t,80+112*t-114*t*t];
  for(let i=0;i<9;i++){
   let d=.14+i*.071;
   const A=pos(d),B=pos(d+.068),C=pos(d+.034);
   out+=poly([A,B,[C[0]+(B[1]-A[1])*.55,C[1]+19]], [rose,gold,teal,cream][i%4],2);
  }return out+e(64,80,3.6,3.6,plum,2)+e(484,78,3.6,3.6,plum,2);
 };
 lesson('street',['Seaside lane','زقاق على البحر'],[
  ['Draw a square frame and a horizon just below the middle. Mark the vanishing point at its centre.','ارسم إطاراً مربعاً وخط الأفق أسفل المنتصف بقليل. ضع نقطة التلاشي في وسط الخط.',r(21,20,478,424,blue,0)+frame()+guide('M21 250H499')+vp(260,250)],
  ['Draw four light rays from the dot. The top pair guide the roofs and the lower pair guide the street.','ارسم أربعة خطوط خفيفة من النقطة. الخطّان العلويان للسقوف والسفليان لحافّتي الشارع.',guide('M21 30L260 250L499 30M21 395L260 250L499 395')],
  ['Leave a gap for the sea. Draw the two far houses with vertical sides and sloping roofs.','اترك فراغاً للبحر. ارسم بيتين بعيدين بجوانب عمودية وسقفَين مائلين.',house(-1,56,87,-1.12,'#ffd49c')+house(1,56,87,-1.22,'#f6a496')],
  ['Add the middle pair. Their bottom edges follow the same guides.','أضف البيتَين الأوسطَين. اجعل الحافّتين السفليتين تتبعان الخطّين نفسيهما.',house(-1,87,151,-.84,'#f39e82')+house(1,87,151,-.96,cream)],
  ['Make the nearest walls the widest. Draw a narrow band along each roof.','اجعل الجدارين الأقرب أعرض الجدران. ارسم شريطاً ضيقاً بمحاذاة كل سقف.',house(-1,151,239,-.92,'#ffdba2')+house(1,151,239,-.79,'#f5aa83')],
  ['Join the bases of the far houses. Extend a narrow pavement on each side toward you.','صِل قاعدتي البيتَين البعيدين. مدّ رصيفاً ضيّقاً من كل جانب نحوك.',poly([[204,284],[316,284],[499,395],[499,444],[21,444],[21,395]],'#ffdea2',2.7)+poly([[21,395],[204,284],[216,284],[21,433]],'#fff1cb',3)+poly([[499,395],[316,284],[304,284],[499,433]],'#edb78e',3)],
  ['Draw a tall arch on each side. Let the bottom of each door follow the pavement.','ارسم قوساً عالياً على كل جانب. اجعل أسفل كل باب يتبع الرصيف.',opening(-1,168,218,-.12,.608,teal,true)+opening(1,175,222,-.07,.608,plum,true)+e(59,322,4,4,gold,2)+e(449,324,4,4,gold,2)],
  ['Place one arched window above each door. Tilt the sill toward the vanishing point.','ضع نافذة مقوّسة فوق كل باب. أمِل عتبتها نحو نقطة التلاشي.',opening(-1,170,216,-.67,-.3,deep,true)+opening(1,177,219,-.58,-.24,deep,true)+block(-1,165,221,-.3,-.25,cream)+block(1,172,224,-.24,-.19,cream)],
  ['Repeat the arches farther away. Shrink both their width and height.','كرّر الأقواس في البيوت الأبعد. قلّل العرض والارتفاع معاً.',mid(-1)+mid(1)],
  ['Hang a curved string across the lane. Space small triangular flags along it.','علّق حبلاً منحنياً بين جانبي الزقاق. وزّع عليه أعلاماً مثلثة صغيرة.',flags()],
  ['Draw the sea at the horizon. Add a tiny sailboat inside the opening.','ارسم البحر عند الأفق. أضف قارباً شراعياً صغيراً في الفراغ بين البيوت.',r(204,250,112,34,'#3db7bf',2)+p('M238 261H281L274 269H245Z',rose,2)+p('M257 257V224L238 257ZM262 257V230L277 257Z',white,2)+l('M216 266h13M273 275h23M292 257h10',1.6)],
  ['Add the sun, a cloud and two birds. Keep the sky open around the boat.','أضف الشمس وسحابة وطائرين. اترك السماء حول القارب واسعة.',sun(275,66,29)+cloud(219,88,.83)+gull(253,209,.73)+gull(282,197,.6)],
  ['Draw paving lines across the road. Leave larger gaps between them as you come closer.','ارسم خطوط البلاط عبر الطريق. زِد المسافات بينها كلما اقتربت منك.',l('M183 309H337M147 337H373M92 378H428M34 423H486M242 284L158 444M278 284L362 444',1.65)],
  ['Erase the guides. Trace the right wall’s base. Slant a line beside it.','امسح خطوط المساعدة. تتبّع أسفل الجدار الأيمن وارسم بجانبه خطًّا مائلًا.',l('M316 284L499 395',2.7)+l('M243 284L421 442',1.4).replace('stroke-width','stroke="#aa796a" stroke-width')],
  ['Shade between the two lines with short slanting strokes.','ظلّل بين الخطّين بخطوط قصيرة مائلة.',p('M316 284L499 395V442H421L243 284Z','#634978',0,'tone').replace('fill=', 'opacity=".26" fill=')+loop(9,i=>l('M'+(333+7*i)+' '+(350+3*i)+'l-8 10',1.3))],
  ['Add a pot of leaves by each doorway. Make the farther pot smaller.','أضف أصيصاً بأوراق قرب كل باب. اجعل الأصيص الأبعد أصغر.',e(108,400,53,8,'#b6785e',0)+e(377,351,36,6,'#9a7374',0)+plant(92,370,1.02)+plant(383,333,.6)]
 ],frame());
}
// The room shares one point. Horizontal furniture stays frontal and floorboards recede.
{
 const cushion=(x,y,s,c)=>g(p('M-18 -20Q4 -14 20 -22Q16 -7 22 16Q5 15 -16 22Q-13 3 -18 -20Z',c,3.4)+p('M-8 0L1 -10L10 0L1 10Z',cream,2.4),x,y,s);
 const book=(x,y,w,h,c,t=0)=>'<g transform="translate('+x+' '+y+') rotate('+t+')">'+r(0,-h,w,h,c,2.4,1.2)+l('M1 '+(-h+7)+'h'+(w-2),1.4)+'</g>';
 const row=y=>book(391,y,12,40,rose)+book(403,y,11,32,gold)+book(415,y,10,37,teal)+book(438,y,11,40,'#e7a6ae',-17);
 const pendant=p('M242 93Q245 59 276 58Q307 59 310 93Z',gold,3.6)+e(276,93,34,7,cream,3.4)+e(276,95,8,8,white,2.6);
 lesson('room',['Reading nook','ركن القراءة'],[
  ['Draw the frame. Centre a smaller rectangle inside it for the back wall.','ارسم الإطار ثم ارسم داخله مستطيلاً أصغر للجدار الخلفي.',r(21,20,478,424,'#ffedca',0)+frame()+r(126,118,268,189,'#fff6db',3.4)],
  ['Mark a dot in the middle of the wall. Draw guides from it through all four corners of the wall.','ضع نقطة في منتصف الجدار. ارسم منها خطوطاً خفيفة تمرّ بزواياه الأربع.',guide('M21 44L499 381M499 44L21 381')+vp(260,212.5)],
  ['Darken only the parts outside the rectangle to form the side walls.','غمّق أجزاء الخطوط خارج المستطيل فقط ليظهر الجداران الجانبيان.',p('M21 20H499V44L394 118H126L21 44Z','#ffdcab')+p('M21 381L126 307H394L499 381V444H21Z','#ebaa76')+q('M395 121L497 47V377L395 305Z','#ffd5ac')],
  ['Aim each floorboard seam at the dot. Stop at the base of the wall.','وجّه فواصل ألواح الأرضية نحو النقطة وتوقّف عند قاعدة الجدار.',l('M21 433L158 307M133 444L208 307M260 444V307M387 444L312 307M499 433L362 307M118 345H187M336 351H413M260 401H363',2.2)],
  ['Draw a window on the back wall. Repeat the rectangle just inside the frame.','ارسم نافذة على الجدار الخلفي. كرّر شكل المستطيل داخل إطارها.',r(150,140,126,124,cream,3.5,2)+r(159,149,108,103,blue,2.7)],
  ['Fit the sun and two overlapping hills inside the window. Add a vertical divider.','ارسم الشمس وتلّين متداخلين داخل النافذة. أضف فاصلاً عمودياً.',sun(237,173,15)+p('M159 201Q195 167 242 226L267 223V252H159Z','#67c3a6',2.3)+p('M160 236Q212 238 267 192V252H160Z',teal,2.3)+r(209,149,7,103,white,2.4)+r(143,258,140,9,tan,2.8,2)],
  ['Run the two short sides of a rug toward the dot. Make the near edge wider.','وجّه جانبي السجادة القصيرين نحو النقطة. اجعل حافّتها القريبة أعرض.',p('M165 322H355L444 424H76Z','#e78976',3.4)+p('M171 331H349L416 412H104Z','#ffd790',2.4)],
  ['Add three diamonds to the rug. Draw a long oval shadow under the chair.','أضف ثلاثة معيّنات على السجادة. ارسم ظلّاً بيضاوياً طويلاً تحت الكرسي.',loop(3,i=>g(p('M-27 0L0 -13L27 0L0 13Z',cream,2.7)+p('M-9 0L0 -5L9 0L0 5Z',teal,1.9),187+i*73,388))+e(228,345,108,13,'#c77156',2)],
  ['Draw two short wooden feet and a tall chair back with rounded corners.','ارسم قدمين خشبيتين قصيرتين ثم مسنداً عالياً بزوايا مستديرة.',p('M150 320H169L163 345H150ZM267 320H285V345H273Z',plum,3.6)+r(142,225,150,99,'#3eaba3',4,29)+r(154,238,126,70,'#70d6bc',2.8,21)],
  ['Place a thick seat in front. Round off the two armrests like little loaves.','ارسم مقعداً سميكاً في الأمام. اجعل مسندَي الذراعين مثل رغيفين صغيرين.',r(148,284,140,44,teal,3.7,9)+r(147,281,140,27,'#98e3c8',3.5,12)+r(126,263,36,65,'#49c3ae',4,16)+r(273,263,36,65,'#49c3ae',4,16)],
  ['Tuck a cushion into one corner. Give its edges a gentle inward curve.','ضع وسادة في إحدى الزاويتين. اجعل حافّاتها تنحني إلى الداخل قليلاً.',cushion(188,263,1.2,rose)+e(235,261,3.5,3.5,teal,2)+e(256,261,3.5,3.5,teal,2)],
  ['For the bookcase, draw a rectangle and angle the left side back toward the dot.','ارسم مستطيلاً لخزانة الكتب. أمِل حافّتي جانبها الأيسر باتجاه النقطة.',p('M369 186L338 194V306L369 345Z','#ae6856',3.6)+r(369,186,98,159,'#da8759',3.6)+r(380,198,76,133,'#80475b',2.8)+r(379,258,78,10,tan,2.7)],
  ['Stand books on both shelves. Vary their height and let one lean over.','صفّ الكتب على الرفّين. نوّع ارتفاعاتها وأمِل أحدها قليلاً.',row(258)+row(331)],
  ['Hang a dome lamp from the ceiling. Place a leafy pot on the bookcase.','علّق مصباحاً نصف كروي من السقف. ضع أصيصاً فوق خزانة الكتب.',l('M276 20V59',3.4)+pendant+plant(415,169,.54)],
  ['Add a floor lamp with a flared shade. Erase the guides, then shade the right wall.','أضف مصباحاً أرضياً بغطاء يتّسع من الأسفل. امسح خطوط المساعدة وظلّل الجدار الأيمن.',e(88,358,29,7,'#ba6c54',3)+r(84,204,8,150,deep,3)+p('M65 159H111L131 216H45Z',gold,3.8)+l('M75 169L64 207M104 169L115 207M112 216V244',2.5)+e(112,246,3.5,3.5,rose,2)+loop(6,i=>l('M'+(441+8*i)+' 137l10 -17',1.45))]
 ],q('M86 162H109L125 211H102Z','#f59730')+q('M461 190H465V341H461Z','#ffa570')+tint('M23 386L114 320L142 323L89 375Z','#67365e',.16)+frame());
}
// A Gulf wind tower. Each face is projected towards its own vanishing point.
{
 const P=(dir,t,y)=>[258+(dir<0?-235:239)*t,257+(y-257)*(1-t)];
 const z=(dir,t,y)=>P(dir,t,y).map(n).join(' ');
 const face=(dir,u,v,a,b,c,w=3)=>poly([P(dir,u,a),P(dir,v,a),P(dir,v,b),P(dir,u,b)],c,w);
 const band=(a,b,c,d,w=3)=>face(-1,0,.48,a,b,c,w)+face(1,0,.39,a,b,d,w);
 const lattice=(dir,t,dt)=>face(dir,t,t+dt,88,199,deep)+
  l(path(P(dir,t,88),P(dir,t+dt,199))+path(P(dir,t+dt,88),P(dir,t,199)),2.5);
 const notch=(dir,t,w)=>p('M'+z(dir,t,373)+'L'+z(dir,t,316)+'Q'+z(dir,t,292)+' '+z(dir,t+w/2,280)+'Q'+z(dir,t+w,292)+' '+z(dir,t+w,316)+'L'+z(dir,t+w,373)+'Z',teal,3.2);
 const bolt=(dir,t)=>poly([P(dir,t,212),P(dir,t+.02,222),P(dir,t,232),P(dir,t-.02,222)],gold,1.7);
 const peg=(dir,t)=>{const [x,y]=P(dir,t,249);return p('M'+x+' '+y+'l'+dir*17+' -2v5l'+(-dir*17)+' 2Z',plum,2.1)};
 const palm=(x,y,s)=>g(
  p('M-12 3Q6 -48 -2 -114L5 -114Q18 -49 8 3Z','#b5764d',3.5)+l('M-8 -12L9 -18M-4 -31L10 -36M-3 -48L9 -54M0 -66L9 -71M2 -85L8 -90',2.3)+
  p('M0 -107Q-18 -152 -57 -139Q-19 -133 0 -107Q34 -158 57 -139Q27 -139 0 -107Z',mint,3)+
  p('M1 -105Q-49 -141 -73 -96Q-29 -112 1 -105Q51 -140 71 -101Q28 -114 1 -105Z',teal,3)+
  p('M0 -108Q-49 -113 -48 -60Q-28 -87 0 -108Q39 -117 48 -67Q27 -90 0 -108Z','#6dc497',3)+e(-5,-104,7,7,tan,2.8)+e(6,-107,6,6,tan,2.8),x,y,s);
 lesson('tower',['The wind tower','برج الهواء'],[
  ['Place two vanishing points at opposite ends of a low horizon. Draw the nearest corner upright between them.','ضع نقطتي تلاشي عند طرفَي خط أفق منخفض. ارسم الحافّة الأقرب عموديّاً بينهما.',r(21,20,478,424,'#abe6e7',0)+frame()+guide('M23 257H497')+vp(23,257)+vp(497,257)+l('M258 47V390',3.7)],
  ['Lightly connect the top and bottom of the corner to both dots.','صِل أعلى الحافّة وأسفلها بكلتا النقطتين بخطوط خفيفة.',guide('M23 257L258 47L497 257L258 390Z')],
  ['Decide how wide the left wall should be. Close it with a vertical line between the guides.','حدّد عرض الجدار الأيسر. أغلقه بخط عمودي بين خطّي المساعدة.',face(-1,0,.48,47,390,'#ffe3a4',3.8)],
  ['Make the right wall a little narrower. Keep its far edge upright, too.','اجعل الجدار الأيمن أضيق قليلاً. أبقِ حافّته البعيدة عمودية أيضاً.',face(1,0,.39,47,390,'#e39964',3.8)],
  ['Wrap two bands around the tower. Each half points to the dot on its own side.','ارسم شريطين حول البرج. وجّه كل نصف إلى النقطة التي على جانبه.',band(47,64,cream,'#f7b77a')+band(239,254,cream,tan)],
  ['Draw two tall openings for the breeze on the left. Cross each with two diagonal beams.','ارسم فتحتين طويلتين للهواء في اليسار. أضف عارضتين متقاطعتين داخل كل فتحة.',lattice(-1,.055,.18)+lattice(-1,.28,.145)],
  ['Fit two smaller openings on the right. Match the top and bottom heights at the corner.','ارسم فتحتين أضيق في اليمين. اجعل حدود الفتحات تلتقي عند الارتفاع نفسه على الزاوية.',lattice(1,.05,.14)+lattice(1,.226,.12)],
  ['Draw a pointed arch on each wall. Put the tip above the centre of its base.','ارسم قوساً مدبّباً في كل جدار. اجعل رأس القوس فوق منتصف قاعدته.',notch(-1,.108,.244)+notch(1,.084,.215)+l(path(P(-1,.23,280),P(-1,.23,373))+path(P(1,.192,280),P(1,.192,373)),2.3)+band(373,390,tan,'#bb7855')],
  ['Between the openings and the band, repeat a row of small diamond shapes.','وزّع صفّاً من المعيّنات الصغيرة بين الفتحات والشريط.',loop(5,i=>bolt(-1,.067+i*.088))+loop(4,i=>bolt(1,.067+i*.083))],
  ['Let short wooden beams stick out of the band. Space them more tightly toward the far edges.','أضف عوارض خشبية قصيرة تبرز من الشريط. قلّل المسافات بينها قرب الحواف البعيدة.',[.09,.225,.334,.424].map(t=>peg(-1,t)).join('')+[.08,.215,.318].map(t=>peg(1,t)).join('')],
  ['Draw the courtyard below the horizon. Follow the two bottom edges where the ground meets the tower.','ارسم الفناء أسفل الأفق. اتبع الحافّتين السفليتين حيث تلتقي الأرض بالبرج.',p('M21 291H145.2V326.16L258 390L351.21 338.13V291H499V444H21Z','#f8d297',2.8)+p('M21 257H145V276H21ZM352 257H499V276H352Z',mint,2.3)],
  ['Add a small palm on the right and a larger one on the left. Curve their leaves out from a single point.','أضف نخلة صغيرة يميناً وأخرى أكبر يساراً. اجعل سعف كل نخلة ينحني من نقطة واحدة.',e(81,372,48,6,'#cc9363',1.8)+e(426,324,39,5,'#cc9363',1.8)+palm(83,369,.83)+palm(427,321,.68)],
  ['Place the sun high on the left. Balance it with a cloud and birds on the other side.','ضع الشمس في أعلى اليسار. ارسم سحابة وطيوراً على الجانب الآخر للتوازن.',sun(88,99,35)+cloud(406,111,.9)+gull(385,149,.85)+gull(419,159,.6)+gull(140,66,.7)],
  ['Erase the guides. Hatch the darker wall and extend its shadow away from the sun.','امسح خطوط المساعدة. ظلّل الجدار الأغمق بخطوط مائلة ومدّ ظلّه بعيداً عن الشمس.',p('M258 390L351.21 338.13L476 356L368 413Z','#cd8e69',2.8)+loop(9,i=>l('M'+(275+i*7)+' '+(259+i*.04)+'l-6 9',1.6))+loop(5,i=>l('M'+(87+i*17)+' '+(414-i*4)+'l7 -2',2))]
 ],frame());
}
// A layered coastal landscape. Far forms stay quieter and less detailed than the foreground.
{
 const light=(y,w,h)=>poly([[351-w,y],[351+w,y],[351+w+h*.114,y+h],[351-w-h*.114,y+h]],rose,3.1);
 const grass=(x,y,s)=>g(q('M-29 0Q-33 -18 -9 -2Q-34 -44 -6 -14Q-6 -55 4 -19Q19 -40 14 -12Q27 -24 30 -15Q32 -7 20 0Z',teal),x,y,s);
 const bloom=(x,y,s)=>g(l('M0 3Q5 -19 0 -32',2.8)+p('M2 -15Q24 -28 17 -18Q14 -11 2 -15M2 -8Q-24 -29 -14 -14Q-11 -8 2 -8Z',mint,2.7)+e(0,-34,8,8,gold,2.3)+e(0,-34,3,3,rose,0),x,y,s);
 const wave=(x,y,s)=>g(l('M0 0q7 5 14 0q7 5 14 0',2.5),x,y,s);
 lesson('lighthouse',['Lighthouse bay','خليج المنارة'],[
  ['Frame your view. Set the horizon a little below centre and sketch a faint vertical line on the right third.','حدّد إطار المشهد. ارسم الأفق أسفل المنتصف بقليل وخطّاً عمودياً خفيفاً عند الثلث الأيمن.',r(21,20,478,424,'#93e1e8',0)+frame()+guide('M21 239H499M351 20V444')+r(21,239,478,205,'#3cbbbf',2.8)],
  ['Draw a large morning sun in the open sky on the left. Overlap one edge with a cloud.','ارسم شمس الصباح كبيرة في سماء الجهة اليسرى. اجعل سحابة تغطّي جزءاً منها.',sun(137,92,46)+cloud(87,126,1.03)+cloud(223,78,.71)],
  ['Sketch distant peaks. Keep the outlines soft and let them meet the sea.','ارسم قمماً بعيدة بخطوط رقيقة تنتهي عند البحر.',p('M21 206L51 183L76 193L130 151L157 166L176 163L272 239H21Z','#92afc7',2.3)+q('M130 154L135 175L118 172L75 195Z',cream)+p('M499 148L446 189L432 178L372 239H499Z','#92afc7',2.3)],
  ['Bring a darker headland in from the left. Stop just below the horizon to make it look closer.','ارسم رأساً صخرياً أغمق من اليسار. توقّف أسفل الأفق بقليل ليبدو أقرب.',p('M21 207Q62 198 93 224L133 230L156 255H21Z','#487e94',3)+p('M21 203Q61 180 100 215L130 220L136 230L91 225Q54 202 21 213Z',mint,2.6)],
  ['Build the near cliff with large broken angles. Set its base well below the distant shore.','شكّل الجرف القريب بزوايا كبيرة غير منتظمة. اجعل قاعدته أخفض بكثير من الشاطئ البعيد.',p('M499 210L422 226L386 216L323 225L273 237L258 265L263 285L232 321L192 336L181 360H499Z','#8e6270',3.8)+p('M274 238L298 254L284 311L301 320L270 360H181L192 336L232 321L263 285L258 265Z','#d5836c',3.3)],
  ['Lay a winding strip of grass over the cliff. Leave a level patch for the tower.','ارسم شريط عشب متعرّجاً فوق الجرف. اترك مساحة مستوية للمنارة.',p('M258 265Q245 229 281 221Q294 204 324 206H405Q431 184 455 197Q482 178 499 184V289Q427 242 371 258Q314 237 282 254Z','#9dcc77',3.6)],
  ['Use the vertical guide as the centre of the lighthouse. Make its base wider than its top.','اجعل الخط العمودي محور المنارة. ارسم القاعدة أعرض من القمّة.',p('M322 109H380L394 232Q353 240 308 232Z',white,3.8)],
  ['Wrap two red stripes around the tower. Follow the slant on both sides.','أحط المنارة بشريطين أحمرين يتبعان ميل الجانبين.',light(135,32,22)+light(183,37.4,22)],
  ['Balance a small lantern room on a wide ledge. Divide its glass into three panes.','ارسم غرفة المصباح فوق شرفة عريضة. قسّم الزجاج إلى ثلاثة ألواح.',r(308,98,86,14,deep,3.3,2)+r(327,63,48,35,'#ffdb75',3.7)+l('M340 63V98M362 63V98',3.1)+e(351,81,7,7,white,2.5)],
  ['Cap the lantern with a pointed roof. Add a small arched door and a round window below.','غطِّ المصباح بسقف مدبّب. أضف في البرج باباً مقوّساً صغيراً ونافذة مستديرة.',p('M317 64L351 39L385 64Z',rose,3.6)+e(351,38,4.5,4.5,gold,2.3)+p('M339 234V213Q351 194 363 213V234Z',teal,3)+e(351,170,7.4,7.4,deep,2.8)],
  ['Curve the path away from the door. Widen it gradually as it comes toward you.','مدّ الممرّ من الباب بخطوط منحنية. زِد عرضه تدريجياً كلما اقترب منك.',p('M345 236Q417 243 427 262L497 287Q463 240 359 235Z','#ffdc96',2.3)],
  ['Draw a tiny boat in the bay. Use two uneven triangles to show the sails catching the wind.','ارسم قارباً صغيراً في الخليج. شكّل الشراعين بمثلثين مختلفين كأنّ الريح تدفعهما.',p('M92 317H170L157 329H106Z',rose,3)+p('M130 312V260L98 312ZM136 312V273Q154 284 161 312Z',cream,3)],
  ['Add short ripples near the boat and two curved birds above the cliffs.','أضف تموّجات قصيرة قرب القارب وطائرين بخطوط منحنية فوق الجروف.',wave(59,287,.68)+wave(175,281,.54)+wave(202,302,.75)+wave(76,336,1.1)+wave(115,355,1.4)+wave(166,371,1.25)+wave(189,264,.51)+gull(232,145,1.15)+gull(270,117,.84)],
  ['Draw two curvy banks across the bottom. Keep the boat in view.','ارسم ضفّتين منحنِيَتَين أسفل المشهد. اترك القارب ظاهرًا.',p('M21 349Q79 351 139 397Q212 396 304 339Q399 275 499 298V444H21Z','#72be85',3.7)+p('M21 411Q71 375 152 414Q265 466 380 383Q446 349 499 369V444H21Z','#35988b',3.5)],
  ['Draw a flower on the left. Give it two leaves and a round top.','ارسم زهرة يسارًا بساق وورقتين ودائرة في الأعلى.',grass(64,398,1.05)+grass(455,354,.98)+bloom(94,408,1.17)],
  ['Add a smaller flower beside it. Put three on the right.','أضف زهرة أصغر بجانبها. ارسم ثلاث زهرات على اليمين.',bloom(47,397,.74)+bloom(405,381,1.4)+bloom(437,388,1.08)+bloom(466,396,1.25)],
  ['Remove the guides. Shade the right edge of the lighthouse and add slanting cracks to the rocks.','امسح خطوط المساعدة. ظلّل الجانب الأيمن من المنارة وأضف شقوقاً مائلة في الصخر.',tint('M365 114H378L392 230L373 233Z','#514975',.24)+loop(9,i=>l('M'+(373+i*1.24)+' '+(128+i*11)+'l-7 6',1.5))+l('M272 271L277 286L268 307M208 342L233 336L247 323M330 268L317 298M373 270L356 299L359 308',2.7)]
 ],q('M171 242H251V246H171ZM33 311H70V315H33ZM140 340H173V344H140ZM124 364H144V367H124Z','#bdfff3')+tint('M362 233L393 231L451 215L420 211Z',teal,.28)+frame());
}
})();
