# MySQL数据库配置指南

## 当前状态

MySQL服务已安装（版本8.0.43），但需要配置正确的数据库连接信息。

## 配置步骤

### 1. 创建数据库

使用MySQL命令行或图形化工具创建数据库：

```sql
CREATE DATABASE IF NOT EXISTS liuxing_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. 配置数据库连接

编辑 `backend/.env` 文件，更新 `DATABASE_URL`：

**如果MySQL root用户有密码**：
```env
DATABASE_URL="mysql://root:你的密码@localhost:3306/liuxing_db?schema=public"
```

**如果MySQL root用户没有密码**：
```env
DATABASE_URL="mysql://root@localhost:3306/liuxing_db?schema=public"
```

**如果使用其他用户**：
```env
DATABASE_URL="mysql://用户名:密码@localhost:3306/liuxing_db?schema=public"
```

### 3. 运行数据库迁移

配置好 `DATABASE_URL` 后，运行：

```bash
cd backend
npm run prisma:migrate
```

### 4. 验证数据库

```bash
# 打开Prisma Studio查看数据库
npm run prisma:studio
```

## 快速测试连接

可以使用以下命令测试MySQL连接：

```bash
# 测试连接（需要输入密码）
mysql -u root -p -e "SHOW DATABASES;"

# 如果无密码
mysql -u root -e "SHOW DATABASES;"
```

## 常见问题

### 问题1：Authentication failed
**原因**：数据库用户名或密码错误

**解决**：
1. 检查 `backend/.env` 中的 `DATABASE_URL`
2. 确认MySQL用户和密码正确
3. 测试MySQL连接是否正常

### 问题2：数据库不存在
**原因**：数据库 `liuxing_db` 未创建

**解决**：
1. 使用上面的SQL语句创建数据库
2. 确认数据库名称拼写正确

### 问题3：权限不足
**原因**：MySQL用户没有创建表的权限

**解决**：
1. 使用root用户
2. 或给用户授予权限：
```sql
GRANT ALL PRIVILEGES ON liuxing_db.* TO '用户名'@'localhost';
FLUSH PRIVILEGES;
```

## 当前服务状态

- ✅ 前端服务：已启动（http://localhost:5173）
- ✅ 后端服务：已启动（http://localhost:3000）
- ⚠️ 数据库：需要配置连接信息

配置好数据库后，项目即可完全正常运行！

