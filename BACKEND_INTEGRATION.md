# 🔗 前后端对接完成指南

## ✅ 已完成的修改

### 1. Mock 模式已关闭
所有服务文件的 `USE_MOCK` 已设置为 `false`：
- ✅ `src/services/authService.ts` - 认证服务
- ✅ `src/services/projectService.ts` - 项目服务
- ✅ `src/services/blogService.ts` - 博客服务

### 2. API 响应格式适配
已适配后端 API 的响应格式 `{ success, message, data: {...} }`：
- ✅ 登录/注册：`response.data.data`
- ✅ 项目 CRUD：`response.data.data`
- ✅ 博客 CRUD：`response.data.data`
- ✅ 评论 CRUD：`response.data.data`

### 3. 环境变量配置
已创建 `.env` 文件，配置后端 API 地址：
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## 🚀 启动前后端

### 启动后端（Terminal 1）

```bash
cd server
npm run dev
```

**预期输出**：
```
╔════════════════════════════════════════════╗
║   🚀 Portfolio Backend API                 ║
║   📡 Server running on port 3000           ║
║   🌍 Environment: development              ║
║   🔗 URL: http://localhost:3000            ║
╚════════════════════════════════════════════╝

✅ MongoDB Connected: cluster0.806ueaq.mongodb.net
📊 Database: portfolio
```

### 启动前端（Terminal 2）

```bash
cd web
npm run dev
```

**预期输出**：
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

## 🧪 测试前后端联调

### 1. 测试登录功能

1. 打开浏览器：http://localhost:5173
2. 点击右上角 "登录"
3. 使用测试账号：
   - **邮箱**：`admin@example.com`
   - **密码**：`admin123`
4. 点击"登录"

**预期结果**：
- ✅ 登录成功，跳转到首页
- ✅ 右上角显示用户信息
- ✅ 可以访问"管理后台"

### 2. 测试项目列表

1. 点击导航栏 "项目"
2. 查看项目列表

**预期结果**：
- ✅ 显示 3 个示例项目
- ✅ 项目卡片显示正常
- ✅ 数据来自 MongoDB Atlas

### 3. 测试博客列表

1. 点击导航栏 "博客"
2. 查看博客列表

**预期结果**：
- ✅ 显示 2 篇博客文章
- ✅ 文章卡片显示正常
- ✅ 评论数量显示正确

### 4. 测试博客详情和评论

1. 点击任意博客文章进入详情页
2. 查看文章内容和评论
3. 如果已登录，尝试添加评论

**预期结果**：
- ✅ Markdown 内容正确渲染
- ✅ 评论列表显示
- ✅ 可以添加/编辑/删除自己的评论

### 5. 测试管理后台

1. 登录后，点击右上角 "管理后台"
2. 测试项目管理：
   - 创建新项目
   - 编辑项目
   - 删除项目
3. 测试博客管理：
   - 创建新文章（使用 Markdown）
   - 编辑文章
   - 删除文章
   - 查看实时预览

**预期结果**：
- ✅ 所有 CRUD 操作成功
- ✅ 数据实时同步到数据库
- ✅ Toast 提示显示正确

### 6. 测试联系表单

1. 点击导航栏 "联系"
2. 填写表单并提交

**预期结果**：
- ✅ 提交成功
- ✅ 数据保存到 MongoDB
- ✅ 管理员可在后台查看（需要实现管理员查看联系表单功能）

## 🔍 检查网络请求

### 打开浏览器开发者工具

1. 按 F12 打开开发者工具
2. 切换到 "Network" 标签
3. 刷新页面并操作

**观察 API 请求**：
- ✅ 请求 URL：`http://localhost:3000/api/...`
- ✅ 请求头包含：`Authorization: Bearer <token>`
- ✅ 响应格式：`{ success: true, data: {...} }`
- ✅ 状态码：200 (成功) / 401 (未授权) / 400 (错误)

### 常见响应示例

#### 登录成功
```json
{
  "success": true,
  "message": "登录成功",
  "data": {
    "user": {
      "id": "67394...",
      "username": "admin",
      "email": "admin@example.com",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 获取项目列表
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": "67394...",
      "title": "电商平台",
      "description": "...",
      "technologies": ["React", "Node.js", "MongoDB"],
      "createdAt": "2024-11-17T...",
      "updatedAt": "2024-11-17T..."
    }
  ]
}
```

## 🐛 常见问题排查

### 问题 1：前端无法连接后端

**症状**：控制台显示 `ERR_CONNECTION_REFUSED` 或 `Network Error`

**解决方案**：
1. 确认后端服务器正在运行：
   ```bash
   curl http://localhost:3000
   ```
2. 检查后端端口是否为 3000
3. 检查 `.env` 文件中的 `VITE_API_BASE_URL`

### 问题 2：CORS 错误

**症状**：控制台显示 CORS 相关错误

**解决方案**：
1. 确认后端 `.env` 中的 `CLIENT_URL=http://localhost:5173`
2. 重启后端服务器
3. 清除浏览器缓存

### 问题 3：登录后显示 401 错误

**症状**：登录成功但访问其他 API 时返回 401

**解决方案**：
1. 检查 token 是否正确保存到 localStorage
2. 检查请求头是否包含 `Authorization: Bearer <token>`
3. 查看后端日志，确认 token 验证逻辑

### 问题 4：API 返回 404

**症状**：请求返回 404 Not Found

**解决方案**：
1. 确认 API 路径正确（注意前缀 `/api`）
2. 检查后端路由是否正确注册
3. 查看后端日志确认请求是否到达

### 问题 5：MongoDB 数据为空

**症状**：列表页面显示为空

**解决方案**：
1. 重新导入种子数据：
   ```bash
   cd server
   npm run seed
   ```
2. 使用 MongoDB Atlas 控制台查看数据
3. 检查后端日志确认数据库连接

## 📊 数据流程图

```
用户操作
   ↓
React 组件
   ↓
Service 函数（authService, projectService, blogService）
   ↓
Axios API 调用（api.ts）
   ↓
HTTP 请求（带 JWT Token）
   ↓
Express 后端服务器
   ↓
路由处理（routes/）
   ↓
控制器处理（controllers/）
   ↓
Mongoose 模型（models/）
   ↓
MongoDB Atlas 数据库
   ↓
响应返回
   ↓
前端接收并显示
```

## 🔐 认证流程

1. **用户登录**：
   - 前端发送邮箱密码到 `/api/users/login`
   - 后端验证用户信息
   - 返回 JWT Token 和用户信息
   - 前端保存到 localStorage

2. **访问受保护资源**：
   - 前端从 localStorage 读取 token
   - Axios 拦截器自动添加到请求头：`Authorization: Bearer <token>`
   - 后端验证 token
   - 返回数据或 401 错误

3. **Token 过期**：
   - 后端返回 401 状态码
   - Axios 拦截器捕获 401
   - 清除 localStorage
   - 重定向到登录页

## 🎯 测试清单

使用以下清单确保所有功能正常：

### 公开功能
- [ ] 访问首页
- [ ] 查看项目列表
- [ ] 查看博客列表
- [ ] 查看博客详情
- [ ] 访问联系页面

### 认证功能
- [ ] 用户注册
- [ ] 用户登录
- [ ] 用户登出
- [ ] Token 自动附加到请求

### 项目管理（需登录）
- [ ] 创建项目
- [ ] 查看项目
- [ ] 更新项目
- [ ] 删除项目
- [ ] 搜索项目

### 博客管理（需登录）
- [ ] 创建文章（Markdown 预览）
- [ ] 查看文章
- [ ] 更新文章
- [ ] 删除文章
- [ ] 搜索文章

### 评论功能
- [ ] 添加评论（游客可）
- [ ] 编辑评论（仅自己的）
- [ ] 删除评论（仅自己的）

### 联系表单
- [ ] 提交联系表单
- [ ] 数据保存到数据库

## 📝 下一步建议

### 功能增强
1. 添加管理员查看联系表单功能
2. 实现文件上传（项目图片、博客封面）
3. 添加搜索功能
4. 添加分页功能
5. 实现实时通知

### 性能优化
1. 添加数据缓存（React Query）
2. 实现图片懒加载
3. 代码分割和按需加载
4. 添加 Service Worker（PWA）

### 用户体验
1. 添加加载动画
2. 优化错误提示
3. 添加表单自动保存
4. 实现快捷键支持

### 部署准备
1. 配置生产环境变量
2. 优化构建配置
3. 设置 CDN
4. 配置 HTTPS

## 📞 获取帮助

遇到问题？
- 📖 查看后端文档：`server/README.md`
- 📡 查看 API 文档：`server/API_DOCUMENTATION.md`
- 🐛 检查浏览器控制台错误
- 📊 查看后端服务器日志

## 🎉 恭喜！

您现在拥有一个完全连接的全栈应用！
- ✅ React 前端
- ✅ Express 后端
- ✅ MongoDB Atlas 数据库
- ✅ JWT 认证
- ✅ 完整的 CRUD 功能

**开始开发新功能吧！🚀**

---

**更新时间**: 2024-11-17  
**前端端口**: http://localhost:5173  
**后端端口**: http://localhost:3000  
**数据库**: MongoDB Atlas (Cluster0)



