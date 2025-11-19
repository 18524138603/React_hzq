import { useState, useEffect } from 'react';
import type { BlogPost } from '../../types';
import { blogService } from '../../services/blogService';
import { Loading } from '../../components/Loading';
import { BlogForm } from '../../components/admin/BlogForm';
import { Toast } from '../../components/Toast';
import { useToast } from '../../hooks/useToast';

interface BlogManagementProps {
  onUpdate?: () => void;
}

export const BlogManagement = ({ onUpdate }: BlogManagementProps) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { toasts, hideToast, success, error } = useToast();

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = posts.filter(p =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredPosts(filtered);
    } else {
      setFilteredPosts(posts);
    }
  }, [searchTerm, posts]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await blogService.getAll();
      setPosts(data);
      setFilteredPosts(data);
    } catch (err) {
      console.error('获取博客列表失败:', err);
      error('获取博客列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingPost(null);
    setShowForm(true);
  };

  const handleEdit = (post: BlogPost) => {
    setEditingPost(post);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这篇文章吗？')) return;

    try {
      await blogService.delete(id);
      await fetchPosts();
      success('博客文章删除成功');
      onUpdate?.();
    } catch (err: any) {
      error(err.message || '删除失败');
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingPost(null);
  };

  const handleFormSuccess = (message: string) => {
    handleFormClose();
    fetchPosts();
    success(message);
    onUpdate?.();
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div>
      {/* Toast notifications */}
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => hideToast(toast.id)}
        />
      ))}

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold">博客文章列表</h2>
          <p className="text-gray-600 text-sm mt-1">共 {posts.length} 篇文章</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="搜索文章..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleCreate}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap"
          >
            + 创建文章
          </button>
        </div>
      </div>

      {showForm && (
        <BlogForm
          post={editingPost}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {filteredPosts.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {searchTerm ? '没有找到匹配的文章' : '暂无文章，点击"创建文章"开始添加'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    标题
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden md:table-cell">
                    摘要
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">
                    作者
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase hidden lg:table-cell">
                    创建时间
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">
                      <div className="flex flex-col">
                        <span className="font-semibold">{post.title}</span>
                        <span className="text-sm text-gray-500 md:hidden mt-1 line-clamp-2">
                          {post.excerpt}
                        </span>
                        <div className="lg:hidden mt-1 text-xs text-gray-400">
                          {post.author} • {new Date(post.createdAt).toLocaleDateString('zh-CN')}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 max-w-md truncate hidden md:table-cell">
                      {post.excerpt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600 hidden lg:table-cell">
                      {post.author}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-gray-600 hidden lg:table-cell">
                      {new Date(post.createdAt).toLocaleDateString('zh-CN')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(post)}
                          className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
                          title="编辑文章"
                        >
                          编辑
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition-colors"
                          title="删除文章"
                        >
                          删除
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

