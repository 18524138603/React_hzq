import { useState, useEffect, useMemo } from 'react';
import { marked } from 'marked';
import type { BlogPost } from '../../types';
import { blogService } from '../../services/blogService';
import { useAuth } from '../../contexts/AuthContext';

interface BlogFormProps {
  post: BlogPost | null;
  onClose: () => void;
  onSuccess: (message: string) => void;
}

// 配置 marked
marked.setOptions({
  breaks: true,
  gfm: true,
});

export const BlogForm = ({ post, onClose, onSuccess }: BlogFormProps) => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    imageUrl: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(true);

  // 实时渲染 Markdown
  const htmlContent = useMemo(() => {
    return marked(form.content || '');
  }, [form.content]);

  useEffect(() => {
    if (post) {
      setForm({
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        imageUrl: post.imageUrl || '',
      });
    }
  }, [post]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const postData = {
        title: form.title,
        excerpt: form.excerpt,
        content: form.content,
        author: user?.username || 'Admin',
        imageUrl: form.imageUrl || undefined,
      };

      if (post) {
        await blogService.update(post.id, postData);
        onSuccess('博客文章更新成功');
      } else {
        await blogService.create(postData);
        onSuccess('博客文章创建成功');
      }
    } catch (err: any) {
      setError(err.message || '保存失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-7xl w-full my-8">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {post ? '编辑文章' : '创建文章'}
            </h2>
            <div className="flex items-center gap-4">
              {/* 预览切换按钮 */}
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                {showPreview ? '隐藏预览' : '显示预览'}
              </button>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                标题 *
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                摘要 *
              </label>
              <textarea
                name="excerpt"
                value={form.excerpt}
                onChange={handleChange}
                required
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 内容编辑区 - 左右分栏 */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                内容 * <span className="text-sm text-gray-500 font-normal">(支持 Markdown)</span>
              </label>
              
              <div className={`grid gap-4 ${showPreview ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
                {/* 左侧：预览 */}
                {showPreview && (
                  <div className="flex flex-col">
                    <div className="text-xs text-gray-600 mb-2 font-semibold">预览</div>
                    <div 
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 overflow-y-auto prose prose-sm max-w-none"
                      style={{ minHeight: '500px' }}
                    >
                      {form.content ? (
                        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
                      ) : (
                        <p className="text-gray-400 italic">预览内容将在此处显示...</p>
                      )}
                    </div>
                  </div>
                )}

                {/* 右侧：编辑器 */}
                <div className="flex flex-col">
                  <div className="text-xs text-gray-600 mb-2 font-semibold">编辑器</div>
                  <textarea
                    name="content"
                    value={form.content}
                    onChange={handleChange}
                    required
                    rows={20}
                    placeholder="# 标题

## 子标题

这是一段普通文字...

- 列表项 1
- 列表项 2

**粗体** *斜体* `代码`

```javascript
const hello = 'world';
```

[链接](https://example.com)"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm resize-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                图片 URL
              </label>
              <input
                type="url"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? '保存中...' : '保存'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400"
              >
                取消
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

