import React, { useState, useMemo, useEffect } from 'react';
import { Search, FileText, BookOpen, Download, ExternalLink, X, ChevronRight, Library, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { fetchLiterature, LiteratureItem } from '../services/api';

const categories = [
  { id: 'all', label: '全部文献', icon: Library },
  { id: 'pdf', label: 'PDF 资料', icon: FileText },
  { id: 'journal', label: '期刊论文', icon: BookOpen },
];

export default function LiteratureCenter() {
  const [searchInput, setSearchInput] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [isSearching, setIsSearching] = useState(false);
  const [literature, setLiterature] = useState<LiteratureItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchLiterature();
        setLiterature(data);
      } catch (error) {
        console.error("Failed to fetch literature:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Use useMemo to optimize filtering logic
  const filteredLiterature = useMemo(() => {
    return literature.filter(item => {
      // 1. Category Filter
      const matchesCategory = 
        activeCategory === 'all' || 
        (activeCategory === 'pdf' && item.type === 'PDF') ||
        (activeCategory === 'journal' && item.type === 'Journal');

      // 2. Search Filter (Rigorous logic: checks title, authors, abstract, and keywords)
      const searchLower = searchInput.toLowerCase().trim();
      const matchesSearch = searchLower === '' || (
        item.title.toLowerCase().includes(searchLower) ||
        item.authors.toLowerCase().includes(searchLower) ||
        item.abstract.toLowerCase().includes(searchLower) ||
        item.keywords.some(keyword => keyword.toLowerCase().includes(searchLower)) ||
        item.year.includes(searchLower)
      );

      return matchesCategory && matchesSearch;
    });
  }, [searchInput, activeCategory, literature]);

  const handleClearSearch = () => {
    setSearchInput('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8 items-start">
      {/* Sidebar Navigation */}
      <div className="w-full md:w-72 flex-shrink-0 sticky top-24 z-10">
        {/* Header Block */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-900 text-white p-8 rounded-t-xl shadow-lg relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute -left-6 -bottom-6 w-32 h-32 bg-purple-400/20 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold tracking-wider mb-2">文献资料</h2>
            <p className="text-purple-200 text-xs tracking-[0.3em] uppercase opacity-90">DATA US /////////</p>
          </div>
          
          {/* Decorative bottom arrow */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-purple-800 rotate-45 transform origin-center"></div>
        </div>

        {/* Navigation List */}
        <div className="bg-white rounded-b-xl shadow-md overflow-hidden mt-1 border border-slate-100">
          <ul className="flex flex-col">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <li key={category.id}>
                  <button
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center justify-between px-6 py-4 text-sm font-medium transition-all duration-300 border-l-4 ${
                      isActive 
                        ? 'bg-purple-50 text-purple-700 border-purple-600 shadow-inner' 
                        : 'bg-white text-slate-600 border-transparent hover:bg-slate-50 hover:text-purple-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${isActive ? 'text-purple-600' : 'text-slate-400'}`} />
                      <span className="tracking-wide">{category.label}</span>
                    </div>
                    {isActive && <ChevronRight className="w-4 h-4 text-purple-500" />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 w-full bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[600px]">
        
        {/* Search Header Section */}
        <div className="p-8 md:p-10 border-b border-slate-100 bg-slate-50/50">
          <h1 className="text-3xl font-bold text-slate-800 mb-8 flex items-center gap-3">
            文献资料 <span className="text-purple-600">&</span> 搜索
          </h1>
          
          {/* Search Bar */}
          <div className="relative max-w-3xl">
            <div className="flex shadow-sm rounded-lg overflow-hidden border border-slate-300 focus-within:border-purple-500 focus-within:ring-1 focus-within:ring-purple-500 transition-all">
              <div className="relative flex-grow flex items-center bg-white">
                <Search className="absolute left-4 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search our Data and Services (e.g., Title, Author, Keyword)"
                  className="w-full pl-12 pr-10 py-4 text-slate-700 bg-transparent border-none focus:outline-none focus:ring-0 text-base"
                />
                {searchInput && (
                  <button 
                    onClick={handleClearSearch}
                    className="absolute right-4 p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              <button 
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 font-medium flex items-center gap-2 transition-colors"
                onClick={() => {
                  // Optional: Add a slight visual feedback for clicking search
                  setIsSearching(true);
                  setTimeout(() => setIsSearching(false), 300);
                }}
              >
                <Search className="w-5 h-5" />
                <span className="hidden sm:inline">搜索</span>
              </button>
            </div>
            <p className="mt-3 text-sm text-slate-500 flex items-center gap-2">
              <span className="inline-block w-1 h-1 rounded-full bg-purple-400"></span>
              输入关键词搜索 例如：<button onClick={() => setSearchInput('59176-92-9')} className="text-purple-600 hover:underline font-mono">59176-92-9</button> 或 <button onClick={() => setSearchInput('苍耳子')} className="text-purple-600 hover:underline">苍耳子</button>
            </p>
          </div>
        </div>

        {/* Results Section */}
        <div className="p-8 md:p-10 flex-1 bg-white">
          <div className="mb-6 flex items-center justify-between text-sm text-slate-500">
            <p>
              找到 <span className="font-bold text-purple-600 text-lg mx-1">{filteredLiterature.length}</span> 篇相关文献
              {searchInput && <span> (关键词: "{searchInput}")</span>}
            </p>
          </div>

          <div className={`space-y-6 transition-opacity duration-300 ${isSearching ? 'opacity-50' : 'opacity-100'}`}>
            {filteredLiterature.length > 0 ? (
              filteredLiterature.map((item, index) => (
                <div 
                  key={item.id} 
                  className="group relative p-6 rounded-xl border border-slate-200 hover:border-purple-300 hover:shadow-lg hover:shadow-purple-100/50 transition-all duration-300 bg-white"
                >
                  {/* Type Badge */}
                  <div className="absolute top-6 right-6 flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 group-hover:bg-purple-50 group-hover:text-purple-700 transition-colors">
                    {item.type === 'PDF' ? <FileText className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
                    {item.type}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-800 mb-3 pr-20 group-hover:text-purple-600 transition-colors leading-tight">
                    {item.title}
                  </h3>

                  {/* Meta Info */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm text-slate-600 mb-4">
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-slate-700">作者：</span>
                      {item.authors}
                    </div>
                    <div className="w-1 h-1 rounded-full bg-slate-300 hidden sm:block"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-slate-700">期刊：</span>
                      <span className="italic">{item.journal}</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-slate-300 hidden sm:block"></div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-medium text-slate-700">年份：</span>
                      <span className="bg-slate-100 px-2 py-0.5 rounded text-xs font-mono">{item.year}</span>
                    </div>
                  </div>

                  {/* Abstract */}
                  <div className="bg-slate-50 rounded-lg p-4 mb-4 border border-slate-100 group-hover:bg-purple-50/30 transition-colors">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <span className="font-medium text-slate-700 mr-2">摘要:</span>
                      {item.abstract}
                    </p>
                  </div>

                  {/* Bottom Row: Keywords & Actions */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4 pt-4 border-t border-slate-100">
                    <div className="flex flex-wrap gap-2">
                      {item.keywords.map((keyword, idx) => (
                        <span 
                          key={idx} 
                          onClick={() => setSearchInput(keyword)}
                          className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-500 hover:bg-purple-100 hover:text-purple-700 cursor-pointer transition-colors"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                    
                    <button className="flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-purple-600 bg-purple-50 hover:bg-purple-600 hover:text-white transition-colors">
                      {item.type === 'PDF' ? (
                        <>
                          <Download className="w-4 h-4" />
                          下载文献 ({item.size})
                        </>
                      ) : (
                        <>
                          <ExternalLink className="w-4 h-4" />
                          查看原文
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              /* Empty State */
              <div className="text-center py-24 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                  <Search className="w-8 h-8 text-slate-300" />
                </div>
                <h3 className="text-lg font-medium text-slate-800 mb-2">未找到匹配的文献</h3>
                <p className="text-slate-500 max-w-md mx-auto">
                  抱歉，没有找到与 <span className="font-semibold text-slate-700">"{searchInput}"</span> 相关的结果。请尝试使用其他关键词、作者名或物质编号进行搜索。
                </p>
                <button 
                  onClick={handleClearSearch}
                  className="mt-6 px-6 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-600 hover:text-purple-600 hover:border-purple-500 transition-colors"
                >
                  清除搜索条件
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
