(()=>{
const K='#352942', cream='#fff6df', gold='#eba743', turquoise='#30aba5', sea='#17627a', leaf='#448966';
const attr=(c,w,kind='')=>
 ' fill="'+c+'" '+(w?'stroke-width="'+w+'"':'stroke="none"')+(kind?' class="'+kind+'"':'');
const p=(d,c='none',w=4,k='')=>'<path d="'+d+'"'+attr(c,w,k)+'/>';
const e=(x,y,a,b,c='none',w=4,k='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'"'+attr(c,w,k)+'/>';
const m=(d,c,w=4)=>p(d,c,w,'mask'), oval=(x,y,a,b,c,w=4)=>e(x,y,a,b,c,w,'mask');
const g=d=>p(d,'none',2.3,'guide'),ge=(x,y,a,b)=>e(x,y,a,b,'none',2.3,'guide');
const color=(d,c)=>p(d,c,0), dot=(x,y,r,c)=>e(x,y,r,r,c,0);
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const spin=(deg,x,y,content)=>'<g transform="rotate('+deg+' '+x+' '+y+')">'+content+'</g>';
const line=(d,w=3)=>p(d,'none',w);
const fmt=x=>+x.toFixed(1);

// Porcelain viewed from just above the rim.
{
const rim='M72 146 C72 81 394 81 394 146 C394 211 72 211 72 146Z';
const handle='M392 156C484 85 514 236 391 260Q367 264 346 276L371 240C457 226 461 144 389 182Z';
const bowl='M72 146 C78 257 128 325 232 325 C336 325 387 257 394 146 C394 211 72 211 72 146Z';
const motif=[3,2,4,1,5,0,6].map(i=>{
 let x=107+42*i,y=242-(i-3)**2*2.15;
 return spin((3-i)*-8,x,y,m('M'+x+' '+(y-13)+'q18 13 0 26q-18 -13 0 -26Z',i%2?gold:cream,2.6))
}).join('');
register({id:'teacup',level:3,title:['Porcelain teacup','فنجان شاي'],steps:[
 ['Draw a faint centre line. Mark the width of the rim and the height of the cup.','ارسم محوراً خفيفاً وحدّد عرض الفوّهة وارتفاع الفنجان.',g('M233 76V385M59 146H408M145 325H321')],
 ['Draw a low, wide oval around the top line. Match the curves on both sides.','ارسم شكلاً بيضاوياً عريضاً حول الخطّ العلوي واجعل الجانبين متماثلين.',m(rim,cream,5)],
 ['Bend the sides inward until they meet in a rounded base.','احنِ الجانبين نحو الداخل حتى يلتقيا عند قاعدة مستديرة.',m(bowl,'#bde6df',5)],
 ['Fit a smaller oval just inside the rim for the tea.','ارسم شكلاً بيضاوياً أصغر داخل الحافة لسطح الشاي.',oval(233,149,144,36,'#b9622c',3.6)],
 ['Behind the right edge, draw a large loop and a smaller one inside for the handle.','على يمين الفنجان ارسم عروة كبيرة وداخلها عروة أصغر للمقبض.',m(handle,'#a5dcd8',4.5)],
 ['Under the bowl, add a shallow foot with a curved base.','أضف أسفل الفنجان قاعدة قصيرة بحافّة منحنية.',m('M169 314L169 332C174 352 292 352 297 332L297 314Q231 336 169 314Z',cream,4)],
 ['Draw a wider oval for the saucer. Leave the part behind the cup hidden.','ارسم شكلاً بيضاوياً أعرض للصحن واترك الجزء المخفي خلف الفنجان.',m('M117 279C-13 304 16 381 233 381C450 381 479 304 349 279Q327 303 297 314L297 332C292 352 174 352 169 332L169 314Q139 302 117 279Z','#bde6df',4.5)],
 ['Give the saucer thickness. Follow the front curve a little lower down.','أظهر سماكة الصحن بخطّ يتبع منحنى الحافّة الأمامية من الأسفل.',m('M40 325C57 419 408 419 426 325C415 400 50 400 40 325Z',turquoise,3.8)],
 ['Wrap a band around the cup. Curve both lines like the rim.','أحط الفنجان بشريط يتبع خطّاه انحناءة الفوّهة.',m('M75 180C124 231 342 231 391 180Q384 222 362 257C295 288 170 288 104 257Q82 221 75 180Z',turquoise,4)],
 ['Start with one diamond in the middle. Add three on each side.','ارسم معيّنًا في الوسط وأضف ثلاثة على كلّ جانب.',motif],
 ['Lift two wisps of steam above the tea. Erase the guides.','ارسم خيطين متعرّجين من البخار فوق الشاي ثم امسح خطوط المساعدة.',line('M207 132C242 88 178 76 209 34M264 130C285 89 244 74 264 56',3.5)]
],finish:color('M94 146C125 107 339 104 374 151C324 121 150 127 94 156Z','#8f4427')+line('M207 132Q213 125 215 114M264 130Q270 119 271 111',3.5)+
color('M333 190Q370 181 387 164L384 180Q364 195 328 201ZM316 276Q335 272 349 265Q318 316 246 321Q295 307 316 276','#70b8b7')+
color('M370 264C384 254 454 267 467 197Q448 242 391 249Q378 251 370 264','#65b8b8')+
color('M385 305C429 339 310 369 182 370C289 375 451 357 385 305','#75bfba')+
color('M102 195Q121 203 131 206L143 267L118 260Q110 241 102 195','#ffffff45')+
color('M133 145Q170 134 190 142Q184 147 133 149ZM208 141Q226 137 237 142Q222 148 208 145Z','#f9ba66')+
color('M95 302Q116 296 120 303Q89 315 84 331Q69 320 95 302','white')});
}
// Three-quarter view with two families of receding edges.
{
const wood='#c07345',lit='#f2b66b',dark='#8d4838';
register({id:'chair',level:3,title:['Reading chair','كرسي القراءة'],steps:[
 ['Sketch a sloping diamond for the seat. Keep opposite edges nearly parallel.','ارسم معيناً مائلاً للمقعد. اجعل كلّ ضلعين متقابلين متوازيين تقريباً.',g('M93 234L210 175L396 216L265 283Z')],
 ['Lightly extend the two back corners upward. Tilt both posts slightly to the left.','مدّ ركني المقعد الخلفيين إلى أعلى بخطّين خفيفين يميلان في الاتجاه نفسه.',g('M217 177L198 40M377 212L357 69M198 40L357 69')],
 ['Draw the two back legs first. Taper them slightly toward the floor.','ارسم الرجلين الخلفيتين أولاً واجعلهما أضيق قليلاً عند الأرض.',m('M211 180L234 186L227 319L211 327L203 321Z',wood)+m('M359 215L385 212L400 350L384 357L376 354Z',wood)],
 ['Turn the tall guides into a pair of wooden posts.','حوّل خطّي المساعدة العلويين إلى دعامتين خشبيتين.',m('M209 192L188 49Q188 41 198 39L207 42L229 195Z',lit)+m('M367 227L347 78Q346 69 358 68L368 71L389 217Z',wood)],
 ['Join the posts with a curved backrest. Lift its top edge gently in the middle.','صِل الدعامتين بمسند منحنٍ وارفع حافّته العليا قليلاً في المنتصف.',m('M178 60Q170 43 185 41Q277 29 368 72Q376 75 377 85L382 130Q380 146 367 141Q278 103 196 113Q183 114 182 102Z',lit,5)],
 ['Add a narrow lower rail that repeats the same curve.','أضف عارضة رفيعة تحت المسند تتبع الانحناءة نفسها.',m('M195 148Q278 137 375 176L378 194Q284 158 198 166Z',wood)],
 ['Trace the seat over the diamond. Soften the corners.','تتبّع شكل المقعد على المعين واجعل زواياه مستديرة قليلاً.',m('M104 224L198 180Q210 175 224 178L385 210Q405 214 389 224L279 278Q268 284 250 280L102 242Q82 236 104 224Z','#5fc3b2',5)],
 ['Drop a short line at each visible corner. Join them to show the seat thickness.','أنزل خطّاً قصيراً من كلّ ركن ظاهر ثم صِل الخطوط لإظهار سماكة المقعد.',m('M93 234Q94 240 102 242L250 280Q268 284 279 278L389 224Q396 220 396 216V235Q395 240 388 244L279 299Q267 305 250 300L102 262Q94 259 93 253Z','#308f8b',4)+line('M265 282V302',3)],
 ['Start each front leg under the seat. Make these two legs longer than the back pair.','ارسم الرجلين الأماميتين من أسفل المقعد. اجعلهما أطول من الرجلين الخلفيتين.',m('M109 264L140 272L113 392L99 396L91 389Z',lit)+m('M248 300L276 300L277 423L266 430L253 426Z',lit)],
 ['Show the narrow side of each front leg with one more line. Erase the guides.','أظهر الجانب الضيّق من كلّ رجل أمامية بخطّ إضافي ثم امسح خطوط المساعدة.',m('M128 269L140 272L113 392L99 396Z',wood,2.8)+m('M266 302L277 300L277 423L266 430Z',wood,2.8)],
 ['Use a few long curves to suggest wood grain across the backrest.','أضف خطوطاً منحنية طويلة على المسند لتُظهر عروق الخشب.',line('M197 63Q234 52 283 62M266 74Q317 75 354 100M208 93Q231 83 263 88',2.1)]
],finish:color('M196 48Q278 37 364 77Q281 49 196 57Z','#ffda91')+
color('M209 114L213 140L223 137L220 112ZM365 144L366 169L378 173L374 146Z',dark)+
color('M120 226L203 188Q216 182 248 193Q224 192 212 197L126 235Z','#b9f1d6')+
color('M275 284L386 229L386 240L275 296Z','#267378')+
color('M149 258L235 280L225 288L139 265Z','#52b2a0')+
color('M112 267L126 272L122 292L109 285ZM251 304L264 305L264 322L252 320Z',wood)});
}
// Petals radiate on two staggered rings.
{
const petal=(i,outer)=>spin(i*30+(outer?15:0),260,172,
 m(outer?'M237 115Q224 65 260 32Q296 63 283 115Q260 148 237 115Z':'M238 116C221 81 245 45 260 18C285 52 297 82 282 116L260 134Z',outer?'#f4a32d':'#ffda57',3.8));
const ring=(n,outer,start)=>many(n,i=>petal(i+start,outer));
const seeds=indices=>indices.map(i=>spin(i*18,260,172,e(260,119,3,5,gold,1.9,'solid'))).join('');
register({id:'sunflower',level:3,title:['Sunflower','دوّار الشمس'],steps:[
 ['Sketch a circle above the middle of the page. Add a smaller circle inside.','ارسم دائرة خفيفة فوق وسط الصفحة وداخلها دائرة أصغر.',ge(260,172,147,147)+ge(260,172,64,64)],
 ['Divide the circles into quarters. The crossing point is the centre of the flower.','قسّم الدائرتين إلى أرباع. نقطة التقاطع هي مركز الزهرة.',g('M101 172H419M260 16V329')],
 ['Draw a stem that leans slightly. Start just below the small circle.','ارسم ساقاً تميل قليلاً وابدأ من أسفل الدائرة الصغيرة.',m('M251 222Q254 318 228 430L248 433Q270 324 271 224Z','#70a35d',4.5)],
 ['Sweep a broad leaf out to the left. Fold the tip down just a little.','ارسم ورقة عريضة نحو اليسار واثنِ طرفها قليلاً إلى أسفل.',m('M246 385C189 287 94 297 58 350Q88 337 110 367C147 414 203 391 234 382L244 396Z','#62ac74',4.2)],
 ['Balance it with a second leaf pointing upward on the right.','وازن الشكل بورقة ثانية تتّجه إلى أعلى اليمين.',m('M252 396C287 307 369 293 442 309Q414 313 398 354Q356 420 274 386L252 407Z',leaf,4.2)],
 ['Give each leaf a curved midrib and two short veins.','ارسم عرقاً وسطياً منحنياً وعرقين قصيرين في كلّ ورقة.',line('M236 378Q153 319 83 338M158 339L130 324M178 347L139 366M268 385Q334 321 419 315M326 344L345 319M348 334L383 351',2.9)],
 ['Draw six short petals around the right half of the flower. Let their sides touch.','ارسم ستّ بتلات قصيرة في النصف الأيمن من الزهرة بحيث تتلامس جوانبها.',ring(6,true,0)],
 ['Repeat on the left to complete the back row.','كرّر الخطوة على اليسار ليكتمل الصفّ الخلفي.',ring(6,true,6)],
 ['In each gap across the top half, add a longer, pointed petal.','ضع بتلة أطول ومدبّبة في كلّ فراغ في النصف العلوي.',ring(6,false,-2)],
 ['Complete the lower petals. Trace the smaller circle over their bases.','أكمل البتلات السفلية ثم تتبّع الدائرة الصغيرة فوق قواعدها.',ring(6,false,4)+oval(260,172,67,67,'#9f5233',5)],
 ['Draw a smaller circle. Put one seed above, below and on each side.','ارسم دائرة أصغر. ضع بذرة فوقها وأخرى تحتها وبذرة على كلّ جانب.',oval(260,172,41,41,'#6d3940',3.7)+seeds([0,5,10,15])],
 ['For extra seeds, try four in each gap on the right.','إن أردت بذورًا أكثر، جرّب رسم أربع بذور في كلّ فراغ على اليمين.',seeds([1,2,3,4,6,7,8,9])],
 ['If you like, fill the gaps on the left in the same way.','إن أردت، املأ الفراغات على اليسار بالطريقة نفسها.',seeds([11,12,13,14,16,17,18,19])],
 ['Erase your guides. Put a short crease down the centre of each long petal.','امسح خطوط المساعدة ثم ارسم طيّة قصيرة في وسط كلّ بتلة طويلة.',many(12,i=>spin(i*30,260,172,line('M260 97Q255 80 260 56',2.6)))]
],finish:many(12,i=>spin(i*30,260,172,color('M245 91Q237 73 257 34Q246 70 251 94Z','#fff09a')+color('M268 91Q276 77 270 51Q279 76 273 90Z','#ffc03d')))+
many(47,i=>{const t=i*2.4,r=5.1*Math.sqrt(i);return dot(fmt(260+Math.sin(t)*r),fmt(172+Math.cos(t)*r),2.85,i%3?'#ca7740':'#efb85e')})+
color('M280 382Q319 372 364 359Q385 365 354 386Q318 398 280 382Z','#2c7561')+
color('M101 324Q130 308 173 328L145 319L126 322Z','#9ed78b')});
}
// A line of sight slightly above eye level. The lid meets the top of the iris.
{
const shape='M47 258C105 212 158 156 257 155C349 154 419 202 475 233C404 285 354 317 260 322C162 327 86 286 47 258Z';
const iris='M184 169C171 189 163 211 166 239C171 290 215 322 263 321C319 320 357 276 356 226C355 202 346 183 338 170Q261 140 184 169Z';
const center=[261,227];
const radial=(i,r1,r2)=>{const t=i*2.3999632;const pt=(r,a)=>fmt(center[0]+r*Math.cos(a))+' '+fmt(center[1]+r*Math.sin(a));return 'M'+pt(r1,t)+'Q'+pt(.5*(r1+r2),t+.022)+' '+pt(r2,t-.008)};
const rays=(start,count)=>many(count,j=>{
 const i=start+j;
 return spin(i*360/24,261,227,line('M261 '+(178-i%3)+'Q263 169 261 '+(158+i%10),2.1));
});
// Points follow the upper lid. The lashes lean towards the outer corner in little fans.
const lashRoots=[[108,207],[132,190],[155,177],[179,166],[200,159],[219,156],[236,153],[258,153],[273,153],[298,156],[312,160],[331,165],[352,174],[362,178],[381,187],[392,192],[402,197],[419,205],[429,209]];
const lashes=lashRoots.map(([x,y],i)=>{
 const length=[11,14,15,18,19,23,20,24,21,25,22,27,26,21,27,24,19,24,18][i];
 const lean=[-9,-8,-6,-4,-3,-5,1,1,6,5,11,10,13,17,19,24,26,25,29][i];
 const tipX=x+lean,tipY=y-length;
 return p('M'+x+' '+y+'Q'+(x+lean*.15)+' '+(y-length*.65)+' '+tipX+' '+tipY+
  'Q'+(x+lean*.25+4)+' '+(y-length*.5)+' '+(x+4)+' '+(y+1)+'Z',K,1.1,'solid');
});
const hatches=lashRoots.slice(3,16).map(([x,y],i)=>line('M'+x+' '+(y+7)+'l-6 '+(7+i%4),1.7)).join('');
const brow='M54 173C114 68 230 35 341 79Q398 100 457 140Q400 123 331 111Q209 77 86 169Q57 190 54 173Z';
register({id:'eye',level:4,title:['Light in the eye','بريق العين'],steps:[
 ['Draw a light line that rises slightly to the right. Mark both corners and the centre.','ارسم خطّاً خفيفاً يرتفع قليلاً إلى اليمين. حدّد الطرفين والمنتصف.',g('M34 259L486 232M47 246V272M475 220V246M261 128V342')],
 ['Arch the upper lid above the line. Its highest point is near the centre.','ارسم الجفن العلوي كقوس فوق الخطّ. أعلى نقطة قرب المنتصف.',line('M47 258C105 212 158 156 257 155C349 154 419 202 475 233',5.8)],
 ['Join the corners with a gentler curve below. Leave one corner rounded.','صِل الطرفين بمنحنى أخفّ في الأسفل. اجعل الزاوية الداخلية مستديرة قليلاً.',m(shape,'#fffaf0',4.5)+m('M47 258Q61 248 72 237Q72 251 98 282Q66 272 47 258Z','#e8a08d',2.7)],
 ['Use a faint circle to plan the iris. It tucks behind the upper lid.','حدّد مكان القزحية بدائرة خفيفة. يختفي طرفها العلوي خلف الجفن.',ge(261,227,95,95)],
 ['Trace only the visible part of the iris. Let its bottom touch the lower lid.','تتبّع الجزء الظاهر من القزحية فقط. اجعل أسفلها يلامس الجفن السفلي.',m(iris,'#45aeaa',5.6)],
 ['Draw the pupil in the centre. Outline a round reflection at its upper left before shading.','ارسم البؤبؤ في الوسط. حدّد لمعة دائرية أعلى اليسار قبل التظليل.',e(261,227,43,43,K,4,'solid')+oval(232,198,16,16,'white',2.7)+oval(252,218,6,6,'white',2.2)],
 ['Draw five short rays from the pupil. Make some longer.','ارسم خمسة خطوط قصيرة تخرج من البؤبؤ كالأشعّة. أطِل بعضها.',rays(0,5)],
 ['Continue down the right side. Leave tiny gaps.','تابع حول الجانب الأيمن واترك فراغات صغيرة.',rays(5,7)],
 ['Add as many rays as you like on the left. Keep the glint white.','أضف ما تشاء من الأشعّة على اليسار. اترك اللمعة بيضاء.',rays(12,12)],
 ['Darken the upper lash line. Add the crease above it with a lighter stroke.','غلّظ خطّ الرموش العلوي وأضف ثنية الجفن فوقه بخطّ أخفّ.',p('M51 254C129 173 183 143 260 145C372 146 434 216 487 219L475 236C412 213 357 158 258 158C164 158 113 210 51 254Z',K,2.4,'solid')+line('M91 201C189 93 317 97 415 179',3.5)],
 ['Start near the left corner. Curl a few lashes upwards.','ابدأ قرب الزاوية اليسرى. قوّس بضعة رموش إلى أعلى.',lashes.slice(0,5).join('')],
 ['Make the middle lashes longer. Leave small gaps.','أطِل رموش الوسط واترك فراغات صغيرة.',lashes.slice(5,12).join('')],
 ['Bend the last lashes to the right in little groups.','أمِل الرموش الأخيرة إلى اليمين في مجموعات صغيرة.',lashes.slice(12).join('')],
 ['Draw a second curve just under the eye. Add a few finer lashes along the outside.','أضف منحنى تحت العين مباشرةً وارسم رموشاً رفيعة عند الطرف الخارجي.',line('M92 291Q252 398 457 254',2.9)+many(9,i=>line('M'+(311+i*15)+' '+fmt(317-i*2.5-i*i*.53)+'q'+(3+i)+' 10 '+(7+i)+' '+(13-(i%3)*2),2.4))],
 ['Build the brow with a broad arch. Taper the end and shade in the direction of the hairs.','ارسم الحاجب بقوس عريض يضيق عند طرفه وظلّله باتجاه نموّ الشعر.',m(brow,'#764335',3.7)+line('M65 168L88 135M80 165L104 132M105 145L139 113M157 110Q200 83 228 84M284 86Q349 92 388 117',2.4)],
 ['Erase the guides. Hatch the shadow below the upper lid and keep the reflections white.','امسح خطوط المساعدة. ظلّل تحت الجفن العلوي بخطوط مائلة واترك اللمعتين بيضاوين.',hatches]
],finish:color('M74 238Q116 202 178 174Q172 186 166 209Q120 214 84 259Z','#c0becb')+
color('M348 176Q406 200 459 232Q400 211 358 213Z','#c0becb')+
color('M170 219Q243 169 351 206Q347 185 337 174C290 153 234 155 187 173Q176 187 170 219Z','#237786')+
many(94,i=>{const a=i*2.3999632;return '<path d="'+radial(i,46+i%9,Math.sin(a)<-.73?60+i%7:72+i%18)+'" fill="none" stroke="'+['#317783','#215369','#67d7bf','#ffdf87'][i%4]+'" stroke-width="'+[1.6,2.7,2.4,1.5][i%4]+'"/>'})+
hatches+dot(232,198,16,'white')+dot(252,218,6,'white')+dot(306,263,5,'#fcf3cd')+
color('M154 351Q268 397 386 324Q263 383 154 351Z','#de9e86')+
color('M177 98C253 53 331 83 397 114Q273 70 177 98Z','#b66b49')});
}
// Build petals from overlapping planes. Their rolled rims catch the light.
{
const scarlet='#ea555f',deep='#ad2b51',coral='#ff7573',blush='#ffa281';
const left='M226 367Q179 309 114 312Q75 316 39 300Q63 370 106 383Q157 400 206 375Z';
const right='M246 332Q281 270 335 270Q402 272 453 241Q438 324 389 344Q330 370 271 334Z';
const calyx='M223 245Q183 266 152 258Q193 294 226 278L253 303Q253 278 275 266Q316 277 348 249L259 238Z';
const bloom='M255 274C172 270 105 236 107 166Q77 132 108 109Q120 61 176 70C211 17 271 17 308 46Q361 35 380 92Q418 95 407 135Q442 189 382 216Q371 263 255 274Z';
register({id:'rose',level:4,title:['Garden rose','وردة جورية'],steps:[
 ['Draw a loose oval for the bloom. Sweep a faint S curve down for the stem.','ارسم شكلاً بيضاوياً خفيفاً للزهرة وخطّاً متعرّجاً برفق للساق.',ge(258,157,158,121)+g('M257 196C281 309 205 326 244 428')],
 ['Follow the guide with two gently bending lines. Leave space at the top for the petals.','اتبع الخطّ بخطّين ينحنيان برفق واترك مكاناً للبتلات في الأعلى.',m('M249 243C249 320 195 331 235 431L253 426C214 329 270 327 267 242Z','#83af6d',4.5)],
 ['Grow one leaf from each side. Pinch each wide curve into a pointed tip.','ارسم ورقة على كلّ جانب. أغلِق كلّ منحنى عريض بطرف مدبّب.',m(left,'#5ca472')+m(right,'#3d9275')],
 ['Bend a vein toward each tip and branch off into smaller veins.','ارسم عرقاً ينحني نحو طرف كلّ ورقة ثم أضف عروقاً متفرّعة منه.',line('M220 368Q133 366 49 309M168 362L133 329M144 354L112 371M253 333Q350 325 441 251M316 319L347 283M349 308L390 317',3)],
 ['Draw three points under the rose. Add two thorns to the stem.','ارسم ثلاثة رؤوس مدبّبة تحت الوردة. أضف شوكتين على الساق.',m(calyx,leaf,3.7)+m('M230 327L208 315L225 342ZM239 397L260 376L235 380Z',leaf,3.2)],
 ['Trace a loose, uneven bowl around the oval. Break the top edge into soft waves.','تتبّع محيط الشكل البيضاوي كوعاء غير منتظم واجعل حافّته العليا متموّجة.',m(bloom,scarlet,4.8)],
 ['Cup a side petal around each edge. Overlap their tips at the bottom.','لفّ بتلة حول كلّ جانب ودع طرفيهما يتداخلان في الأسفل.',m('M108 109Q172 129 188 175Q216 218 305 241L262 273Q116 264 107 166Q79 137 108 109Z',deep)+m('M407 135Q359 132 331 183Q305 220 215 249L257 273Q371 261 382 216Q442 190 407 135Z','#d33a56')],
 ['Wrap a pair of softer petals around the middle. Let their inner edges curl back.','ارسم بتلتين حول الوسط واجعل حافتيهما الداخليتين تلتفّان إلى الخلف.',m('M176 70Q152 113 216 164L275 188L231 237Q172 211 154 166Q127 125 108 109Q123 62 176 70Z',coral)+m('M308 46C368 69 340 161 241 172L269 226Q338 207 363 149L380 92Q366 37 308 46Z',coral)],
 ['Turn a short spiral into a tightly folded bud at the centre.','حوّل خطّاً حلزونياً قصيراً إلى برعم ملتفّ في الوسط.',m('M186 127C169 64 293 38 329 98C352 153 244 196 186 127Z','#de415d')+m('M210 121C207 78 281 65 304 110Q279 144 237 138Q219 137 210 121Z',coral,3.5)+m('M233 130C226 93 281 86 285 122Q263 102 247 126Z',deep,3.2)],
 ['Bring one broad petal forward. Fold its top edge outward like a ribbon.','أضف بتلة عريضة في المقدّمة واثنِ حافّتها العليا إلى الخارج كشريط.',m('M165 153C239 170 237 97 315 136Q338 151 321 174Q287 194 243 222Q182 207 165 153Z',scarlet)+m('M165 153C239 170 237 97 315 136Q272 128 231 176Q194 200 165 153Z',blush,3.4)],
 ['Bend the last petal down over the base. Keep its rim light.','اثنِ البتلة الأخيرة إلى أسفل فوق قاعدة الزهرة واترك حافّتها فاتحة.',m('M108 166C167 200 212 168 262 193Q303 215 382 216Q366 282 238 273Q129 252 108 166Z',scarlet)+m('M108 166C167 200 212 168 262 193Q303 215 382 216Q341 241 249 208Q223 194 171 201Q134 205 108 166Z',blush,3.2)],
 ['Erase the oval. Hatch under the left fold. Shorten the strokes as you approach the light.','امسح الشكل البيضاوي. ظلّل تحت الطيّة اليسرى بخطوط تقصر كلّما اقتربت من الضوء.',many(8,i=>line('M'+(174+i*8)+' '+[204,204,203,203,203,203,203,204][i]+'l-6 '+fmt(15-i*1.45),2.1))],
 ['Deepen the shadow below the right fold with longer strokes. Keep the curled lip white.','عمّق الظلّ أسفل الطيّة اليمنى بخطوط أطول. اترك حافّتها الملتفّة بيضاء.',many(8,i=>line('M'+(259+i*6)+' '+[214,216,218,220,222,224,225,227][i]+'l-8 '+(23-i*1.4),2))],
 ['Shade the small curl in the centre. Keep its top edge light.','ظلّل الطيّة الصغيرة في وسط الوردة واترك حافّتها العليا فاتحة.',
  p('M236 128Q249 117 269 116L252 124Q244 128 236 128Z','#91203e',0,'tone')+
  line('M242 124l-2 3M248 121l-3 5M254 119l-3 5M260 118l-2 3',1.45)]
],finish:color('M264 334Q327 332 445 252Q421 327 365 342Q315 350 275 332Z','#217965')+
color('M65 319Q127 319 180 350L130 331Z','#9ec16b')+line('M220 368Q133 366 49 309M168 362L133 329M144 354L112 371M253 333Q350 325 441 251M316 319L347 283M349 308L390 317',2.5)+
color('M207 255Q299 289 359 229Q290 281 207 255Z',deep)+
color('M192 89Q259 43 322 92Q265 60 192 89Z',blush)+
color('M329 55Q376 74 367 108Q353 75 329 55ZM116 105Q129 77 166 76Q145 81 116 105Z','#ffc99f')+
color('M258 183Q297 176 319 145Q315 171 290 184Z',deep)+
dot(315,245,5,'#ffbfa5')+dot(327,238,3,'#fff1c5')});
}
// Pale stone, bronze and water. Build both bowls on one vertical axis.
{
const stone='#f0ca91', edge='#ffdca1', aqua='#64d7dc', amber='#b7734b';
const flutes=many(7,i=>{
 const a=i-3,x=260+a*27, y=236-a*a*.9;
 return spin(-a*5,x,y,m('M'+(x-9)+' '+(y-14)+'q8 4 18 0l-2 18q-5 12 -13 1Z',i<3?'#ffda9c':'#d89762',2.8))});
const bronze='#317780', stoneShade='#c88962';
register({id:'fountain',level:4,title:['Courtyard fountain','نافورة الفناء'],steps:[
 ['Draw a light upright line. Cross it with a long line for the pool and a shorter line for the bowl.','ارسم خطّاً رأسياً خفيفاً واقطعه بخطّ طويل للبركة وآخر أقصر للحوض.',g('M260 33V434M34 337H486M91 184H429')],
 ['Fit a wide oval around the lower line. Keep both ends equally far from the centre.','ارسم شكلاً بيضاوياً عريضاً حول الخطّ السفلي. اجعل طرفيه على المسافة نفسها من الوسط.',oval(260,337,220,58,cream,4.7)],
 ['Curve the pool wall below the rim. Follow its curve again to form the stone base.','ارسم جدار البركة منحنياً تحت الحافّة. كرّر المنحنى أسفل الجدار لقاعدة الحجر.',m('M40 337Q44 374 67 388C115 434 405 434 453 388Q476 374 480 337C480 414 40 414 40 337Z',stone,4.6)+line('M53 371C98 424 422 424 467 371',3.3)],
 ['Draw the water just inside the rim. Leave a strip of dry stone all the way around.','ارسم سطح الماء داخل الحافّة مع ترك شريط حجري جافّ حوله.',oval(260,337,196,42,aqua,3.8)],
 ['Set a low plinth in the pool. Taper the column inward, then flare it out at the top.','أضف قاعدة منخفضة في البركة. اجعل العمود يضيق في الوسط ويتّسع عند أعلاه.',m('M181 328C189 306 331 306 339 328L340 341C331 363 189 363 180 341Z',stoneShade,4)+m('M208 245Q253 282 191 325C192 346 328 346 329 325Q267 282 312 245Z',stone,4.8)],
 ['Rest the bowl on the column. Round off its base, then curve the sides outward.','ضع الحوض فوق العمود. ارسم قاعدته مستديرة ثم احنِ الجانبين نحو الخارج.',m('M112 184Q134 258 219 263Q260 274 301 263Q386 258 408 184Z',stone,4.6)+m('M201 255Q260 268 319 255L310 270Q260 285 210 270Z',edge,3.6)],
 ['Draw the rim as an oval around the shorter line. Add water inside.','ارسم حافّة بيضاوية حول الخطّ الأقصر. أضف سطح الماء في داخلها.',oval(260,184,153,32,cream,4.8)+oval(260,184,133,21,aqua,3.5)],
 ['Centre a little bronze nozzle above the water. Round the top and narrow the neck.','أضف فوّهة برونزية صغيرة وسط الحوض. دوّر أعلاها وضيّق عنقها.',m('M222 186Q251 166 246 146H274Q269 166 298 186Q260 197 222 186Z',bronze,3.4)+oval(260,139,21,19,gold,3.6)+oval(260,118,12,5,bronze,2.8)],
 ['Repeat small carved arches across the bowl. Tilt them as they turn around the sides.','كرّر أقواساً صغيرة محفورة على الحوض وأمِلها قليلاً عند الجانبين.',flutes],
 ['Draw two pairs of arcing jets. Make each arc narrow as the water falls.','ارسم زوجين من أقواس الماء. اجعل كلّ قوس يضيق مع هبوط الماء.',m('M255 117C232 7 142 45 163 182C154 61 225 34 249 117Z',aqua,2.6)+m('M265 117C288 7 378 45 357 182C366 61 295 34 271 117Z',aqua,2.6)+line('M259 113Q245 46 202 39M261 113Q275 46 318 39',2.5)],
 ['Let water spill over both ends. Add short ripples where the streams reach the pool.','دع الماء ينساب من الطرفين. أضف تموّجات قصيرة حيث تلامس التيارات البركة.',m('M143 187Q82 194 115 331Q93 198 152 194Z',aqua,2.6)+m('M377 187Q438 194 405 331Q427 198 368 194Z',aqua,2.6)+line('M93 334Q112 340 136 334M385 334Q408 340 427 334M106 346L150 345M369 344L397 345',2.4)],
 ['Erase the guides. Light comes from the left. Hatch the column under the bowl, lengthening your strokes to the right.','امسح خطوط المساعدة. يأتي الضوء من اليسار. ظلّل العمود تحت الحوض بخطوط تطول نحو اليمين.',many(8,i=>line('M'+(256+i*4)+' '+fmt(283-i*.3)+'l-6 '+(14+i),1.9))],
 ['Follow the curve of the pool with a second band of shade. Leave the sunlit rim bright.','اتبع انحناءة البركة بشريط ثانٍ من الظلّ. اترك الحافّة التي تصِلها الشمس مضيئة.',many(8,i=>line('M'+(334+i*12)+' '+fmt(396-i*2.8)+'l-6 11',1.9))],
 ['Darken the right side of the column. Extend its shadow across the water, away from the light.','غمّق الجانب الأيمن من العمود. مدّ ظلّه على الماء بعيداً عن الضوء.',p('M291 277Q285 302 324 325Q320 332 299 332Q278 316 279 280Z',amber,0,'tone')+p('M343 323Q393 333 390 349Q365 365 236 369Q350 359 343 323Z',turquoise,0,'tone')]
],finish:
color('M167 320Q175 316 191 320Q182 323 167 320Z','white')+

color('M355 218Q362 217 377 213Q367 229 349 234Z',amber)+
color('M235 280L254 283L243 318L211 324Q234 306 235 280Z',cream)+
color('M299 383Q416 375 457 351Q423 376 299 389Z','#eeb775')+
color('M304 186Q368 184 375 180Q358 199 282 199Q305 193 304 186Z',turquoise)+
dot(253,132,5,cream)+dot(147,111,3.8,'#41b1d7')+dot(149,128,2.7,'#41b1d7')+dot(374,136,4.8,'#41b1d7')+dot(370,113,2.9,'#41b1d7')+
color('M155 327Q164 321 174 327Q166 331 155 327ZM159 358Q175 352 196 358Q180 362 159 358ZM294 358Q310 353 328 358Q316 362 294 358ZM167 180Q180 176 209 180Q188 185 167 180Z','white')});
}
})();
