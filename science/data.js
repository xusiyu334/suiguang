export const sources={
 cie:{title:'CIE 252:2024 · Assessment of Discomfort Glare from Daylight in Buildings',url:'https://www.cie.co.at/publications/assessment-discomfort-glare-daylight-buildings',type:'官方技术资料',scope:'建筑日光眩光；不是汽车座舱实验结果。'},
 paper:{title:'Sheng et al., Nature Communications 14, 3231 (2023)',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC10239468/',doi:'10.1038/s41467-023-38353-4',type:'公开文献数据',scope:'研究中的 EC / SLE4 纳米线膜样品，非随光器件。'},
 pdlc:{title:'SmartGlass International · LC SmartGlass FAQs',url:'https://www.smartglassinternational.com/wp-content/uploads/LC-SmartGlass-FAQs.pdf',type:'官方技术资料',scope:'厂商 LC SmartGlass 的工作原理说明；不泛化其产品性能。'},
 spd:{title:'Research Frontiers · SPD SmartGlass',url:'https://www.smartglass.com/index.html',type:'官方技术资料',scope:'SPD 技术持有方的原理说明；不代表随光采用该材料。'},
 design:{title:'随光项目设计尺寸与既有素材',url:'assets/science/dimensions.webp',type:'随光设计参数',scope:'设计方案标注；非实测、非量产规格，不代表全车型适配。'},
 simulation:{title:'本网页交互模型与假设',url:'#science-method',type:'网页模拟数据',scope:'仅解释相对变化；无标定、无人因实验，不预测汽车眩光或实车透过率。'}
};
const datum=(id,name,value,unit,conditions,source,scope)=>({id,name,value,unit,conditions,source:sources[source].title,url:sources[source].url,type:sources[source].type,scope:scope||sources[source].scope});
export const records=[
 datum('particle-visual','光影粒子视觉参数',{desktop:[220,2600,2800,2100],mobile:[85,850,950,750],pointerRadius:240,pointerTravel:13},'数量 / CSS px','专题背景、光源与机制图的艺术化聚散；非光子追踪、非散射系数或实验结果。','simulation'),
 datum('cie-variables','眩光相关变量','光源亮度、背景亮度、立体角、位置指数','定性','CIE 252:2024 公开摘要；日光眩光模型的适用性讨论。','cie'),
 datum('sle4-bleached','SLE 膜可见波段透过率',70,'约 %','论文 Fig.2 及相关正文；SLE 系列未着色膜，VIS 400–760 nm 的论文平均口径，不等同标准光视效率加权 Tvis。','paper'),
 datum('sle4-colored','SLE4 着色可见波段透过率',30,'约 %','论文 Fig.3a–c 正文，着色 SLE4 膜；400–760 nm，近似值；非汽车夹层玻璃总透过率。','paper'),
 datum('ec-colored','对照 EC 膜着色透过率',46.3,'%','论文 Fig.3a–c 与 Supplementary Table 6；EC 对照膜，VIS 400–760 nm；不能跨样品当作同一切换曲线。','paper'),
 datum('sle4-color-time','SLE4 着色时间',4.5,'s','论文 Fig.3g；613.5 nm；−1.0 V / +0.2 V 阶跃各30 s。单波长响应时间，不是整窗切换承诺。','paper'),
 datum('sle4-bleach-time','SLE4 褪色时间',4.0,'s','论文 Fig.3g；613.5 nm；−1.0 V / +0.2 V 阶跃各30 s。','paper'),
 datum('pdlc-principle','PDLC 调制方式','液晶排列改变光散射','定性','厂商 FAQ 第1页，透明 / 隐私态工作原理。','pdlc'),
 datum('spd-principle','SPD 调制方式','电压调节微粒取向与着色','定性','技术持有方官网 How does SPD-SmartGlass work。','spd'),
 datum('width','整体宽度',1000,'mm','既有产品尺寸图及项目设计标注。','design'),
 datum('height','整体高度',520,'mm','既有产品尺寸图及项目设计标注。','design'),
 datum('thickness','最大框体厚度',18,'mm','框体最大值；不是整片玻璃材料厚度。','design'),
 datum('modes','实体档位',3,'档','小憩 / 自动 / 通透；全亮、适中、全暗仅为网页演示映射。','design'),
 datum('protection','保护区域','眼部 / 上半身','设计功能','既有面板与产品功能素材。','design'),
 datum('fit','适配关系','腾势后排侧窗参考设计','设计范围','造型与升降路径兼容探索；不代表车辆厂商授权或全部车型适配。','design'),
 datum('sun-position','光源拖动范围',{x:[80,390],y:[45,375]},'SVG坐标','1000×520 示意平面；眼位(740,300)、玻璃参考面x=500。','simulation'),
 datum('luminance','光源 / 背景亮度输入',{source:[500,5000],background:[50,500]},'cd/m²','交互自选输入；默认3000与200；比值 Ls/Lb 不是 UGR / DGP。','simulation'),
 datum('interpolation','透光交互插值',[30,70],'%','仅在论文近似参考端点间作线性插值；中间点及归一化进程不是实测时序。CSS明暗不代表物理透射。','simulation'),
 datum('zone-opacity','玻璃遮罩不透明度',{clear:0,medium:0.28,dark:0.64,eye:0.72,body:0.72,retain:0.34},'0–1','前端艺术化遮罩，限定在玻璃路径内；不等同可见光透过率。','simulation')
];
export const technologies={
 pdlc:{name:'PDLC',subtitle:'聚合物分散液晶',mechanism:'液晶微滴在电场下改变排列，从散射隐私态转向更清晰的透视态。',feature:'侧重散射与隐私切换。',limit:'视野清晰度、散射程度与总透光率应分别评价；雾化不等于深度吸光。',layers:['外侧基片','透明电极','液晶 / 聚合物','透明电极','内侧基片'],source:'pdlc'},
 spd:{name:'SPD',subtitle:'悬浮粒子调光',mechanism:'悬浮微粒的取向随电压改变，调节透射光与着色程度。',feature:'可通过电压连续调节着色。',limit:'具体颜色、透射范围与驱动条件应以对应器件资料为准。',layers:['外侧基片','透明电极','悬浮微粒层','透明电极','内侧基片'],source:'spd'},
 ec:{name:'EC',subtitle:'电致变色',mechanism:'电化学氧化还原与离子迁移改变材料的光吸收状态。',feature:'材料与器件结构决定着色及褪色行为。',limit:'不同材料、面积、波长与测试条件下的响应不可直接互换。',layers:['外侧导电基片','变色层','离子传导层','离子存储层','内侧导电基片'],source:'paper'},
 suiguang:{name:'随光',subtitle:'面向乘客的系统设计',mechanism:'把感知、分区调光、留景与实体控制整合到侧窗轮廓中。',feature:'设计重点是按乘坐需求组织光环境与视野。',limit:'具体材料体系与驱动参数尚未确认；不将随光等同于 PDLC、SPD 或 EC。',layers:['环境感知','乘客需求','分区调光','留景 / 区域选择','实体交互'],source:'design'}
};
export const researchSurvey=[]; // No original survey or experimental dataset has been supplied.
export const scienceAssets={scene:'assets/science/scene.webp',product:'assets/science/product.png',dimensions:'assets/science/dimensions.webp',structure:'assets/science/structure.webp'};
