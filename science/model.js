export const clamp=(v,min,max)=>Math.min(max,Math.max(min,Number(v)||0));
export function lightGeometry(x,y){
 x=clamp(x,80,390);y=clamp(y,45,375);
 const eye={x:740,y:300},windowX=500,ratio=(windowX-x)/(eye.x-x);
 return {sun:{x,y},eye,hit:{x:windowX,y:y+(eye.y-y)*ratio},angle:Math.atan2(eye.y-y,eye.x-x)*180/Math.PI};
}
export const contrastRatio=(source,background)=>clamp(source,500,5000)/clamp(background,50,500);
export const transmissionAt=progress=>70-40*clamp(progress,0,1);
export const progressAt=t=>(70-clamp(t,30,70))/40;
export function initialZone(){return {mode:'clear',protection:null,retain:false,point:{x:350,y:240}}}
export function zoneReducer(state,action){
 if(action.type==='clear')return initialZone();
 if(['medium','dark'].includes(action.type))return {...state,mode:action.type};
 if(['eye','body'].includes(action.type))return {...state,protection:state.protection===action.type?null:action.type};
 if(action.type==='retain')return {...state,retain:!state.retain};
 if(action.type==='point'&&state.retain)return {...state,point:{x:clamp(action.point.x,80,720),y:clamp(action.point.y,60,435)}};
 return state;
}
export function zoneVisual(state){return {global:Math.max({clear:0,medium:.28,dark:.64}[state.mode],state.retain?.34:0),local:state.protection?.72:0,hole:state.retain?1:0}}
