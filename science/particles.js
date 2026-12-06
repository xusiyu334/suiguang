import {particleConfig as config,randomFor as rand,pointerOffset} from './particle-config.js';
const root=document.querySelector('#science');
if(root){
 const canvas=document.createElement('canvas');canvas.className='sc-light-particles';canvas.setAttribute('aria-hidden','true');canvas.setAttribute('role','presentation');root.prepend(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),mobile=matchMedia('(max-width:700px)');
 const pointer={active:false,x:0,y:0,tx:0,ty:0};
 let width=0,height=0,dpr=1,frame=0,last=0,visible=false,time=0;
 function size(){width=root.clientWidth;height=Math.min(innerHeight+80,1200);dpr=Math.min(config.maxDpr,devicePixelRatio||1);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}
 function dot(x,y,r,alpha,warm=true){
  const pull=pointerOffset(x,y,pointer,config.pointerRadius,config.pointerTravel);x+=pull.x;y+=pull.y;
  ctx.fillStyle=warm?`rgba(225,206,166,${alpha})`:`rgba(209,217,224,${alpha})`;
  ctx.fillRect(x,y,r,r);
  if(r>1.2&&alpha>.45){ctx.fillStyle=`rgba(227,206,162,${alpha*.055})`;ctx.beginPath();ctx.arc(x+r/2,y+r/2,5,0,Math.PI*2);ctx.fill()}
 }
 function center(el,rootRect,offset){if(!el)return null;const r=el.getBoundingClientRect();return {x:r.left+r.width/2-rootRect.left,y:r.top+r.height/2-rootRect.top-offset,w:r.width,h:r.height}}
 function draw(now){
  frame=0;if(!visible||document.hidden||reduced.matches)return;
  const settings=mobile.matches?config.mobile:config.desktop;
  if(now-last<1000/settings.fps){frame=requestAnimationFrame(draw);return}
  const delta=last?Math.min(.06,(now-last)/1000):.033;last=now;time+=delta;
  const rect=root.getBoundingClientRect(),offset=Math.max(0,Math.min(-rect.top,root.offsetHeight-height));
  const source=center(root.querySelector('#sc-sun'),rect,offset),hit=center(root.querySelector('#sc-window-hit'),rect,offset),layer=center(root.querySelector('.sc-active-layer'),rect,offset);
  canvas.style.transform=`translate3d(0,${offset}px,0)`;
  pointer.x+=(pointer.tx-pointer.x)*.12;pointer.y+=(pointer.ty-pointer.y)*.12;
  ctx.clearRect(0,0,width,height);ctx.save();
  // The absolute viewport-sized canvas is clipped to this appendix, never the product site.
  const top=Math.max(0,-rect.top-offset),bottom=Math.min(height,innerHeight-rect.top-offset);
  ctx.beginPath();ctx.rect(0,top,width,Math.max(0,bottom-top));ctx.clip();
  for(let i=0;i<settings.ambient;i++){
   const phase=rand(i,1)*Math.PI*2;
   const x=(rand(i,2)*width+Math.sin(time*.16+phase)*11+width)%width;
   const y=(rand(i,3)*height-time*(1+rand(i,4)*3)+height*100)%height;
   dot(x,y,.55+rand(i,5)*.8,.14+rand(i,6)*.28,i%4===0);
  }
  // Broad drifting curtains keep every later chapter alive, beyond the two diagrams.
  for(let i=0;i<settings.field;i++){
   const v=(rand(i,31)+time*.009)%1,lane=i%2;
   const fold=Math.sin(v*6.8+time*.19+lane*2.4);
   const spread=(rand(i,32)-.5)*width*(.05+.16*(.5+.5*Math.sin(v*8-time*.2)));
   const x=width*(lane?.87:.12)+fold*width*.17+spread;
   const y=v*height;
   const edge=Math.min(1,Math.abs(x-width*.5)/(width*.38));
   dot(x,y,.5+rand(i,33)*.75,(.10+rand(i,34)*.36)*(.35+.65*edge),i%5===0);
  }
  const gathering=.5+.5*Math.sin(time*.65);
  if(source&&source.y>-260&&source.y<height+260){
   const scale=Math.max(.4,Math.min(1.25,width/1050));
   const radius=config.sourceRadius*scale;
   const halo=ctx.createRadialGradient(source.x,source.y,5,source.x,source.y,radius*1.25);
   halo.addColorStop(0,'rgba(220,191,128,.15)');halo.addColorStop(.38,'rgba(182,160,113,.065)');halo.addColorStop(1,'rgba(160,145,112,0)');
   ctx.fillStyle=halo;ctx.fillRect(source.x-radius*1.25,source.y-radius*1.25,radius*2.5,radius*2.5);
   for(let i=0;i<settings.source;i++){
    const p=rand(i,10),angle=rand(i,11)*Math.PI*2+time*.16;
    const wave=Math.sin(angle*3+time*.75),spread=.45+gathering*.55;
    const ring=radius*(.34+.26*wave)*spread+(rand(i,12)-.5)*radius*.35;
    const r=i%5===0?Math.sqrt(p)*radius*1.1:ring;
    let x=source.x+Math.cos(angle)*r,y=source.y+Math.sin(angle)*r*.85;
    // A small travelling population connects the gathering source with its incident ray.
    if(i%4===0&&hit){const u=(p+time*.12)%1;x=source.x+(hit.x-source.x)*u;y=source.y+(hit.y-source.y)*u+Math.sin(u*9+time)*radius*.08+(rand(i,13)-.5)*radius*.18*(1-u)}
    dot(x,y,.5+rand(i,14)*.75,(.23+rand(i,15)*.52)*(i%4===0?.85:1),i%6!==0);
   }
  }
  if(layer&&layer.y>-layer.h&&layer.y<height+layer.h){
   for(let i=0;i<settings.layers;i++){
    const u=rand(i,20)-.5,v=rand(i,21)-.5;
    const fold=Math.sin(v*8+time*.65+u*3),pulse=.35+gathering*.65;
    const x=layer.x+u*layer.w*1.6+fold*layer.w*.32*pulse;
    const y=layer.y+v*layer.h*1.2-u*layer.h*.18+Math.cos(u*9+time*.5)*layer.h*.035;
    dot(x,y,.45+rand(i,22)*.7,.20+rand(i,23)*.42,i%4===0);
   }
  }
  ctx.restore();frame=requestAnimationFrame(draw);
 }
 function start(){cancelAnimationFrame(frame);last=0;canvas.hidden=reduced.matches;if(visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(draw)}
 root.addEventListener('pointermove',event=>{if(event.pointerType==='touch')return;const rect=root.getBoundingClientRect(),offset=Math.max(0,Math.min(-rect.top,root.offsetHeight-height));pointer.active=true;pointer.tx=event.clientX-rect.left;pointer.ty=event.clientY-rect.top-offset},{passive:true});
 root.addEventListener('pointerleave',()=>pointer.active=false);
 addEventListener('scroll',()=>pointer.active=false,{passive:true});
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;start()},{threshold:0}).observe(root);
 const resize=new ResizeObserver(()=>{size();start()});resize.observe(root);
 document.addEventListener('visibilitychange',start);reduced.addEventListener('change',start);mobile.addEventListener('change',start);
 size();start();
}
