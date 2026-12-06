import {heroConfig as config} from './hero-config.js';
const hero=document.querySelector('#hero');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const fine=matchMedia('(hover: hover) and (pointer: fine)');
let pending=false;
function render(){
 pending=false;const rect=hero.getBoundingClientRect();
 if(reduced.matches){['--product-scale','--product-y','--copy-opacity','--copy-y','--bg-y','--rx','--ry','--px','--py','--shadow-x','--light-x'].forEach(p=>hero.style.removeProperty(p));return}
 if(rect.bottom<0)return;
 const progress=Math.max(0,Math.min(1,-rect.top/rect.height)),mobile=innerWidth<=700;
 hero.style.setProperty('--product-scale',1+progress*(mobile?config.mobileScale:config.scrollScale));
 hero.style.setProperty('--product-y',`${progress*(mobile?config.mobileTravel:config.scrollTravel)}px`);
 hero.style.setProperty('--copy-opacity',Math.max(0,1-progress*1.6));
 hero.style.setProperty('--copy-y',`${-progress*20}px`);
 hero.style.setProperty('--bg-y',`${progress*55}px`);
}
function queue(){if(!pending){pending=true;requestAnimationFrame(render)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);reduced.addEventListener('change',queue);
hero.addEventListener('pointermove',event=>{
 if(reduced.matches||!fine.matches||innerWidth<=700)return;
 const r=hero.getBoundingClientRect(),x=(event.clientX-r.left)/r.width*2-1,y=(event.clientY-r.top)/r.height*2-1;
 hero.style.setProperty('--rx',`${-y*config.pointerMaxDegrees}deg`);hero.style.setProperty('--ry',`${x*config.pointerMaxDegrees}deg`);
 hero.style.setProperty('--px',`${x*config.pointerMaxPixels}px`);hero.style.setProperty('--py',`${y*config.pointerMaxPixels}px`);
 hero.style.setProperty('--shadow-x',`${-x*8}px`);hero.style.setProperty('--light-x',`${70+x*4}%`);
},{passive:true});
hero.addEventListener('pointerleave',()=>{['--rx','--ry','--px','--py','--shadow-x','--light-x'].forEach(p=>hero.style.removeProperty(p))});

render();
