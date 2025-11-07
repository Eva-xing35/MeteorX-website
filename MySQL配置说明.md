# MySQL数据库配置说明

## 数据库切换完成

项目已从SQLite切换到MySQL，所有相关配置已更新。

## 配置步骤

### 1. 安装MySQL
确保MySQL 8.0+已安装并运行。

### 2. 创建数据库
```sql
CREATE DATABASE liuxing_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. 更新环境变量
在 `backend/.env` 文件中配置：

```env
# MySQL数据库连接
DATABASE_URL="mysql://用户名:密码@localhost:3306/liuxing_db?schema=public"

# 示例
DATABASE_URL="mysql://root:password@localhost:3306/liuxing_db?schema=public"
```

### 4. 生成Prisma Client
```bash
cd backend
npm run prisma:generate
```

### 5. 运行数据库迁移
```bash
npm run prisma:migrate
```

### 6. 验证数据库
```bash
# 打开Prisma Studio查看数据
npm run prisma:studio
```

## 数据库表结构

### Consultation (咨询表)
- id: UUID主键
- name: 姓名
- company: 公司（可选）
- phone: 电话
- email: 邮箱
- projectType: 项目类型
- description: 描述（TEXT）
- status: 状态
- createdAt/updatedAt: 时间戳

### Quote (报价单表)
- id: UUID主键
- consultationId: 关联咨询ID
- projectName: 项目名称
- projectType: 项目类型
- version: 版本（basic/standard/custom）
- features: 功能清单（TEXT，JSON格式）
- estimatedHours: 预估工时
- estimatedCost: 预估费用（DECIMAL(10,2)）
- deliveryDays: 交付天数
- status: 状态
- createdAt/updatedAt: 时间戳

### Case (案例表)
- id: UUID主键
- title: 标题
- category: 分类
- subtitle: 副标题（可选）
- image: 图片URL
- background: 背景（TEXT）
- techStack: 技术栈（TEXT，JSON格式）
- features: 功能清单（TEXT，JSON格式）
- results: 成果（JSON格式）
- isFeatured: 是否精选
- createdAt/updatedAt: 时间戳

### Admin (管理员表)
- id: UUID主键
- username: 用户名（唯一）
- password: 密码（bcrypt加密）
- email: 邮箱（唯一）
- role: 角色
- createdAt/updatedAt: 时间戳

## 注意事项

1. **字符集**：使用utf8mb4支持emoji和特殊字符
2. **时区**：建议使用UTC时区
3. **连接池**：Prisma自动管理连接池
4. **备份**：定期备份数据库

## 迁移说明

如果之前使用SQLite，需要：
1. 导出SQLite数据（如需要）
2. 创建MySQL数据库
3. 运行Prisma迁移
4. 导入数据（如需要）

## 常见问题

### 连接失败
- 检查MySQL服务是否运行
- 检查用户名密码是否正确
- 检查数据库是否存在
- 检查防火墙设置

### 字符集问题
- 确保数据库使用utf8mb4
- 确保表使用utf8mb4_unicode_ci

### 权限问题
- 确保用户有CREATE、ALTER、SELECT等权限

