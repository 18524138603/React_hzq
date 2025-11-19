import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* 现代化Hero区域 - 采用分层设计 */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-300 to-pink-500 text-white py-24 md:py-32">
        {/* 装饰性背景元素 */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">
              欢迎来到我的<br />作品集网站
            </h1>
            <p className="text-lg md:text-xl mb-10 text-white/90 max-w-2xl mx-auto">
              展示我的创意项目、技术博客和专业技能，探索我的数字化世界
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/projects"
                className="px-8 py-4 bg-white text-pink-500 rounded-lg font-medium hover:bg-pink-50 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                查看项目
              </Link>
              <Link
                to="/blog"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-medium hover:bg-white/10 transition-all duration-300"
              >
                阅读博客
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 精选作品展示区 - 采用卡片网格布局 */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1 mb-4 text-sm font-medium bg-pink-100 text-pink-600 rounded-full">
              我的专长
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">核心能力</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              专注于创建美观、实用且高性能的数字产品
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 技能卡片 1 */}
            <div className="bg-gradient-to-br from-white to-pink-50 p-8 rounded-xl border border-pink-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center mb-6 text-pink-500 text-2xl">
                🚀
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">前端开发</h3>
              <p className="text-gray-600 mb-4">
                使用现代框架构建响应式、交互式的用户界面，注重用户体验和性能优化
              </p>
              <Link to="/projects" className="text-pink-500 font-medium hover:text-pink-600 inline-flex items-center gap-1">
                了解更多 <span className="text-sm">→</span>
              </Link>
            </div>
            
            {/* 技能卡片 2 */}
            <div className="bg-gradient-to-br from-white to-pink-50 p-8 rounded-xl border border-pink-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center mb-6 text-pink-500 text-2xl">
                📝
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">技术写作</h3>
              <p className="text-gray-600 mb-4">
                分享开发经验、技术教程和行业见解，帮助他人成长和学习
              </p>
              <Link to="/blog" className="text-pink-500 font-medium hover:text-pink-600 inline-flex items-center gap-1">
                阅读文章 <span className="text-sm">→</span>
              </Link>
            </div>
            
            {/* 技能卡片 3 */}
            <div className="bg-gradient-to-br from-white to-pink-50 p-8 rounded-xl border border-pink-100 shadow-sm hover:shadow-md transition-all duration-300">
              <div className="w-14 h-14 bg-pink-100 rounded-lg flex items-center justify-center mb-6 text-pink-500 text-2xl">
                💬
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">全栈解决方案</h3>
              <p className="text-gray-600 mb-4">
                提供端到端的开发服务，从前端界面到后端逻辑，构建完整的应用系统
              </p>
              <Link to="/contact" className="text-pink-500 font-medium hover:text-pink-600 inline-flex items-center gap-1">
                联系我 <span className="text-sm">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 亮点数据统计区 */}
      <section className="py-16 bg-pink-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-pink-500 mb-2">10+</div>
              <div className="text-gray-600">完成项目</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-pink-500 mb-2">5+</div>
              <div className="text-gray-600">技术栈</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-pink-500 mb-2">24/7</div>
              <div className="text-gray-600">技术支持</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-pink-500 mb-2">100%</div>
              <div className="text-gray-600">客户满意度</div>
            </div>
          </div>
        </div>
      </section>

      {/* 优雅的CTA区域 */}
      <section className="py-20 bg-gradient-to-r from-pink-400 to-pink-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">准备开始您的下一个项目了吗？</h2>
            <p className="text-white/90 text-lg mb-8">
              无论您需要网站开发、应用程序构建还是技术咨询，我都能为您提供专业支持
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-white text-pink-500 rounded-lg font-medium hover:bg-pink-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              立即联系
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};



