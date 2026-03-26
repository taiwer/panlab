import React, { useState, useEffect, useMemo } from 'react';
import { categories } from '../data/molecules';
import { fetchMolecules, Molecule } from '../services/api';
import { cn } from '../lib/utils';
import { Loader2 } from 'lucide-react';

interface MoleculeLibraryProps {
  searchQuery: string;
}

export default function MoleculeLibrary({ searchQuery }: MoleculeLibraryProps) {
  const [activeCategory, setActiveCategory] = useState("全部");
  const [molecules, setMolecules] = useState<Molecule[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const data = await fetchMolecules();
        setMolecules(data);
      } catch (error) {
        console.error("Failed to fetch molecules:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // Filter logic
  const filteredMolecules = useMemo(() => {
    return molecules.filter(mol => {
      const matchesCategory = activeCategory === "全部" || mol.category === activeCategory;
      const matchesSearch = searchQuery === "" || 
        mol.nameZh.includes(searchQuery) || 
        mol.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) || 
        mol.cas.includes(searchQuery) ||
        mol.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [molecules, activeCategory, searchQuery]);

  // If search query changes, reset category to "全部" to show all relevant results
  useEffect(() => {
    if (searchQuery) {
      setActiveCategory("全部");
    }
  }, [searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-6 items-start">
      {/* Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0 sticky top-24">
        <div className="bg-purple-600 text-white text-center py-8 mb-1 rounded-t-sm shadow-sm">
          <h2 className="text-3xl font-bold tracking-widest mb-2">分子库</h2>
          <p className="text-purple-200 text-xs tracking-[0.3em] uppercase">Molecules /////////</p>
        </div>
        <div className="bg-purple-500 text-white text-center py-4 mb-1 shadow-sm">
          <h3 className="text-lg font-medium tracking-wider">结构分类</h3>
        </div>
        <ul className="bg-slate-100 flex flex-col rounded-b-sm shadow-sm overflow-hidden">
          {categories.map(cat => (
            <li key={cat}>
              <button
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "w-full text-center py-4 text-sm font-medium transition-colors border-b border-white last:border-0",
                  activeCategory === cat 
                    ? "bg-purple-100 text-purple-700" 
                    : "text-slate-600 hover:bg-slate-200 hover:text-purple-600"
                )}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Table */}
      <div className="flex-1 overflow-x-auto shadow-sm rounded-sm border border-slate-200">
        <table className="w-full border-collapse bg-white min-w-[800px]">
          <thead>
            <tr className="bg-purple-500 text-white text-sm tracking-wider">
              <th className="py-4 px-3 font-medium border-r border-purple-400/50 last:border-0 whitespace-nowrap">编号</th>
              <th className="py-4 px-3 font-medium border-r border-purple-400/50 last:border-0 whitespace-nowrap">中文名称</th>
              <th className="py-4 px-3 font-medium border-r border-purple-400/50 last:border-0 whitespace-nowrap">英文名称</th>
              <th className="py-4 px-3 font-medium border-r border-purple-400/50 last:border-0 whitespace-nowrap">CAS登录号</th>
              <th className="py-4 px-3 font-medium border-r border-purple-400/50 last:border-0 whitespace-nowrap">纯度</th>
              <th className="py-4 px-3 font-medium border-r border-purple-400/50 last:border-0 whitespace-nowrap">规格</th>
              <th className="py-4 px-3 font-medium border-r border-purple-400/50 last:border-0 whitespace-nowrap">产品图片</th>
              <th className="py-4 px-3 font-medium border-r border-purple-400/50 last:border-0 whitespace-nowrap">分子式</th>
              <th className="py-4 px-3 font-medium whitespace-nowrap">分子量</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={9} className="py-16 text-center text-slate-500 bg-white">
                  <div className="flex flex-col items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-purple-500 mb-4" />
                    <p className="text-lg font-medium text-slate-600">正在加载数据...</p>
                  </div>
                </td>
              </tr>
            ) : filteredMolecules.length > 0 ? (
              filteredMolecules.map((mol, idx) => (
                <tr key={mol.id} className={cn(
                  "text-sm text-center border-b border-slate-200 hover:bg-purple-50/50 transition-colors",
                  idx % 2 === 0 ? "bg-slate-50/50" : "bg-white"
                )}>
                  <td className="py-3 px-3 text-slate-600 border-r border-slate-200">{mol.id}</td>
                  <td className="py-3 px-3 text-purple-700 font-medium border-r border-slate-200 hover:underline cursor-pointer">{mol.nameZh}</td>
                  <td className="py-3 px-3 text-slate-700 border-r border-slate-200 hover:underline cursor-pointer underline-offset-2">{mol.nameEn}</td>
                  <td className="py-3 px-3 text-slate-600 border-r border-slate-200">{mol.cas}</td>
                  <td className="py-3 px-3 text-slate-600 border-r border-slate-200">{mol.purity}</td>
                  <td className="py-3 px-3 text-slate-600 border-r border-slate-200">{mol.spec}</td>
                  <td className="py-2 px-3 border-r border-slate-200">
                    <div className="w-24 h-12 mx-auto bg-white border border-slate-200 p-1 flex items-center justify-center">
                      <img src={mol.img} alt={mol.nameEn} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-600 border-r border-slate-200">{mol.formula}</td>
                  <td className="py-3 px-3 text-slate-600">{mol.weight}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} className="py-16 text-center text-slate-500 bg-white">
                  <div className="flex flex-col items-center justify-center">
                    <span className="text-4xl mb-4">🔍</span>
                    <p className="text-lg font-medium text-slate-600">未找到匹配的分子数据</p>
                    <p className="text-sm text-slate-400 mt-1">请尝试更换搜索关键词或分类</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
