import {heroConfig} from './hero-config.js';
const config=heroConfig.rotation,hero=document.querySelector('#hero'),stage=hero.querySelector('.hero-rotation'),video=hero.querySelector('#hero-rotation-video');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let frame=0,timer=0,inView=false,ended=false,first=true;
function clear(){cancelAnimationFrame(frame);clearTimeout(timer)}
function pose(){
 const progress=Number.isFinite(video.duration)?Math.min(1,video.currentTime/video.duration):0;
 const p=progress*progress*(3-2*progress);
 stage.style.setProperty('--rotation-scale',config.startScale+(config.finalScale-config.startScale)*p);
 stage.style.setProperty('--rotation-opacity',Math.min(1,.2+progress*7));
 stage.classList.toggle('is-in-front',progress>=config.frontThreshold);
 if(!video.paused&&!video.ended)frame=requestAnimationFrame(pose);
}
function fallback(){clear();video.pause();stage.classList.remove('video-ready','is-resetting');stage.style.setProperty('--rotation-opacity','1');stage.style.setProperty('--rotation-scale','1')}
function play(){
 if(!inView||document.hidden||reduced.matches)return;
 video.playbackRate=config.playbackRate;
 video.play().then(()=>{stage.classList.add('video-ready');stage.classList.remove('is-resetting');cancelAnimationFrame(frame);pose()}).catch(fallback);
}
function repeat(){
 clearTimeout(timer);
 timer=setTimeout(()=>{
  if(!inView||document.hidden||reduced.matches)return;
  stage.classList.add('is-resetting');
  timer=setTimeout(()=>{video.currentTime=0;ended=false;play()},config.resetMs);
 },config.holdMs);
}
function resume(){
 if(reduced.matches){fallback();return}
 if(video.readyState<2||!inView||document.hidden)return;
 if(ended){repeat();return}
 if(first){first=false;timer=setTimeout(play,config.enterDelayMs)}else play();
}
stage.classList.add('motion-ready');pose();
video.addEventListener('loadeddata',resume,{once:true});
video.addEventListener('error',fallback);
video.addEventListener('ended',()=>{ended=true;pose();repeat()});
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView)resume();else{clear();video.pause()}},{threshold:.15}).observe(hero);
document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();video.pause()}else resume()});
reduced.addEventListener('change',()=>reduced.matches?fallback():resume());
if(reduced.matches)fallback();
