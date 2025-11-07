# 部署指南

## 一、环境要求

- Node.js 18+
- PostgreSQL 15+
- Docker & Docker Compose (可选)

## 二、本地开发部署

### 1. 克隆项目
```bash
git clone <repository-url>
cd liuxing-website
```

### 2. 后端配置

#### 2.1 安装依赖
```bash
cd backend
npm install
```

#### 2.2 配置环境变量
复制 `.env.example` 为 `.env` 并配置：
```bash
cp .env.example .env
```

编辑 `.env` 文件：
```env
DATABASE_URL="postgresql://liuxing:liuxing123@localhost:5432/liuxing_db?schema=public"
JWT_SECRET=your-secret-key-change-in-production
QIANWEN_API_KEY=your-qianwen-api-key
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
SMTP_FROM=noreply@liuxing.tech
ADMIN_EMAIL=admin@liuxing.tech
FRONTEND_URL=http://localhost:5173
PORT=3000
```

#### 2.3 初始化数据库
```bash
# 生成Prisma Client
npm run prisma:generate

# 运行数据库迁移
npm run prisma:migrate

# (可选) 打开Prisma Studio查看数据
npm run prisma:studio
```

#### 2.4 创建初始管理员
在Prisma Studio或使用SQL创建管理员账户：
```sql
INSERT INTO "Admin" (id, username, password, email, role, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'admin',
  '$2b$10$...', -- 使用bcrypt加密的密码
  'admin@liuxing.tech',
  'admin',
  NOW(),
  NOW()
);
```

或使用Node.js脚本：
```javascript
// scripts/create-admin.js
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
}

main();
```

#### 2.5 启动后端服务
```bash
npm run start:dev
```

后端服务将在 http://localhost:3000 启动
Swagger文档: http://localhost:3000/api/docs

### 3. 前端配置

#### 3.1 安装依赖
```bash
cd frontend
npm install
```

#### 3.2 启动开发服务器
```bash
npm run dev
```

前端服务将在 http://localhost:5173 启动

## 三、Docker部署

### 1. 使用Docker Compose

#### 1.1 配置环境变量
在项目根目录创建 `.env` 文件：
```env
DATABASE_URL=postgresql://liuxing:liuxing123@postgres:5432/liuxing_db?schema=public
JWT_SECRET=your-secret-key-change-in-production
QIANWEN_API_KEY=your-qianwen-api-key
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
SMTP_FROM=noreply@liuxing.tech
ADMIN_EMAIL=admin@liuxing.tech
FRONTEND_URL=http://localhost
```

#### 1.2 启动服务
```bash
docker-compose up -d
```

#### 1.3 初始化数据库
```bash
# 进入后端容器
docker exec -it liuxing-backend sh

# 运行迁移
npm run prisma:generate
npm run prisma:migrate
```

### 2. 单独构建镜像

#### 2.1 构建后端镜像
```bash
cd backend
docker build -t liuxing-backend .
```

#### 2.2 构建前端镜像
```bash
cd frontend
docker build -t liuxing-frontend .
```

## 四、生产环境部署

### 1. Nginx配置

创建 `/etc/nginx/sites-available/liuxing-website`:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    # 前端静态文件
    location / {
        root /var/www/liuxing-website/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # API代理
    location /api {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # Gzip压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
}
```

### 2. PM2部署后端

```bash
# 安装PM2
npm install -g pm2

# 构建后端
cd backend
npm run build

# 启动服务
pm2 start dist/main.js --name liuxing-backend

# 设置开机自启
pm2 startup
pm2 save
```

### 3. 数据库备份

创建备份脚本 `backup-db.sh`:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
pg_dump -U liuxing liuxing_db > /backup/liuxing_db_$DATE.sql
```

设置定时任务 (crontab):
```bash
0 2 * * * /path/to/backup-db.sh
```

## 五、性能优化

### 1. 前端优化
- 启用CDN加速静态资源
- 配置浏览器缓存
- 图片压缩和懒加载
- 代码分割和懒加载

### 2. 后端优化
- 数据库连接池配置
- Redis缓存 (可选)
- API响应压缩
- 数据库查询优化

### 3. 监控和日志
- 使用PM2监控
- 配置日志收集
- 设置告警通知

## 六、安全配置

### 1. HTTPS配置
使用Let's Encrypt免费SSL证书：
```bash
sudo certbot --nginx -d your-domain.com
```

### 2. 防火墙配置
```bash
# 只开放必要端口
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable
```

### 3. 数据库安全
- 使用强密码
- 限制数据库访问IP
- 定期更新密码
- 启用SSL连接

## 七、常见问题

### 1. 数据库连接失败
- 检查DATABASE_URL配置
- 确认PostgreSQL服务运行
- 检查防火墙设置

### 2. 通义千问API调用失败
- 检查API密钥配置
- 确认网络连接
- 查看API调用日志

### 3. 前端路由404
- 检查Nginx配置
- 确认try_files配置正确

### 4. 邮件发送失败
- 检查SMTP配置
- 确认邮箱服务商设置
- 查看邮件服务日志

