// This file simulates a backend API service.
// You can later replace these mock functions with real fetch/axios calls to your database.

export interface Molecule {
  id: string;
  nameZh: string;
  nameEn: string;
  cas: string;
  purity: string;
  spec: string;
  img: string;
  formula: string;
  weight: string;
  category: string;
}

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  category: string;
}

export interface LiteratureItem {
  id: string;
  title: string;
  authors: string;
  affiliations: string;
  journal: string;
  year: string;
  abstract: string;
  keywords: string[];
  type: string;
  size: string;
}

import { moleculeDatabase } from '../data/molecules';

// --- MOCK DATA ---

const mockMolecules: Molecule[] = moleculeDatabase;

const mockNews: NewsItem[] = [
  {
    id: 1,
    title: 'Pan Lab 在单细胞空间转录组学分析算法上取得重大突破',
    summary: '本实验室提出了一种全新的基于图神经网络的空间转录组数据去噪与聚类算法，该成果已在生物信息学顶级期刊 Bioinformatics 上发表。新算法能有效提高复杂组织微环境的解析精度...',
    date: '2026-03-15',
    category: 'research',
  },
  {
    id: 2,
    title: '2026年春季实验室招新及研究生复试通知',
    summary: '欢迎对计算生物学、人工智能辅助药物设计感兴趣的同学加入 Pan Lab。本次招新面向计算机、生物、化学等相关专业的优秀本科生及硕士生。复试时间定于4月中旬...',
    date: '2026-03-01',
    category: 'notice',
  },
  {
    id: 3,
    title: '实验室自主研发的分子对接云平台 V2.0 正式上线',
    summary: '经过半年的内测与优化，Pan Lab 分子对接云平台 V2.0 版本今日正式向合作单位开放。新版本引入了最新的深度学习打分函数，对接速度提升了约300%，并支持更大规模的虚拟筛选...',
    date: '2026-02-20',
    category: 'research',
  },
  {
    id: 4,
    title: 'Pan Lab 团队赴上海参加第十届全国生物信息学大会',
    summary: '实验室首席科学家及多名骨干成员受邀参加在上海举办的第十届全国生物信息学大会，并在大会上作了关于“多模态组学数据融合”的主题报告，与国内外同行进行了深入交流...',
    date: '2025-12-12',
    category: 'lab',
  },
  {
    id: 5,
    title: '关于元旦及春节期间实验室服务器维护的公告',
    summary: '为保证计算集群的稳定运行，实验室计划于元旦假期及春节期间对 GPU 节点和存储节点进行例行停机维护。请各位研究人员提前备份数据并合理安排计算任务...',
    date: '2025-12-05',
    category: 'notice',
  },
  {
    id: 6,
    title: '新型靶向抗癌小分子抑制剂筛选取得阶段性进展',
    summary: '联合实验室在针对特定突变型激酶的靶向药物筛选项目中，成功发现数个具有高活性的先导化合物。目前正在进行细胞水平的活性验证与毒理学初步评估...',
    date: '2025-11-28',
    category: 'research',
  },
];

const mockLiterature: LiteratureItem[] = [
  {
    id: '1',
    title: '人参叶的皂苷成分分析与药理活性研究',
    authors: '朱廷廷, 李甫, 陈斌, 邓赟, 王明奎, 李联洪',
    affiliations: '成都中医药大学; 中国科学院成都生物研究所; 成都曼思特生物科技有限公司',
    journal: '成都中医药大学学报',
    year: '2025',
    abstract: '本文采用高效液相色谱-质谱联用技术对人参叶中的皂苷成分进行了系统分析，并探讨了其在抗氧化和抗炎方面的药理活性。研究结果为该植物资源的进一步开发利用提供了科学依据。',
    keywords: ['人参叶', '皂苷', 'HPLC-MS', '药理活性', '59176-92-9'],
    type: 'PDF',
    size: '2.4 MB'
  },
  {
    id: '2',
    title: '紫薯中绿原酸类化合物标准品的制备_李甫',
    authors: '李甫, 陈斌, 李联洪, 王明奎',
    affiliations: '中国科学院成都生物研究所; 成都曼思特生物科技有限公司',
    journal: '天然产物研究与开发',
    year: '2024',
    abstract: '建立了一种从紫薯中高效提取和纯化绿原酸类化合物的方法，制备得到了高纯度的标准品，为相关产品的质量控制提供了物质基础。',
    keywords: ['紫薯', '绿原酸', '标准品制备', '分离纯化'],
    type: 'PDF',
    size: '1.8 MB'
  },
  {
    id: '3',
    title: 'A NEW THIAZINEDIONE GLYCOSIDE FROM THE FRUIT',
    authors: '程智, 等',
    affiliations: '成都生物所',
    journal: 'Phytochemistry',
    year: '2023',
    abstract: 'The fruits of Xanthium sibiricum Patr. (Compositae), also called "Cang-Er-Zi," are widely distributed in China. As a very important traditional Chinese medicine, they are mainly used for the treatment of nasal sinusitis, headache, and other diseases.',
    keywords: ['Xanthium sibiricum', 'Thiazinedione glycoside', 'Traditional Chinese medicine', 'Cang-Er-Zi'],
    type: 'Journal',
    size: 'N/A'
  },
  {
    id: '4',
    title: 'HPLC同时测定苍耳子中6个化学成分的含量_朵睿',
    authors: '朵睿, 刘玉红, 王明奎, 易进海',
    affiliations: '四川省中医药科学院; 泸州医学院; 中国科学院成都生物所',
    journal: '药物分析杂志',
    year: '2023',
    abstract: '建立高效液相色谱法同时测定苍耳子中6个主要化学成分的含量。该方法简便、准确、重复性好，可用于苍耳子药材的质量控制。',
    keywords: ['苍耳子', 'HPLC', '含量测定', '质量控制'],
    type: 'PDF',
    size: '3.1 MB'
  },
  {
    id: '5',
    title: 'Two new polyacetylene glycosides from the roots of Codonopsis tangshen Oliv.',
    authors: 'Pan Lab Researchers',
    affiliations: 'Pan Lab, Institute of Biology',
    journal: 'Journal of Natural Products',
    year: '2022',
    abstract: 'Two new polyacetylene glycosides were isolated from the roots of Codonopsis tangshen. Their structures were elucidated on the basis of extensive spectroscopic analyses, including 1D and 2D NMR and HR-ESI-MS.',
    keywords: ['Codonopsis tangshen', 'Polyacetylene glycosides', 'Structural elucidation', 'NMR'],
    type: 'Journal',
    size: 'N/A'
  }
];

// --- API FUNCTIONS ---

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function fetchMolecules(): Promise<Molecule[]> {
  await delay(500); // Simulate network latency
  return mockMolecules;
}

export async function fetchNews(): Promise<NewsItem[]> {
  await delay(500);
  return mockNews;
}

export async function fetchLiterature(): Promise<LiteratureItem[]> {
  await delay(500);
  return mockLiterature;
}
