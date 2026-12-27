// Each visible line belongs to one step. Opaque shapes mask previous lines
// on the guide. Paint without an outline is reserved for the colour example.
const DoodleArt=(()=>{
 const ink='#352942';
 const shape=(name,geometry,color='none',width=5,cls='')=>{
  const role=cls||(width&&color&&color!=='none'?'mask':'');
  return '<'+name+' '+geometry+' fill="'+(color||'none')+'" '+(width?'stroke-width="'+width+'"':'stroke="none"')+(role?' class="'+role+'"':'')+'/>';
 };
 const p=(d,...args)=>shape('path','d="'+d+'"',...args);
 const e=(x,y,rx,ry,...args)=>shape('ellipse','cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'"',...args);
 const c=(x,y,r,...args)=>shape('circle','cx="'+x+'" cy="'+y+'" r="'+r+'"',...args);
 const r=(x,y,w,h,rad,...args)=>shape('rect','x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rad+'"',...args);
 const l=(d,w)=>p(d,'none',w);
 const fill=(d,color)=>p(d,color,0);
 const shade=(d,color)=>p(d,color,0,'tone');
 const guide=(d,w=2)=>p(d,'none',w,'guide');
 const solid=(d,color=ink)=>p(d,color,0,'solid');
 const group=(transform,svg)=>'<g transform="'+transform+'">'+svg+'</g>';
 const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const lesson=(id,level,title,steps,finish,notes)=>register({id,level,title,steps,finish,notes});
 return {lesson,p,e,c,r,l,fill,shade,guide,solid,group,repeat};
})();
