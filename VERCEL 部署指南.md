# Vercel 部署完整指南

## ✅ 已完成准备

- [x] 数据库改为 PostgreSQL（Prisma schema 已更新）
- [x] Vercel 配置文件已创建（vercel.json）
- [x] Git 仓库已初始化
- [x] 项目已 commit

---

## 🚀 部署步骤

### 方案一：使用 Vercel 官网（最简单，推荐）

#### 第 1 步：上传代码到 GitHub

```bash
cd /home/admin/openclaw/workspace/customer-app

# 1. 在 GitHub 创建新仓库
# 访问 https://github.com/new
# 仓库名：customer-app
# 设为私有或公开都可以

# 2. 推送代码
git remote add origin https://github.com/你的用户名/customer-app.git
git branch -M main
git push -u origin main
```

#### 第 2 步：在 Vercel 部署

1. **访问 Vercel**
   - 打开 https://vercel.com
   - 用 GitHub 账号登录

2. **导入项目**
   - 点击 "Add New Project"
   - 选择 "Import Git Repository"
   - 找到你的 `customer-app` 仓库
   - 点击 "Import"

3. **配置数据库** ⚠️ **重要**
   - 在部署页面，点击 "Storage" 标签
   - 点击 "Add Database"
   - 选择 "Vercel Postgres"
   - 点击 "Create"
   - 等待数据库创建完成

4. **开始部署**
   - 点击 "Deploy"
   - 等待约 2-5 分钟

5. **获取公网域名**
   - 部署完成后会显示：
     ```
     ✅ Production: https://customer-app-xxx.vercel.app
     ```
   - 这就是你的永久公网地址！

---

### 方案二：使用 Vercel CLI

```bash
cd /home/admin/openclaw/workspace/customer-app

# 1. 登录 Vercel
npx vercel login

# 2. 部署
npx vercel

# 按提示操作：
# - Set up and deploy? Y
# - Link to existing project? N
# - Project name? customer-app
# - Directory? ./
# - Override settings? N

# 3. 添加数据库
# 访问 https://vercel.com/dashboard
# 找到你的项目 → Storage → Add Database → Vercel Postgres

# 4. 重新部署（应用数据库配置）
npx vercel --prod
```

---

## 🔧 数据库配置

### 在 Vercel 控制台配置

1. 访问 https://vercel.com
2. 进入你的项目
3. 点击 "Storage" 标签
4. 点击 "Vercel Postgres"
5. 点击 "Connect"
6. Vercel 会自动设置 `DATABASE_URL` 环境变量

### 本地测试数据库

```bash
# 安装 Vercel CLI
npm i -g vercel

# 拉取环境变量
vercel link
vercel env pull

# 现在你有 .env.local 文件，包含 DATABASE_URL

# 推送数据库 schema
npx prisma db push
```

---

## 📊 部署后配置

### 1. 设置环境变量（如果自动配置失败）

在 Vercel 控制台：
1. 进入项目 → Settings → Environment Variables
2. 添加 `DATABASE_URL`
3. 值为 Vercel Postgres 的连接字符串

### 2. 重新部署

修改代码或配置后：
```bash
git push
# Vercel 会自动重新部署
```

或者手动触发：
```bash
npx vercel --prod
```

---

## 🎯 部署成功后的效果

### 你将获得

- ✅ 永久公网域名：`https://customer-app-xxx.vercel.app`
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 自动部署（每次 git push）
- ✅ 免费额度（个人使用足够）

### 访问方式

1. **你自己**：直接访问上面的域名
2. **其他人**：分享域名给他们即可
3. **手机/平板**：任何设备都能访问

---

## ⚠️ 常见问题

### Q1: 部署失败，提示数据库错误

**解决**：
1. 确保在 Vercel 创建了 Postgres 数据库
2. 检查 `DATABASE_URL` 环境变量是否存在
3. 查看部署日志：Vercel Dashboard → 项目 → Deployments → 点击最新部署

### Q2: 本地运行正常，部署后报错

**原因**：本地用 SQLite，Vercel 需要 PostgreSQL

**解决**：
```bash
# 拉取 Vercel 环境变量
vercel env pull

# 推送 PostgreSQL schema
npx prisma db push

# 重新部署
npx vercel --prod
```

### Q3: 如何自定义域名？

1. 在 Vercel 项目设置 → Domains
2. 添加你的域名
3. 按提示配置 DNS

---

## 📈 下一步

### 部署完成后

1. **测试访问**
   - 用手机 4G 访问你的 Vercel 域名
   - 确认外网可以访问

2. **注册管理员账号**
   - 第一个注册的账号自动成为管理员
   - 可以管理其他用户

3. **分享域名**
   - 把 `https://customer-app-xxx.vercel.app` 发给团队成员
   - 他们可以注册账号开始使用

### 长期维护

- **代码更新**：`git push` 后 Vercel 自动部署
- **数据库管理**：Vercel Dashboard → Storage
- **查看日志**：Vercel Dashboard → Deployments

---

## 💡 我的建议

**立即执行**：
1. 在 GitHub 创建仓库
2. 推送代码
3. 在 Vercel 导入项目
4. 创建 Vercel Postgres 数据库
5. 获得公网域名

整个过程约 10-15 分钟。

**需要我帮你做什么？**
- 如果需要，我可以帮你生成 GitHub 推送命令
- 或者指导你每一步操作

---

## 📞 部署后的域名格式

你的域名会是：
```
https://customer-app-你的随机 ID.vercel.app
```

例如：
```
https://customer-app-abc123xyz.vercel.app
```

这个域名：
- ✅ 永久有效
- ✅ 全球可访问
- ✅ 自动 HTTPS
- ✅ 免费（个人项目）
