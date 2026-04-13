# 部署到 Vercel - 外网访问指南

## 🚀 快速部署步骤

### 方案一：使用 Vercel CLI（推荐）

#### 1. 登录 Vercel

```bash
cd /home/admin/openclaw/workspace/customer-app
npx vercel login
```

会打开浏览器让你登录（可以用 GitHub/GitLab/Bitbucket 账号）。

#### 2. 部署项目

```bash
npx vercel
```

按提示操作：
- Set up and deploy? **Y**
- Which scope do you want to deploy to? （选择你的账号）
- Link to existing project? **N**
- What's your project's name? （输入项目名，如 customer-app）
- In which directory is your code located? **./**
- Want to override the settings? **N**

#### 3. 等待部署完成

部署完成后会显示：
```
🔍  Inspect: https://vercel.com/your-account/customer-app/xxx
✅  Production: https://customer-app-xxx.vercel.app
```

这个 **https://customer-app-xxx.vercel.app** 就是你的公网地址！

---

### 方案二：使用 Vercel 官网（可视化）

1. **上传代码到 GitHub**

```bash
cd /home/admin/openclaw/workspace/customer-app

# 初始化 git
git init
git add .
git commit -m "Initial commit"

# 创建 GitHub 仓库并推送
# 访问 https://github.com/new 创建新仓库
# 然后按提示推送
```

2. **在 Vercel 导入项目**

- 访问 https://vercel.com
- 点击 "Add New Project"
- 选择 "Import Git Repository"
- 选择你的 GitHub 仓库
- 点击 "Deploy"

3. **等待部署完成**

约 2-5 分钟后，你会获得一个公网域名，如：
```
https://your-project.vercel.app
```

---

## ⚠️ 重要：数据库配置

Vercel 是 Serverless 环境，默认的 SQLite 文件无法持久化。你需要使用云数据库：

### 选项 A：使用 Vercel Postgres（推荐，简单）

1. 部署后在 Vercel 控制台添加 Vercel Postgres
2. 获取数据库连接字符串
3. 修改 `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

4. 在 Vercel 设置环境变量 `DATABASE_URL`

### 选项 B：使用 SQLite + 持久化存储（需要额外配置）

Vercel 不支持 SQLite 持久化，建议使用其他方案：
- 本地运行 + ngrok/cpolar 内网穿透
- 使用其他支持 SQLite 的平台（如 Railway、Fly.io）

### 选项 C：使用 Supabase（免费 PostgreSQL）

1. 访问 https://supabase.com 创建免费数据库
2. 获取连接字符串
3. 修改 Prisma schema 使用 PostgreSQL
4. 在 Vercel 设置环境变量

---

## 🎯 最简单方案：本地运行 + 内网穿透

如果只是想临时让外网访问，**不需要部署**，用内网穿透即可：

### 使用 localtunnel（免费，无需注册）

```bash
# 安装
npm install -g localtunnel

# 启动（会生成公网地址）
lt --port 3000
```

会显示：
```
your url is: https://xxx-xxx-xxx.loca.lt
```

这个网址就可以外网访问了！

**缺点**：每次重启会换域名，首次访问需要输入任意用户名。

### 使用 cpolar（国内，需要注册）

1. 访问 https://www.cpolar.com 注册账号
2. 获取 authtoken
3. 安装并配置：

```bash
curl -L https://static.cpolar.com/downloads/cpolar_linux_amd64.tar.gz | tar xz
chmod +x cpolar
./cpolar authtoken YOUR_AUTHTOKEN
./cpolar http 3000
```

会生成一个公网地址，可以外网访问。

---

## 📊 方案对比

| 方案 | 优点 | 缺点 | 适合场景 |
|------|------|------|----------|
| **Vercel** | 永久免费、自动 HTTPS、CDN 加速 | 需要改用 PostgreSQL | 长期项目 |
| **localtunnel** | 无需注册、立即使用 | 每次换域名、有广告页 | 临时测试 |
| **cpolar** | 国内速度快、稳定 | 需要注册、免费版有限制 | 临时演示 |
| **ngrok** | 国际知名、稳定 | 需要注册 | 临时演示 |

---

## 🎯 我的建议

**如果你只是想快速让外网访问**：
→ 使用 **localtunnel**（`lt --port 3000`）

**如果你想长期部署这个项目**：
→ 使用 **Vercel + Supabase PostgreSQL**

---

## 📞 需要帮助？

告诉我你的需求：
1. 临时用一下（几小时/几天）→ 推荐 localtunnel
2. 长期使用（几周/几月）→ 推荐 Vercel
3. 不想改数据库 → 推荐本地 + cpolar

我可以帮你完成相应的配置！
