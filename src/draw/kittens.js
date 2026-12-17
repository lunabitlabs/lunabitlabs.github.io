// Two original lessons, with separate coloured and construction layers.
(()=>{
const K='#352942',O='#ffb252',D='#e27828',P='#ff9386',W='#ffefd2',T='#32b9ac',B='#3754d3';
const decks=[
 [
 ['Happy kitten','قطّة سعيدة','Start with a wide oval. Turn it into a smiling kitten with two little paws.','ابدأ بشكل بيضاوي عريض، ثم حوّله إلى قطّة مبتسمة لها كفّان صغيران.'],
 ['A wide oval','شكل بيضاوي','Draw a circle and stretch it sideways. Leave room above for the ears.','ارسم دائرة ممدودة قليلاً إلى الجانبين. اترك مساحة للأذنين فوقها.'],
 ['Pointy ears','أذنان مدبّبتان','Put a triangle on each side of the head. Round off the tips.','ارسم مثلثاً على كل جانب من الرأس. اجعل الطرفين مستديرين قليلاً.'],
 ['Happy eyes','عينان سعيدتان','Draw two little arches. Leave a gap in the middle for the nose.','ارسم قوسين صغيرين واترك بينهما مكاناً للأنف.'],
 ['A tiny smile','ابتسامة صغيرة','Add a little upside-down triangle. Draw a soft W just below it.','أضف مثلثاً صغيراً مقلوباً. تحته ارسم قوسين متصلين كابتسامة.'],
 ['A round body','جسم مستدير','Start under one cheek. Curve down, across the bottom and back up to the other cheek.','ابدأ من تحت الخدّ وانزل بخط منحنٍ. أكمل أسفل الجسم واصعد إلى الخدّ الآخر.'],
 ['Two paws','كفّان صغيران','On the bottom line, draw two little hills side by side.','ارسم تلّين صغيرين متجاورين على الخطّ السفلي.'],
 ['A waving tail','ذيل يلوّح','Draw a big hook beside the body. Follow it back with a second line.','ارسم خطّاً مثل الخطّاف بجانب الجسم، ثم ارجع بخطّ ثانٍ يتبع الأوّل.']
 ],
 [
 ['Curious kitten','قطّة فضولية','Tilt the head and lift one paw to show the kitten reaching for a butterfly.','ارسم الرأس مائلاً وارفع كفّاً واحدة لتحاول القطّة الإمساك بالفراشة.'],
 ['Tilt the head','أمِل الرأس','Lightly draw an oval tipped up toward the butterfly. Follow its tilt with a line for the eyes.','ارسم بخطّ خفيف شكلاً بيضاوياً مائلاً نحو الفراشة. أضف خطّاً بنفس الميل لمكان العينين.'],
 ['Round the cheeks','ارسم الخدّين','Follow the lower edge of the oval. Make the cheeks puff out a little at each side.','تتبع الجزء السفلي من الشكل البيضاوي مع إبراز الخدّين قليلاً على الجانبين.'],
 ['Add the ears','أضف الأذنين','Draw two soft points, then join them with a short curve. Add a little tuft in the middle.','ارسم أذنين بطرفين مستديرين ووصلهما بقوس قصير. أضف خصلة في الوسط.'],
 ['Look up','نظرة إلى الأعلى','Place two eyes on the tilted line, a little to the right. Make the farther eye slightly smaller.','ارسم العينين على الخطّ المائل إلى اليمين قليلاً. اجعل العين الأبعد أصغر بقليل.'],
 ['Give it a smile','أضف ابتسامة','Between the eyes, draw a tiny nose. Add two curves and a little U below them.','ارسم أنفاً صغيراً بين العينين. أضف قوسين وتحتهما قوساً أصغر للفم.'],
 ['A sitting pose','وضعيّة الجلوس','From the left cheek, sweep down in a long curve for the back. Tuck a round foot underneath.','ابدأ من الخدّ الأيسر وارسم الظهر بخطّ طويل منحنٍ. أضف قدماً مستديرة في الأسفل.'],
 ['Plant one paw','ثبّت كفّاً','From under the chin, curve down to the ground. Round the paw and bring the line back up.','من تحت الذقن انزل بخطّ منحنٍ إلى الأرض. دوّر الكفّ ثم اصعد بالخطّ.'],
 ['Reach up','ارفع الكفّ','Stretch the other leg up toward the butterfly. Round the toes like three little bumps.','مدّ الساق الأخرى نحو الفراشة. ارسم الأصابع مثل ثلاثة تلال صغيرة.'],
 ['Curl the tail','لفّ الذيل','Start behind the back foot. Sweep the tail up, curl the tip and follow the curve back.','ابدأ من خلف القدم وارفع الذيل ثم لفّ طرفه. عُد بخطّ يتبع المنحنى.'],
 ['Add whiskers','أضف الشوارب','Flick two lines out from each cheek. On the raised paw, draw a pad and three little dots.','ارسم خطّين على كلّ خدّ. أضف وسادة صغيرة وثلاث نقاط على الكفّ المرفوعة.'],
 ['Draw the wings','ارسم الجناحين','Draw one big loop and one small loop on each side of the butterfly’s body.','ارسم جسم الفراشة، ثم ارسم على كلّ جانب حلقة كبيرة وأخرى صغيرة.'],
 ['Shade the fur','ظلّل الفرو','Erase the guides. Light comes from the top left. Shade under the chin and along the lower edge of the tail.','امسح خطوط المساعدة. يأتي الضوء من أعلى اليسار، فظلّل تحت الذقن وعلى الحافة السفلية للذيل.']
 ]];

decks.forEach((deck,level)=>{
 const total=()=>deck.length-1;
 function picture(n,small=false){
 const finish=n===0||n>total(), active=!small&&!finish;
 let h='<g stroke-linecap="round" stroke-linejoin="round">';
 function path(i,d,c='none',w=5.6,solid=false,extra=''){
  if(!finish&&(i===0||i>n))return;
  const now=active&&i===n, line=finish||small?K:now?B:'#7d8294';
  const col=finish?c:solid?line:'none';
  h+='<path d="'+d+'" fill="'+col+'" stroke="'+(w?line:'none')+'" stroke-width="'+(now?w*1.07:w)+'" '+(now?'class="ks-new" ':'')+extra+'/>';
 }
 const paint=(d,c)=>path(0,d,c,0);
 const oval=(x,y,rx,ry)=>'M'+(x-rx)+' '+y+'a'+rx+' '+ry+' 0 1 0 '+(2*rx)+' 0a'+rx+' '+ry+' 0 1 0 -'+(2*rx)+' 0Z';
 const spot=(x,y,rx,ry,c)=>paint(oval(x,y,rx,ry),c);
 const line=(i,d,w=4)=>path(i,d,'none',w);
 const guide=d=>{if(!finish&&n<12)h+='<path fill="none" stroke="'+(n===1?B:'#adbbcf')+'" stroke-width="3" stroke-dasharray="8 7" d="'+d+'"/>'};
 const tuft=(x,y,q)=>{h+='<g transform="translate('+x+' '+y+') scale('+q+')">';paint('M0 0Q-23 -3 -25 -21Q-13 -25 -5 -9Q-12 -38 -1 -39Q7 -36 4 -13Q17 -33 25 -26Q27 -14 0 0',T);h+='</g>'};
 const glint=(x,y,s)=>{h+='<g transform="translate('+x+' '+y+') scale('+s+')">';paint('M0 -14Q2 -2 11 0Q2 2 0 14Q-2 2 -11 0Q-2 -2 0 -14Z','#ffbe38');h+='</g>'};
 if(!level){
  spot(260,398,155,15,'#f1e1c8');
  path(7,'M348 340C383.2 334.4 396.3 310 389 277C381 242 429 234 436 268C454.6 352 391.7 394.6 326.4 387.4',O,7);
  paint('M390 291L389 277C381 242 429 234 436 268L439 288Q417 278 390 291',W);
  line(0,'M390 290L389 277C381 242 429 234 436 268Q439 280 439 289',7);
  path(5,'M154.1 250.9C122.6 319.4 128 395 186 395H299C358.2 395 358.7 317.7 328.5 252',O,7);
  spot(242,331,57,58,W);
  path(6,'M169 395C169 337 226 337 226 395Z',W,6);path(6,'M257 395C257 337 314 337 314 395Z',W,6);
  path(2,'M129.7 131.5Q108.9 29 135 43Q164.4 49.1 199 85.7',O,7);
  path(2,'M287.5 86.5Q349.6 25.2 356 50Q363.8 77 354.2 131.4',O,7);
  paint('M145 119Q135 57 148 67L186 101Z',P);paint('M303 98Q341 56 341 74L336 119Z',P);
  path(1,oval(242,179,128,99),O,7);
  paint('M204 88Q226 125 224 84L239 84Q252 146 260 84L274 86Q270 129 291 91Q252 76 204 88',D);
  path(0,oval(242,179,128,99),'none',7);
  line(3,'M161 180Q181 144 203 180',8);line(3,'M281 180Q303 144 323 180',8);
  spot(161,204,17,10,P);spot(323,204,17,10,P);
  path(4,'M230 190Q242 186 254 190Q255 195 242 204Q228 195 230 190Z',K,4,true);
  line(4,'M211 209Q223 229 242 205Q260 229 273 209',6);
  tuft(101,395,.87);tuft(414,399,.53);
 }else{
  spot(246,412,166,16,'#ede0c9');spot(236,412,107,9,'#dfc7a8');
  tuft(90,411,.78);tuft(385,408,1);spot(414,411,6,2.4,'#d5bca2');spot(112,417,4,2.3,'#d5bca2');
  
  path(9,'M146.1 333.2C106.9 334.4 86 305.1 104 270C120 237 77 215 57 245C11.2 316.9 61.4 399.3 157.8 395.2',O,6);
  paint('M44 274Q49 254 57 245C77 215 120 237 104 270Q77 282 44 274',W);
  paint('M42 283C43 369 122 390 164 369L164 393C91 397 34 348 42 283','#ea892d');
  paint('M98 288Q70 288 61 300Q84 296 99 306M111 320Q88 325 85 345Q96 334 123 327M135 331Q124 350 129 364Q133 344 152 333',D);
  path(0,'M167 330C115 344 83 311 104 270C120 237 77 215 57 245C8 322 69 411 179 393','none',6);
  path(8,'M308.5 254.8Q338.2 256.7 357 230C356 215 369 208 379 217C386 192 409 200 405 218C426 208 434 232 418 243C435 253 419 272 404 270Q370.2 312.9 318.2 324.1',O,5.8);
  paint('M350 241L359 230Q361 211 380 219C391 194 406 206 402 222Q434 209 415 243Q430 268 403 267L380 290Q382 261 350 241',W);
  paint('M327 307Q351 304 386 282Q353 316 314 322L309 312','#e78932');
  paint('M328 257L345 251Q356 265 352 277ZM304 254L319 257L330 280Z',D);
  path(10,'M376 246C372 236 387 230 393 239C396 245 409 249 401 257C395 263 386 255 379 257C370 258 369 251 376 246Z',P,2.7);
  path(10,oval(375,227,4,4.5),P,2);path(10,oval(395,218,4,5),P,2);path(10,oval(411,232,4.5,4.5),P,2);
  paint('M196.4 251.7C153.6 297.3 131.3 347.5 149 383Q159 407 196 407H262L301.5 241Z',O);
  paint('M236 244L301 229L296 278Q284 318 254 327Q229 303 226 284L234 287Q226 263 236 244',W);
  paint('M183 266Q230 293 307 258L300 224L206 243Z','#df7b31');
  paint('M171 285Q186 278 211 302Q194 297 165 299M156 315Q176 310 195 329Q166 324 151 330',D);
  line(6,'M196.4 251.7C153.6 297.3 131.3 347.5 149 383Q156 400 178 404',6);
  path(6,'M164 360C170 315 233 321 227 378C244 375 249 390 251 405Q243 413 203 413Q185 413 178 404',O,5.8);
  paint('M207 407Q213 379 237 383Q252 385 247 403Q239 412 207 409',W);
  path(7,'M301.5 241Q328.4 286.8 314 349L305 380C331 411 294 422 265 413Q250 409 249 392L237 306',O,6);
  paint('M243 300Q252 324 278 300L285 303Q300 290 305 259L290 239Z',W);
  paint('M295 238L302 244L308 255Q283 271 248 276L236 256Z','#df7b31');
  paint('M252 377Q277 366 304 379L307 386Q320 404 304 410Q253 422 252 391Z',W);
  paint('M306 271L319 305L311 345L302 376Q289 363 291 351Q307 324 306 271','#ed902f');
  paint('M314 314Q297 306 278 318Q303 317 314 328M312 335Q292 330 280 340Q302 340 309 350',D);
  line(0,'M276 411Q273 404 278 399M292 412Q289 404 294 399M229 410Q227 402 231 398',3.3);
  if(!finish&&n===12){
   for(let k=0;k<7;k++)line(12,'M'+(198+k*13)+' '+(271+Math.sin(k*.54)*6)+'l10 -13',2.8);
   for(let k=0;k<8;k++)line(12,'M'+(55+k*11)+' '+(334+Math.sin(k*.21)*55)+'l6 -15',2.8);
  }
  h+='<g transform="rotate(-14 253 173)">';
  guide(oval(252,171,106,81));guide('M142 165H364');
  paint('M156 149L149 63L209 98Q247 80 296 95L344 59L347 147C400 291 95 290 156 149',O);
  path(3,'M156 149Q140 107 147 66Q149 51 165 58Q192 70 210 98',O,6);
  path(3,'M210 98Q222 93 236 93L228 83Q245 82 253 90Q267 88 291 98',O,5.8);
  path(3,'M291 98Q314 70 336 62Q350 57 351 74Q355 111 344 144',O,6);
  paint('M167 133Q156 92 163 76Q179 80 195 108Q180 116 167 133M309 106Q331 78 337 82Q343 104 333 129Z',P);
  paint('M208 100Q242 80 293 101L333 143L166 155Z',O);
  paint('M204 100Q219 130 220 96L234 94Q253 155 252 93L266 94Q277 136 282 99Q251 86 204 100',D);
  paint('M151 166Q175 165 186 179L150 181M151 191L183 194L154 205M346 168L358 170L358 176L338 178',D);
  paint('M155 208Q182 191 215 207C239 217 248 188 277 187Q299 186 308 199Q322 208 353 198C340 255 198 281 155 208',W);
  path(2,'M156 149C126 199 163 251 249 253C321 256 384 212 344 144','none',6);
  path(0,'M210 98Q222 93 236 93L228 83Q245 82 253 90Q267 88 291 98','none',5.8);
  for(const [x,y,r] of [[226,164,19],[311,164,15.8]]){
   path(4,oval(x,y,r,r*1.16),K,3,true);
   spot(x+1,y+r*.59,r*.69,r*.41,'#a45b32');
   spot(x+2,y-2,r*.85,r*.94,K);spot(x+6,y-9,6,6,'white');spot(x-5,y+3,2.7,2.7,'white');
   if(n>=4&&!finish&&n<=total())h+='<circle cx="'+(x+6)+'" cy="'+(y-9)+'" r="5" fill="#fffefa"/>';
  }
  line(0,'M205 129Q212 123 221 125M301 127Q308 125 314 131',4.3);
  spot(204,193,16,8.5,P);spot(328,192,12,7,P);
  path(5,'M263 182Q275 178 284 182Q286 186 275 193Q262 188 263 182Z','#9f4e46',3.7,true);
  path(5,'M262 200Q275 230 286 199',P,4.2);line(5,'M252 195Q261 207 275 193Q284 204 293 194',4.6);
  line(10,'M187 200Q151 184 122 187',3.5);line(10,'M187 209Q148 206 127 214',3.5);
  line(10,'M331 201Q360 190 384 192',3.5);line(10,'M330 209Q354 208 374 218',3.5);
  h+='</g>';
  if(!finish&&n<11)h+='<path d="M411 108C418 56 476 70 411 108C376 57 353 106 411 108" stroke="#b4c4d8" stroke-width="2.6" stroke-dasharray="5 7" fill="none"/>';
  h+='<g transform="translate(411 108) rotate(23)">';
  path(11,'M0 0C-10 -47 -55 -51 -42 -19Q-33 -3 0 4',T,4.5);
  path(11,'M0 4C-46 -9 -36 41 -12 23Q-4 16 0 4','#7ddfd2',4.5);
  path(11,'M0 0C3 -58 42 -56 35 -26Q30 -7 0 4',T,4.5);
  path(11,'M0 4C42 -15 39 32 14 21Q6 17 0 4','#7ddfd2',4.5);
  line(11,'M0 -9L0 15',7);line(11,'M0 -7Q-2 -21 -7 -24M0 -7Q3 -21 8 -25',2.9);
  spot(-30,-21,5,5,'#ffe895');spot(23,-28,5,5,'#ffe895');
  h+='</g>';
  if(finish)h+='<path d="M418 145C473 178 503 107 464 121C438 132 477 165 488 78" fill="none" stroke="#399f98" stroke-width="3.2" stroke-dasharray="5 9"/>';
 }
 return h+'</g>';
}

 register({id:level?'curious':'cat',title:deck[0].slice(0,2),level:level+1,description:deck[0].slice(2),steps:deck.slice(1).map(s=>[s[2],s[3],null,s[0],s[1]]),draw:picture});
});
})();