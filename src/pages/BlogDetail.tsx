import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { BlogPost, Comment } from '../types';
import { blogService } from '../services/blogService';
import { useAuth } from '../contexts/AuthContext';
import { Loading } from '../components/Loading';
import { Error } from '../components/Error';

export const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [commentContent, setCommentContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState('');
  const [commentError, setCommentError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const data = await blogService.getById(id);
        if (data) {
          setPost(data);
          setError(null);
        } else {
          setError('文章不存在');
        }
      } catch (err) {
        setError('加载文章失败，请稍后重试');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!commentContent.trim()) {
      setCommentError('评论内容不能为空');
      return;
    }
    if (!id) return;

    try {
      setSubmitting(true);
      const newComment = await blogService.addComment(id, {
        author: user?.username || 'Anonymous',
        content: commentContent,
      });

      // 更新文章评论列表
      if (post) {
        setPost({
          ...post,
          comments: [...(post.comments || []), newComment],
        });
      }
      
      setCommentContent('');
      setCommentError(null);
    } catch (err: any) {
      setCommentError(err.message || '提交评论失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartEditComment = (comment: Comment) => {
    setEditingCommentId(comment.id);
    setEditingContent(comment.content);
    setCommentError(null);
  };

  const handleCancelEditComment = () => {
    setEditingCommentId(null);
    setEditingContent('');
    setCommentError(null);
  };

  const handleSaveEditComment = async (commentId: string) => {
    if (!editingContent.trim() || !id || !post) {
      setCommentError('评论内容不能为空');
      return;
    }

    try {
      setSubmitting(true);
      const updatedComment = await blogService.updateComment(id, commentId, editingContent);

      setPost({
        ...post,
        comments: (post.comments || []).map((c) =>
          c.id === commentId ? updatedComment : c,
        ),
      });

      setEditingCommentId(null);
      setEditingContent('');
      setCommentError(null);
    } catch (err: any) {
      setCommentError(err.message || '更新评论失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!id || !post) return;

    if (!confirm('确定要删除这条评论吗？')) return;

    try {
      setSubmitting(true);
      await blogService.deleteComment(id, commentId);

      setPost({
        ...post,
        comments: (post.comments || []).filter((c) => c.id !== commentId),
      });
      setCommentError(null);
    } catch (err: any) {
      setCommentError(err.message || '删除评论失败');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return <Loading />;
  }

  if (error || !post) {
    return <Error message={error || '文章不存在'} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 text-blue-600 hover:text-blue-800"
        >
          ← 返回
        </button>

        <article className="bg-white rounded-lg shadow-md overflow-hidden">
          {post.imageUrl && (
            <img
              src={post.imageUrl}
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover"
            />
          )}
          
          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{post.title}</h1>
            
            <div className="flex items-center gap-4 text-gray-600 mb-6">
              <span>作者: {post.author}</span>
              <span>•</span>
              <span>{formatDate(post.createdAt)}</span>
            </div>

            <div className="prose max-w-none">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {post.content}
              </div>
            </div>
          </div>
        </article>

        {/* Comments Section */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold mb-6">评论 ({post.comments?.length || 0})</h2>

          {/* Comment Form */}
          {isAuthenticated ? (
            <form onSubmit={handleSubmitComment} className="mb-8">
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="写下你的评论..."
                className="w-full p-4 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={4}
                required
              />
              {commentError && !editingCommentId && (
                <p className="mb-4 text-sm text-red-600">{commentError}</p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {submitting ? '提交中...' : '提交评论'}
              </button>
            </form>
          ) : (
            <div className="mb-8 p-4 bg-gray-100 rounded-lg text-center">
              <p className="text-gray-600 mb-2">请先登录以发表评论</p>
              <button
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-800"
              >
                登录
              </button>
            </div>
          )}

          {/* Comments List */}
          <div className="space-y-6">
            {post.comments && post.comments.length > 0 ? (
              post.comments.map((comment) => (
                <div key={comment.id} className="border-b border-gray-200 pb-4 last:border-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold text-gray-800">{comment.author}</span>
                    <span className="text-sm text-gray-500">{formatDate(comment.createdAt)}</span>
                    {isAuthenticated && user?.username === comment.author && (
                      <span className="ml-auto flex gap-3 text-sm">
                        <button
                          type="button"
                          onClick={() => handleStartEditComment(comment)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          编辑
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteComment(comment.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          删除
                        </button>
                      </span>
                    )}
                  </div>
                  {editingCommentId === comment.id ? (
                    <div className="space-y-3">
                      <textarea
                        value={editingContent}
                        onChange={(e) => setEditingContent(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        rows={3}
                      />
                      {commentError && (
                        <p className="text-sm text-red-600">{commentError}</p>
                      )}
                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => handleSaveEditComment(comment.id)}
                          disabled={submitting}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 disabled:opacity-50"
                        >
                          保存
                        </button>
                        <button
                          type="button"
                          onClick={handleCancelEditComment}
                          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm hover:bg-gray-300"
                        >
                          取消
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-700">{comment.content}</p>
                  )}
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center">暂无评论</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

