(()=>{
const K='#352942', cream='#fff6df';
const attr=(c,w,kind='')=>
 ' fill="'+c+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(kind?' class="'+kind+'"':'');
const p=(d,c='none',w=4,k='')=>'<path d="'+d+'"'+attr(c,w,k)+'/>';
const e=(x,y,a,b,c='none',w=4,k='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attr(c,w,k)+'/>';
const m=(d,c,w=4)=>p(d,c,w,'mask'), oval=(x,y,a,b,c,w=4)=>e(x,y,a,b,c,w,'mask');
const g=d=>p(d,'none',2.3,'guide'),ge=(x,y,a,b)=>e(x,y,a,b,'none',2.3,'guide');
const color=(d,c)=>p(d,c,0), dot=(x,y,r,c)=>e(x,y,r,r,c,0);
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');

const line=(d,w=3)=>p(d,'none',w);
const fmt=x=>+x.toFixed(1);const pair=s=>s+'<g transform="translate(520 0) scale(-1 1)">'+s+'</g>';
const fur='#f4a052', light='#ffd38b', white='#fff4d8', rust='#a24a2d', copper='#d77134';
const ears='M106 204C75 135 71 31 88 30Q154 44 204 117L173 183Z';
const head='M260 94C205 92 147 118 119 158Q98 184 92 219L83 213Q87 236 81 252L75 246Q75 276 65 292L74 289L71 306Q93 331 125 351L122 356Q147 371 182 384Q203 397 217 407Q255 430 303 407Q324 390 338 384Q375 371 398 354L393 350Q426 330 449 306L446 290L455 293Q445 270 446 249L439 254Q433 235 438 212L429 219Q422 185 401 158C371 118 314 92 260 94Z';
const eye='M117 210Q147 184 187 196Q223 205 233 249Q199 272 165 261Q131 250 117 210Z';
const iris='M148 195C127 232 150 264 182 264C212 264 229 236 211 209Q184 187 148 195Z';
const slit='M181 198C202 219 200 245 181 258C162 240 161 219 181 198Z';
const reflections=many(2,i=>{let x=i?339:181;return oval(x-14,211,9.5,9.5,'#fffefa',1.8)+oval(x-2,222,3.2,3.2,'#fffefa',1.4)});
const muzzle='M260 304C225 274 184 285 169 323Q160 348 172 357L174 350Q183 374 207 376L204 371Q233 383 260 358Q286 383 315 371L313 376Q336 374 346 350L348 357Q361 336 351 320C335 285 294 275 260 304Z';
const bridge=pair(line('M231 243Q237 254 231 266L237 263L232 280',2.7));
const stripes=pair(m('M235 97Q233 134 253 160L247 138L257 157Q249 122 251 96Z',rust,2.5)+m('M178 114Q208 128 218 168Q193 139 158 126Z',rust,2.3));
const faceBars=pair(m('M96 200Q105 230 138 246Q106 244 90 226Z',rust,2.7)+m('M80 260Q115 273 150 269Q124 285 77 278Z',rust,2.7)+m('M79 299Q111 288 139 294Q108 294 89 310Z',rust,2.4));
const whisk=pair(line('M213 328Q113 303 27 334M212 338Q111 328 31 368M216 349Q113 358 62 402',2.1));
const cheekHatch=many(7,i=>line('M'+(362+i*2)+' '+(314+i*3)+'l'+(19-i)+' '+(3-i%2),1.6));
const chinHatch=many(11,i=>line('M'+(242+i*5)+' '+fmt(410-i*i*.13)+'l12 -13',1.6));
const chinCross=many(9,i=>line('M'+(260+i*5)+' '+fmt(406-i*i*.18)+'l-9 -10',1.15));
const nose='M228 307Q260 298 292 307C291 320 276 320 268 333Q260 341 252 333C245 320 228 321 228 307Z';
register({id:'portrait',level:4,title:['Tabby portrait','صورة قطّ مخطّط'],steps:[
 ['Sketch a broad oval. Run a line down the middle and a second line across for the eyes.','ارسم شكلاً بيضاوياً عريضاً بخطّ خفيف. قسّمه بمحور رأسي وخطّ أفقي للعينين.',ge(260,255,179,162)+g('M260 73V436M67 229H453')],
 ['Raise two tall ears above the oval. Round the tips slightly.','ارسم أذنين طويلتين فوق الشكل البيضاوي ودوّر طرفيهما قليلاً.',pair(m(ears,fur,4.6))],
 ['Follow the inner edges of the ears. Break the line into small tufts near the base.','تتبّع الحافّة الداخلية لكلّ أذن وحوّل الخطّ إلى خصل صغيرة قرب القاعدة.',pair(m('M116 171Q92 105 98 52Q144 79 176 128L143 161L141 134L133 152L124 133Z','#eb8a72',3.4))],
 ['Curve over the forehead and around both cheeks. Taper the jaw to a short rounded chin.','ارسم منحنى فوق الجبهة وحول الخدّين. ضيّق الفكّ تدريجياً حتى تصل إلى ذقن قصيرة مستديرة.',m(head,fur,5.2)],
 ['Shape two almond eyes on the guide. Lift the outside corners and thicken the upper lids.','ارسم عينين لوزيّتين على الخطّ الأفقي. ارفع الزاويتين الخارجيتين وغلّظ الجفنين العلويين.',pair(m(eye,'#405152',4.4)+p('M108 194Q125 201 144 195Q205 174 233 248Q196 176 119 214Z',K,2.5,'solid'))],
 ['Fit a round iris inside each eye. Let the upper lid hide part of the circle.','ارسم قزحية مستديرة داخل كلّ عين واترك جزءاً منها خلف الجفن العلوي.',pair(m(iris,'#65bd8a',3.3))],
 ['Darken the tall pupils. Leave a round glint at the upper left of both eyes.','ظلّل البؤبؤين الطويلين واترك لمعة مستديرة أعلى يسار كلّ عين.',pair(p(slit,K,2.5,'solid'))+reflections],
 ['Below the eyes, draw the two soft curves of the muzzle. Dip both toward the mouth.','تحت العينين ارسم منحنيين ناعمين على جانبي الأنف واثنِهما نحو الفم.',bridge+m(muzzle,white,3.7)],
 ['Centre the little nose above the mouth. Join them with a short line.','ضع الأنف الصغير فوق منتصف الفم وصِل بينهما بخطّ قصير.',m(nose,'#ed8d82',3.9)+line('M260 336V358M244 374Q258 381 276 374',3.2)],
 ['Add tapered forehead stripes. Point the middle pair down between the eyes.','أضف خطوطاً تضيق عند أطرافها على الجبهة. وجّه الخطّين الأوسطين نحو ما بين العينين.',stripes],
 ['Curve three stripes around each cheek. Change their direction as the face rounds out.','ارسم ثلاثة خطوط منحنية على كلّ خدّ وغيّر اتجاهها مع استدارة الوجه.',faceBars],
 ['Add short strokes of fur inside the ears and above each eye.','أضف شعيرات قصيرة داخل الأذنين وفوق كلّ عين.',pair(line('M107 100L120 131M115 96L126 119M124 103L134 119M144 183L163 172M161 180L177 171M176 181L187 173',2.3))],
 ['Sweep three long whiskers out from each side of the nose. Fan them apart at the tips.','مدّ ثلاثة شوارب طويلة من كلّ جانب من الأنف وباعد بين أطرافها.',whisk],
 ['Erase the guides. Light comes from the upper left. Lay short strokes along the curve of the right cheek.','امسح خطوط المساعدة. يأتي الضوء من أعلى اليسار، فارسم خطوطاً قصيرة مع انحناءة الخدّ الأيمن.',cheekHatch],
 ['Shade under the chin with diagonal lines. Keep the gaps even so the fur still looks soft.','ظلّل تحت الذقن بخطوط مائلة متساوية التباعد ليبدو الفرو ناعماً.',chinHatch],
 ['Cross those lines in the deepest shadow. Leave the lit side of the chin alone.','أضف خطوطاً في الاتجاه المعاكس حيث يشتدّ الظلّ. اترك الجانب المضيء من الذقن فاتحاً.',chinCross]
],finish:
color('M364 83Q405 46 431 35Q441 68 424 150L412 143Q429 97 422 49Z',copper)+
pair(color('M106 66Q115 102 143 118L134 116L143 127L154 112Q137 86 106 66Z','#b75450'))+
color('M111 184Q142 129 216 105L212 118Q199 118 172 132Q151 144 144 167L142 158Z',light)+
color('M327 106Q418 137 428 224L416 219Q422 239 413 256L410 245Q406 269 389 287Q407 244 396 210Q378 150 327 106Z',copper)+
color('M442 277Q427 318 385 344L390 333Q369 349 353 352Q349 372 321 389Q375 366 393 356L387 351Q417 331 445 306Z',copper)+
color('M185 381Q208 386 228 395Q263 406 293 387Q310 391 334 372Q305 397 291 409Q257 424 222 407Z','#ffebc4')+
color('M252 407Q291 404 300 388L294 389L343 360Q327 388 296 406Q265 421 231 409Z','#dc985f')+
pair(color('M128 184Q146 154 178 155L166 158Q192 158 211 182L197 174L205 186Q177 172 128 184Z',cream)+
color('M123 239Q158 282 215 264Q189 292 153 280L166 278Q139 267 123 239Z',light)+
color('M232 291Q249 254 247 216L256 237L260 214V300L246 293Z',light)+
color('M178 280Q208 290 227 272L222 286L203 283L185 291Z','#ffd38b'))+
color('M251 306Q282 306 289 310L272 314L281 309Z','#fcc3a4')+
color('M313 367Q336 351 339 327L346 335Q342 356 313 367ZM264 357Q288 366 305 359Q286 375 264 357Z','#efd1b0')+
pair(color('M236 313Q251 311 253 328L244 319Z',K)+
color('M216 302Q223 297 228 305L223 302Z','#f6dbb4')+
dot(220,326,2.6,'#8a5344')+dot(230,336,2.4,'#8a5344')+dot(214,333,2.4,'#8a5344')+dot(223,344,2.2,'#8a5344')+
color('M146 214Q157 201 180 202Q201 202 216 222L210 211Q184 190 150 197Z','#286964')+
color('M147 233Q178 272 215 234Q208 258 182 262Q157 261 147 233Z','#b6d76b')+
many(29,i=>{const t=2*Math.PI*i/29;if(Math.sin(t)<-.64)return ''; const pt=r=>fmt(181+Math.cos(t)*r)+' '+fmt(228+Math.sin(t)*r);return '<path d="M'+pt(17+i%5)+'L'+pt(29+i%4)+'" stroke="'+(i%3?'#31816b':'#e0e982')+'" stroke-width="1.8"/>'})+
p(slit,K,2.4))+
many(2,i=>{let x=i?339:181;return dot(x-14,211,9.5,'white')+dot(x-2,222,3.4,'white')+dot(x+16,246,2,'#fbf9bc')})+
pair(color('M213 130Q220 136 226 158L219 151L215 144Z',rust)+
color('M140 139L127 159L149 143L135 158L163 142L137 170L122 172Z',copper))+
pair(line('M144 183L163 172M161 180L177 171M176 181L187 173',2.3)+
color('M198 240Q205 239 210 231Q207 242 197 248Z','#f3ea8f')+
color('M222 253L202 269L211 265L195 278Q212 271 222 253Z','#d67429')+
color('M91 249Q119 257 135 258Q110 260 102 256L115 261Q103 260 91 249Z','#eb8539')+
color('M224 103Q218 106 228 140Q217 120 217 114L215 118Q211 106 224 103Z','#ffcc79')+
color('M176 341L171 327L176 332L177 318L183 330L181 326L184 338Z','#f4d3a7'))+
color('M89 37Q106 42 140 65L109 50L113 55L90 45Q90 50 86 60Z',light)+
color('M240 342Q250 361 223 365Q248 363 254 354Z','#fffdf0')+
color('M260 176L263 189L268 182L264 206L260 201L253 211Z',light)+
color('M326 132L308 154L314 152L306 164L324 154L314 156L327 142L321 144Z','#b15433')+
faceBars+cheekHatch+chinHatch+chinCross+whisk});
})();
