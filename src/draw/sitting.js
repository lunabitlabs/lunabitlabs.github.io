(()=>{
 const p=(d,fill='none',width=5,cl='')=>'<path d="'+d+'" fill="'+fill+'" '+(cl?'class="'+cl+'" ':'')+(width?'stroke-width="'+width+'"':'stroke="none"')+'/>';
 const ellipse=(x,y,rx,ry,fill,cl='')=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" '+(cl?'stroke-width="2.6" class="'+cl+'"':'stroke="none"')+'/>';
 const L=(d,w=5)=>p(d,'none',w),f=(d,c)=>p(d,c,0);
 const fur='#f4a049',dark='#b95329',pale='#fff1d9',shade='#d87832',ink='#352942';
 const brow='M207 76Q173 72 153 97L146 114Q141 124 120 129Q118 138 127 143Q124 151 132 154Q134 166 149 167L171 166';
 const ear='M207 76Q228 46 256 35Q264 62 249 97';
 const back='M249 97Q261 115 259 141Q269 175 302 209C350 252 395 326 366 389Q353 410 318 411';
 const chest='M171 166Q175 184 156 211L162 209Q133 242 151 274L154 269Q155 284 168 301';
 const limb='M168 301Q172 351 160 383Q133 384 138 403Q140 412 185 408Q194 406 193 394L213 301';
 const haunch='M246 335C244 270 324 272 336 319C351 375 284 380 252 386Q230 392 234 406Q236 413 318 411';
 const foot='M152 280Q149 331 130 371Q112 370 104 384Q94 403 138 398';
 const farEar='M165 86Q159 60 164 43Q181 54 194 76';
 const tail='M364 392C413 395 398 339 426 315C458 288 485 317 458 332C434 346 448 426 356 418L328 410';
 const body=brow+chest.slice(8)+limb.slice(8)+'L209 319Q222 338 246 335L252 386Q230 392 234 406L318 411Q353 410 366 389C395 326 350 252 302 209Q269 175 259 141Q261 115 249 97Q264 62 256 35Q228 46 207 76Z';
 const scene=ellipse(272,413,194,14,'#eadfcd')+ellipse(259,412,135,8,'#d8c4a6')+
 f(tail+'Z',fur)+f('M379 406Q423 392 431 348Q434 323 470 314L457 332C434 346 448 426 356 418L328 410Z',shade)+
 f('M376 394L392 418L405 414L391 389M400 373L427 397L434 389L407 358M414 337L441 363L446 350L423 322M433 310Q449 314 454 335Q490 312 452 306Z',dark)+
 f(farEar+'Z',shade)+f(foot+'L172 398L174 280Z',shade)+f('M109 381Q120 379 129 371Q144 368 148 383L139 397L107 397Z','#efceac')+
 f('M246 330Q240 360 215 376Q210 385 226 386L260 386L272 323Z',shade)+f(body,fur)+f('M250 101Q245 154 284 205Q349 275 364 337Q371 387 328 401L270 411L313 411Q356 407 366 389C396 326 343 247 302 209Q261 164 259 141Q261 115 250 101Z',shade)+
 f('M125 134Q168 109 195 142Q218 160 231 143Q217 163 181 165Q202 193 191 205Q215 240 183 291L177 302L153 268Q138 243 162 209L156 211Q175 184 171 167L152 167Q128 170 125 134',pale)+
 f('M172 167Q208 174 232 143Q223 179 193 186L177 193Z','#cb642f')+
 f('M176 160Q208 170 229 138Q227 152 216 160L177 168Z','#ffdc9c')+
 f('M217 94Q227 66 249 48Q253 67 242 93L238 81L234 92L230 83Z','#fb9684')+
 f('M174 76L168 53L186 73Z','#ffa08e')+
 f('M211 287Q219 306 239 302Q261 263 310 288Q264 278 246 333Q220 334 210 318Z',shade)+
 f('M146 388Q159 389 166 372Q180 368 194 384L192 406L146 408Z',pale)+
 f('M234 402Q245 381 268 386Q289 392 292 410L237 411Z',pale)+
 f('M164 237C191 229 216 254 195 310Q193 259 164 237Z','#ffb461')+
 f('M260 323C276 284 307 290 318 309Q291 304 260 323Z','#ffbd62');
 register({id:'sitting',level:3,title:['Seated tabby','قطّ مخطّط جالس'],steps:[
  ['Sketch a circle for the head and a larger oval for the hips. Leave about one head between them.','ارسم دائرة للرأس وشكلاً بيضاوياً أكبر للوركين. اترك بينهما مسافة تعادل عرض الرأس تقريباً.',scene+ellipse(200,122,56,50,'none','guide')+ellipse(290,317,87,90,'none','guide')],
  ['Connect the two shapes with a sloping spine. Drop a light guide from the cheek to the ground.','صِل بين الشكلين بخطّ مائل للعمود الفقري. أنزل خطّاً خفيفاً من الخدّ إلى الأرض.',p('M239 111Q257 175 337 264M161 151V411M82 411H386','none',2.5,'guide')],
  ['Curve down the forehead. Push the nose out to the left, then tuck the chin back in.','ارسم الجبهة بقوس نازل. أبرِز الأنف إلى اليسار، ثم ارجع قليلاً لرسم الذقن.',L(brow)],
  ['Draw the near ear as a tall curved triangle. Show just the tip of the farther ear.','ارسم الأذن القريبة كمثلّث طويل منحني الأضلاع. أظهِر طرف الأذن البعيدة فقط.',L(ear)+L(farEar)+L('M217 89Q225 66 248 48Q251 65 243 79',3.4)],
  ['Follow the spine from behind the ear into a long curve. Round the rump above the ground.','تتبّع العمود الفقري من خلف الأذن بخطّ طويل منحنٍ. دوّر مؤخرة الجسم فوق الأرض.',L(back)],
  ['From the chin, sweep in at the throat and out at the chest. Leave two little tufts of fur.','ابدأ من الذقن وادخل قليلاً عند الحلق ثم أبرِز الصدر. أضف خصلتين صغيرتين من الفرو.',L(chest)],
  ['Bring the front leg down to the ground. Round the paw to the left and taper the leg at the wrist.','أنزل الساق الأمامية إلى الأرض. دوّر الكفّ نحو اليسار واجعل الساق أضيق عند الرسغ.',L(limb)],
  ['Set the far paws a little higher. Curve the belly behind the front leg.','ارسم الكفّين الأبعد أعلى قليلاً. أضف منحنى البطن خلف الساق الأمامية.',L(foot)+L('M209 319Q222 338 246 335M246 335Q240 360 215 376Q210 385 226 386L252 386',4)],
  ['Make the thigh a large arch. Fold the back leg under it and flatten the paw against the ground.','ارسم الفخذ بقوس كبير واثنِ الساق الخلفية تحته. افرد الكفّ على الأرض.',L(haunch)],
  ['Sweep the tail up like a hook. Round the tip and follow the curve back, widening it at the base.','ارفع الذيل كخطّاف. دوّر طرفه ثم عُد بخطّ يتّبع المنحنى ويتّسع عند الجذع.',L(tail)],
  ['Fit an almond-shaped eye below the forehead. Add a dark pupil, a tiny nose and a short smile.','ارسم عيناً لوزية تحت الجبهة. أضف بؤبؤاً داكناً وأنفاً صغيراً وابتسامة قصيرة.',p('M158 111Q172 99 190 108Q173 130 158 111Z','#9dc267',3.5)+p('M163 108Q168 104 173 106Q177 113 171 118Q162 117 163 108Z',ink,1,'solid')+p('M120 129L134 128Q132 135 124 138Z','#ff9084',3)+L('M127 143Q136 148 148 140M161 98Q168 94 176 95',3.2)],
  ['Add fine whiskers and toe lines. Use thin curves so they feel lighter than the outline.','أضف شوارب رفيعة وخطوطاً للأصابع. اجعل هذه الأقواس أنحف من حدود الجسم.',L('M166 137Q115 134 80 149M166 142Q118 142 78 173M166 148Q130 154 109 185',2.7)+L('M113 397Q111 390 117 386M149 407Q146 398 153 395M162 408Q160 398 168 395M245 409Q244 400 251 397M258 411Q258 402 263 400',3.3)],
  ['Erase the guides. Curve the stripes down from the back and around the legs to show their shape.','امسح الخطوط المساعدة. اجعل الخطوط تنحني من الظهر إلى الأسفل وتلتفّ حول الساقين لإظهار شكلهما.',p('M180 81Q188 90 191 96Q191 82 197 78M252 109Q231 116 209 109Q229 127 257 121M258 133Q239 141 215 130Q234 153 258 145M283 193Q279 220 247 227Q277 232 296 206M317 227Q305 255 268 257Q304 268 328 242M349 275Q342 299 323 300Q344 303 357 292M253 307Q270 328 300 328Q263 341 248 320M254 337Q274 351 295 346Q271 361 254 350M167 304Q180 315 201 310Q187 324 169 314M167 329Q181 336 198 331Q190 343 168 339',dark,2.3)+L('M393 388L410 405M410 355L434 377M427 317L447 345',3.4)]
 ],finish:ellipse(167,109,2.6,2.6,'#fff')+L('M201 153Q210 154 216 149M179 215L174 226L182 222L177 235',2.1)+f('M145 130a2 2 0 1 0 .1 0M154 133a2 2 0 1 0 .1 0M152 125a2 2 0 1 0 .1 0',ink)});
})();
