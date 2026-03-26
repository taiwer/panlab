import React, { useState } from 'react';
import { ChevronRight, Building2, Target, Users, ShieldCheck, ImageIcon, Dna } from 'lucide-react';
import { cn } from '../lib/utils';

const aboutTabs = [
  { id: 'intro', label: '实验室简介', icon: Building2 },
  { id: 'scope', label: '研究领域', icon: Target },
  { id: 'team', label: '首席科学家寄语', icon: Users },
  { id: 'quality', label: '数据与质量标准', icon: ShieldCheck },
  { id: 'gallery', label: '实验室风采', icon: ImageIcon },
];

export default function AboutUs() {
  const [activeSubTab, setActiveSubTab] = useState('intro');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8 items-start">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-72 flex-shrink-0 sticky top-24">
        {/* Header Block */}
        <div className="bg-gradient-to-br from-purple-700 to-purple-900 text-white p-8 rounded-t-xl shadow-lg relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -left-6 -bottom-6 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-wider mb-2">关于我们</h2>
            <p className="text-purple-200 text-xs tracking-[0.3em] uppercase opacity-80">About Us /////////</p>
          </div>
          
          {/* Decorative bottom arrow */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-purple-900 rotate-45 transform origin-center"></div>
        </div>

        {/* Navigation List */}
        <div className="bg-white rounded-b-xl shadow-md overflow-hidden mt-1 border border-slate-100">
          <ul className="flex flex-col">
            {aboutTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeSubTab === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveSubTab(tab.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-6 py-4 text-sm font-medium transition-all duration-300 border-l-4",
                      isActive 
                        ? "bg-purple-50 text-purple-700 border-purple-600 shadow-inner" 
                        : "bg-white text-slate-600 border-transparent hover:bg-slate-50 hover:text-purple-600"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={cn("w-5 h-5", isActive ? "text-purple-600" : "text-slate-400")} />
                      <span className="tracking-wide">{tab.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-4 h-4 text-purple-400" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Breadcrumb */}
        <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex items-center text-sm text-slate-500">
          <span className="w-2 h-2 bg-purple-400 rotate-45 mr-3"></span>
          您当前的位置：<span className="hover:text-purple-600 cursor-pointer transition-colors">网站首页</span> 
          <span className="mx-2 text-slate-300">&gt;</span> 
          <span className="hover:text-purple-600 cursor-pointer transition-colors">关于我们</span>
          <span className="mx-2 text-slate-300">&gt;</span> 
          <span className="text-purple-700 font-medium">{aboutTabs.find(t => t.id === activeSubTab)?.label}</span>
        </div>

        {/* Content Body */}
        <div className="p-8 md:p-10">
          {activeSubTab === 'intro' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-purple-600 rounded-full"></span>
                实验室简介
              </h3>
              
              <div className="prose prose-slate max-w-none text-slate-600 leading-loose text-justify">
                <p className="mb-6 text-lg">
                  <strong className="text-purple-700 font-semibold text-xl">Pan Lab 生物信息与分子计算联合实验室</strong> 是一家专注于计算生物学、高通量多组学数据分析以及新型分子结构预测的顶尖科研机构。
                </p>
                <p className="mb-6">
                  实验室自成立以来，始终致力于将前沿的人工智能算法与传统的分子生物学相结合，我们与国内外多家顶尖科研院所及知名高校合作建立了 <strong className="text-purple-700 font-semibold">生物医药大数据联合计算中心</strong>。目前实验室拥有超算集群、高性能GPU服务器阵列、单细胞测序数据分析平台等高尖端计算与分析设备。
                </p>
                <p className="mb-8">
                  拥有一大批在生物信息学、化学信息学及结构生物学方面技术过硬的科研人员。通过多年的努力，与各大科研院校、制药企业以及国内外各试剂商建立了良好的合作关系。通过对自身算法模型及数据质量的不断改善与提升，一直被国内外知名院校及科研部门作为核心生信分析服务与高纯度计算分子模型的提供方。
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
                  <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 hover:shadow-md transition-shadow">
                    <h4 className="text-purple-800 font-bold text-lg mb-3 flex items-center gap-2">
                      <Target className="w-5 h-5" /> 对于科研伙伴
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      我们始终遵循严谨求实的科研原则，如实公布算法的真实准确率及模型数据。严格的数据质控、及时的分析报告、完善的售后技术支持，在合作伙伴心目中树立了良好的形象。
                    </p>
                  </div>
                  
                  <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 hover:shadow-md transition-shadow">
                    <h4 className="text-purple-800 font-bold text-lg mb-3 flex items-center gap-2">
                      <Dna className="w-5 h-5" /> 对于分子数据
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      实验室目前拥有高精度计算模拟分子样本10000余种，我们对库内所有分子结构进行了全面的量子化学复测，力争做到数据不精确不出库。每个分子均遵循严格把关。
                    </p>
                  </div>

                  <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 hover:shadow-md transition-shadow">
                    <h4 className="text-purple-800 font-bold text-lg mb-3 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5" /> 对于未来愿景
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      我们知道，生命科学事业是无止境的，我们犹如浩瀚海洋中的一粒水珠。计算生物学前景广阔，为了更好的服务于人类健康，我们将不断探索未知。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSubTab === 'scope' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-purple-600 rounded-full"></span>
                研究领域
              </h3>
              <div className="text-slate-600 leading-relaxed">
                <p className="mb-4">Pan Lab 的核心研究领域涵盖以下几个主要方向：</p>
                <ul className="space-y-4 mt-6">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">1</div>
                    <div>
                      <strong className="text-slate-800 block mb-1">单细胞与空间转录组学分析</strong>
                      <p className="text-sm">开发新型算法用于解析复杂的肿瘤微环境，构建高分辨率的细胞图谱。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">2</div>
                    <div>
                      <strong className="text-slate-800 block mb-1">AI 辅助药物发现 (AIDD)</strong>
                      <p className="text-sm">利用深度学习模型预测小分子与靶点蛋白的结合亲和力，加速先导化合物的筛选过程。</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center flex-shrink-0 mt-0.5">3</div>
                    <div>
                      <strong className="text-slate-800 block mb-1">多组学数据整合</strong>
                      <p className="text-sm">整合基因组、转录组、蛋白质组及代谢组数据，构建系统生物学网络模型。</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* Placeholders for other tabs to demonstrate functionality */}
          {['team', 'quality', 'gallery'].includes(activeSubTab) && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center justify-center py-20 text-slate-400">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                {activeSubTab === 'team' && <Users className="w-10 h-10 text-slate-300" />}
                {activeSubTab === 'quality' && <ShieldCheck className="w-10 h-10 text-slate-300" />}
                {activeSubTab === 'gallery' && <ImageIcon className="w-10 h-10 text-slate-300" />}
              </div>
              <p className="text-lg font-medium text-slate-500">内容正在建设中...</p>
              <p className="text-sm mt-2">Content for {aboutTabs.find(t => t.id === activeSubTab)?.label} is under construction.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
