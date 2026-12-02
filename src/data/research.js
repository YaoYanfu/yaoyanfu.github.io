// Shared by the homepage, /research, and the public previews on /project.
const research = [
  {
    id: 'world-models-other-agents',
    status: 'exploratory',
    title: {
      zh: 'SHIFTLINE · 交互环境中的世界模型与规划',
      en: 'SHIFTLINE · World Models for Interactive Planning',
    },
    description: {
      zh: '在二维交互仿真中探索世界模型与智能体规划。',
      en: 'Exploring world models and agent planning in a 2D interactive simulation.',
    },
    tags: ['World Models', 'Planning', 'Multi-Agent Systems'],
    preview: {
      image: 'shiftline-chase-scene.png',
      width: 510,
      height: 236,
      alt: {zh: '二维场景中两个智能体的轨迹和目标点', en: 'Two agent trajectories and a goal marker in a 2D arena'},
      caption: {zh: '二维追逐仿真场景', en: '2D chase simulation scene'},
    },
  },
  {
    id: '3dgs-arap',
    status: 'ongoing',
    title: {
      zh: '3DGS · 几何约束变形',
      en: '3DGS · Geometry-Constrained Deformation',
    },
    description: {
      zh: '研究 3D Gaussian 表示的形变与局部几何保持。',
      en: 'Studying deformation and local shape preservation in 3D Gaussian representations.',
    },
    tags: ['3D Gaussian Splatting', 'ARAP', 'Geometry'],
    preview: {
      image: '3dgs-arm-raise-comparison.jpg',
      width: 604,
      height: 300,
      alt: {zh: '同一蓝衣人物的两张渲染图，左图右臂自然下垂，右图右臂向外抬起', en: 'The same person in blue with his right arm at his side on the left and lifted outward on the right'},
      caption: {zh: '人物抬臂对比', en: 'Arm-raise comparison'},
      credit: {zh: '左：拖动前。右：抬臂后（3DGS-Drag 原论文演示）。', en: 'Left: before editing. Right: arm raised (3DGS-Drag paper demo).'},
    },
  },
];

// Future entries: {id, title, authors, venue, year, links: [{label: {zh, en}, href}]}.
export const publications = [];

export default research;
