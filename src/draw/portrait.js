// An orange tabby in soft light. The drawing uses an eye-width for spacing.
// Smooth colour is confined to the finished plate. The lesson models the
// same change of value with short strokes a child can reproduce in pencil.
(()=>{
const dark='#382735',milk='#fff8e8',chestnut='#91432a';
const el=(tag,shape,fill='none',w=3,k='')=>'<'+tag+' '+shape+' fill="'+fill+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(k?' class="'+k+'"':'')+'/>';
const p=(d,c,w,k)=>el('path','d="'+d+'"',c,w,k);
const e=(x,y,a,b,...z)=>el('ellipse','cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"',...z);
const l=(d,w=2.6)=>p(d,'none',w),paint=(d,c)=>p(d,c,0),mask=(d,c,w=2.4)=>p(d,c,w,'mask');
const duo=s=>s+'<g transform="translate(520 0) scale(-1 1)">'+s+'</g>';
const pen=(d,c,w=1.4)=>l(d,w).replace('<path ','<path stroke="'+c+'" ');
const num=x=>Math.round(10*x)/10,run=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const url=id=>'url(#tabby-'+id+')';
function grad(id,coords,...cols){
 const tag=coords.startsWith('c')?'radialGradient':'linearGradient';
 return '<'+tag+' id="tabby-'+id+'" '+coords+'>'+cols.map((v,i)=>'<stop offset="'+num(i*100/(cols.length-1))+'%" stop-color="'+v+'"/>').join('')+'</'+tag+'>';
}
const down='x1="0" y1="0" x2="0" y2="1"';
const fills='<defs>'+
 grad('coat','cx=".36" cy=".39" r=".69"','#ffdaa0','#ffca7c','#f3ac5e','#da8549','#ac572e')+
 grad('ear',down,'#b55c42','#ea9472','#f4c396','#874531')+
 grad('eye',down,'#3a4632','#7e9862','#a9bb66','#c8d47b','#f9e899')+
 grad('pupil',down,'#182132','#211626','#3b2523')+
 grad('tip',down,'#ffc09a','#e78a70','#b95a54')+
 grad('pad','cx=".45" cy=".28" r=".75"','#fff8ea','#fff1d5','#f7dfb4','#d49a6b')+
 grad('bridge','x1="0" y1="0" x2="1" y2="0"','#b96536','#f9c57e','#ffda9a','#edab60','#ba6637')+
 grad('stripe',down,'#8f4126','#ad542a','#cb7339')+'</defs>';
const axis=e(260,252,172,153,'none',1.8,'guide')+p('M260 78V420M65 234H455','none',1.9,'guide');
const ear='M108 189C94 150 73 38 91 30C110 22 168 75 194 113';
const brow='M194 113Q219 100 260 101Q301 100 326 113';
const cheek='M108 189Q94 210 88 249L83 245Q79 264 84 278L76 274Q79 296 94 312L86 310Q103 340 145 356C175 369 186 386 221 396';
const chin='M221 396Q260 411 299 396';
const fillHead='M108 189C94 150 73 38 91 30C110 22 168 75 194 113Q219 100 260 101Q301 100 326 113C352 75 410 22 429 30C447 38 426 150 412 189Q426 210 432 249L437 245Q441 264 436 278L444 274Q441 296 426 312L434 310Q417 340 375 356C345 369 334 386 299 396Q260 411 221 396C186 386 175 369 145 356Q103 340 86 310L94 312Q79 296 76 274L84 278Q79 264 83 245L88 249Q94 210 108 189Z';

const inside='M113 160Q95 98 100 48Q122 53 173 117Q148 120 134 139L134 130Q121 143 113 160Z';
const ears=duo(mask(inside,url('ear'),2.35)+l('M114 161Q110 148 111 135M119 148L117 128M136 132L150 115',1.7));
const faceTint=duo(
 paint('M97 246Q108 170 199 172Q218 177 232 212L222 203L233 227Q211 205 193 213Q148 219 97 246Z','#ffe2a9')+
 paint('M124 239Q157 265 225 240L209 284Q194 295 160 287L175 283Q136 279 118 261L131 265Z','#ffdda2')+
 paint('M143 236Q174 247 217 233L224 251Q210 286 151 262L157 261Z','#fff1cf')+
 paint('M102 286Q159 310 202 290Q184 305 158 308L165 312Q125 309 102 286Z','#f9c57b')+
 paint('M116 340Q133 343 166 332Q170 354 203 378Q132 351 116 340Z','#e99753'));
const eye='M147 227C163 205 189 203 209 218Q224 230 224 252C190 274 149 256 147 227Z';
const lid='M137 223Q145 228 156 217C179 197 221 207 225 248Q217 219 195 215Q167 209 149 232Z';
const iris='M158 218C149 242 166 261 188 261C210 261 222 243 213 222Q190 199 158 218Z';
const irisArc='M158 218C149 242 166 261 188 261C210 261 222 243 213 222';
const eyes=faceTint+duo(mask(eye,'#5c392b',3.7)+p(lid,dark,1,'solid'));
const irises=duo(p(iris,url('eye'),0)+l(irisArc,2.2));
const pupil='M189 212C173 212 170 243 188 255C204 245 205 215 189 212Z';
const dots=(c,w,k)=>[188,332].map(x=>e(x-8,223,6.1,5.7,c,w,k)+e(x+1,230,2.2,2.2,c,w,k)).join('');
const pupils=duo(p(pupil,url('pupil'),2.1,'solid'))+dots('#fffef8',1,'mask');
const bridge=paint('M216 218Q260 185 304 218L289 248Q287 285 293 301Q260 316 227 301Q233 286 231 248Z',url('bridge'))+
 duo(l('M224 251Q236 264 229 283',1.85));
const pad='M260 318C219 300 221 276 177 307Q155 324 163 347Q168 367 206 374Q235 384 260 354Z';
const padTone=paint('M188 358Q259 330 333 358L309 387Q265 416 211 390Z','#f4d5aa')+
 paint('M200 362Q251 346 320 362Q279 407 221 391Z',milk)+duo(paint(pad,url('pad')));
const nose='M232 308Q238 300 260 304Q282 300 288 308C286 318 277 316 268 328Q260 338 252 328C243 316 234 318 232 308Z';
const nostrils=duo(p('M234 310Q242 310 249 320Q237 317 234 310Z',dark,1.2,'solid'));
const mouth=l('M260 333V352',2.5)+duo(l('M260 352C247 366 220 370 200 359',3)+l('M184 353Q173 346 171 337',1.6))+
 l('M242 370Q260 376 278 370',1.65);
const whiskerDots=duo([[202,328],[216,331],[229,335],[207,339],[220,342],[205,348]].map(([x,y])=>e(x,y,1.75,1.4,'#884c32',1,'solid')).join(''));
const mStripes=duo(p('M207 158Q225 172 228 199L237 179L258 196Q242 171 234 160L231 177Z',chestnut,1.6,'mask')+
 mask('M239 104Q244 139 254 164L254 141L258 146L253 102Z',url('stripe'),1.65)+
 mask('M199 113Q213 122 223 149Q205 131 186 121Z',url('stripe'),1.65));
const bars=duo(mask('M95 244Q131 240 149 227Q122 230 97 234Z',chestnut,1.75)+
 mask('M86 266Q121 285 163 286Q123 296 94 284Z','#a54c29',1.75)+
 mask('M107 311Q133 321 166 315Q152 326 120 326Z','#b35629',1.75));
const whiskers=duo(l('M208 329Q118 294 26 308M212 339Q115 322 20 363M206 347Q122 350 53 411',1.7));
const earShade=duo(p('M110 140Q103 110 105 95Q122 117 145 122Q124 129 113 152Z','#984839',0,'tone')+
 l('M108 104L128 124M109 115L123 128M111 125L118 133',1.45));
const sideShade=p('M399 190Q430 241 430 264Q429 318 377 349L346 365Q388 327 397 291L393 295Q407 251 399 190Z','#77341b',0,'tone').replace('<path ','<path fill-opacity=".28" ')+
 run(9,i=>pen('M'+(419-i*4.7)+' '+(277+i*7.8)+'q-4 7 '+(-12-i%4*3)+' 11','#a55630',1.35));
const chinShade=p('M204 369Q236 374 260 357Q295 375 320 367Q306 389 266 387Q230 388 204 369Z','#dfb786',0,'tone')+
 run(13,i=>pen('M'+(225+5.7*i)+' '+num(372-8*Math.cos((i-6)/3.9))+'q-2 3 -6 '+(5+i%4),'#bb8054',1.25));
// Finished example. Small directional strokes suggest fur around the ears,
// brows and pads. The glints in both eyes face the same light source.
const texture=duo(
 paint('M93 42Q97 83 117 100Q106 77 102 52Q142 68 180 119L187 113Q134 45 93 42Z','#ffd68c')+
 paint('M105 65Q121 117 150 108L130 105L154 111Q142 87 105 65Z','#fcba9a')+
 run(9,i=>pen('M'+(119+i*3)+' '+(144-i*3)+'q1 -17 '+(-10+i*2)+' '+(-29+i%4*4),'#ffe5ad',1.65))+
 run(9,i=>pen('M'+(110+i*3)+' '+(153-i*3)+'q7 -9 '+(19-i%4)+' -15','#ffebbb',1.2))+
 paint('M130 198Q154 164 195 175L188 177Q200 178 211 195Q167 173 130 198Z','#ffe7ae')+
 run(6,i=>pen('M'+(154+10*i)+' '+(197-i%2*6)+'q-8 -12 '+(-22+i)+' -14','#fff2c4',1.3))+
 paint('M158 161Q176 141 206 153Q191 143 153 146Z','#cb7638')+
 paint('M198 187Q224 202 227 222Q199 193 171 193Z','#ffefc0')+
 paint('M154 220Q190 196 220 231Q192 209 154 224Z','#48301e')+
 paint('M163 249Q192 271 214 242Q211 261 187 260Q175 259 163 249Z','#dfea8d')+
 run(16,i=>{const a=.35+i*.16,x=188+Math.cos(a)*25,y=233+Math.sin(a)*24;return pen('M'+num(x)+' '+num(y)+'l'+num(-Math.cos(a)*(5+i%3))+' '+num(-Math.sin(a)*5),i%2?'#7e9347':'#f6ec9b',1.05)})+
 paint('M125 249Q146 258 149 269Q126 258 112 258Z','#df873b')+
 paint('M214 259Q233 264 225 280L230 275Q226 291 213 296L219 278L198 276Z','#efad6d')+
 paint('M188 275Q205 271 219 262L211 275L193 282L201 274Z','#fff1cf')+
 paint('M181 302Q203 274 229 286L217 288L236 300Q202 294 177 317Z','#ffebbf')+
 pen('M171 204Q159 158 135 145M181 201Q166 172 152 169','#fff8da',1.6)
);
const finish=fills+texture+dots('#fffffa',0)+
 paint('M240 307Q262 305 278 308Q261 312 240 307Z','#ffdac1')+
 duo(pen('M202 328Q115 295 26 307M212 338Q114 321 21 362M206 346Q121 349 53 410','#fff9de',1.6));
const steps=[
 ['Draw a wide oval lightly. Cross two lines just above its centre.','ارسم شكلًا بيضاويًا عريضًا بخفّة. ارسم خطّين متقاطعين فوق مركزه بقليل.',axis],
 ['Curve the forehead. Add a tall ear with a soft tip on each side.','قوّس الجبهة. أضف على كل جانب أذنًا طويلة بطرف مستدير.',paint(fillHead,url('coat'))+duo(l(ear,3.9))+l(brow,3.9)],
 ['Round both cheeks. Bring them together at a small chin.','دوّر الخدّين واجمعهما عند ذقن صغيرة.',duo(l(cheek,3.9))+l(chin,3.6)],
 ['Draw a smaller triangle in each ear. Add little tufts at the base.','ارسم مثلثًا أصغر داخل كل أذن. أضف خصلًا صغيرة عند القاعدة.',ears],
 ['Draw two almond eyes on the line. Leave one eye’s width between them.','ارسم على الخط عينين على شكل لوزتين. اترك بينهما مسافة بعرض عين.',eyes],
 ['Curve a round iris down from each upper eyelid.','ارسم قوسًا من الجفن العلوي لكل عين لتكوين القزحية.',irises],
 ['Shade a tall pupil in each eye. Leave two white dots for light.','ظلّل بؤبؤًا طويلًا في كل عين واترك نقطتين بيضاوين للّمعان.',pupils],
 ['From the inner eye corners, curve two short lines towards the nose.','من الزاوية الداخلية لكل عين، ارسم منحنى قصيرًا نحو الأنف.',bridge],
 ['Centre a soft upside-down triangle below them. Mark two nostrils.','ارسم في الوسط مثلثًا مقلوبًا مستدير الأطراف. أضف فتحتي الأنف.',padTone+mask(nose,url('tip'),2.5)+nostrils],
 ['Drop a short line from the nose. Curl the mouth up on both sides.','أنزل خطًا قصيرًا من الأنف. ارفع طرفَي الفم بقوسين.',mouth],
 ['Draw a zigzag above the eyes. Add stripes down from the forehead.','ارسم خطًا متعرّجًا فوق العينين. أضف خطوطًا على الجبهة.',mStripes],
 ['Bend three stripes around each cheek. Make the ends narrow.','ارسم ثلاثة خطوط منحنية على كل خدّ. اجعل أطرافها رفيعة.',bars],
 ['Erase the guides. Fan three whiskers out from little dots on each side.','امسح خطوط المساعدة. مدّ ثلاثة شوارب من نقاط صغيرة على كل جانب.',whiskerDots+whiskers],
 ['Shade inside each ear. Leave the tips of the tufts light.','ظلّل داخل الأذنين واترك أطراف الخصل فاتحة.',earShade],
 ['Light comes from the left. Shade the right cheek with short strokes.','الضوء من اليسار. ظلّل الخد الأيمن بخطوط قصيرة.',sideShade],
 ['Add a soft shadow under the mouth. Keep the chin light.','أضف ظلًا خفيفًا تحت الفم واترك الذقن فاتحة.',chinShade]
];
register({id:'portrait',level:4,title:['Tabby portrait','صورة قطّ مخطّط'],steps,finish});
})();
