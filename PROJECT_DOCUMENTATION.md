# 流星科技官网 - 项目文档

## 一、项目概述

本项目是"流星科技"软件外包公司的官方网站，采用前后端分离架构，提供企业展示、业务介绍、案例展示、AI智能客服和自动报价等功能。

## 二、技术架构

### 前端技术栈
- **框架**: Vue 3 (Composition API)
- **语言**: TypeScript
- **构建工具**: Vite
- **UI组件库**: Element Plus
- **路由**: Vue Router 4
- **状态管理**: Pinia
- **样式**: SCSS
- **测试**: Jest + Vue Test Utils

### 后端技术栈
- **框架**: NestJS
- **语言**: TypeScript
- **数据库**: PostgreSQL
- **ORM**: Prisma
- **API文档**: Swagger
- **认证**: JWT
- **AI服务**: 通义千问API

## 三、项目结构

```
liuxing-website/
├── frontend/              # 前端项目
│   ├── src/
│   │   ├── components/    # 组件
│   │   ├── views/         # 页面
│   │   ├── router/        # 路由配置
│   │   ├── stores/        # 状态管理
│   │   ├── api/           # API接口
│   │   ├── styles/        # 样式文件
│   │   └── types/         # 类型定义
│   ├── package.json
│   └── vite.config.ts
├── backend/               # 后端项目
│   ├── src/
│   │   ├── chat/          # AI客服模块
│   │   ├── quote/         # 报价单模块
│   │   ├── consultation/ # 咨询模块
│   │   ├── case/          # 案例模块
│   │   ├── admin/         # 管理员模块
│   │   └── prisma/        # Prisma服务
│   ├── prisma/
│   │   └── schema.prisma  # 数据库模型
│   └── package.json
└── docker-compose.yml     # Docker编排
```

## 四、核心功能

### 1. 企业官网展示
- **首页**: Banner展示、业务介绍、案例轮播、技术优势、客户评价
- **业务范围**: 小程序、APP、官网、企业系统四大业务线
- **案例展示**: 项目案例列表和详情页
- **关于我们**: 公司介绍、团队展示
- **联系我们**: 需求提交表单

### 2. AI智能客服
- **悬浮按钮**: 页面右下角固定位置
- **对话窗口**: 展开式聊天界面，支持移动端适配
- **AI对话**: 集成通义千问API，智能回答客户问题
- **需求识别**: 自动识别项目类型、复杂度、功能点
- **品牌话术**: 融入"快速响应"、"像流星一样快速"等品牌元素

### 3. AI自动报价系统
- **需求提取**: 从对话中提取项目信息
- **报价生成**: 基于预设模板自动生成报价单
- **报价模板**: 
  - 基础版：简单功能，2-4周，3-8万
  - 标准版：中等复杂度，1-2个月，8-20万
  - 定制版：复杂功能，2-3个月，20万+
- **报价单管理**: 支持预览、下载PDF、提交需求

### 4. 管理员后台
- **案例管理**: 增删改查案例信息
- **报价审核**: 查看和审核报价单
- **咨询管理**: 查看和处理客户咨询
- **权限控制**: JWT认证，保护管理接口

## 五、品牌视觉设计

### 配色方案
- **主色**: 紫色 (#7B61FF) - 用于主标题、主按钮
- **强调色**: 玫红色 (#FF5CA8) - 用于标签、hover效果
- **文字色**: 深灰 (#333333)
- **背景色**: 白色 (#FFFFFF) + 浅灰 (#F5F5F5)

### 视觉元素
- **流星线条**: Banner区域使用流星线条装饰动画
- **圆角设计**: 按钮、卡片使用轻微圆角，体现灵动感
- **动效**: 
  - 按钮hover时的流星尾迹微动画
  - 页面滚动时的渐显效果
  - 聊天窗口的滑入动画

### 品牌话术
- "快速响应・定制开发"
- "像流星一样快速为您匹配方案"
- "高效响应、快速交付"

## 六、数据库设计

### 表结构
1. **Consultation (咨询表)**
   - id, name, company, phone, email
   - projectType, description, status
   - createdAt, updatedAt

2. **Quote (报价单表)**
   - id, consultationId, projectName
   - projectType, version, features
   - estimatedHours, estimatedCost, deliveryDays
   - status, createdAt, updatedAt

3. **Case (案例表)**
   - id, title, category, subtitle
   - image, background, techStack, features
   - results, isFeatured
   - createdAt, updatedAt

4. **Admin (管理员表)**
   - id, username, password (bcrypt)
   - email, role, createdAt, updatedAt

## 七、API接口

### 公开接口
- `POST /api/chat` - AI对话
- `POST /api/contact` - 提交咨询
- `GET /api/case` - 获取案例列表
- `GET /api/case/:id` - 获取案例详情
- `GET /api/quote/:id` - 获取报价单详情

### 管理接口 (需JWT认证)
- `POST /api/admin/login` - 管理员登录
- `GET /api/quote` - 获取报价单列表
- `PATCH /api/quote/:id/status` - 更新报价单状态
- `GET /api/contact` - 获取咨询列表
- `PATCH /api/contact/:id/status` - 更新咨询状态
- `POST /api/case` - 创建案例
- `PUT /api/case/:id` - 更新案例
- `DELETE /api/case/:id` - 删除案例

## 八、部署说明

### 开发环境
1. 安装依赖
   ```bash
   # 前端
   cd frontend && npm install
   
   # 后端
   cd backend && npm install
   ```

2. 配置环境变量
   - 复制 `backend/.env.example` 为 `backend/.env`
   - 配置数据库连接、JWT密钥、通义千问API密钥等

3. 初始化数据库
   ```bash
   cd backend
   npm run prisma:generate
   npm run prisma:migrate
   ```

4. 启动服务
   ```bash
   # 前端
   cd frontend && npm run dev
   
   # 后端
   cd backend && npm run start:dev
   ```

### 生产环境 (Docker)
```bash
docker-compose up -d
```

## 九、安全措施

1. **输入验证**: 使用class-validator进行参数校验
2. **SQL注入防护**: Prisma ORM使用参数化查询
3. **XSS防护**: 前端输入过滤和转义
4. **密码安全**: bcrypt哈希存储
5. **JWT认证**: 管理员接口使用JWT保护
6. **CORS配置**: 限制跨域请求来源

## 十、性能优化

1. **前端**:
   - 路由懒加载
   - 代码分割 (manualChunks)
   - 图片懒加载
   - 首屏加载优化 (目标≤3s)

2. **后端**:
   - 数据库索引优化
   - API响应缓存
   - 连接池管理

## 十一、测试

### 前端测试
```bash
cd frontend
npm run test
npm run test:coverage  # 覆盖率目标≥70%
```

### 后端测试
```bash
cd backend
npm run test
npm run test:e2e
```

## 十二、开发规范

1. **代码规范**: ESLint + Prettier
2. **提交规范**: 使用语义化提交信息
3. **类型安全**: TypeScript严格模式
4. **注释要求**: 核心功能需添加注释

## 十三、后续优化方向

1. **AI功能增强**:
   - 更精准的需求识别
   - 多轮对话上下文理解
   - 报价单自动优化建议

2. **用户体验**:
   - 增加更多交互动效
   - 优化移动端体验
   - 添加暗色模式

3. **功能扩展**:
   - 在线支付集成
   - 项目进度跟踪
   - 客户评价系统

4. **数据分析**:
   - 访问统计
   - 转化率分析
   - 用户行为追踪

