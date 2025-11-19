import api from './api';
import type { ContactForm, ContactMessage } from '../types';

export const contactService = {
  // 提交联系表单
  submit: async (form: ContactForm): Promise<void> => {
    try {
      await api.post('/contact', form);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || '提交失败，请稍后重试');
    }
  },

  // 获取所有消息（管理员）
  getAll: async (): Promise<ContactMessage[]> => {
    try {
      const response = await api.get('/contact');
      return response.data.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || '获取消息失败');
    }
  },

  // 获取单个消息（管理员）
  getById: async (id: string): Promise<ContactMessage> => {
    try {
      const response = await api.get(`/contact/${id}`);
      return response.data.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.message || '获取消息失败');
    }
  },

  // 删除消息（管理员）
  delete: async (id: string): Promise<void> => {
    try {
      await api.delete(`/contact/${id}`);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || '删除消息失败');
    }
  },
};

