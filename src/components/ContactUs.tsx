import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

export default function ContactUs() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">联系我们</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          欢迎与 Pan Lab 生物信息与分子计算联合实验室取得联系。无论是学术交流、项目合作还是技术咨询，我们都期待您的回音。
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Information */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-xl font-bold text-slate-800 mb-6">联系方式</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0 text-purple-600">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">联系电话</p>
                  <p className="text-slate-800 font-medium">+86 028-8888-8888</p>
                  <p className="text-slate-500 text-sm mt-1">周一至周五, 9:00 - 18:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0 text-purple-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">电子邮箱</p>
                  <p className="text-slate-800 font-medium">contact@panlab.edu.cn</p>
                  <p className="text-slate-500 text-sm mt-1">我们会在24小时内回复</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center flex-shrink-0 text-purple-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">实验室地址</p>
                  <p className="text-slate-800 font-medium leading-relaxed">
                    四川省成都市高新区<br />
                    科园南路88号<br />
                    天府生命科技园 B座 8层
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* WeChat QR Code */}
          <div className="bg-gradient-to-br from-purple-600 to-purple-900 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <MessageCircle className="w-8 h-8 mb-3 text-purple-200" />
              <h3 className="text-lg font-bold mb-2">关注官方微信</h3>
              <p className="text-purple-200 text-sm mb-6">获取最新科研动态与实验室资讯</p>
              
              <div className="bg-white p-3 rounded-xl shadow-inner">
                {/* Placeholder for QR Code */}
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://weixin.qq.com/panlab" 
                  alt="WeChat QR Code" 
                  className="w-32 h-32 object-cover rounded-lg"
                />
              </div>
              <p className="text-xs text-purple-300 mt-4 tracking-wider">扫码添加实验室小助手</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-slate-100 h-full">
            <h3 className="text-2xl font-bold text-slate-800 mb-2">在线留言</h3>
            <p className="text-slate-500 mb-8">请填写下方表单，我们会尽快与您取得联系。</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">姓名 / 称呼 *</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="请输入您的姓名"
                  />
                </div>
                <div>
                  <label htmlFor="organization" className="block text-sm font-medium text-slate-700 mb-2">单位 / 机构</label>
                  <input 
                    type="text" 
                    id="organization" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="请输入您的所在单位"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">联系电话 *</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="请输入您的手机号码"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">电子邮箱</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white"
                    placeholder="请输入您的邮箱地址"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">咨询主题 *</label>
                <select 
                  id="subject" 
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white text-slate-700"
                >
                  <option value="">请选择咨询主题</option>
                  <option value="academic">学术交流与合作</option>
                  <option value="project">科研项目咨询</option>
                  <option value="data">数据与文献获取</option>
                  <option value="other">其他事宜</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">留言内容 *</label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-purple-600 focus:border-transparent outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                  placeholder="请详细描述您的需求或问题..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full md:w-auto px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg shadow-md shadow-purple-200 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                发送留言
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
