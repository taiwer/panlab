import React, { useState, useEffect } from 'react';
import { ChevronRight, Newspaper, Microscope, Building2, Megaphone, Calendar, ArrowRight, Loader2 } from 'lucide-react';
import { fetchNews, NewsItem } from '../services/api';
import { cn } from '../lib/utils';

const newsCategories = [
  { id: 'all', label: '全部动态', icon: Newspaper },
  { id: 'research', label: '科研成果', icon: Microscope },
  { id: 'lab', label: '实验室新闻', icon: Building2 },
  { id: 'notice', label: '通知公告', icon: Megaphone },
];

export default function ResearchNews() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchNews();
        setNews(data);
      } catch (error) {
        console.error("Failed to fetch news:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Filter news based on active category
  const filteredNews = activeCategory === 'all' 
    ? news 
    : news.filter(item => item.category === activeCategory);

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
            <h2 className="text-3xl font-bold tracking-wider mb-2">科研动态</h2>
            <p className="text-purple-200 text-xs tracking-[0.3em] uppercase opacity-80">Research News /////////</p>
          </div>
          
          {/* Decorative bottom arrow */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-purple-900 rotate-45 transform origin-center"></div>
        </div>

        {/* Navigation List */}
        <div className="bg-white rounded-b-xl shadow-md overflow-hidden mt-1 border border-slate-100">
          <ul className="flex flex-col">
            {newsCategories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <li key={category.id}>
                  <button
                    onClick={() => setActiveCategory(category.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-6 py-4 text-sm font-medium transition-all duration-300 border-l-4",
                      isActive 
                        ? "bg-purple-50 text-purple-700 border-purple-600 shadow-inner" 
                        : "bg-white text-slate-600 border-transparent hover:bg-slate-50 hover:text-purple-600"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={cn("w-5 h-5", isActive ? "text-purple-600" : "text-slate-400")} />
                      <span className="tracking-wide">{category.label}</span>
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
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden flex flex-col min-h-[600px]">
        {/* Breadcrumb */}
        <div className="bg-slate-50 px-8 py-4 border-b border-slate-100 flex items-center text-sm text-slate-500">
          <span className="w-2 h-2 bg-purple-400 rotate-45 mr-3"></span>
          您当前的位置：<span className="hover:text-purple-600 cursor-pointer transition-colors">网站首页</span> 
          <span className="mx-2 text-slate-300">&gt;</span> 
          <span className="hover:text-purple-600 cursor-pointer transition-colors">科研动态</span>
          {activeCategory !== 'all' && (
            <>
              <span className="mx-2 text-slate-300">&gt;</span> 
              <span className="text-purple-700 font-medium">{newsCategories.find(c => c.id === activeCategory)?.label}</span>
            </>
          )}
        </div>

        {/* News List */}
        <div className="p-8 md:p-10 flex-1">
          <div className="space-y-6">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-24 bg-white rounded-xl shadow-sm border border-slate-100">
                <Loader2 className="w-8 h-8 animate-spin text-purple-500 mb-4" />
                <p className="text-lg font-medium text-slate-600">正在加载动态...</p>
              </div>
            ) : filteredNews.length > 0 ? (
              filteredNews.map((news, index) => {
                // Parse date for visual display
                const dateObj = new Date(news.date);
                const day = dateObj.getDate().toString().padStart(2, '0');
                const yearMonth = `${dateObj.getFullYear()}-${(dateObj.getMonth() + 1).toString().padStart(2, '0')}`;
                
                const categoryLabel = newsCategories.find(c => c.id === news.category)?.label || '新闻';

                return (
                  <div 
                    key={news.id} 
                    className={cn(
                      "group flex flex-col sm:flex-row gap-6 p-6 rounded-xl border border-slate-100 hover:border-purple-200 hover:shadow-md hover:bg-purple-50/30 transition-all duration-300 animate-in fade-in slide-in-from-bottom-4"
                    )}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Date Badge - Innovative Design */}
                    <div className="flex-shrink-0 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-0">
                      <div className="bg-purple-100 text-purple-700 rounded-lg p-3 sm:p-4 flex flex-col items-center justify-center min-w-[80px] group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300">
                        <span className="text-2xl sm:text-3xl font-bold font-mono leading-none">{day}</span>
                        <span className="text-xs sm:text-sm mt-1 opacity-80">{yearMonth}</span>
                      </div>
                      <div className="sm:hidden text-sm font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                        {categoryLabel}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="hidden sm:inline-block text-xs font-medium text-purple-600 bg-purple-100 px-2.5 py-0.5 rounded-full border border-purple-200">
                          {categoryLabel}
                        </span>
                        <h3 className="text-xl font-bold text-slate-800 group-hover:text-purple-700 transition-colors line-clamp-1">
                          {news.title}
                        </h3>
                      </div>
                      <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4">
                        {news.summary}
                      </p>
                      <div className="mt-auto flex items-center text-purple-600 text-sm font-medium cursor-pointer group/btn w-fit">
                        阅读全文 
                        <ArrowRight className="w-4 h-4 ml-1 transform group-hover/btn:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-20 text-slate-500">
                <Newspaper className="w-12 h-12 mx-auto text-slate-300 mb-4" />
                <p>该分类下暂无动态信息</p>
              </div>
            )}
          </div>
        </div>

        {/* Pagination (Mock) */}
        {filteredNews.length > 0 && (
          <div className="border-t border-slate-100 p-6 flex items-center justify-center gap-2 bg-slate-50/50">
            <button className="px-3 py-1.5 text-sm text-slate-500 hover:text-purple-600 disabled:opacity-50">« 上一页</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-purple-600 text-white text-sm font-medium shadow-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:border-purple-600 hover:text-purple-600 text-sm transition-colors">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:border-purple-600 hover:text-purple-600 text-sm transition-colors">3</button>
            <span className="text-slate-400 px-1">...</span>
            <button className="px-3 py-1.5 text-sm text-slate-500 hover:text-purple-600">下一页 »</button>
          </div>
        )}
      </div>
    </div>
  );
}
