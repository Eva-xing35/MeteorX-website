# 创建MySQL数据库

请手动执行以下SQL语句创建数据库：

```sql
CREATE DATABASE IF NOT EXISTS liuxing_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

或者使用MySQL命令行：
```bash
mysql -u root -p
# 输入密码后执行
CREATE DATABASE IF NOT EXISTS liuxing_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

如果root用户没有密码，可以使用：
```bash
mysql -u root -e "CREATE DATABASE IF NOT EXISTS liuxing_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

