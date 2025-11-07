# Meteor X 官网项目

> 专业软件外包公司官网 - 快速响应・定制开发

## 📋 项目简介

Meteor X是一家专业的软件外包公司，致力于为客户提供高效、可靠的定制开发服务。本项目是Meteor X的官方网站，包含前端展示、AI智能报价、案例展示等核心功能。

## ✨ 核心功能

- 🎨 **现代化UI设计**：基于Vue 3 + Element Plus的响应式设计
- 🤖 **AI智能报价**：基于通义千问API的智能报价系统
- 📱 **多端适配**：完美支持PC、平板、手机
- 🚀 **快速响应**：优化后的页面加载速度
- 💼 **案例展示**：丰富的项目案例展示
- 📧 **在线咨询**：便捷的联系表单和AI客服

## 🛠️ 技术栈

### 前端
- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **UI组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router 4
- **样式**: SCSS
- **类型检查**: TypeScript

### 后端
- **框架**: NestJS
- **数据库**: MySQL 8.0
- **ORM**: Prisma
- **API文档**: Swagger
- **AI服务**: 通义千问API

## 🚀 快速开始

### 环境要求
- Node.js 18.x 或更高版本
- MySQL 8.0 或更高版本
- npm 或 yarn

### 安装步骤

1. **克隆项目**
   ```bash
   git clone https://github.com/Eva-xing35/MeteorX-website.git
   cd MeteorX-website
   ```

2. **安装前端依赖**
   ```bash
   cd frontend
   npm install
   ```

3. **安装后端依赖**
   ```bash
   cd ../backend
   npm install
   ```

4. **配置数据库**
   - 创建MySQL数据库：`liuxing_db`
   - 复制 `backend/.env.example` 为 `backend/.env`
   - 配置数据库连接信息：
     ```env
     DATABASE_URL="mysql://root:your_password@localhost:3306/liuxing_db?schema=public"
     ```

5. **运行数据库迁移**
   ```bash
   cd backend
   npm run prisma:migrate
   ```

6. **启动开发服务器**
   
   前端（终端1）：
   ```bash
   cd frontend
   npm run dev
   ```
   访问：http://localhost:5173
   
   后端（终端2）：
   ```bash
   cd backend
   npm run start:dev
   ```
   访问：http://localhost:3000
   API文档：http://localhost:3000/api/docs

## 📁 项目结构

```
MeteorX-website/
├── frontend/              # 前端项目
│   ├── src/
│   │   ├── components/    # 组件
│   │   ├── views/         # 页面
│   │   ├── stores/        # 状态管理
│   │   ├── router/        # 路由
│   │   └── styles/        # 样式
│   └── public/            # 静态资源
├── backend/               # 后端项目
│   ├── src/
│   │   ├── case/          # 案例模块
│   │   ├── quote/         # 报价模块
│   │   ├── chat/          # AI对话模块
│   │   └── consultation/  # 咨询模块
│   └── prisma/            # 数据库模型
└── docs/                  # 项目文档
```

## 🎯 核心功能模块

### 1. 首页
- 轮播大图展示
- 服务类型介绍
- 精选案例展示
- 技术优势展示
- 客户评价

### 2. 业务范围
- 小程序开发
- APP开发
- 官网开发
- 企业系统

### 3. 案例展示
- 案例分类筛选
- 案例详情展示
- 技术栈展示
- 项目成果展示

### 4. AI智能报价
- 需求输入
- 功能点选择
- 自动计算报价
- 报价单生成

### 5. 联系我们
- 在线表单提交
- 联系方式展示
- AI客服入口

## 📚 文档

- [架构设计方案](./架构设计方案.md)
- [数据库表结构设计](./数据库表结构设计.md)
- [AI报价用户流程图](./AI报价用户流程图.md)
- [部署配置方案](./部署配置方案.md)
- [维护迭代方案](./维护迭代方案.md)
- [测试用例文档](./测试用例文档.md)

## 🧪 测试

### 前端测试
```bash
cd frontend
npm run test
```

### 后端测试
```bash
cd backend
npm run test
```

## 🐳 Docker部署

```bash
docker-compose up -d
```

## 📝 开发规范

- 代码风格：ESLint + Prettier
- 提交规范：Conventional Commits
- 分支策略：main（生产）、develop（开发）

## 🤝 贡献指南

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- **邮箱**: contact@liuxing.tech
- **电话**: 400-XXX-XXXX
- **地址**: 北京市朝阳区XXX

## 🙏 致谢

感谢所有为本项目做出贡献的开发者和用户！

---

**Meteor X** - 像流星一样快速为您匹配方案 ✨
