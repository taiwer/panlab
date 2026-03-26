import React, { useState, useEffect } from 'react';
import { Search, User, Phone, BookOpen, MessageCircle, Dna, FlaskConical } from 'lucide-react';
import MoleculeLibrary from './components/MoleculeLibrary';
import AboutUs from './components/AboutUs';
import ResearchNews from './components/ResearchNews';
import LiteratureCenter from './components/LiteratureCenter';
import ContactUs from './components/ContactUs';
import { cn } from './lib/utils';
import { fetchMolecules, fetchNews, Molecule, NewsItem } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('首页');
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Data states
  const [molecules, setMolecules] = useState<Molecule[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [moleculesData, newsData] = await Promise.all([
          fetchMolecules(),
          fetchNews()
        ]);
        setMolecules(moleculesData);
        setNews(newsData);
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const tabs = ['首页', '分子库', '科研动态', '关于我们'];

  const handleSearch = () => {
    setSearchQuery(searchInput);
    setActiveTab('分子库');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Header Section */}
      <header className="relative bg-purple-900 overflow-hidden">
        {/* Abstract Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.83-1.66 1.66-.83-.83.83-.83zM27.83 0l.83.83-1.66 1.66-.83-.83.83-.83zM14.444 0l.83.83-1.66 1.66-.83-.83.83-.83zM0 14.444l.83.83-1.66 1.66-.83-.83.83-.83zM0 27.83l.83.83-1.66 1.66-.83-.83.83-.83zM0 54.627l.83.83-1.66 1.66-.83-.83.83-.83zM54.627 60l.83-.83-1.66-1.66-.83.83.83.83zM27.83 60l.83-.83-1.66-1.66-.83.83.83.83zM14.444 60l.83-.83-1.66-1.66-.83.83.83.83zM60 14.444l-.83.83-1.66-1.66.83-.83.83.83zM60 27.83l-.83.83-1.66-1.66.83-.83.83.83zM60 54.627l-.83.83-1.66-1.66.83-.83.83.83z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '30px 30px'
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 flex flex-col items-center">
          {/* Logo & Title */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 border border-white/20 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
              <Dna className="w-10 h-10 text-purple-200" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-wider drop-shadow-lg" style={{ fontFamily: '"Cinzel", serif' }}>
              Pan Lab
            </h1>
            <p className="text-purple-200 text-lg md:text-xl tracking-widest uppercase font-light">
              Bioinformatics & Molecular Research
            </p>
            <p className="text-purple-300 text-sm mt-2 tracking-wide">
              生物信息与分子计算联合实验室
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full max-w-3xl relative mt-4">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="搜索分子库，例如：Aspirin 或 CAS 50-78-2"
              className="w-full h-14 pl-6 pr-14 rounded-full text-lg focus:outline-none focus:ring-4 focus:ring-purple-400/50 shadow-xl text-white placeholder-purple-300 bg-white/10 border border-purple-400/50 backdrop-blur-sm"
            />
            <button 
              onClick={handleSearch}
              className="absolute right-2 top-2 bottom-2 w-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 hover:bg-purple-200 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-2 md:space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 md:px-6 py-4 text-sm md:text-base font-medium whitespace-nowrap transition-colors border-b-2",
                  activeTab === tab
                    ? "border-purple-600 text-purple-700 bg-purple-50/50"
                    : "border-transparent text-slate-600 hover:text-purple-600 hover:bg-slate-50"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      {activeTab === '首页' && (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Column 1: About Us */}
          <section className="flex flex-col">
            <div className="flex items-center mb-6 border-b border-slate-200 pb-3">
              <h2 className="text-2xl font-semibold text-slate-800">实验室介绍</h2>
              <span className="ml-3 text-sm text-slate-400 uppercase tracking-wider font-medium">About Us</span>
            </div>
            <div className="flex-grow flex flex-col justify-center items-center text-center px-6 py-8 bg-white rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center mb-6 text-purple-600 border border-purple-100">
                <FlaskConical className="w-12 h-12" />
              </div>
              <p className="text-slate-600 leading-relaxed mb-8 text-justify">
                Pan Lab 是一家专注于生物信息学分析、计算生物学以及新型分子结构预测的顶尖科研实验室。我们致力于通过多组学数据整合与深度学习算法，揭示复杂疾病的分子机制，并提供高纯度的计算模拟分子结构数据。我们与国内外多家顶尖科研院所合作，建立了完善的分子数据库与生信分析平台。
              </p>
              <button 
                onClick={() => setActiveTab('关于我们')}
                className="mt-auto px-8 py-2.5 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors shadow-md shadow-purple-600/20"
              >
                查看详情
              </button>
            </div>
          </section>

          {/* Column 2: Latest Molecules */}
          <section className="flex flex-col">
            <div className="flex items-center mb-6 border-b border-slate-200 pb-3">
              <h2 className="text-2xl font-semibold text-slate-800">最新分子式</h2>
              <span className="ml-3 text-sm text-slate-400 uppercase tracking-wider font-medium">Molecules</span>
            </div>
            <div className="flex-grow flex flex-col gap-4">
              {molecules.slice(0, 3).map((mol) => (
                <div key={mol.id} className="flex bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group cursor-pointer">
                  <div className="w-28 h-28 flex-shrink-0 bg-white rounded-lg p-2 border border-slate-100 flex items-center justify-center overflow-hidden">
                    <img src={mol.img} alt={mol.nameEn} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="ml-4 flex flex-col justify-center">
                    <h3 className="font-medium text-slate-800 mb-1 group-hover:text-purple-600 transition-colors">【中文】{mol.nameZh}</h3>
                    <p className="text-sm text-slate-600 mb-1">【Name】{mol.nameEn}</p>
                    <p className="text-sm text-slate-500">CAS登录号 {mol.cas}</p>
                  </div>
                </div>
              ))}
              <div className="mt-auto pt-4 flex justify-center">
                <button 
                  onClick={() => setActiveTab('分子库')}
                  className="px-8 py-2.5 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors shadow-md shadow-purple-600/20"
                >
                  查看更多分子
                </button>
              </div>
            </div>
          </section>

          {/* Column 3: News & Literature */}
          <section className="flex flex-col">
            <div className="flex items-center mb-6 border-b border-slate-200 pb-3">
              <h2 className="text-2xl font-semibold text-slate-800">科研动态</h2>
              <span className="ml-3 text-sm text-slate-400 uppercase tracking-wider font-medium">Literature</span>
            </div>
            <div className="flex-grow flex flex-col gap-5 bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              {news.slice(0, 3).map((item) => (
                <div key={item.id} className="group cursor-pointer border-b border-slate-100 last:border-0 pb-4 last:pb-0">
                  <h3 className="font-medium text-slate-800 group-hover:text-purple-600 transition-colors mb-2 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-2 leading-relaxed">
                    {item.summary}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-slate-400">{item.date}</span>
                    <span className="text-xs text-purple-600 font-medium flex items-center group-hover:translate-x-1 transition-transform">
                      +MORE
                    </span>
                  </div>
                </div>
              ))}
              <div className="mt-auto pt-4 flex justify-center">
                <button 
                  onClick={() => setActiveTab('科研动态')}
                  className="px-8 py-2.5 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors shadow-md shadow-purple-600/20"
                >
                  查看所有动态
                </button>
              </div>
            </div>
          </section>

        </div>
      </main>
      )}

      {activeTab === '分子库' && (
        <MoleculeLibrary searchQuery={searchQuery} />
      )}

      {activeTab === '关于我们' && (
        <AboutUs />
      )}

      {activeTab === '科研动态' && (
        <ResearchNews />
      )}

      {activeTab === '文献中心' && (
        <LiteratureCenter />
      )}

      {activeTab === '联系我们' && (
        <ContactUs />
      )}

      {/* Floating Toolbar */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 flex flex-col gap-1 z-50">
        <button className="w-12 h-12 bg-purple-600/90 backdrop-blur text-white flex items-center justify-center hover:bg-purple-700 hover:w-14 transition-all rounded-l-lg shadow-lg group relative">
          <User className="w-5 h-5" />
          <span className="absolute right-full mr-2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
            个人中心
          </span>
        </button>
        <button className="w-12 h-12 bg-purple-600/90 backdrop-blur text-white flex items-center justify-center hover:bg-purple-700 hover:w-14 transition-all rounded-l-lg shadow-lg group relative">
          <BookOpen className="w-5 h-5" />
          <span className="absolute right-full mr-2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
            文献检索
          </span>
        </button>
        <button className="w-12 h-12 bg-purple-600/90 backdrop-blur text-white flex items-center justify-center hover:bg-purple-700 hover:w-14 transition-all rounded-l-lg shadow-lg group relative">
          <Phone className="w-5 h-5" />
          <span className="absolute right-full mr-2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
            联系电话
          </span>
        </button>
        <button className="w-12 h-12 bg-purple-600/90 backdrop-blur text-white flex items-center justify-center hover:bg-purple-700 hover:w-14 transition-all rounded-l-lg shadow-lg group relative">
          <MessageCircle className="w-5 h-5" />
          <span className="absolute right-full mr-2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
            在线咨询
          </span>
        </button>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm mt-12">
        <p>© 2026 Pan Lab Bioinformatics & Molecular Research. All rights reserved.</p>
      </footer>
    </div>
  );
}
