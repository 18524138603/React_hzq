import api from './api';
import type { LoginCredentials, RegisterData, AuthResponse, User } from '../types';

// Mock 模式开关：设置为 true 使用 Mock 数据，false 使用真实 API
const USE_MOCK = false;

export const authService = {
  // 登录
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    if (USE_MOCK) {
      // Mock 模式
      return new Promise((resolve) => {
        setTimeout(() => {
          // 从邮箱提取用户名（@ 之前的部分）
          const username = credentials.email.split('@')[0];
          
          const mockUser: User = {
            id: `user_${Date.now()}`,
            username: username || 'testuser',
            email: credentials.email,
          };
          
          const mockToken = `mock_token_${Date.now()}_${Math.random().toString(36).substring(7)}`;
          
          // 保存到 localStorage
          localStorage.setItem('token', mockToken);
          localStorage.setItem('user', JSON.stringify(mockUser));
          
          const authResponse: AuthResponse = {
            user: mockUser,
            token: mockToken,
          };
          
          resolve(authResponse);
        }, 500); // 模拟网络延迟
      });
    }
    
    // 真实 API 模式
    try {
      const response = await api.post('/users/login', credentials);
      const data = response.data.data; // 后端返回格式: { success, message, data: { user, token } }
      
      // 保存 token 和用户信息
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      return data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || '登录失败');
    }
  },

  // 注册
  register: async (data: RegisterData): Promise<AuthResponse> => {
    if (USE_MOCK) {
      // Mock 模式：任意用户都能注册
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockUser: User = {
            id: `user_${Date.now()}`,
            username: data.username,
            email: data.email,
          };
          
          const mockToken = `mock_token_${Date.now()}_${Math.random().toString(36).substring(7)}`;
          
          // 保存到 localStorage
          localStorage.setItem('token', mockToken);
          localStorage.setItem('user', JSON.stringify(mockUser));
          
          const authResponse: AuthResponse = {
            user: mockUser,
            token: mockToken,
          };
          
          resolve(authResponse);
        }, 500); // 模拟网络延迟
      });
    }
    
    // 真实 API 模式
    try {
      const response = await api.post('/users/register', data);
      const authData = response.data.data; // 后端返回格式: { success, message, data: { user, token } }
      
      // 保存 token 和用户信息
      localStorage.setItem('token', authData.token);
      localStorage.setItem('user', JSON.stringify(authData.user));
      
      return authData;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || '注册失败');
    }
  },

  // 登出
  logout: (): void => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // 获取当前用户
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        return null;
      }
    }
    return null;
  },

  // 获取 token
  getToken: (): string | null => {
    return localStorage.getItem('token');
  },

  // 检查是否已登录
  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('token');
  },
};

