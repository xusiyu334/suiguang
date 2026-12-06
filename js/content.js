// 文案与素材在此集中配置；原文件映射见 assets/manifest.json。
export const productViews = {
  overview: { src:'assets/product/overview-isolated.png', alt:'最终产品双姿态设计效果图' },
  front: { src:'assets/product/front-cutout.png', alt:'完整产品正面效果图，展示双目组件和底部控制面板' },
  dimensions: { src:'assets/product/dimensions.webp', alt:'三视图设计尺寸：宽1000mm、高520mm、框体最大厚度18mm' }
};
export const features = {
  sensing: {src:'assets/features/sensing-blended.webp',alt:'双目感知组件与镜组示意',caption:'双目感知组件 · 设计示意'},
  dimming: {src:'assets/features/layers-blended.webp',alt:'分区调光玻璃的合成结构与透光对照',caption:'分区调光与视野保留 · 设计示意'},
  interface: {src:'assets/features/interface-blended.webp',alt:'面板上的留景模式与眼部、上半身遮光区域选择',caption:'触控区域选择 · 交互设计示意'},
  control: {src:'assets/features/control-blended.webp',alt:'现有实体滑杆，小憩、自动、通透三档控制',caption:'小憩 / 自动 / 通透 · 现有面板设计'}
};
export const scenes = {
  view: {src:'assets/scenes/view.webp',alt:'观景场景与局部分区遮光示意',title:'看见风景，也照顾感受。',copy:'在关注遮光的区域之外，保留窗外景色，让旅途的开阔延续。',note:'观景与局部遮光设计示意'},
  reading: {title:'让注意力，回到眼前。',copy:'阅读时，关注眼部与上半身的侧向光线，让光环境响应当下需求。',note:'阅读场景效果图待补充 · 当前为文字示意'},
  rest: {src:'assets/scenes/rest.webp',alt:'后排乘客闭眼休息的场景效果图',title:'把旅途，交给片刻安静。',copy:'根据休息需求调整窗侧光环境，让舒适陪伴这一段旅程。',note:'休息场景设计效果图，非实际光学测试'}
};
