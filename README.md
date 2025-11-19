# React Portfolio SPA - 全栈作品集单页应用

一个功能完整的全栈作品集单页应用，包含前端展示页面和后台管理系统。

## 🌟 项目特性

### 核心功能

- ✅ **完整的 CRUD 功能**：项目和博客的创建、读取、更新、删除
- ✅ **用户认证**：JWT Token 认证，支持登录/注册
- ✅ **受保护路由**：管理后台需要登录访问
- ✅ **评论系统**：博客文章支持评论功能
- ✅ **联系表单**：用户可以通过表单联系你
- ✅ **响应式设计**：完美支持桌面、平板、移动端
- ✅ **Mock 数据模式**：无需后端即可完整测试
- ✅ **数据持久化**：使用 localStorage 保存数据

### 技术栈

**前端：**
- React 19
- TypeScript
- Vite
- React Router v6
- Tailwind CSS
- Axios

**状态管理：**
- React Context API

**数据管理：**
- Mock 数据 + localStorage
- 支持切换到真实 API

---

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm run dev
```

访问：`http://localhost:5173`

### 3. 立即登录测试

**当前为测试模式，任意邮箱和密码都能登录！**

- 访问 `/login` 页面
- 输入任意邮箱（如 `admin@test.com`）和密码（如 `123456`）
- 登录成功后自动跳转到管理后台

---

## 📁 项目结构

```
react_1/
├── src/
│   ├── components/          # 可复用组件
│   │   ├── admin/          # 管理后台组件
│   │   │   ├── BlogForm.tsx
│   │   │   ├── ProjectForm.tsx
│   │   │   └── StatCard.tsx
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Loading.tsx
│   │   ├── Error.tsx
│   │   ├── Toast.tsx
│   │   └── ProtectedRoute.tsx
│   │
│   ├── pages/               # 页面组件
│   │   ├── admin/          # 管理后台页面
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── ProjectManagement.tsx
│   │   │   └── BlogManagement.tsx
│   │   ├── Home.tsx
│   │   ├── Projects.tsx
│   │   ├── Blog.tsx
│   │   ├── BlogDetail.tsx
│   │   ├── Contact.tsx
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   │
│   ├── contexts/            # React Context
│   │   └── AuthContext.tsx
│   │
│   ├── services/            # API 服务
│   │   ├── api.ts          # Axios 实例
│   │   ├── authService.ts  # 认证服务
│   │   ├── projectService.ts
│   │   ├── blogService.ts
│   │   ├── contactService.ts
│   │   └── mockData.ts     # Mock 数据
│   │
│   ├── hooks/               # 自定义 Hooks
│   │   └── useToast.ts
│   │
│   ├── types/               # TypeScript 类型
│   │   └── index.ts
│   │
│   ├── App.tsx              # 根组件
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式
│
├── public/                  # 静态资源
├── dist/                    # 构建输出
│
├── .env.example             # 环境变量示例
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
│
├── README.md                # 项目说明
├── ADMIN_GUIDE.md           # 管理后台使用指南
├── QUICK_TEST_GUIDE.md      # 快速测试指南
└── CRUD_TESTING_GUIDE.md    # CRUD 功能测试指南
```

---

## 📚 页面路由

### 公共页面

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 欢迎页面和简介 |
| `/projects` | 项目展示 | 所有项目的网格展示 |
| `/blog` | 博客列表 | 所有博客文章列表 |
| `/blog/:id` | 博客详情 | 文章详情和评论 |
| `/contact` | 联系页面 | 联系表单 |
| `/login` | 登录 | 用户登录 |
| `/register` | 注册 | 用户注册 |

### 受保护页面（需要登录）

| 路由 | 页面 | 说明 |
|------|------|------|
| `/admin` | 管理后台 | 管理后台首页（概览） |
| `/admin` (项目管理标签) | 项目管理 | 项目 CRUD 操作 |
| `/admin` (博客管理标签) | 博客管理 | 博客 CRUD 操作 |

---

## 🎯 核心功能说明

### 1. 用户认证（Mock 模式）

**登录：**
- 任意邮箱和密码都能登录
- 用户名从邮箱提取（@ 之前的部分）
- 自动生成 Token 并保存到 localStorage

**注册：**
- 任意用户信息都能注册成功
- 自动生成 Token 并保存

**切换到真实 API：**
```typescript
// src/services/authService.ts
const USE_MOCK = false; // 改为 false
```

### 2. 项目管理 CRUD

**API 端点：**
- `GET /api/projects` - 获取所有项目
- `POST /api/projects` - 创建项目
- `PUT /api/projects/:id` - 更新项目
- `DELETE /api/projects/:id` - 删除项目

**功能：**
- ✅ 创建项目（标题、描述、技术栈、图片、GitHub、在线预览）
- ✅ 编辑项目（预填充数据）
- ✅ 删除项目（确认对话框）
- ✅ 搜索项目（标题、描述、技术栈）
- ✅ 数据持久化（localStorage）

### 3. 博客管理 CRUD

**API 端点：**
- `GET /api/blog` - 获取所有文章
- `POST /api/blog` - 创建文章
- `PUT /api/blog/:id` - 更新文章
- `DELETE /api/blog/:id` - 删除文章
- `POST /api/blog/:id/comments` - 添加评论

**功能：**
- ✅ 创建文章（标题、摘要、内容、图片）
- ✅ 编辑文章（预填充数据）
- ✅ 删除文章（确认对话框）
- ✅ 搜索文章（标题、摘要、作者）
- ✅ 评论系统
- ✅ 数据持久化（localStorage）

### 4. 管理后台概览

- 📊 数据统计卡片（项目数、文章数、管理员、系统状态）
- 🚀 快速操作（创建项目、创建文章、刷新统计）
- 📋 系统信息
- 💡 使用提示

### 5. Toast 通知系统

- ✅ 成功操作 → 绿色 Toast
- ✅ 失败操作 → 红色 Toast
- ✅ 自动消失（3秒）
- ✅ 手动关闭
- ✅ 滑入动画

---

## 🎨 UI/UX 特性

### 响应式设计

**桌面端（> 1024px）：**
- 完整表格显示所有列
- 搜索框和按钮在同一行
- 4列网格布局

**平板端（768px - 1024px）：**
- 隐藏部分次要列
- 2-3列网格布局

**移动端（< 768px）：**
- 只显示关键信息
- 1列网格布局
- 按钮垂直堆叠
- 水平滚动表格

### 加载和错误状态

- ✅ Loading 组件（加载中提示）
- ✅ Error 组件（错误提示）
- ✅ 空状态提示
- ✅ 表单验证

---

## 🔧 环境配置

### 环境变量

创建 `.env` 文件：

```bash
# API 基础地址（真实 API 模式使用）
VITE_API_BASE_URL=http://localhost:3000/api
```

### Mock 模式配置

当前项目默认使用 Mock 模式，所有数据存储在 localStorage：

**数据存储键：**
- `token` - 登录 Token
- `user` - 用户信息
- `mock_projects` - 项目数据
- `mock_blog_posts` - 博客数据
- `mock_comments` - 评论数据

**切换到真实 API：**

1. 修改服务文件中的 `USE_MOCK` 为 `false`：
   - `src/services/authService.ts`
   - `src/services/projectService.ts`
   - `src/services/blogService.ts`

2. 配置 `.env` 文件中的 `VITE_API_BASE_URL`

3. 重新构建：
   ```bash
   pnpm run build
   ```

---

## 📦 构建和部署

### 本地构建

```bash
pnpm run build
```

构建产物在 `dist/` 目录。

### 本地预览构建

```bash
pnpm run preview
```

### 部署到 Vercel

1. 安装 Vercel CLI：
   ```bash
   npm i -g vercel
   ```

2. 部署：
   ```bash
   vercel
   ```

### 部署到 Netlify

1. 构建项目：
   ```bash
   pnpm run build
   ```

2. 拖拽 `dist/` 目录到 Netlify

或使用 Netlify CLI：
```bash
npm i -g netlify-cli
netlify deploy --prod
```

---

## 📖 使用指南

### 快速测试

查看 [`QUICK_TEST_GUIDE.md`](./QUICK_TEST_GUIDE.md) 获取完整的测试步骤。

**最快测试流程：**

1. 启动开发服务器：`pnpm run dev`
2. 访问 `/login` 页面
3. 输入任意邮箱（如 `admin@test.com`）和密码
4. 登录后访问 `/admin` 管理后台
5. 测试创建、编辑、删除项目和博客

### 管理后台使用

查看 [`ADMIN_GUIDE.md`](./ADMIN_GUIDE.md) 获取详细的管理后台使用指南。

### CRUD 功能测试

查看 [`CRUD_TESTING_GUIDE.md`](./CRUD_TESTING_GUIDE.md) 获取 CRUD 功能的详细测试步骤。

---

## 🐛 调试

### 查看 localStorage 数据

**浏览器控制台（F12）：**
```javascript
// 查看所有项目
console.log(JSON.parse(localStorage.getItem('mock_projects')))

// 查看所有博客
console.log(JSON.parse(localStorage.getItem('mock_blog_posts')))

// 查看用户信息
console.log(JSON.parse(localStorage.getItem('user')))
```

### 清除所有数据

**浏览器控制台（F12）：**
```javascript
localStorage.clear();
location.reload();
```

---

## ✅ 功能清单

### 前端页面
- [x] 首页
- [x] 项目展示页
- [x] 博客列表页
- [x] 博客详情页
- [x] 联系页面
- [x] 登录页面
- [x] 注册页面

### 管理后台
- [x] 概览页面（统计、快速操作）
- [x] 项目管理（CRUD）
- [x] 博客管理（CRUD）
- [x] 搜索过滤
- [x] Toast 通知
- [x] 响应式设计

### 核心功能
- [x] 用户认证（登录/注册/登出）
- [x] 受保护路由
- [x] JWT Token 管理
- [x] 项目 CRUD
- [x] 博客 CRUD
- [x] 评论系统
- [x] 联系表单
- [x] 数据持久化
- [x] Mock 数据模式
- [x] 真实 API 支持

### UI/UX
- [x] 响应式布局
- [x] Toast 通知系统
- [x] 加载状态
- [x] 错误处理
- [x] 表单验证
- [x] 空状态提示
- [x] 动画效果

---

## 📝 开发说明

### 添加新功能

1. **添加新页面：**
   - 在 `src/pages/` 创建组件
   - 在 `src/App.tsx` 添加路由

2. **添加新服务：**
   - 在 `src/services/` 创建服务文件
   - 定义 API 方法和 Mock 数据

3. **添加新组件：**
   - 在 `src/components/` 创建组件
   - 复用已有的 UI 样式

### 代码规范

- 使用 TypeScript 类型定义
- 组件使用函数式组件
- 使用 Hooks 管理状态
- Tailwind CSS 编写样式
- ESLint 检查代码质量

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📄 许可证

MIT License

---

## 🎉 完成！

现在你已经拥有一个功能完整的全栈作品集应用！

**主要文档：**
- 📖 [README.md](./README.md) - 项目说明（本文件）
- 🚀 [QUICK_TEST_GUIDE.md](./QUICK_TEST_GUIDE.md) - 快速测试指南
- 📋 [ADMIN_GUIDE.md](./ADMIN_GUIDE.md) - 管理后台详细指南
- ✅ [CRUD_TESTING_GUIDE.md](./CRUD_TESTING_GUIDE.md) - CRUD 测试指南

**开始使用：**
```bash
pnpm install
pnpm run dev
```

访问 `http://localhost:5173` 并享受！🚀
