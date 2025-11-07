# 流星科技 - 软件外包企业官网

## 项目简介

流星科技是一家专业的软件外包公司，提供小程序、APP、官网、企业系统开发服务。本项目是流星科技的官方网站，突出"高效响应、快速交付"的品牌理念。

## 技术栈

### 前端
- Vue 3 (Composition API)
- TypeScript
- Vite
- Element Plus
- Vue Router 4
- Pinia
- SCSS

### 后端
- Node.js (NestJS)
- PostgreSQL
- Prisma ORM
- Swagger

## 项目结构

```
liuxing-website/
├── frontend/          # 前端项目
├── backend/           # 后端项目
├── docker-compose.yml # Docker编排文件
└── README.md
```

## 快速开始

### 前端开发
```bash
cd frontend
npm install
npm run dev
```

### 后端开发
```bash
cd backend
npm install
npm run start:dev
```

### Docker部署
```bash
docker-compose up -d
```

## 核心功能

1. **企业官网展示**：业务范围、案例展示、技术优势、公司介绍
2. **AI智能客服**：集成通义千问API，提供智能咨询
3. **AI自动报价**：根据客户需求自动生成报价单
4. **管理员后台**：案例管理、报价审核

## 品牌视觉

- **主题色**：白色（#FFFFFF）为基调
- **主色**：紫色（#7B61FF）用于主标题、主按钮
- **强调色**：玫红色（#FF5CA8）用于标签、hover效果
- **文字色**：深灰（#333333）
- **辅助色**：浅灰（#F5F5F5）

## 开发规范

- 代码规范：ESLint + Prettier
- 测试：Jest + Vue Test Utils（前端覆盖率≥70%）
- 性能要求：首屏加载≤3s，Lighthouse移动端得分≥85

