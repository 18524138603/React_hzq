import api from './api';
import type { Project } from '../types';
import { mockProjects } from './mockData';

// Mock 模式开关：设置为 true 使用 Mock 数据，false 使用真实 API
// 设置为 false 使用真实后端 API
const USE_MOCK = false;

// Mock 数据存储（使用 localStorage 持久化）
const getMockProjects = (): Project[] => {
  const stored = localStorage.getItem('mock_projects');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return [...mockProjects];
    }
  }
  return [...mockProjects];
};

const saveMockProjects = (projects: Project[]): void => {
  localStorage.setItem('mock_projects', JSON.stringify(projects));
};

// 使用 Mock 数据，实际项目中替换为真实 API 调用
export const projectService = {
  // 获取所有项目
  getAll: async (): Promise<Project[]> => {
    if (USE_MOCK) {
      // Mock 数据
      return new Promise((resolve) => {
        setTimeout(() => {
          const projects = getMockProjects();
          resolve(projects);
        }, 500);
      });
    }
    
    try {
      // 实际 API 调用
      const response = await api.get('/projects');
      return response.data.data; // 后端返回格式: { success, count, data: [...] }
    } catch (error) {
      console.error('获取项目列表失败:', error);
      return getMockProjects(); // 失败时返回 mock 数据
    }
  },

  // 获取单个项目
  getById: async (id: string): Promise<Project | null> => {
    if (USE_MOCK) {
      // Mock 数据
      const projects = getMockProjects();
      const project = projects.find(p => p.id === id);
      return new Promise((resolve) => {
        setTimeout(() => resolve(project || null), 300);
      });
    }
    
    try {
      // 实际 API 调用
      const response = await api.get(`/projects/${id}`);
      return response.data.data; // 后端返回格式: { success, data: {...} }
    } catch (error) {
      console.error('获取项目失败:', error);
      return null;
    }
  },

  // 创建项目
  create: async (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>): Promise<Project> => {
    if (USE_MOCK) {
      // Mock 创建
      return new Promise((resolve) => {
        setTimeout(() => {
          const projects = getMockProjects();
          const newProject: Project = {
            ...project,
            id: `project_${Date.now()}`,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          projects.push(newProject);
          saveMockProjects(projects);
          resolve(newProject);
        }, 300);
      });
    }
    
    const response = await api.post('/projects', project);
    return response.data.data; // 后端返回格式: { success, message, data: {...} }
  },

  // 更新项目
  update: async (id: string, project: Partial<Project>): Promise<Project> => {
    if (USE_MOCK) {
      // Mock 更新
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const projects = getMockProjects();
          const index = projects.findIndex(p => p.id === id);
          if (index === -1) {
            reject(new Error('项目不存在'));
            return;
          }
          const updatedProject: Project = {
            ...projects[index],
            ...project,
            id,
            updatedAt: new Date().toISOString(),
          };
          projects[index] = updatedProject;
          saveMockProjects(projects);
          resolve(updatedProject);
        }, 300);
      });
    }
    
    const response = await api.put(`/projects/${id}`, project);
    return response.data.data; // 后端返回格式: { success, message, data: {...} }
  },

  // 删除项目
  delete: async (id: string): Promise<void> => {
    if (USE_MOCK) {
      // Mock 删除
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const projects = getMockProjects();
          const index = projects.findIndex(p => p.id === id);
          if (index === -1) {
            reject(new Error('项目不存在'));
            return;
          }
          projects.splice(index, 1);
          saveMockProjects(projects);
          resolve();
        }, 300);
      });
    }
    
    await api.delete(`/projects/${id}`);
  },
};

