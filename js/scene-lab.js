import {labConfig as config,initialLabState,reduceLabState} from './scene-lab-config.js';
const root=document.querySelector('#scenes'),host=root.querySelector('#panel-hotspots');
let state=initialLabState();
for(const item of config.hotspots){const button=document.createElement('button');button.type='button';button.className='panel-hotspot';button.dataset.control=item.id;button.setAttribute('aria-label',item.label);button.setAttribute('aria-pressed','false');button.style.cssText=`left:${item.x}%;top:${item.y}%;width:${item.w}%;height:${item.h}%`;const tip=document.createElement('span');tip.textContent=item.label;tip.setAttribute('aria-hidden','true');button.append(tip);button.addEventListener('click',()=>dispatch({type:item.id}));host.append(button)}
const el=id=>root.querySelector('#'+id);
function opacity(id,value){el(id).setAttribute('opacity',value)}
function render(){
 root.dataset.retain=state.retain;
 host.querySelectorAll('button').forEach(b=>{const id=b.dataset.control,active=id===state.mode||id===state.protection||(id==='retain'&&state.retain);b.setAttribute('aria-pressed',String(active))});
 // Reuse the same immutable scene image; only SVG overlay values change.
 opacity('lab-global-shade',Math.max(config.darkness[state.mode],state.retain?.3:0));
 const local=config.local[state.protection]||config.local.eye;
 for(const [k,v] of Object.entries(local))el('lab-local-shade').setAttribute(k,v);
 opacity('lab-local-shade',state.protection?.82:0);
 opacity('lab-hole-shape',state.retain?1:0);opacity('lab-selection-ring',state.retain?.85:0);
 for(const id of ['lab-hole-shape','lab-selection-ring']){el(id).setAttribute('cx',state.point.x);el(id).setAttribute('cy',state.point.y)}
 const light=config.darkness[state.mode]+(state.protection==='body'?.16:state.protection==='eye'?.1:0)+(state.retain?.04:0);
 opacity('lab-person-shade',Math.min(.42,light*.5));
 el('lab-person-shade').setAttribute('ry',state.protection==='body'?275:180);
 el('lab-person-shade').setAttribute('cy',state.protection==='body'?330:250);
 el('lab-mini-light').setAttribute('cx',config.positions[state.mode]);
 opacity('lab-mini-eye',state.protection==='eye'?1:0);opacity('lab-mini-body',state.protection==='body'?1:0);opacity('lab-mini-view',state.retain?1:0);
 el('lab-mode').textContent={clear:'全亮',medium:'适中',dark:'全暗'}[state.mode];el('lab-protection').textContent={eye:'眼部',body:'上半身'}[state.protection]||'未开启';el('lab-preserve').textContent=state.retain?'已开启':'未开启';
 el('lab-hint').textContent=state.retain?'在玻璃内点击留景中心；也可聚焦车窗后用方向键移动。点击面板「结束留景」关闭。':'点击面板「留景」，再在窗内点击选择希望保留的风景。通透档可一键恢复全亮。';
}
function dispatch(action){state=reduceLabState(state,action);render()}
const svg=el('lab-overlay'),glass=el('lab-glass-target');
glass.addEventListener('click',event=>{if(!state.retain)return;const p=svg.createSVGPoint();p.x=event.clientX;p.y=event.clientY;const t=p.matrixTransform(svg.getScreenCTM().inverse());dispatch({type:'point',point:{x:t.x,y:t.y}})});
function isGlass(x,y){const p=svg.createSVGPoint();p.x=x;p.y=y;return el('lab-glass-path').isPointInFill(p)}
glass.addEventListener('keydown',event=>{if(!state.retain)return;const delta={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,-15],ArrowDown:[0,15]}[event.key];if(delta){event.preventDefault();const x=state.point.x+delta[0],y=state.point.y+delta[1];if(isGlass(x,y))dispatch({type:'point',point:{x,y}})}else if(event.key==='Escape'){dispatch({type:'retain'})}});
render();
