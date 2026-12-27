// Race day. Build from a medal and a helmet to the sweeping bends of Sakhir.
(()=>{
const {lesson,p,e,c,r,l,fill,shade,guide,solid,group,repeat}=DoodleArt;
const ink='#352942',navy='#263755',blue='#3255b4',aqua='#31c5cc',cyan='#86ecf0',paper='#fffae8',sun='#ffcb47',amber='#ee8c25',rust='#a74b24',red='#fa4955',crimson='#c4294c',white='#ffffff',sky='#baddef',steel='#7c93b3';
const light=(d,col,w)=>'<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'"/>';
const pair=s=>s+group('translate(520 0) scale(-1 1)',s);
const at=(x,y,svg)=>group('translate('+x+' '+y+')',svg);
const flash=(x,y,n,col=paper)=>at(x,y,group('scale('+n+')',fill('M0 -18Q2 -2 15 0Q2 2 0 18Q-2 2 -15 0Q-2 -2 0 -18',col)));
{
const crown='M184 273L236 266L260 219L284 266L336 273';
const base='M336 273L298 310L307 362L260 338L213 362L222 310L184 273';
lesson('medal',1,['Gold medal','ميدالية ذهبية'],[
 ['Draw a big circle below the middle of your page.','ارسم دائرة كبيرة أسفل منتصف الصفحة.',e(260,433,111,9,'#f1d4c0',0)+c(260,299,125,sun,7)],
 ['Draw a smaller circle inside. Leave a rim.','ارسم دائرة أصغر في الداخل واترك حافّة حولها.',c(260,299,99,'#ffac29',5)],
 ['On the left, slant two lines up from the rim.','ابدأ من الحافّة يسارًا وارسم خطّين مائلين إلى أعلى.',fill('M204 187L103 35H188L265 174Q231 174 204 187',blue)+l('M204 187L103 35M264 174L188 35',6)],
 ['Join their tops with a short line.','صِل بين الطرفين العلويّين بخطّ قصير.',l('M103 35H188',6)],
 ['Draw the other ribbon on the right. Let the ribbons meet.','ارسم الشريط الآخر على اليمين ليلتقي الشريطان في الأسفل.',fill('M246 142L332 35H417L316 187Q290 174 264 174Z',red)+l('M246 142L332 35H417L316 187',6)],
 ['Inside the medal, draw a star’s top point and two arms.','داخل الميدالية، ارسم رأس النجمة وذراعًا على كلّ جانب.',fill(crown+'L298 310L307 362L260 338L213 362L222 310Z','#fff494')+l(crown,6)],
 ['Make two points at the bottom. Join them in the middle.','ارسم رأسين في الأسفل وصِل بينهما في الوسط.',l(base,6)]
],fill('M129 39H148L237 171L224 176Z','#6bd0f1')+fill('M353 39H374L280 166L271 164L258 154Z','#ff9f85')+
 fill('M259 157L269 170L313 181L326 164Q294 156 272 125Z','#d12847')+
 l('M246 142L264 174',6)+l('M204 187Q256 161 316 187',6)+
 fill('M157 353Q255 488 365 349Q270 492 157 353Z','#f29426')+
 light('M151 285Q158 217 230 193','#fff5a0',10)+light('M371 289Q369 265 359 251','#fff1a1',7)+
 fill('M261 290L260 334L218 356L246 305Z M261 290L329 275L295 309L303 354Z','#ffce34')+flash(155,233,1.35)+flash(399,344,.91,amber),
 [3,'Cover half the medal with your hand. Can you make the two sides match?','غطِّ نصف الميدالية بيدك. هل تستطيع رسم النصف الآخر مثله؟','Design a medal for a friend. What goes in the middle?','صمّم ميدالية لصديق. ماذا تضع في وسطها؟']);
}
{
const shell='M85 328C47 205 105 67 237 52Q381 35 430 166';
const chin='M430 166L413 247L461 325Q467 349 448 363L178 408Q121 386 85 328';
const visor='M431 165Q353 156 256 184Q249 185 253 197L273 249Q276 256 289 258L427 268L416 246Z';
const edge='M117 371Q145 385 178 388L462 340';
lesson('visor',2,['Racing helmet','خوذة السباق'],[
 ['Start low on the left. Sweep a big arch up and over to the right.','ابدأ أسفل اليسار. ارسم قوسًا كبيرًا إلى أعلى ثم إلى اليمين.',e(265,402,189,17,'#e9d5cb',0)+fill(shell+chin.slice(8)+'Z',red)+l(shell,7)],
 ['Go in a little, then out to make a corner for the chin.','انزل قليلًا نحو الداخل، ثم اتّجه للخارج لتصنع زاوية للذقن.',l('M430 166L413 247L461 325',7)],
 ['Round the tip. Slant the bottom back and join the arch.','دوّر الطرف. ارسم الحافّة السفليّة مائلة وصِلها بالقوس.',l('M461 325Q467 349 448 363L178 408Q121 386 85 328',7)],
 ['Draw a thin band along the bottom edge.','ارسم شريطًا رفيعًا على طول الحافّة السفليّة.',fill(edge+'L446 359L178 404Q145 392 117 371',navy)+l(edge,5)],
 ['Start on the right. Curve left for the top of the visor.','ابدأ يمينًا وارسم قوسًا نحو اليسار لأعلى واقي العينين.',l('M431 165Q353 156 256 184',6)],
 ['Round the corner. Slant down, then go across to the chin.','دوّر الزاوية. انزل بخطّ مائل ثم مدّ خطًّا نحو الذقن.',p(visor,navy,5.5)],
 ['Draw a circle at the back of the visor. Put a dot inside.','ارسم دائرة عند طرف الواقي الأيسر، ثم ضع نقطة في وسطها.',c(265,214,24,paper,5)+c(265,214,8,ink,0,'solid')],
 ['Draw two short slanting slots near the chin.','ارسم فتحتين صغيرتين مائلتين قرب الذقن.',p('M375 293L388 291L400 316L386 318Z',ink,2,'solid')+p('M400 289L413 287L425 312L411 314Z',ink,2,'solid')],
 ['Sweep a stripe from the back to a point below the circle.','ارسم شريطًا من الخلف يضيق حتى يصبح رأسًا تحت الدائرة.',fill('M74 250Q153 326 312 281Q154 356 76 286Z',paper)+l('M74 250Q153 326 312 281Q154 356 76 286',4.5)],
 ['Give the top a second stripe that points towards the visor.','أضف شريطًا أعلى الخوذة يتّجه طرفه نحو الواقي.',fill('M97 150Q182 82 351 131Q232 71 128 105Z',paper)+l('M97 150Q182 82 351 131Q232 71 128 105',4.5)]
],fill('M81 293Q150 352 312 284Q192 375 91 328Z',crimson)+fill('M110 352Q155 371 365 334L175 384Q135 380 110 352Z',crimson)+
 fill('M289 184Q348 168 426 169L412 247L421 263L292 252Q304 221 289 184Z','#235f85')+
 fill('M316 179Q357 171 426 169L415 229Q371 205 316 216Z',aqua)+fill('M323 248L371 173L396 172L346 251ZM354 251L403 172H413L365 252Z',cyan)+
 light('M161 91Q249 36 348 84','#ff9285',9)+light('M97 216Q101 183 118 162','#ffb39c',12)+
 light('M134 148Q175 128 216 131','#ffac7f',5)+flash(403,183,.65)+flash(170,87,.83),
 [4,'The visor sits over the helmet. Hide the short line behind it.','يقع الواقي فوق الخوذة. أخفِ الخطّ القصير خلفه.','Draw a helmet with a racing animal on the side.','ارسم خوذة على جانبها حيوان يتسابق.']);
}
// The wheel centres stay level, and the foreground side pod covers the seat.
{
const wheel=(x,y,d)=>c(x,y,d,ink,5)+c(x,y,d-5,'#41405a',0)+c(x,y,d-15,'#262844',0);
const hub=(x,y,d)=>c(x,y,d,paper,4)+c(x,y,d-5,steel,0)+c(x,y,d*.42,sun,4);
const streak=(x,y)=>at(x,y,fill('M0 0H46L34 6H-23Z',aqua));
const body='M157 298H296L346 270Q356 267 365 284L348 343H167Z';
const shell='M104 167Q72 98 119 51C165 10 242 34 258 94L250 140L265 169L166 203Q128 198 104 167Z';
lesson('kart',3,['Go-kart racer','متسابق الكارتينغ'],[
 ['Mark a light line near the bottom. Draw two circles resting on it.','ارسم خطًّا خفيفًا قرب الأسفل. ارسم دائرتين تستقرّان عليه.',e(249,404,218,16,'#d9c9c5',0)+guide('M25 399H486')+wheel(106,336,63)+wheel(409,336,63)],
 ['Give each wheel a smaller circle with a little hub in the middle.','أضف دائرة أصغر في كلّ عجلة. ارسم دائرة صغيرة في مركزها.',hub(106,336,32)+hub(409,336,32)],
 ['Join the wheels with two lines. That’s the floor of the kart.','صِل بين العجلتين بخطّين لتصنع أرضيّة السيارة.',fill('M168 326H347L350 353H166Z',aqua)+l('M168 326H347M166 353H349',5)],
 ['Above the back wheel, draw a seat that leans back to the left.','فوق العجلة الخلفيّة، ارسم مقعدًا يميل إلى اليسار.',p('M156 300L99 209Q90 190 113 188L140 193L215 298Z',navy,5)],
 ['Lean a short post to the left. Put a slanted bar across its top.','ارسم عمودًا قصيرًا يميل يسارًا. ضع عارضة مائلة على طرفه.',p('M332 326L291 216L302 211L345 326Z',steel,4)+group('rotate(43 298 214)',r(291,175,14,80,7,ink,3,'solid'))],
 ['Draw a bent knee. Tuck the foot behind the front wheel.','ارسم ركبة مثنيّة. أخفِ طرف القدم خلف العجلة الأماميّة.',p('M222 286Q274 232 298 248L353 306L345 326H309L282 288L261 326H222Z',blue,5)],
 ['Lean the driver forward. Curve the back down into the seat.','أمِل جسم السائق للأمام. ارسم الظهر بقوس ينتهي عند المقعد.',p('M167 170L210 185L234 276L260 308H168Q115 218 167 170Z',aqua,5)],
 ['Bend the arm towards the bar. Add a round glove at the end.','اثنِ الذراع نحو العارضة. ارسم قفّازًا مستديرًا عند طرفها.',p('M176 224Q193 268 222 261L279 233L266 206L219 225L207 205Q189 191 176 208Q172 215 176 224Z',sun,5)+p('M267 209Q285 188 293 199Q307 200 310 217Q314 237 284 237L275 234Z',red,4.5)],
 ['Draw a big helmet. Round the top and give the chin a corner.','ارسم خوذة كبيرة. دوّر أعلاها واجعل عند الذقن زاوية.',p(shell,red,6)],
 ['Fit a dark visor across the front. Add a round hinge.','ارسم واقيًا داكنًا على مقدّمة الخوذة ودائرة عند طرفه.',p('M258 94Q213 91 165 111L179 147L252 144Z',navy,4)+c(172,129,13,paper,4)],
 ['Between the wheels, draw a long panel. Lift the right end.','ارسم لوحًا طويلًا بين العجلتين. ارفع طرفه الأيمن.',p(body,'#14bfc0',5)],
 ['Curve the nose over the front wheel. Curl the tip up.','قوّس مقدّمة السيارة فوق العجلة الأماميّة وارفع طرفها.',p('M354 277L370 225Q384 213 397 233Q489 286 472 341Q469 349 462 339Q463 283 384 268Z',red,5)],
 ['Erase the guide. Draw a lightning bolt on the side panel.','امسح خطّ المساعدة وارسم صاعقة على اللوح الجانبيّ.',p('M243 303H279L254 316H279L224 339L239 322H216Z',sun,2.9)],
 ['Add a few speed lines behind the driver.','أضف بضعة خطوط خلف السائق لتُظهر سرعته.',l('M23 149H77M45 179H92M16 235H83',4)]
],fill('M183 110Q217 99 254 98L249 121L197 136Z','#428daf')+fill('M205 108L222 104L198 142H188Z M228 103L236 102L213 141H204Z',cyan)+
 fill('M99 137Q123 175 243 154L187 173Q115 177 99 137Z',paper)+light('M113 90Q129 53 169 50','#ffab99',9)+
 fill('M163 42Q193 37 216 54L177 93L158 88L193 59Z',sun)+
 fill('M110 165Q149 190 251 161L168 198Q127 194 110 165Z',crimson)+
 fill('M156 232L187 295H169L149 246Z','#2786a9')+fill('M186 237Q213 265 265 226L271 233Q203 282 186 237Z',amber)+
 fill('M165 302H235L218 310H178L187 339H170Z',cyan)+fill('M272 338L342 283L326 338Z','#007992')+
 fill('M352 261L373 230Q382 221 391 233L416 251L390 242L379 260Z',sun)+
 light('M405 247Q451 277 460 299',paper,4)+light('M57 319Q66 289 98 284','#827c9d',5)+light('M360 319Q369 289 401 284','#827c9d',5)+
 streak(51,210)+streak(51,254)+streak(213,376),
 [7,'Follow the bend from the shoulder to the glove. Where is the elbow?','تتبّع الذراع من الكتف إلى القفّاز. أين تجد المرفق؟','Design a go-kart for the moon. How will its wheels look?','صمّم سيارة كارتينغ للقمر. كيف ستبدو عجلاتها؟']);
}
// Reflected light wraps around the bowl and changes sides in the stem.
{
const bowl='M134 77C139 193 177 257 260 271C343 257 381 193 386 77';
const handle='M138 118C75 70 31 121 69 178C97 218 151 203 191 239';
const hollow='M142 140C98 101 63 126 88 166C104 189 149 199 169 208';
const foot='M234 266C244 301 233 323 199 335Q193 340 193 350Q260 368 327 350Q327 340 321 335C287 323 276 301 286 266Q262 275 234 266Z';
const colour='<defs><linearGradient id="cupGold"><stop stop-color="#d26b18"/><stop offset=".19" stop-color="#ffbb20"/><stop offset=".32" stop-color="#ffe984"/><stop offset=".54" stop-color="#ffc53e"/><stop offset=".83" stop-color="#bf5022"/><stop offset="1" stop-color="#ffdc60"/></linearGradient></defs>';
lesson('trophy',4,['The golden trophy','الكأس الذهبية'],[
 ['Mark a light centre line. Sketch a wide box for the bowl.','ارسم خطّ وسط خفيفًا ومستطيلًا عريضًا لتحدّد مكان الكأس.',e(271,418,148,17,'#d8c0bc',0)+guide('M260 21V431M134 77H386V271H134Z')],
 ['Draw a flat oval across the top. Centre it on the line.','ارسم شكلًا بيضاويًّا مفلطحًا في الأعلى. ضَع مركزه على الخطّ.',e(260,77,126,37,sun,4.8)],
 ['Draw a smaller oval inside for a thick rim.','أضف شكلًا بيضاويًّا أصغر في الداخل لتبدو الحافّة سميكة.',e(260,77,112,25,'#bd531e',3.6)+fill('M159 81Q249 38 369 79Q359 100 262 100Q180 100 159 81Z','#e88d26')],
 ['Curve one side down to the bottom mark. Match it on the right.','قوّس الجانب الأيسر حتى العلامة السفليّة. كرّر ذلك يمينًا.',fill(bowl+'A126 37 0 0 1 134 77Z','url(#cupGold)')+l(bowl,4.8)],
 ['Loop the left handle out and back. Give it a second edge.','ارسم عروة يسار الكأس ثم ارسم حافّتها الداخليّة.',fill(handle+'L169 208C149 199 104 189 88 166C63 126 98 101 142 140Z',amber)+l(handle,4.5)+l(hollow,4)],
 ['Match the other handle. Check where both ends touch the bowl.','ارسم العروة الأخرى. قارن موضعي طرفيها بطرفي العروة الأولى.',group('translate(520 0) scale(-1 1)',fill(handle+'L169 208C149 199 104 189 88 166C63 126 98 101 142 140Z',amber)+l(handle,4.5)+l(hollow,4))],
 ['Below the cup, pinch the stem in. Flare it out into a foot.','ضيّق ساق الكأس في الوسط ثم وسّعها في الأسفل لتصنع القاعدة.',p(foot,'url(#cupGold)',4.4)],
 ['Wrap a narrow ring around the stem. Bow the lines down.','ارسم حلقة رفيعة حول الساق بقوسين ينحنيان إلى أسفل.',p('M234 290Q260 299 286 290V302Q260 312 234 302Z',sun,3.6)],
 ['Draw a box under the foot. Slant the sides out a little.','ارسم صندوقًا تحت القاعدة. أمِل الجانبين قليلًا إلى الخارج.',fill('M194 344L163 347L151 412Q260 431 369 412L357 347L326 344Q260 366 194 344Z',navy)+l('M194 344L163 347L151 412Q260 431 369 412L357 347L326 344M163 347Q260 379 357 347',4.5)],
 ['Add a small plaque. Bend its edges like the box.','أضف لوحة صغيرة. قوّس حوافّها مثل حوافّ الصندوق.',p('M200 369Q260 382 320 369L323 402Q260 413 197 402Z',sun,3.5)+c(208,386,2.5,ink,0,'solid')+c(312,386,2.5,ink,0,'solid')],
 ['Erase the guides. Shade inside the rim on the left.','امسح خطوط المساعدة. ظلّل داخل الحافّة من اليسار.',shade('M150 77Q169 48 327 58Q233 57 188 94Q156 88 150 77Z',rust)],
 ['Light comes from the left. Leave a bright strip on the bowl.','يأتي الضوء من اليسار. اترك شريطًا لامعًا على جسم الكأس.',p('M176 113Q189 186 223 214Q205 167 209 120Z','#fff8b9',2.4)+fill('M217 121Q217 176 233 200L239 122Z','#ffe67a')],
 ['Shade the right side. Leave a thin bright edge beside it.','ظلّل الجهة اليمنى واترك حافّة رفيعة مضيئة بجانبها.',shade('M302 118Q310 207 250 264Q339 246 363 105Q349 113 302 118Z','#a84821')],
 ['Darken the curved shadow under the lip of the cup.','غمّق الظلّ المنحنيّ تحت حافّة الكأس.',shade('M140 91Q253 153 380 91Q255 142 140 91Z','#813525')+l('M150 104Q257 148 370 104',2.1)],
 ['Add short shadows under both handles. Follow their curves.','أضف ظلالًا قصيرة تحت العروتين واتبع انحناءهما.',pair(l('M80 180l7 -5M87 186l7 -5M95 191l7 -5M104 195l7 -5M113 198l7 -5',2.3))],
 ['Shade below the ring. Add a long shadow beside the base.','ظلّل تحت الحلقة. أضف ظلًّا طويلًا بجانب القاعدة.',shade('M239 307L266 311Q259 329 207 340Q236 325 239 307Z',rust)+shade('M367 400Q461 407 470 420Q436 430 330 418L371 413Z','#957183')]
],colour+pair(light('M68 149Q60 97 132 121','#ffe675',5))+
 fill('M280 123Q292 187 269 222Q310 185 295 122Z','#f5a32c')+fill('M311 232Q345 204 353 173Q350 202 311 232Z','#ffcb58')+
 light('M201 342Q258 357 320 341','#fff5a8',5)+light('M221 369Q263 375 297 371','#68789e',3)+
 light('M243 294L251 295','#fff9bb',4)+light('M174 63Q220 49 284 48',paper,5)+light('M165 124Q169 151 174 164',paper,5)+
 flash(181,100,1.45)+flash(102,78,.8,sun)+flash(420,215,.7,amber)+flash(259,388,.66,paper),
 [5,'Compare the light strip with the dark one. Their curved edges make the metal look round.','قارن الشريط اللامع بالشريط الداكن. انحناء حوافّهما يجعل المعدن يبدو مستديرًا.','What prize would you give your team? Add a picture to the plaque.','ما الجائزة التي تمنحها لفريقك؟ ارسم رمزًا لها على اللوحة.']);
}
// Sakhir. Look up at the canopy. The arches flatten towards eye level.
{
const frame='M14 16H506V448H14Z',silk='#fff6da',earth='#e4a36a';
const paints='<defs><linearGradient id="sakhirSky" x2="0" y2="1"><stop stop-color="#5193d2"/><stop offset=".48" stop-color="#f69b9b"/><stop offset=".83" stop-color="#ffbe78"/><stop offset="1" stop-color="#ffdb8a"/></linearGradient></defs>';
const track='M201 286C98 306 32 332 40 366Q46 404 139 448';
const inside='M219 286C179 322 270 355 506 389';
const kerb='M191 286C76 304 16 329 17 367Q21 410 92 448';
const apron='M235 286C223 313 294 338 506 352';
const floor=(i,slab=false)=>{
 const y=120+22*i,half=85-i*2.5-(i===7?1:0),x=362-half,h=42-i*5.5;
 const arch='M'+x+' '+y+'Q362 '+(y-h)+' '+(362+half)+' '+y;
 return slab?fill(arch+'v5Q362 '+(y-h+6)+' '+x+' '+(y+5)+'Z',silk)+fill(arch+'v1.4Q362 '+(y-h+1.4)+' '+x+' '+(y+1.4)+'Z',ink)+l('M'+x+' '+(y+5)+'Q362 '+(y-h+6)+' '+(362+half)+' '+(y+5),1.4):l(arch,2.5);
};
const glazing=repeat(7,i=>{
 const y=120+22*i,h=42-i*5.5,w=83-i*2.5;
 return fill('M'+(362-w)+' '+y+'Q362 '+(y-h)+' '+(362+w)+' '+y+'L'+(360+w)+' '+(y+21)+'Q362 '+(y+27-h)+' '+(364-w)+' '+(y+22)+'Z',i%2?'#394260':'#244565')+
  fill('M'+(371-w)+' '+(y+2)+'l17 -5 9 19 -16 5Z','#63809a')+
  repeat(11,j=>{const a=(j-5)/6,x=362+a*w,k=y-h*(1-a*a)/2+5;return fill('M'+x+' '+k+'l'+(-2*a)+' 16h1.1l'+(2*a)+' -16Z','#7596af')})+
  fill('M'+(366-w)+' '+(y+10)+'Q362 '+(y+10-h)+' '+(358+w)+' '+(y+10)+'v2Q362 '+(y+12-h)+' '+(366-w)+' '+(y+12)+'Z','#202b48');
});
const crown='M282 118Q295 109 297 83Q311 100 324 71Q342 91 362 56Q383 93 400 71Q414 100 427 83Q427 106 442 118';
const trunk='M-8 0Q3 -26 0 -61Q13 -36 7 0Z';
const fan='M1 -60Q-23 -78 -42 -48Q-24 -53 1 -60Q-14 -94 -37 -81Q-13 -76 1 -60Q-4 -88 15 -98Q6 -75 1 -60Q26 -91 48 -68Q22 -68 1 -60Q32 -64 37 -37Q19 -53 1 -60Z';
const palms=img=>at(447,313,group('scale(.88)',img))+at(268,301,group('scale(.58 .58)',img));
// Pick the same fraction on each boundary so the painted kerbs follow the turn.
const edgePoint=(d,t)=>{
 const v=d.match(/[0-9.]+/g).map(Number);
 let points=[];
 for(let i=0;i<v.length;i+=2)points.push([v[i],v[i+1]]);
 if(t>1){points=points.slice(3);t--}else points=points.slice(0,4);
 while(points.length>1)points=points.slice(1).map(([x,y],i)=>[(1-t)*points[i][0]+t*x,(1-t)*points[i][1]+t*y]);
 return points[0].map(n=>Math.round(n*10)/10).join(' ');
};
const stripes=(a,b,ts)=>{
 const along=(d,u,v)=>Array.from({length:13},(_,i)=>edgePoint(d,u+(v-u)*i/12)).join('L');
 const painted=ts.slice(1).map((v,i)=>i%2?fill('M'+along(a,ts[i],v)+'L'+along(b,v,ts[i])+'Z',red):'').join('');
 return painted+ts.slice(1,-1).map(t=>l('M'+edgePoint(a,t)+'L'+edgePoint(b,t),1.9)).join('');
};
const hills=fill('M179 286V270L198 264L209 267L241 250L281 266L301 286Z','#bd6b63');
const bflag='M362 23Q376 16 391 22Q406 27 420 20V47Q406 54 392 49Q377 43 362 50Z';
lesson('circuit',5,['Bahrain International Circuit','حلبة البحرين الدولية'],[
 ['Frame your scene. Mark a light horizon just below the middle.','ارسم إطار المشهد وخطّ أفق خفيفًا أسفل الوسط قليلًا.',p(frame,'url(#sakhirSky)',3.5)+fill('M16 286H504V446H16Z',earth)+guide('M17 286H503')],
 ['Start left of centre on the horizon. Swing left, then down to the frame.','ابدأ على الأفق يسار الوسط. انعطف يسارًا ثم انزل حتى الإطار.',l(track,3.2)],
 ['Move one finger-width right. Curve the other edge to the right.','ابدأ على بُعد إصبع يمينًا. قوّس الحافّة الأخرى إلى اليمين.',fill(track+'H504V389C270 355 179 322 219 286Z','#4a4c65')+l(inside,3.2)],
 ['Add a strip along each edge. Widen both strips towards you.','ارسم شريطًا على كلّ حافّة. وسّع الشريطين كلّما اقتربا منك.',fill(kerb+'H139Q46 404 40 366C32 332 98 306 201 286Z',silk)+fill(apron+'V389C270 355 179 322 219 286Z',silk)+l(kerb,2.2)+l(apron,2.2)],
 ['Divide the right strip into blocks. Make the far ones smaller.','قسّم الشريط الأيمن إلى أجزاء. صغّر الأجزاء البعيدة.',stripes(inside,apron,[0,.135,.31,.485,.655,.83,1])],
 ['Do the same on the left. Tilt each line around the bend.','كرّر ذلك يسارًا. غيّر ميل الخطوط مع المنعطف.',stripes(track,kerb,[0,.16,.34,.54,.76,1,1.31,1.66,2])],
 ['On the left, slope the top of the grandstand down towards the bend.','ارسم المدرّج على اليسار. أمِل أعلاه نزولًا نحو المنعطف.',p('M15 216L179 264V285L15 300Z',navy,2.7)],
 ['Draw rows of seats. Let the gaps get smaller on the right.','ارسم صفوف المقاعد. ضيّق الفراغات بينها نحو اليمين.',fill('M17 239L176 270V277L17 269Z',red)+l('M16 239L178 270M16 254L178 274M16 269L178 277M16 285L179 281',1.8)],
 ['Add three tent roofs. Make each peak lower than the last.','أضف ثلاثة أسقف كالخيام. اخفض كلّ قمّة عن سابقتها.',p('M15 216Q59 211 57 157Q68 220 95 239Q113 228 113 203Q124 238 142 253Q152 252 155 231Q165 254 179 264Z',silk,2.6)+fill('M58 180Q63 223 91 236L51 224Z M114 218Q119 237 137 249L108 240Z','#edb086')],
 ['On the right, mark a tall box. Draw a light line down its middle.','ارسم مستطيلًا طويلًا على اليمين. ارسم خطًّا خفيفًا في وسطه.',guide('M277 99H447V274H277ZM362 47V284')],
 ['Arch the top of the tower. Slant both sides in towards the ground.','ارسم قوسًا لأعلى البرج. أمِل الجانبين للداخل نحو الأرض.',hills+glazing+floor(0)+l('M279 120L296 274H428L445 120',3.4)],
 ['Mark the middle floor with a shallower arch.','حدّد الطابق الأوسط بقوس أقلّ انحناءً.',floor(4)],
 ['Fit three more curves above it. Space them evenly.','أضف ثلاثة أقواس فوقه. اترك بينها مسافات متساوية.',floor(1)+floor(2)+floor(3)],
 ['Add three curves below it. Make the last one almost flat.','أضف ثلاثة أقواس تحته. اجعل الأخير شبه مستقيم.',floor(5)+floor(6)+floor(7)],
 ['Trace a thin ledge under each curve. Try a few first.','ارسم حافّة رفيعة تحت كلّ قوس. ابدأ ببضعة أقواس.',repeat(8,i=>floor(i,true))+fill('M279 120L296 274H294L277 120Z M428 274L445 120H447L430 274Z',ink)],
 ['Start on the left. Draw five peaks. Make the middle one tallest.','ابدأ يسارًا وارسم خمس قمم. اجعل أوسطها الأعلى.',fill(crown+'Q362 80 282 118Z',silk)+l(crown,2.7)+fill('M326 79Q348 91 361 63L355 96L324 100Z M402 78Q414 95 425 88L419 105Z','#f8c980')],
 ['Mark a few windows under one ledge. Repeat if you like.','حدّد بضع نوافذ تحت إحدى الحوافّ وكرّرها إن شئت.',l('M324 133L325 146M339 130L340 144M354 129L354 143M370 129L370 143M385 130L384 144M400 133L399 146',1.4)],
 ['Stand a flagpole on the middle peak. Curve the flag as if it’s blowing.','ارسم سارية فوق القمّة وعلمًا متموّجًا كأنّ الريح تحرّكه.',l('M362 57V23',2.8)+at(0,4,p(bflag,red,2.1))],
 ['Give the white edge of the flag five small points.','ارسم خمسة رؤوس صغيرة على حافّة العلم البيضاء.',at(0,4,fill('M364 24L376 21L382 23L376 26L382 28L376 31L382 33L376 36L382 38L376 41L382 43L376 46L364 48Z',white)+l('M376 21L382 23L376 26L382 28L376 31L382 33L376 36L382 38L376 41L382 43L376 46',1.15))],
 ['Draw a tall palm trunk on the right and a shorter one by the bend.','ارسم جذع نخلة طويلًا يمينًا وآخر أقصر قرب المنعطف.',palms(p(trunk,'#a65436',3))],
 ['Fan out five leaves on the tall palm. Copy them on the small palm.','ارسم خمس سعفات كالمروحة على النخلة الطويلة. كرّرها على القصيرة.',palms(p(fan,'#008c81',2.7))],
 ['Erase the guides. Set a round sun above the grandstand.','امسح خطوط المساعدة وارسم شمسًا مستديرة فوق المدرّج.',c(154,123,46,'#ffeb92',2.4)],
 ['Add a long shadow under the tower. Tuck short ones under the palms.','أضف ظلًّا طويلًا تحت البرج وظلّين قصيرين تحت النخلتين.',shade('M294 279H426L445 294H352Z','#ab5952')+palms(shade('M-9 2L7 -2L38 6L18 8Z','#aa5b42'))],
 ['Draw a few streaks on the road. Follow the curve of the track.','أضف خطوطًا قليلة على الطريق تتبع انحناء الحلبة.',l('M156 308Q77 340 104 366M127 392Q155 411 232 433M267 362Q333 386 453 406',2.2)]
],paints+floor(0)+l(track,3)+l(kerb,2)+l(apron,2)+l(inside,3)+fill('M16 99Q65 88 88 97Q95 86 116 93L136 99Z M173 169Q216 162 231 165Q240 154 261 163L281 171Z M441 62Q466 52 495 57H504V63Z','#ffe0b4')+
 light('M23 113L93 112M223 184H258M446 71H497','#ffc5b1',2.8)+
 
 light('M80 348Q110 316 196 290M155 361Q189 397 346 440M286 352Q369 378 502 396','#9a7481',3)+
 fill('M313 442L362 435L389 436L328 445Z','#72718c')+palms(fill('M2 -59L-2 -7L-5 -4Z','#fac376'))+
 flash(423,97,.6,white)+flash(398,136,.42,white),
 [6,'Trace the kerb with your finger. Where do its red and white blocks look smallest?','تتبّع حافّة الحلبة بإصبعك. أين تبدو الأجزاء الحمراء والبيضاء أصغر؟','Draw the circuit at night. Where will the lights reflect?','ارسم الحلبة ليلًا. أين ستنعكس الأضواء؟']);
}
})();
