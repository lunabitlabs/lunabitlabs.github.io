(() => {
  const one = selector => document.querySelector(selector);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Set();
  const rtl = document.documentElement.dir === 'rtl' ? -1 : 1;
  const tiqan = document.body.classList.contains('tiqan');
  const ease = 'cubic-bezier(.2,.72,.2,1)';
  function play(node,frames,duration,delay=0,easing=ease) {
    if (reduced.matches || !node.animate) return;
    const animation = node.animate(frames,{duration,delay,easing,fill:'backwards'});
    active.add(animation);
    animation.onfinish = animation.oncancel = () => active.delete(animation);
  }
  reduced.addEventListener?.('change', () => {
    if (reduced.matches) for (const animation of active) animation.cancel();
  });
  const effects = new Map();
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < .08) continue;
      observer.unobserve(entry.target);
      effects.get(entry.target)?.();
      effects.delete(entry.target);
    }
  },{threshold:.08}) : null;
  function once(node,effect) {
    if (!node || reduced.matches || !observer) return;
    effects.set(node,effect);
    observer.observe(node);
  }

  const hero = one('.hero-media .phone, .p-top-ph');
  if (hero && !reduced.matches && CSS.supports('transform-style','preserve-3d')) {
    const pose = (turn,lean,lift,pitch) =>
      'perspective(1350px) translateY('+lift+'px) rotateZ('+rtl*lean+'deg) rotateY('+rtl*turn+'deg) rotateX('+pitch+'deg)';
    const start = tiqan ? pose(-32,-8,32,5) : pose(-19,4,22,3);
    const end = tiqan ? pose(-12,-2.8,0,1.5) : pose(-6,1.4,0,.5);
    function layer(name) {
      const el = document.createElement('i');
      el.className=name;
      el.setAttribute('aria-hidden','true');
      return el;
    }
    for(let n=1;n<=12;n++) {
      const edge=layer('rim');
      edge.style.setProperty('--layer',n);
      hero.prepend(edge);
    }
    const glass=layer('glass');
    hero.append(glass);
    hero.style.setProperty('--pose',end);
    hero.classList.add('sculpted');
    // Fractions of each original screenshot. The Arabic row sits slightly lower.
    const source=hero.querySelector('img');
    const [x,y,w,h]=tiqan?[.036,.249,.928,.495]:[.015,rtl===1?.443:.455,.97,.074];
    const card=layer('focus-card');
    const copy=source.cloneNode(false);
    copy.removeAttribute('class');
    copy.alt='';
    Object.assign(card.style,{left:(3.472+93.056*x)+'%',top:(1.336+97.327*y)+'%',
      width:93.056*w+'%',height:97.327*h+'%'});
    Object.assign(copy.style,{left:-100*x/w+'%',top:-100*y/h+'%',width:100/w+'%',height:100/h+'%'});
    card.append(copy);
    hero.append(card);
    once(hero,() => {
      const duration = tiqan ? 1450 : 1250;
      play(hero,[{transform:start},{transform:end}],duration);
      play(glass,[{backgroundPosition:'100% 50%',opacity:0},
                  {backgroundPosition:'47% 50%',opacity:.84,offset:.55},
                  {backgroundPosition:'0% 50%',opacity:0}],duration);
      const rest='translateZ(1px) scale(1)';
      const lift=tiqan?'translateZ(45px) scale(1.045)':'translateZ(62px) scale(1.10)';
      const show=()=> {
        if (!hero.isConnected || hero.getBoundingClientRect().bottom<0) return;
        const frames=[
          {transform:rest,opacity:0,offset:0},{transform:rest,opacity:1,offset:.06},
          {transform:lift,opacity:1,offset:.34},{transform:lift,opacity:1,offset:.66},
          {transform:rest,opacity:1,offset:.94},{transform:rest,opacity:0,offset:1}];
        play(card,frames.map(frame=>({...frame,easing:'ease-in-out'})),tiqan?2100:2440,Math.round(duration*.68),'linear');
      };
      if(source.complete) show(); else source.addEventListener('load',show,{once:true});
    });
  }

  // Leave each screen in its original layout even when animations are unavailable.
  document.querySelectorAll('.f-media,.showcase,.watch-strip,.p-pic,.p-dev').forEach((group,index) => {
    const assembly=group.matches('.p-dev'), watches=group.matches('.watch-strip');
    const children=Array.from(assembly?group.children:group.querySelectorAll('.phone,.ip,.watch,.p-mac img'));
    const enter=(el,i)=>{
      const side=((index+i)%2?-1:1)*rtl;
      const [dx,dy,turn,scale]=assembly?
        [[0,32,0,.97],[-50,12,-2,.96],[38,18,3,.95],[0,22,0,.82]][i]||[0,24,0,.95]:
        watches?[0,24,0,.90]:[side*28,22,side*2,.975];
      play(el,[{translate:(assembly?rtl:1)*dx+'px '+dy+'px',rotate:turn+'deg',scale:String(scale),opacity:.38},
        {translate:'0px 0px',rotate:'0deg',scale:'1',opacity:1}],assembly?1050:820,i*(assembly?145:100));
    };
    if(assembly) once(group,()=>children.forEach(enter));
    else children.forEach((el,i)=>once(el,()=>enter(el,i)));
  });

  // Move the figure independently of the floor or bar. Hands stay planted.
  document.querySelectorAll('.skill-ico svg').forEach((icon,i)=>{
    const paths=icon.querySelectorAll('path'), head=icon.querySelector('circle');
    const cues=[];
    function change(node,attr,from,to) {
      const tween=document.createElementNS('http://www.w3.org/2000/svg','animate');
      if(!tween.beginElement)return;
      const values=[from,to,to,from].join(';');
      for(const [key,value] of Object.entries({attributeName:attr,values,begin:'indefinite',
        dur:'1.45s',keyTimes:'0;0.38;0.53;1',calcMode:'spline',
        keySplines:'.35 0 .25 1;0 0 1 1;.35 0 .25 1'}))tween.setAttribute(key,value);
      node.append(tween);
      cues.push(tween);
    }
    const d=paths[0].getAttribute('d');
    if(i===0)change(paths[0],'d',d,d.replace('38 7 C38 1 46 1 46 7','20 11 C18 5 26 3 28 9')
      .replace('54 7 C54 1 62 1 62 7','72 9 C74 3 82 5 80 11'));
    if(i===1){
      change(head,'cy','12','23');
      change(paths[0],'d',d,'M35 37 Q50 35 65 37 Q72 38 82 44 L80 58 H69 L71 48 Q59 53 60 62 H40 Q41 53 29 48 L31 58 H20 L18 44 Q28 38 35 37 Z');
      change(paths[1],'d',paths[1].getAttribute('d'),'M38 68 H62 L63 99 Q63 103 59 103 Q55 103 54 99 L51 82 Q50 80 49 82 L46 99 Q45 103 41 103 Q37 103 37 99 Z');
    }
    function demonstrate(){
      if(reduced.matches)return;
      cues.forEach(t=>t.beginElement());
      if(i>=2)for(const part of [paths[0],head]){
        part.style.transformOrigin=i===2?'50% 20%':'50% 80%';
        play(part,[{transform:'rotate(-15deg)'},{transform:'rotate(0deg)'}],1050);
      }
    }
    once(icon,()=>{play(icon,[{opacity:.48},{opacity:1}],480);setTimeout(demonstrate,90*i)});
    icon.closest('.skill').addEventListener('pointerenter',event=>{
      if(event.pointerType==='mouse')demonstrate();
    });
    reduced.addEventListener?.('change',()=>{if(reduced.matches)cues.forEach(t=>t.endElement())});
  });
  document.querySelectorAll('.swap-shot').forEach(swap=>{
    swap.hidden=false;
    const pair=swap.parentElement;
    swap.addEventListener('click',() => {
      const check=pair.classList.toggle('check-first');
      swap.textContent=check?(swap.dataset.front||'View workout set'):(swap.dataset.back||'View level check');
      pair.querySelectorAll('.phone').forEach((el,i)=>{
        const prior=i?2:check?1:3, next=i?2:check?3:1;
        const out=(i?-1:1)*16+'% 0';
        play(el,[{translate:'0 0',zIndex:prior,easing:'ease-out'},
          {translate:out,zIndex:prior,offset:.45},{translate:out,zIndex:next,offset:.46,easing:'ease-in-out'},
          {translate:'0 0',zIndex:next}],570,0,'linear');
      });
    });
  });
  const sample=one('.snooze-sample');
  if (sample) {
    sample.hidden=false;
    const time=sample.querySelector('span'), button=sample.querySelector('button');
    once(sample,() => play(sample,[{translate:rtl*22+'px 16px',opacity:.45},{translate:'0 0',opacity:1}],800));
    button.addEventListener('click',() => {
      const moved=sample.classList.toggle('done');
      time.textContent=moved?time.dataset.next:time.dataset.today;
      button.textContent=moved?button.dataset.undo:button.dataset.action;
      const row=sample.querySelector('.sample-row');
      play(row,[{translate:(moved?-1:1)*rtl*16+'px 0',opacity:.48},{translate:'0 0',opacity:1}],510);
      play(time,[{translate:'0 '+(moved?10:-10)+'px',opacity:0},{translate:'0 0',opacity:1}],450);
    });
  }
})();
