import './particles.js';
import {sources,technologies} from './data.js';
import {clamp,lightGeometry,contrastRatio,progressAt,initialZone,zoneReducer,zoneVisual} from './model.js';
const root=document.querySelector('#science');
const $=id=>root.querySelector('#'+id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const set=(id,attrs)=>{for(const [key,value] of Object.entries(attrs))$(id).setAttribute(key,value)};
// 01 — Geometry only. The ratio is deliberately not a glare prediction model.
let sun={x:230,y:100};
function renderLight(){
 const g=lightGeometry(sun.x,sun.y);sun=g.sun;
 set('sc-sun',{transform:`translate(${sun.x} ${sun.y})`,'aria-valuenow':sun.y,'aria-valuetext':`水平坐标${Math.round(sun.x)}，高度坐标${Math.round(sun.y)}，入射方向${g.angle.toFixed(1)}度`});
 set('sc-main-ray',{d:`M${sun.x} ${sun.y}L740 300`});
 set('sc-light-cone',{d:`M${sun.x} ${sun.y}L740 285L740 315Z`});
 set('sc-window-hit',{cx:g.hit.x,cy:g.hit.y});
 set('sc-incident-guide',{d:`M450 ${g.hit.y}H565`});
 $('sc-sun-height').value=sun.y;$('sc-angle').textContent=g.angle.toFixed(1)+'°';
 const source=Number($('sc-source-luminance').value),background=Number($('sc-background').value);
 $('sc-source-value').textContent=source+' cd/m²';$('sc-background-value').textContent=background+' cd/m²';
 $('sc-contrast').textContent=contrastRatio(source,background).toFixed(1)+'×';
 $('sc-light-cone').style.opacity=.3+.7*(source-500)/4500;
}
function svgPoint(svg,event){const p=svg.createSVGPoint();p.x=event.clientX;p.y=event.clientY;const matrix=svg.getScreenCTM();return matrix?p.matrixTransform(matrix.inverse()):null}
const lightSVG=$('sc-light-svg'),sunHandle=$('sc-sun');let dragging=false;
sunHandle.addEventListener('pointerdown',event=>{dragging=true;sunHandle.setPointerCapture(event.pointerId);event.preventDefault()});
sunHandle.addEventListener('pointermove',event=>{if(!dragging)return;const p=svgPoint(lightSVG,event);if(p){sun={x:p.x,y:p.y};renderLight()}});
for(const type of ['pointerup','pointercancel','lostpointercapture'])sunHandle.addEventListener(type,()=>dragging=false);
sunHandle.addEventListener('keydown',event=>{const delta={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[event.key];if(delta){event.preventDefault();sun.x+=delta[0];sun.y+=delta[1];renderLight()}});
$('sc-sun-height').addEventListener('input',event=>{sun.y=Number(event.target.value);renderLight()});
for(const id of ['sc-source-luminance','sc-background'])$(id).addEventListener('input',renderLight);
renderLight();
// 02 — Published approximate reference points, explicitly illustrative interpolation.
const transmission=$('sc-transmission');let cycling=false,frame=0,previous=0,elapsed=0,inView=false;
function renderTransmission(value){
 const t=clamp(value,30,70),progress=progressAt(t),x=60+490*progress,y=240-210*t/100;
 transmission.value=t;$('sc-transmission-value').textContent=t.toFixed(1);$('sc-transmission-label').textContent=t.toFixed(1)+'%';
 set('sc-transmission-shade',{opacity:1-t/100});set('sc-plot-guide',{d:`M${x} ${y}V240`});set('sc-plot-point',{cx:x,cy:y});
 root.querySelectorAll('[data-sc-transmission]').forEach(b=>b.setAttribute('aria-pressed',String(Math.abs(Number(b.dataset.scTransmission)-t)<.05)));
}
function stopCycle(){cycling=false;cancelAnimationFrame(frame);$('sc-cycle').setAttribute('aria-pressed','false');$('sc-cycle').textContent='播放调光过程'}
function tick(time){
 if(!cycling||!inView||document.hidden||reduced.matches){previous=0;return}
 if(previous)elapsed+=time-previous;previous=time;
 renderTransmission(50+20*Math.cos(elapsed/8500*Math.PI*2));frame=requestAnimationFrame(tick);
}
function resumeCycle(){cancelAnimationFrame(frame);previous=0;if(cycling&&inView&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick)}
$('sc-cycle').addEventListener('click',()=>{if(cycling){stopCycle();return}if(reduced.matches)return;cycling=true;elapsed=Math.acos(clamp((Number(transmission.value)-50)/20,-1,1))*8500/(Math.PI*2);$('sc-cycle').setAttribute('aria-pressed','true');$('sc-cycle').textContent='暂停调光过程';resumeCycle()});
transmission.addEventListener('input',event=>{stopCycle();renderTransmission(event.target.value)});
root.querySelectorAll('[data-sc-transmission]').forEach(b=>b.addEventListener('click',()=>{stopCycle();renderTransmission(b.dataset.scTransmission)}));
new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;resumeCycle()},{threshold:.05}).observe($('science-lab'));
document.addEventListener('visibilitychange',resumeCycle);
reduced.addEventListener('change',()=>{if(reduced.matches)stopCycle();$('sc-cycle').disabled=reduced.matches});
$('sc-cycle').disabled=reduced.matches;renderTransmission(70);
// 03 — Mechanism concept diagram, not a reconstructed real product stack.
const moleculeHost=root.querySelector('.sc-molecules');
for(let i=0;i<25;i++){const m=document.createElement('i');m.style.setProperty('--turn',((i*67)%165-80)+'deg');moleculeHost.append(m)}
function tech(id){
 const t=technologies[id];if(!t)return;
 root.querySelectorAll('[data-sc-tech]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scTech===id)));
 $('sc-tech-visual').dataset.tech=id;
 $('sc-tech-name').textContent=t.name+' / '+t.subtitle;$('sc-tech-mechanism').textContent=t.mechanism;
 $('sc-tech-feature').textContent=t.feature;$('sc-tech-limit').textContent=t.limit;
 root.querySelectorAll('.sc-tech-layer>span').forEach((span,i)=>span.textContent=t.layers[i]);
 const source=sources[t.source];$('sc-tech-source').href=source.url;$('sc-tech-source').textContent=source.type+' · 查看来源 ↗';
 $('sc-drive').disabled=id==='suiguang';$('sc-drive').textContent=id==='suiguang'?'功能链路 · 材料选型待确认':$('sc-drive').getAttribute('aria-pressed')==='true'?'撤去驱动 · 原理示意':'施加驱动 · 原理示意';
}
root.querySelectorAll('[data-sc-tech]').forEach(b=>b.addEventListener('click',()=>tech(b.dataset.scTech)));
$('sc-explode').addEventListener('click',()=>{const open=$('sc-layer-stack').classList.toggle('is-exploded');$('sc-explode').setAttribute('aria-pressed',String(open));$('sc-explode').textContent=open?'合拢结构':'拆解结构'});
$('sc-drive').addEventListener('click',()=>{const active=$('sc-drive').getAttribute('aria-pressed')!=='true';$('sc-drive').setAttribute('aria-pressed',String(active));$('sc-tech-visual').dataset.drive=active?'on':'off';$('sc-drive').textContent=active?'撤去驱动 · 原理示意':'施加驱动 · 原理示意'});
tech('pdlc');
// 04 — New, isolated state and IDs; no shared writes to the existing scene laboratory.
let zone=initialZone();const zoneSVG=$('sc-zone-svg'),glass=$('sc-zone-glass');
function inGlass(p){const local=zoneSVG.createSVGPoint();local.x=p.x;local.y=p.y;return glass.isPointInFill(local)}
function renderZone(){
 const v=zoneVisual(zone);set('sc-zone-global',{opacity:v.global});set('sc-zone-local',{opacity:v.local,cx:zone.protection==='body'?463:490,cy:zone.protection==='body'?300:236,rx:zone.protection==='body'?285:245,ry:zone.protection==='body'?180:100});
 for(const id of ['sc-zone-hole','sc-zone-ring'])set(id,{cx:zone.point.x,cy:zone.point.y,opacity:zone.retain?1:0});
 root.querySelectorAll('[data-sc-zone]').forEach(b=>{const id=b.dataset.scZone;b.setAttribute('aria-pressed',String(id===zone.mode||id===zone.protection||(id==='retain'&&zone.retain)))});
 $('sc-zone-status').textContent={clear:'全亮',medium:'适中',dark:'全暗'}[zone.mode]+' · '+({eye:'眼部保护',body:'上半身保护'}[zone.protection]||'未开启保护')+' · 留景'+(zone.retain?'开启':'关闭');
 $('sc-zone-help').textContent=zone.retain?'点击玻璃选择留景中心，也可聚焦玻璃后用方向键调整；Escape关闭留景。':'开启留景后，在玻璃内点击选择希望保留的区域。全亮可一键恢复。';
}
function dispatch(action){zone=zoneReducer(zone,action);renderZone()}
root.querySelectorAll('[data-sc-zone]').forEach(b=>b.addEventListener('click',()=>dispatch({type:b.dataset.scZone})));
$('sc-zone-target').addEventListener('click',event=>{const p=svgPoint(zoneSVG,event);if(zone.retain&&p&&inGlass(p))dispatch({type:'point',point:{x:p.x,y:p.y}})});
$('sc-zone-target').addEventListener('keydown',event=>{if(!zone.retain)return;if(event.key==='Escape'){dispatch({type:'retain'});return}const d={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,-15],ArrowDown:[0,15]}[event.key];if(d){event.preventDefault();const p={x:zone.point.x+d[0],y:zone.point.y+d[1]};if(inGlass(p))dispatch({type:'point',point:p})}});
renderZone();
// 05 — Dynamic emphasis on existing design dimensions, never a measured readout.
root.querySelectorAll('[data-sc-dimension]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.scDimension;root.querySelectorAll('[data-sc-dimension]').forEach(button=>button.setAttribute('aria-pressed',String(button===b)));root.querySelectorAll('[data-sc-dimension-line]').forEach(line=>line.classList.toggle('is-active',line.dataset.scDimensionLine===id))}));

