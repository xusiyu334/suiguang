import {featureExplorerConfig as config} from './feature-explorer-config.js';
const root=document.querySelector('#feature-explorer'),canvas=root.querySelector('.explorer-canvas'),product=root.querySelector('.explorer-product');
const slots=[...root.querySelectorAll('.explorer-slot')],videos=[...root.querySelectorAll('video')],caption=root.querySelector('.explorer-caption'),reset=root.querySelector('.explorer-reset');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const parts=new Map(config.parts.map(p=>[p.id,p]));
let current=null,wanted=null,busy=false,activationY=0,visible=false,pointerFrame=0;
const animations=new Set();
async function flip(mutate,duration){
 const elements=[product,...slots],before=elements.map(el=>el.getBoundingClientRect());
 mutate();
 if(reduced.matches)return;
 const jobs=elements.map((el,i)=>{
  const after=el.getBoundingClientRect(),old=before[i];
  if(!after.width||!after.height)return;
  const dx=old.left-after.left,dy=old.top-after.top,sx=old.width/after.width,sy=old.height/after.height;
  if(Math.abs(dx)+Math.abs(dy)+Math.abs(sx-1)+Math.abs(sy-1)<.01)return;
  el.classList.add('is-moving');
  const animation=el.animate([{transformOrigin:'0 0',transform:`translate(${dx}px,${dy}px) scale(${sx},${sy})`},{transformOrigin:'0 0',transform:'none'}],{duration,easing:'cubic-bezier(.22,.8,.24,1)',fill:'both'});
  animations.add(animation);
  return animation.finished.catch(()=>{}).finally(()=>{animation.cancel();animations.delete(animation);el.classList.remove('is-moving')});
 });
 await Promise.all(jobs);
}
function state(id){
 current=id;
 root.querySelectorAll('[data-part]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.part===id)));
 reset.hidden=!id;
}
function describe(id){
 const p=parts.get(id);if(!p)return;
 caption.querySelector('.explorer-caption-index').textContent=p.number;
 caption.querySelector('h3').textContent=p.title;caption.querySelector('p').textContent=p.copy;
 caption.classList.add('is-visible');
}
async function drain(){
 if(busy)return;busy=true;
 try{
  while(current!==wanted||(!wanted&&canvas.classList.contains('is-detail'))){
   caption.classList.remove('is-visible');
   if(wanted===null){
    await flip(()=>{slots.forEach(s=>s.classList.remove('is-active'));canvas.classList.remove('is-detail');state(null)},config.durations.reset);
    continue;
   }
   if(current!==null){
    await flip(()=>{slots.forEach(s=>s.classList.remove('is-active'));state(null)},config.durations.return);
    if(wanted===null)continue;
   }
   const next=wanted;
   await flip(()=>{canvas.classList.add('is-detail');slots[config.parts.findIndex(p=>p.id===next)].classList.add('is-active');state(next)},config.durations.expand);
   if(wanted===next)describe(next);
  }
 }finally{busy=false}
}
function select(id){if(id&&!parts.has(id))return;wanted=id;activationY=scrollY;drain()}
root.querySelectorAll('[data-part]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.part)));
reset.addEventListener('click',()=>select(null));
root.addEventListener('keydown',event=>{if(event.key==='Escape'){select(null);root.querySelector('.explorer-hotspot').focus({preventScroll:true})}});
addEventListener('scroll',()=>{if((current||wanted)&&scrollY>activationY+config.resetScrollDistance)select(null)},{passive:true});
product.addEventListener('pointermove',event=>{
 if(reduced.matches)return;
 cancelAnimationFrame(pointerFrame);
 const x=event.clientX,y=event.clientY;
 pointerFrame=requestAnimationFrame(()=>{const r=product.getBoundingClientRect(),light=root.querySelector('#explorer-light');light.setAttribute('cx',(x-r.left)/r.width*864);light.setAttribute('cy',(y-r.top)/r.height*480)});
});
function playback(){videos.forEach(v=>{if(visible&&!document.hidden&&!reduced.matches)v.play().catch(()=>{v.classList.add('play-blocked')});else v.pause()})}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;playback();if(!visible)select(null)},{threshold:.05}).observe(root);
document.addEventListener('visibilitychange',playback);
reduced.addEventListener('change',()=>{animations.forEach(a=>a.finish());playback()});

