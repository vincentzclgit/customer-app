# 客户录入系统

一个带用户权限管理的全栈客户信息录入与管理应用。

## 技术栈

- **框架**: Next.js 16 + TypeScript
- **数据库**: SQLite + Prisma ORM
- **样式**: Tailwind CSS v4
- **认证**: bcryptjs 密码加密 + Session Cookie

## 功能

### 用户系统
- ✅ 用户注册/登录
- ✅ 角色权限（管理员 / 普通用户）
- ✅ 会话管理（24 小时自动过期）

### 权限控制
| 功能 | 管理员 | 普通用户 |
|------|--------|----------|
| 录入客户信息 | ✅ | ✅ |
| 查看客户列表 | ✅ | ✅ |
| 删除客户记录 | ✅ | ❌ |
| 用户管理 | ✅ | ❌ |

### 客户管理
- ✅ 客户信息录入表单
- ✅ 数据列表展示
- ✅ 自动计算总金额
- ✅ 显示录入人
- ✅ 删除记录（仅管理员）

## 字段说明

| 字段 | 说明 |
|------|------|
| 客户项目 | 项目名称 |
| 年份 | 项目年份 |
| 结算日期 | 结算日期 |
| 销售 | 销售姓名 |
| 板材总数量 | 数量 |
| 板材总额 | 板材费用 |
| 加工费 | 加工费用 |
| 护理费 | 护理费用 |
| 安装费 | 安装费用 |
| 辅材费 | 辅材费用 |
| 运输费 | 运输费用 |
| 总金额 | 自动计算（所有费用之和） |

## 快速开始

### 1. 安装依赖

```bash
cd customer-app
npm install
```

### 2. 初始化数据库

```bash
npx prisma db push
npx prisma generate
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

### 4. 首次使用

1. 打开浏览器访问 http://localhost:3000
2. 点击"立即注册"创建第一个账号
3. **第一个注册的账号自动成为管理员**
4. 登录后可以开始录入客户信息
5. 管理员可以点击"用户管理"添加其他用户

## 外网访问

### 本机访问
```
http://localhost:3000
```

### 局域网访问
1. 查看本机 IP 地址：
   ```bash
   # Linux
   ip addr show
   
   # Windows
   ipconfig
   
   # Mac
   ifconfig
   ```

2. 其他设备访问：
   ```
   http://<你的 IP 地址>:3000
   ```
   例如：http://192.168.1.100:3000

### 防火墙配置

如果无法访问，可能需要开放 3000 端口：

```bash
# Ubuntu/Debian
sudo ufw allow 3000/tcp

# CentOS/RHEL
sudo firewall-cmd --permanent --add-port=3000/tcp
sudo firewall-cmd --reload
```

## 部署

### 方案一：Vercel 免费托管

1. 将代码推送到 GitHub
2. 在 Vercel 导入项目
3. 配置环境变量（如需）
4. 一键部署

### 方案二：自建服务器（推荐）

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```

生产服务器同样监听 0.0.0.0:3000，支持外网访问。

### 方案三：Docker 部署

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 数据库管理

```bash
# 打开 Prisma Studio (可视化数据库管理)
npm run db:studio
```

访问 http://localhost:5555 查看和管理数据。

## API 接口

### 认证相关
| 接口 | 方法 | 说明 |
|------|------|------|
| /api/auth/register | POST | 用户注册 |
| /api/auth/login | POST | 用户登录 |
| /api/auth/logout | POST | 用户登出 |
| /api/auth/me | GET | 获取当前用户 |

### 客户管理
| 接口 | 方法 | 权限 | 说明 |
|------|------|------|------|
| /api/customs | GET | 已登录 | 获取客户列表 |
| /api/customs | POST | 已登录 | 创建客户记录 |
| /api/customs | DELETE | 管理员 | 删除客户记录 |

### 用户管理
| 接口 | 方法 | 权限 | 说明 |
|------|------|------|------|
| /api/users | GET | 管理员 | 获取用户列表 |
| /api/users | POST | 管理员 | 创建用户 |
| /api/users | DELETE | 管理员 | 删除用户 |

## 项目结构

```
customer-app/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   ├── register/route.ts
│   │   │   ├── logout/route.ts
│   │   │   └── me/route.ts
│   │   ├── customs/route.ts
│   │   └── users/route.ts
│   ├── components/
│   │   ├── CustomerForm.tsx
│   │   ├── CustomerList.tsx
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── UserManagement.tsx
│   ├── lib/
│   │   ├── prisma.ts
│   │   └── auth.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── prisma/
│   └── schema.prisma
├── prisma.config.ts
└── README.md
```

## 安全说明

- 密码使用 bcrypt 加密存储
- Session 24 小时自动过期
- 删除操作需要管理员权限
- 所有 API 都有权限验证

**生产环境建议**：
1. 使用 HTTPS
2. 设置强密码策略
3. 定期备份数据库
4. 限制访问 IP（如需要）
