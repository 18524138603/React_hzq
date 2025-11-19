import { useState, useEffect } from 'react';
import { contactService } from '../../services/contactService';
import type { ContactMessage } from '../../types';
import { Toast } from '../../components/Toast';
import { useToast } from '../../hooks/useToast';

interface ContactManagementProps {
  onUpdate?: () => void;
}

export const ContactManagement = ({ onUpdate }: ContactManagementProps) => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'read'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const { toasts, hideToast, success, error } = useToast();

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const data = await contactService.getAll();
      setMessages(data);
    } catch (err: any) {
      error(err.message || '获取消息失败');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这条消息吗？')) return;

    try {
      await contactService.delete(id);
      success('消息已删除');
      setMessages(messages.filter((m) => m.id !== id));
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
      onUpdate?.();
    } catch (err: any) {
      error(err.message || '删除失败');
    }
  };

  const handleViewMessage = async (message: ContactMessage) => {
    setSelectedMessage(message);
    // 如果消息是未读状态，标记为已读
    if (message.status === 'pending') {
      try {
        await contactService.getById(message.id);
        setMessages(
          messages.map((m) =>
            m.id === message.id ? { ...m, status: 'read' as const } : m
          )
        );
      } catch (error) {
        console.error('标记已读失败:', error);
      }
    }
  };

  const filteredMessages = messages
    .filter((m) => {
      if (filter === 'all') return true;
      return m.status === filter;
    })
    .filter(
      (m) =>
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.message.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const unreadCount = messages.filter((m) => m.status === 'pending').length;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast notifications */}
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => hideToast(toast.id)}
        />
      ))}

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">消息管理</h2>
          <p className="text-gray-600 mt-1">
            共 {messages.length} 条消息
            {unreadCount > 0 && (
              <span className="ml-2 text-red-600 font-semibold">
                ({unreadCount} 条未读)
              </span>
            )}
          </p>
        </div>
        <button
          onClick={fetchMessages}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          🔄 刷新
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            全部 ({messages.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              filter === 'pending'
                ? 'bg-red-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            未读 ({unreadCount})
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              filter === 'read'
                ? 'bg-green-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            已读 ({messages.length - unreadCount})
          </button>
        </div>
        <input
          type="text"
          placeholder="搜索姓名、邮箱或消息内容..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      {/* Messages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Messages List */}
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          {filteredMessages.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500 text-lg">暂无消息</p>
            </div>
          ) : (
            filteredMessages.map((message) => (
              <div
                key={message.id}
                onClick={() => handleViewMessage(message)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedMessage?.id === message.id
                    ? 'border-blue-500 bg-blue-50'
                    : message.status === 'pending'
                    ? 'border-red-200 bg-red-50 hover:border-red-300'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900">{message.name}</h3>
                    {message.status === 'pending' && (
                      <span className="px-2 py-1 text-xs font-semibold bg-red-500 text-white rounded">
                        未读
                      </span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(message.id);
                    }}
                    className="text-red-600 hover:text-red-700 font-semibold"
                  >
                    删除
                  </button>
                </div>
                <p className="text-sm text-gray-600 mb-2">{message.email}</p>
                <p className="text-gray-700 line-clamp-2">{message.message}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(message.createdAt).toLocaleString('zh-CN')}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Message Detail */}
        <div className="lg:sticky lg:top-4">
          {selectedMessage ? (
            <div className="bg-white rounded-lg shadow-md p-6 border-2 border-blue-500">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">消息详情</h3>
                <button
                  onClick={() => handleDelete(selectedMessage.id)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  删除
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1">
                    姓名
                  </label>
                  <p className="text-gray-900">{selectedMessage.name}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1">
                    邮箱
                  </label>
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="text-blue-600 hover:underline"
                  >
                    {selectedMessage.email}
                  </a>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1">
                    消息内容
                  </label>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-900 whitespace-pre-wrap">
                      {selectedMessage.message}
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1">
                    状态
                  </label>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      selectedMessage.status === 'pending'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-green-100 text-green-700'
                    }`}
                  >
                    {selectedMessage.status === 'pending' ? '未读' : '已读'}
                  </span>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-600 mb-1">
                    接收时间
                  </label>
                  <p className="text-gray-900">
                    {new Date(selectedMessage.createdAt).toLocaleString('zh-CN', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })}
                  </p>
                </div>

                <div className="pt-4 border-t">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=回复：您的留言&body=您好 ${selectedMessage.name}，%0D%0A%0D%0A感谢您的留言。%0D%0A%0D%0A`}
                    className="w-full inline-block text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    📧 回复邮件
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <p className="text-gray-500 text-lg">选择一条消息查看详情</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

