// Shared by the homepage and /research. Add only confirmed, public outputs.
const research = [
  {
    id: 'world-models-other-agents',
    status: 'exploratory',
    title: {
      zh: '交互环境中的世界模型与规划',
      en: 'World Models for Planning in Interactive Environments',
    },
    description: {
      zh: '如果环境里的另一个智能体会对自己的行为作出反应，单独预测它的行为能否改善规划？这项早期探索在二维仿真中比较联合预测与分别预测，并考察另一智能体的反应方式如何影响两者的表现。',
      en: 'When another agent reacts to our behavior, does predicting its behavior separately improve planning? This early-stage study uses a 2D simulation to compare joint and separate prediction and examine how the other agent’s response affects planning performance.',
    },
    focus: [
      {zh: '在相同的训练数据与观测输入下，比较联合预测和分别预测。', en: 'Compare joint and separate prediction with the same training data and observations.'},
      {zh: '比较另一智能体静止、巡逻、追逐和切换行为时的规划表现。', en: 'Evaluate planning when the other agent stays still, patrols, pursues, or switches behaviors.'},
    ],
    tags: ['World Models', 'Planning', 'Multi-Agent Systems'],
    links: [
      {
        label: {zh: '公开仿真环境', en: 'Public Simulation Environment'},
        href: 'https://github.com/Open-Superintelligence-Lab/world-models-other-agents',
      },
    ],
  },
  {
    id: '3dgs-arap',
    status: 'ongoing',
    title: {
      zh: '3D Gaussian 表示的几何约束变形',
      en: 'Geometry-Constrained Deformation of 3D Gaussian Representations',
    },
    description: {
      zh: '探索如何对 3D Gaussian 表示施加 As-Rigid-As-Possible（ARAP）约束，在整体形状发生变化时保持局部几何，并观察面部变形中的缝隙等问题。',
      en: 'Exploring how As-Rigid-As-Possible (ARAP) constraints can preserve local geometry as the overall shape of a 3D Gaussian representation changes, with attention to artifacts such as gaps during facial deformation.',
    },
    focus: [
      {zh: '3D Gaussian 场景的几何表示与变形。', en: 'Geometric representations and deformation of 3D Gaussian scenes.'},
      {zh: 'ARAP 约束与局部形状保持。', en: 'ARAP constraints and local shape preservation.'},
      {zh: '场景变形过程中的几何一致性。', en: 'Geometric consistency during scene deformation.'},
    ],
    tags: ['3D Gaussian Splatting', 'ARAP', 'Geometry'],
    links: [],
  },
];

// Future entries: {id, title, authors, venue, year, links: [{label: {zh, en}, href}]}.
export const publications = [];

export default research;
