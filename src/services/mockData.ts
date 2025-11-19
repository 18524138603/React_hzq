import type { Project, BlogPost, Comment } from '../types';

// Mock Projects 数据
export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: '一个功能完整的电商平台，支持商品管理、购物车、订单处理等功能。',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    githubUrl: 'https://github.com/example/ecommerce',
    liveUrl: 'https://ecommerce.example.com',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Task Management App',
    description: '团队协作任务管理应用，支持实时更新和通知。',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    githubUrl: 'https://github.com/example/taskapp',
    liveUrl: 'https://taskapp.example.com',
    technologies: ['Vue.js', 'Express', 'PostgreSQL', 'Socket.io'],
    createdAt: '2024-02-20T10:00:00Z',
    updatedAt: '2024-02-20T10:00:00Z',
  },
  {
    id: '3',
    title: 'Portfolio Website',
    description: '响应式个人作品集网站，展示项目和技术栈。',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    githubUrl: 'https://github.com/example/portfolio',
    liveUrl: 'https://portfolio.example.com',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    createdAt: '2024-03-10T10:00:00Z',
    updatedAt: '2024-03-10T10:00:00Z',
  },
];

// Mock Blog Posts 数据
export const mockBlogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'React Hooks 最佳实践',
    excerpt: '深入探讨 React Hooks 的使用技巧和最佳实践，帮助你写出更优雅的代码。',
    content: `# React Hooks 最佳实践

React Hooks 是 React 16.8 引入的新特性，它让我们可以在函数组件中使用状态和其他 React 特性。

## useState Hook

useState 是最常用的 Hook，用于在函数组件中添加状态。

\`\`\`javascript
const [count, setCount] = useState(0);
\`\`\`

## useEffect Hook

useEffect 用于处理副作用，如数据获取、订阅或手动修改 DOM。

\`\`\`javascript
useEffect(() => {
  // 副作用代码
  return () => {
    // 清理函数
  };
}, [dependencies]);
\`\`\`

## 最佳实践

1. 只在顶层调用 Hooks
2. 只在 React 函数中调用 Hooks
3. 使用 ESLint 插件确保正确使用 Hooks
4. 合理使用依赖数组，避免不必要的重新渲染

希望这些技巧能帮助你更好地使用 React Hooks！`,
    author: 'John Doe',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
    comments: [
      {
        id: '1',
        blogId: '1',
        author: 'Jane Smith',
        content: '非常实用的文章，感谢分享！',
        createdAt: '2024-01-11T10:00:00Z',
      },
    ],
  },
  {
    id: '2',
    title: 'TypeScript 类型系统详解',
    excerpt: '全面了解 TypeScript 的类型系统，提升代码质量和开发效率。',
    content: `# TypeScript 类型系统详解

TypeScript 的类型系统是其最强大的特性之一。

## 基本类型

TypeScript 支持多种基本类型：string, number, boolean, array, object 等。

## 接口和类型别名

接口和类型别名都可以用来定义对象的结构。

\`\`\`typescript
interface User {
  name: string;
  age: number;
}

type Point = {
  x: number;
  y: number;
};
\`\`\`

## 泛型

泛型让我们可以创建可重用的组件。

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

掌握这些概念，你就能写出更健壮的 TypeScript 代码！`,
    author: 'Jane Smith',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    createdAt: '2024-02-05T10:00:00Z',
    updatedAt: '2024-02-05T10:00:00Z',
    comments: [],
  },
  {
    id: '3',
    title: 'Tailwind CSS 快速入门',
    excerpt: '学习如何使用 Tailwind CSS 快速构建现代化的 UI 界面。',
    content: `# Tailwind CSS 快速入门

Tailwind CSS 是一个实用优先的 CSS 框架。

## 安装

\`\`\`bash
npm install -D tailwindcss
npx tailwindcss init
\`\`\`

## 使用

直接在 HTML 中使用实用类：

\`\`\`html
<div class="flex items-center justify-center h-screen">
  <h1 class="text-4xl font-bold">Hello Tailwind!</h1>
</div>
\`\`\`

## 优势

- 快速开发
- 响应式设计
- 高度可定制
- 生产环境优化

开始使用 Tailwind CSS，让你的开发更高效！`,
    author: 'John Doe',
    imageUrl: 'https://pic1.arkoo.com/56D0B40F99F841DF8A2425762AE2565D/picture/o_1i4qop009177v1tgf14db15he1iaj1is.jpg',
    createdAt: '2024-03-01T10:00:00Z',
    updatedAt: '2024-03-01T10:00:00Z',
    comments: [],
  },
];

// Mock Comments 数据
export const mockComments: Comment[] = [
  {
    id: '1',
    blogId: '1',
    author: 'Jane Smith',
    content: '非常实用的文章，感谢分享！',
    createdAt: '2024-01-11T10:00:00Z',
  },
];

