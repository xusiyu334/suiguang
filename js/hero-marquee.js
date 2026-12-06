import {marqueeConfig as config,wrap} from './hero-marquee-config.js';
const root=document.querySelector('.hero-marquee'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
root.style.setProperty('--marquee-hover-scale',config.hoverScale);
let rows=[],raf=0,last=0,visible=true;
function build(){
 cancelAnimationFrame(raf);raf=0;
 for(const row of root.querySelectorAll('.marquee-row')){row.querySelectorAll('[data-copy]').forEach(n=>n.remove());row.classList.remove('is-running');row.querySelectorAll('.marquee-item').forEach(n=>{n.style.removeProperty('transform');n.classList.remove('is-held','is-returning')})}
 rows=[];if(reduced.matches)return;
 root.querySelectorAll('.marquee-row').forEach((row,index)=>{
  const originals=[...row.children];const widths=originals.map(el=>el.getBoundingClientRect().width);const group=widths.reduce((a,b)=>a+b+config.gap,0);
  if(!group)return;
  const copies=Math.max(2,Math.ceil(root.clientWidth/group)+1);
  for(let c=1;c<copies;c++)for(const el of originals){const clone=el.cloneNode(true);clone.dataset.copy='true';clone.setAttribute('aria-hidden','true');clone.querySelector('.marquee-word').removeAttribute('tabindex');row.append(clone)}
  let base=0;const items=[...row.children].map((el,i)=>{const width=widths[i%widths.length],data={el,word:el.querySelector('.marquee-word'),base,width,x:base,hold:false,returning:false,velocity:0,pointer:false,focus:false};base+=width+config.gap;return data});
  const model={row,items,span:base,distance:index?group*.3:0,speed:config.speeds[index]};
  row.classList.add('is-running');rows.push(model);
  for(const item of items){
   function sync(){const hold=item.pointer||item.focus;if(hold===item.hold)return;item.hold=hold;item.returning=!hold;item.velocity=0;item.el.classList.toggle('is-held',hold);item.el.classList.toggle('is-returning',!hold)}
   // Assign handlers so resize rebuilding cannot accumulate listeners on originals.
   item.el.onpointerenter=e=>{if(e.pointerType==='mouse'){item.pointer=true;sync()}};
   item.el.onpointerleave=()=>{item.pointer=false;sync()};
   item.word.onfocus=()=>{item.focus=true;sync()};item.word.onblur=()=>{item.focus=false;sync()};
   item.word.onkeydown=e=>{if(e.key==='Escape'){item.word.blur()}};
  }
 });
 last=0;raf=requestAnimationFrame(tick);
}
function tick(time){
 raf=0;const dt=Math.min((time-(last||time))/1000,.035);last=time;
 for(const row of rows){row.distance+=row.speed*dt;
  for(const item of row.items){const target=wrap(item.base-row.distance,row.span,item.width);
   if(!item.hold){if(item.returning){item.velocity+=(config.spring*(target-item.x)-config.damping*item.velocity)*dt;item.x+=(item.velocity-row.speed)*dt;if(Math.abs(target-item.x)<.5&&Math.abs(item.velocity)<3){item.returning=false;item.el.classList.remove('is-returning')}}else item.x=target}
   item.el.style.transform=`translate3d(${item.x}px,0,0)`;
  }
 }
 if(visible&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(tick);
}
function resume(){if(!raf&&visible&&!document.hidden&&!reduced.matches){last=0;raf=requestAnimationFrame(tick)}}
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)resume();else{cancelAnimationFrame(raf);raf=0}},{rootMargin:'50px'}).observe(root);
addEventListener('visibilitychange',resume);reduced.addEventListener('change',build);
let timer;new ResizeObserver(()=>{clearTimeout(timer);timer=setTimeout(build,120)}).observe(root);
if(document.fonts)document.fonts.ready.then(build);else build();


