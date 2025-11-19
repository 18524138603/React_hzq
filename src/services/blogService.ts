import api from './api';
import type { BlogPost, Comment } from '../types';
import { mockBlogPosts, mockComments } from './mockData';

// Mock 模式开关：设置为 true 使用 Mock 数据，false 使用真实 API
// 设置为 false 使用真实后端 API
const USE_MOCK = false;

// Mock 数据存储（使用 localStorage 持久化）
const getMockBlogPosts = (): BlogPost[] => {
  const stored = localStorage.getItem('mock_blog_posts');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [...mockBlogPosts];
    }
  }
  return [...mockBlogPosts];
};

const saveMockBlogPosts = (posts: BlogPost[]): void => {
  localStorage.setItem('mock_blog_posts', JSON.stringify(posts));
};

const getMockComments = (): Comment[] => {
  const stored = localStorage.getItem('mock_comments');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [...mockComments];
    }
  }
  return [...mockComments];
};

const saveMockComments = (comments: Comment[]): void => {
  localStorage.setItem('mock_comments', JSON.stringify(comments));
};

// 使用 Mock 数据，实际项目中替换为真实 API 调用
export const blogService = {
  // 获取所有博客文章
  getAll: async (): Promise<BlogPost[]> => {
    if (USE_MOCK) {
      // Mock 数据
      return new Promise((resolve) => {
        setTimeout(() => {
          const posts = getMockBlogPosts();
          resolve(posts);
        }, 500);
      });
    }
    
    try {
      // 实际 API 调用
      const response = await api.get('/blog');
      return response.data.data; // 后端返回格式: { success, count, data: [...] }
    } catch (error) {
      console.error('获取博客列表失败:', error);
      return getMockBlogPosts(); // 失败时返回 mock 数据
    }
  },

  // 获取单个博客文章
  getById: async (id: string): Promise<BlogPost | null> => {
    if (USE_MOCK) {
      // Mock 数据
      const posts = getMockBlogPosts();
      const post = posts.find(p => p.id === id);
      if (post) {
        const comments = getMockComments().filter(c => c.blogId === id);
        return new Promise((resolve) => {
          setTimeout(() => resolve({ ...post, comments }), 300);
        });
      }
      return null;
    }
    
    try {
      // 实际 API 调用
      const response = await api.get(`/blog/${id}`);
      return response.data.data; // 后端返回格式: { success, data: {...} }
    } catch (error) {
      console.error('获取博客文章失败:', error);
      return null;
    }
  },

  // 创建博客文章
  create: async (post: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt' | 'comments'>): Promise<BlogPost> => {
    if (USE_MOCK) {
      // Mock 创建
      return new Promise((resolve) => {
        setTimeout(() => {
          const posts = getMockBlogPosts();
          const newPost: BlogPost = {
            ...post,
            id: `blog_${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            comments: [],
          };
          posts.push(newPost);
          saveMockBlogPosts(posts);
          resolve(newPost);
        }, 300);
      });
    }
    
    const response = await api.post('/blog', post);
    return response.data.data; // 后端返回格式: { success, message, data: {...} }
  },

  // 更新博客文章
  update: async (id: string, post: Partial<BlogPost>): Promise<BlogPost> => {
    if (USE_MOCK) {
      // Mock 更新
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const posts = getMockBlogPosts();
          const index = posts.findIndex(p => p.id === id);
          if (index === -1) {
            reject(new Error('文章不存在'));
            return;
          }
          const updatedPost: BlogPost = {
            ...posts[index],
            ...post,
            id,
            updatedAt: new Date().toISOString(),
            comments: posts[index].comments || [],
          };
          posts[index] = updatedPost;
          saveMockBlogPosts(posts);
          resolve(updatedPost);
        }, 300);
      });
    }
    
    const response = await api.put(`/blog/${id}`, post);
    return response.data.data; // 后端返回格式: { success, message, data: {...} }
  },

  // 删除博客文章
  delete: async (id: string): Promise<void> => {
    if (USE_MOCK) {
      // Mock 删除
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const posts = getMockBlogPosts();
          const index = posts.findIndex(p => p.id === id);
          if (index === -1) {
            reject(new Error('文章不存在'));
            return;
          }
          posts.splice(index, 1);
          saveMockBlogPosts(posts);
          
          // 同时删除相关评论
          const comments = getMockComments();
          const filteredComments = comments.filter(c => c.blogId !== id);
          saveMockComments(filteredComments);
          
          resolve();
        }, 300);
      });
    }
    
    await api.delete(`/blog/${id}`);
  },

  // 添加评论
  addComment: async (blogId: string, comment: Omit<Comment, 'id' | 'blogId' | 'createdAt'>): Promise<Comment> => {
    if (USE_MOCK) {
      // Mock 添加评论
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const posts = getMockBlogPosts();
          const post = posts.find(p => p.id === blogId);
          if (!post) {
            reject(new Error('文章不存在'));
            return;
          }
          
          const comments = getMockComments();
          const newComment: Comment = {
            ...comment,
            id: `comment_${Date.now()}`,
            blogId,
            createdAt: new Date().toISOString(),
          };
          comments.push(newComment);
          saveMockComments(comments);
          
          // 更新文章的评论列表
          if (!post.comments) {
            post.comments = [];
          }
          post.comments.push(newComment);
          saveMockBlogPosts(posts);
          
          resolve(newComment);
        }, 300);
      });
    }
    
    const response = await api.post(`/blog/${blogId}/comments`, comment);
    return response.data.data; // 后端返回格式: { success, message, data: {...} }
  },

  // 更新评论（仅 Mock 模式实现）
  updateComment: async (blogId: string, commentId: string, content: string): Promise<Comment> => {
    if (USE_MOCK) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const posts = getMockBlogPosts();
          const post = posts.find((p) => p.id === blogId);
          if (!post) {
            reject(new Error('文章不存在'));
            return;
          }

          const comments = getMockComments();
          const commentIndex = comments.findIndex((c) => c.id === commentId);
          if (commentIndex === -1) {
            reject(new Error('评论不存在'));
            return;
          }

          const updatedComment: Comment = {
            ...comments[commentIndex],
            content,
          };

          comments[commentIndex] = updatedComment;
          saveMockComments(comments);

          // 同步更新文章中的评论
          if (post.comments) {
            post.comments = post.comments.map((c) =>
              c.id === commentId ? updatedComment : c,
            );
          }
          saveMockBlogPosts(posts);

          resolve(updatedComment);
        }, 300);
      });
    }

    const response = await api.put(`/blog/${blogId}/comments/${commentId}`, {
      content,
    });
    return response.data.data; // 后端返回格式: { success, message, data: {...} }
  },

  // 删除评论（仅 Mock 模式实现）
  deleteComment: async (blogId: string, commentId: string): Promise<void> => {
    if (USE_MOCK) {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const posts = getMockBlogPosts();
          const post = posts.find((p) => p.id === blogId);
          if (!post) {
            reject(new Error('文章不存在'));
            return;
          }

          const comments = getMockComments();
          const index = comments.findIndex((c) => c.id === commentId);
          if (index === -1) {
            reject(new Error('评论不存在'));
            return;
          }
          comments.splice(index, 1);
          saveMockComments(comments);

          if (post.comments) {
            post.comments = post.comments.filter((c) => c.id !== commentId);
          }
          saveMockBlogPosts(posts);

          resolve();
        }, 300);
      });
    }

    await api.delete(`/blog/${blogId}/comments/${commentId}`);
  },
};

