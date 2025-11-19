import { useState, useEffect } from 'react';
import type { BlogPost } from '../types';
import { blogService } from '../services/blogService';
import { BlogPostCard } from '../components/BlogPostCard';
import { Error } from '../components/Error';
import { BlogPostCardSkeleton } from '../components/Skeletons';

export const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await blogService.getAll();
        setPosts(data);
        setError(null);
      } catch (err) {
        setError('加载博客文章失败，请稍后重试');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (error) {
    return <Error message={error} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">技术博客</h1>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, index) => (
              <BlogPostCardSkeleton key={index} />
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center text-gray-600">
            <p>暂无博客文章</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.slice(0, visibleCount).map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>
            {visibleCount < posts.length && (
              <div className="mt-10 text-center">
                <button
                  onClick={() =>
                    setVisibleCount((prev) => Math.min(prev + 6, posts.length))
                  }
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  加载更多
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

