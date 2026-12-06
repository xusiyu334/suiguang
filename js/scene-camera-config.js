// Viewport-relative positions keep layout stable and allow natural reverse scrolling.
export const cameraConfig={farEntry:1.1,nearEntry:.66,nearExit:.34,farExit:-.12,blendStart:.83,blendEnd:.98,fallbackFarScale:.88};
const clamp=v=>Math.max(0,Math.min(1,v));
export const smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
export function cameraProgress(center,height,config=cameraConfig){
 const y=center/height;
 return Math.min(smooth((config.farEntry-y)/(config.farEntry-config.nearEntry)),smooth((y-config.farExit)/(config.nearExit-config.farExit)));
}
