// Coordinates are percentages of the unaltered panel image (1578 × 297).
export const labConfig={
 assets:{panel:'assets/features/panel-interactive.png',scene:'assets/scenes/lab-scene.webp'},
 hotspots:[
  {id:'retain',label:'留景：开启或关闭',x:11.5,y:34,w:7,h:17},
  {id:'eye',label:'眼部保护：开启或取消',x:57.4,y:39,w:5.5,h:35},
  {id:'body',label:'上半身保护：开启或取消',x:64,y:39,w:7,h:35},
  {id:'dark',label:'全暗（小憩档）',x:75.6,y:34,w:5.4,h:39},
  {id:'medium',label:'适中（自动档）',x:81.5,y:34,w:5.4,h:44},
  {id:'clear',label:'全亮并取消全部遮光（通透档）',x:87.6,y:34,w:6,h:39}
 ],
 darkness:{clear:0,medium:.28,dark:.64},
 local:{eye:{cx:490,cy:236,rx:245,ry:100},body:{cx:463,cy:300,rx:285,ry:180}},
 positions:{dark:442,medium:462,clear:482}
};
export function initialLabState(){return {mode:'clear',protection:null,retain:false,point:{x:350,y:240}}}
export function reduceLabState(state,action){
 if(action.type==='clear')return initialLabState();
 if(action.type==='dark'||action.type==='medium')return {...state,mode:action.type};
 if(action.type==='eye'||action.type==='body')return {...state,protection:state.protection===action.type?null:action.type};
 if(action.type==='retain')return {...state,retain:!state.retain};
 if(action.type==='point'&&state.retain)return {...state,point:action.point};
 return state;
}
