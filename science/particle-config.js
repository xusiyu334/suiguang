// Visual storytelling parameters only; not photon counts or measured optics.
export const particleConfig={desktop:{ambient:220,field:2600,source:2800,layers:2100,fps:30},mobile:{ambient:85,field:850,source:950,layers:750,fps:24},maxDpr:1.5,pointerRadius:240,pointerTravel:13,sourceRadius:190};
export function randomFor(index,salt=0){const x=Math.sin((index+1)*127.1+salt*311.7)*43758.5453;return x-Math.floor(x)}
export function pointerOffset(x,y,pointer,radius=185,travel=13){
 if(!pointer.active)return {x:0,y:0};
 const dx=pointer.x-x,dy=pointer.y-y,d=Math.hypot(dx,dy);
 if(d>=radius||d<.001)return {x:0,y:0};
 const force=(1-d/radius)**2*travel;
 return {x:dx/d*force,y:dy/d*force};
}
