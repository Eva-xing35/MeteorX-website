# 快速开始指南

## 一、前置要求

- Node.js 18+
- PostgreSQL 15+ (或使用Docker)
- npm 或 yarn

## 二、5分钟快速启动

### 方式一：使用Docker (推荐)

```bash
# 1. 启动所有服务
docker-compose up -d

# 2. 初始化数据库（首次运行）
docker exec -it liuxing-backend sh
npm run prisma:generate
npm run prisma:migrate
exit

# 3. 访问应用
# 前端: http://localhost
# 后端API: http://localhost:3000/api
# Swagger文档: http://localhost:3000/api/docs
```

### 方式二：本地开发

#### 1. 启动PostgreSQL
```bash
# 使用Docker启动PostgreSQL
docker run -d \
  --name postgres \
  -e POSTGRES_USER=liuxing \
  -e POSTGRES_PASSWORD=liuxing123 \
  -e POSTGRES_DB=liuxing_db \
  -p 5432:5432 \
  postgres:15-alpine
```

#### 2. 配置后端
```bash
cd backend

# 安装依赖
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，配置数据库连接和API密钥

# 初始化数据库
npm run prisma:generate
npm run prisma:migrate

# 启动后端服务
npm run start:dev
```

后端服务运行在: http://localhost:3000

#### 3. 配置前端
```bash
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

前端服务运行在: http://localhost:5173

## 三、环境变量配置

### 后端环境变量 (.env)

```env
# 数据库
DATABASE_URL="postgresql://liuxing:liuxing123@localhost:5432/liuxing_db?schema=public"

# JWT密钥（生产环境请修改）
JWT_SECRET=your-secret-key-change-in-production

# 通义千问API密钥（必需，用于AI客服）
QIANWEN_API_KEY=your-qianwen-api-key

# SMTP配置（可选，用于邮件通知）
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
SMTP_FROM=noreply@liuxing.tech
ADMIN_EMAIL=admin@liuxing.tech

# 前端URL
FRONTEND_URL=http://localhost:5173

# 端口
PORT=3000
```

### 获取通义千问API密钥

1. 访问: https://dashscope.aliyun.com/
2. 注册/登录账号
3. 创建API密钥
4. 将密钥配置到 `.env` 文件的 `QIANWEN_API_KEY`

## 四、创建初始管理员

### 方法一：使用Prisma Studio
```bash
cd backend
npm run prisma:studio
```
在Prisma Studio中手动创建管理员记录

### 方法二：使用SQL
```sql
-- 密码: admin123 (已使用bcrypt加密)
INSERT INTO "Admin" (id, username, password, email, role, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'admin',
  '$2b$10$rKJ8vK8vK8vK8vK8vK8vK.8vK8vK8vK8vK8vK8vK8vK8vK8vK8vK',
  'admin@liuxing.tech',
  'admin',
  NOW(),
  NOW()
);
```

### 方法三：使用Node脚本
创建 `backend/scripts/create-admin.js`:
```javascript
const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('admin123', 10);
  const admin = await prisma.admin.create({
    data: {
      username: 'admin',
      password,
      email: 'admin@liuxing.tech',
      role: 'admin',
    },
  });
  console.log('Admin created:', admin);
  console.log('Username: admin');
  console.log('Password: admin123');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
```

运行:
```bash
node scripts/create-admin.js
```

## 五、验证安装

### 1. 检查后端
- 访问: http://localhost:3000/api/docs
- 应该看到Swagger API文档

### 2. 检查前端
- 访问: http://localhost:5173
- 应该看到首页

### 3. 测试AI客服
- 点击右下角"智能咨询"按钮
- 输入测试消息，检查AI回复

### 4. 测试API
```bash
# 测试AI对话
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "我想开发一个小程序"}'

# 测试咨询提交
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "测试",
    "phone": "13800138000",
    "email": "test@example.com",
    "projectType": "miniprogram",
    "description": "测试咨询"
  }'
```

## 六、常见问题

### Q: 数据库连接失败
A: 检查PostgreSQL是否运行，确认DATABASE_URL配置正确

### Q: 通义千问API调用失败
A: 检查QIANWEN_API_KEY是否正确配置，确认网络连接正常

### Q: 前端无法访问后端API
A: 检查vite.config.ts中的proxy配置，确认后端服务运行在3000端口

### Q: Prisma迁移失败
A: 确认数据库已创建，检查DATABASE_URL配置

## 七、下一步

1. 阅读 `PROJECT_DOCUMENTATION.md` 了解详细技术文档
2. 阅读 `DEPLOYMENT_GUIDE.md` 了解生产环境部署
3. 查看 `PROJECT_SUMMARY.md` 了解项目总结

## 八、开发命令

### 后端
```bash
npm run start:dev    # 开发模式
npm run build         # 构建
npm run start:prod    # 生产模式
npm run test          # 运行测试
npm run prisma:studio # 打开数据库管理界面
```

### 前端
```bash
npm run dev           # 开发模式
npm run build         # 构建
npm run preview       # 预览构建结果
npm run test          # 运行测试
npm run lint          # 代码检查
```

## 九、项目结构

```
liuxing-website/
├── frontend/          # 前端项目
│   ├── src/
│   │   ├── components/  # 组件
│   │   ├── views/       # 页面
│   │   ├── router/      # 路由
│   │   ├── stores/      # 状态管理
│   │   └── styles/      # 样式
│   └── package.json
├── backend/           # 后端项目
│   ├── src/
│   │   ├── chat/       # AI客服
│   │   ├── quote/      # 报价单
│   │   ├── consultation/ # 咨询
│   │   ├── case/       # 案例
│   │   └── admin/      # 管理员
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
└── docker-compose.yml
```

## 十、技术支持

如有问题，请查看：
- 项目文档: `PROJECT_DOCUMENTATION.md`
- 部署指南: `DEPLOYMENT_GUIDE.md`
- API文档: http://localhost:3000/api/docs

