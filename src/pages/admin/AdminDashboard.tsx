import { useState, useEffect } from 'react';
import { ProjectManagement } from './ProjectManagement';
import { BlogManagement } from './BlogManagement';
import { ContactManagement } from './ContactManagement';
import { StatCard } from '../../components/admin/StatCard';
import { projectService } from '../../services/projectService';
import { blogService } from '../../services/blogService';
import { contactService } from '../../services/contactService';
import { useAuth } from '../../contexts/AuthContext';

type Tab = 'overview' | 'projects' | 'blog' | 'contacts';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [stats, setStats] = useState({
    projectsCount: 0,
    blogPostsCount: 0,
    contactsCount: 0,
    unreadContactsCount: 0,
    loading: true,
  });
  const { user } = useAuth();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [projects, posts, contacts] = await Promise.all([
        projectService.getAll(),
        blogService.getAll(),
        contactService.getAll().catch(() => []),
      ]);

      const unreadCount = contacts.filter((c) => c.status === 'pending').length;

      setStats({
        projectsCount: projects.length,
        blogPostsCount: posts.length,
        contactsCount: contacts.length,
        unreadContactsCount: unreadCount,
        loading: false,
      });
    } catch (error) {
      console.error('获取统计数据失败:', error);
      setStats(prev => ({ ...prev, loading: false }));
    }
  };

  const refreshStats = () => {
    fetchStats();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">管理后台</h1>
          <p className="text-gray-600 mt-2">欢迎回来，{user?.username || 'Admin'}！</p>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <div className="flex gap-4 overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              概览
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'projects'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              项目管理
            </button>
            <button
              onClick={() => setActiveTab('blog')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'blog'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              博客管理
            </button>
            <button
              onClick={() => setActiveTab('contacts')}
              className={`px-6 py-3 font-semibold border-b-2 transition-colors whitespace-nowrap relative ${
                activeTab === 'contacts'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-800'
              }`}
            >
              消息管理
              {stats.unreadContactsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {stats.unreadContactsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard
                title="总项目数"
                value={stats.loading ? '...' : stats.projectsCount}
                icon="📦"
                color="blue"
              />
              <StatCard
                title="总文章数"
                value={stats.loading ? '...' : stats.blogPostsCount}
                icon="📝"
                color="green"
              />
              <StatCard
                title="留言消息"
                value={
                  stats.loading
                    ? '...'
                    : stats.unreadContactsCount > 0
                    ? `${stats.unreadContactsCount} 未读`
                    : stats.contactsCount
                }
                icon="📧"
                color="purple"
              />
              <StatCard
                title="管理员"
                value={user?.username || 'Admin'}
                icon="👤"
                color="orange"
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4">快速操作</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <button
                  onClick={() => setActiveTab('projects')}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-left"
                >
                  <div className="text-2xl mb-2">➕</div>
                  <h3 className="font-semibold text-gray-900">创建项目</h3>
                  <p className="text-sm text-gray-600 mt-1">添加新的项目到作品集</p>
                </button>
                <button
                  onClick={() => setActiveTab('blog')}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all text-left"
                >
                  <div className="text-2xl mb-2">✍️</div>
                  <h3 className="font-semibold text-gray-900">创建文章</h3>
                  <p className="text-sm text-gray-600 mt-1">发布新的博客文章</p>
                </button>
                <button
                  onClick={() => setActiveTab('contacts')}
                  className="p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all text-left relative"
                >
                  <div className="text-2xl mb-2">📧</div>
                  <h3 className="font-semibold text-gray-900">查看留言</h3>
                  <p className="text-sm text-gray-600 mt-1">管理用户联系消息</p>
                  {stats.unreadContactsCount > 0 && (
                    <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">
                      {stats.unreadContactsCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Info Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span>📋</span>
                  <span>系统信息</span>
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">前端框架</span>
                    <span className="font-semibold">React 19</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">构建工具</span>
                    <span className="font-semibold">Vite</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">UI 框架</span>
                    <span className="font-semibold">Tailwind CSS</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">后端 API</span>
                    <span className="font-semibold text-green-600">Node.js + Express</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span>💡</span>
                  <span>使用提示</span>
                </h2>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>在项目管理和博客管理中可以进行完整的 CRUD 操作</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>使用搜索功能快速定位内容</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>数据存储在 MongoDB 数据库，持久化保存</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-600 mt-1">•</span>
                    <span>查看 ADMIN_GUIDE.md 获取完整使用指南</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'projects' && <ProjectManagement onUpdate={refreshStats} />}
        {activeTab === 'blog' && <BlogManagement onUpdate={refreshStats} />}
        {activeTab === 'contacts' && <ContactManagement onUpdate={refreshStats} />}
      </div>
    </div>
  );
};

