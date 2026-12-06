import {cameraConfig as config,cameraProgress,smooth} from './scene-camera-config.js';
const frame=document.querySelector('#lab-scene'),video=frame.querySelector('video'),still=frame.querySelector('.lab-camera-still');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let requested=0,queued=false,ready=false,visible=true;
// Native seeks are serialized; only the latest scroll target is kept.
function seek(){
 if(!ready||video.seeking||reduced.matches||!visible)return;
 const target=requested*Math.max(0,video.duration-.08);
 if(Math.abs(video.currentTime-target)>.045){try{video.currentTime=target}catch{disableVideo()}}
}
function disableVideo(){ready=false;frame.classList.remove('camera-video-ready');video.pause();video.style.opacity='0'}
function render(){
 queued=false;
 if(reduced.matches){video.pause();video.style.opacity='0';still.style.transform='none';return}
 const rect=frame.getBoundingClientRect();visible=rect.bottom>-50&&rect.top<innerHeight+50;if(!visible)return;
 requested=cameraProgress(rect.top+rect.height/2,innerHeight);
 const blend=smooth((requested-config.blendStart)/(config.blendEnd-config.blendStart));
 video.style.opacity=ready?String(1-blend):'0';
 // Image and SVG move as one plane, so glass masks and click coordinates stay aligned.
 const far=innerWidth<=700?.95:config.fallbackFarScale;
 still.style.transform=`scale(${far+(1-far)*requested})`;
 seek();
}
function queue(){if(!queued){queued=true;requestAnimationFrame(render)}}
video.addEventListener('loadeddata',()=>{ready=Number.isFinite(video.duration)&&video.duration>0;if(ready)frame.classList.add('camera-video-ready');queue()});
video.addEventListener('seeked',()=>{seek()});video.addEventListener('error',disableVideo);
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);reduced.addEventListener('change',queue);
// Keep interactive feedback visible during pointer/keyboard operation, including at edges.
const controls=document.querySelector('.lab-controls');
function showInteraction(){video.style.opacity='0'}
controls.addEventListener('pointerdown',showInteraction);controls.addEventListener('keydown',showInteraction);
frame.addEventListener('pointerdown',showInteraction);frame.addEventListener('keydown',showInteraction);
if(video.readyState>=2){ready=Number.isFinite(video.duration)&&video.duration>0;frame.classList.toggle('camera-video-ready',ready)}
render();
