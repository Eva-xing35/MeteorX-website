# 启动项目指南

## 当前状态
✅ 前端依赖已安装
✅ 后端依赖已安装

## 启动步骤

### 1. 配置后端环境变量

在 `backend` 目录下创建 `.env` 文件，内容如下：

```env
# Database
DATABASE_URL="postgresql://liuxing:liuxing123@localhost:5432/liuxing_db?schema=public"

# JWT
JWT_SECRET=liuxing-secret-key-change-in-production-2024

# 通义千问API（可选，用于AI客服功能）
QIANWEN_API_KEY=your-qianwen-api-key

# SMTP配置（可选，用于邮件通知）
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
SMTP_FROM=noreply@liuxing.tech
ADMIN_EMAIL=admin@liuxing.tech

# Frontend URL
FRONTEND_URL=http://localhost:5173

# Port
PORT=3000
```

### 2. 启动PostgreSQL数据库

如果没有PostgreSQL，可以使用Docker启动：

```bash
docker run -d --name postgres -e POSTGRES_USER=liuxing -e POSTGRES_PASSWORD=liuxing123 -e POSTGRES_DB=liuxing_db -p 5432:5432 postgres:15-alpine
```

### 3. 初始化数据库

```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
```

### 4. 启动后端服务

```bash
cd backend
npm run start:dev
```

后端将在 http://localhost:3000 启动
Swagger文档: http://localhost:3000/api/docs

### 5. 启动前端服务（新终端窗口）

```bash
cd frontend
npm run dev
```

前端将在 http://localhost:5173 启动

## 快速启动（如果已配置好环境）

### 方式一：分别启动

**终端1 - 后端：**
```bash
cd backend
npm run start:dev
```

**终端2 - 前端：**
```bash
cd frontend
npm run dev
```

### 方式二：使用Docker Compose

```bash
docker-compose up -d
```

## 访问地址

- 前端: http://localhost:5173
- 后端API: http://localhost:3000/api
- Swagger文档: http://localhost:3000/api/docs

## 注意事项

1. **数据库**: 确保PostgreSQL已启动并可以连接
2. **通义千问API**: AI客服功能需要配置API密钥（可选，不配置也能运行，但AI功能不可用）
3. **端口冲突**: 如果3000或5173端口被占用，请修改配置

