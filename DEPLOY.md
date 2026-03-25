# 🚀 龙脉风水网站部署指南

## 方案一：Vercel（推荐 ⭐）

Vercel 是最流行的前端托管平台，支持自动部署、自定义域名、HTTPS。

### 步骤：

1. **注册账号**
   - 访问 https://vercel.com
   - 用 GitHub/GitLab/Bitbucket 账号登录

2. **导入项目**
   - 点击 "Add New Project"
   - 导入你的 GitHub 仓库（需要先将代码推送到 GitHub）
   - 或直接拖拽 `dist` 文件夹到 Vercel Dashboard

3. **配置构建设置**
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **环境变量（可选）**
   - 在 Project Settings → Environment Variables 中添加：
     - `VITE_GEMINI_API_KEY` = 你的 Gemini API Key

5. **部署**
   - 点击 Deploy，等待 1-2 分钟
   - 获得 `https://your-project.vercel.app` 链接

---

## 方案二：Netlify

Netlify 提供类似的免费托管服务，每月 100GB 带宽。

### 步骤：

1. **注册账号**
   - 访问 https://www.netlify.com
   - 用 GitHub 登录

2. **部署方式 A：拖拽部署（最简单）**
   - 打开 Netlify Dashboard
   - 将 `dist` 文件夹直接拖拽到页面
   - 立即获得临时链接

3. **部署方式 B：Git 集成**
   - 点击 "Add new site" → "Import an existing project"
   - 选择 GitHub 仓库
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`

4. **自定义域名**
   - Site settings → Domain management
   - 添加你的自定义域名

---

## 方案三：Cloudflare Pages

Cloudflare 提供全球 CDN 加速，国内访问速度较好。

### 步骤：

1. **注册账号**
   - 访问 https://pages.cloudflare.com
   - 登录 Cloudflare 账号

2. **创建项目**
   - 点击 "Create a project"
   - 连接 GitHub 仓库

3. **构建设置**
   - Build command: `npm run build`
   - Build output directory: `dist`

4. **环境变量**
   - Settings → Environment variables
   - 添加 `VITE_GEMINI_API_KEY`

---

## 方案四：GitHub Pages（完全免费）

适合纯静态网站，无需服务器。

### 步骤：

1. **创建 GitHub 仓库**
   - 访问 https://github.com/new
   - 仓库名：`dragonvein-fengshui`
   - 设为 Public

2. **推送代码**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/dragonvein-fengshui.git
   git push -u origin main
   ```

3. **启用 GitHub Pages**
   - 进入仓库 Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages / (root)

4. **使用 GitHub Actions 自动部署**
   创建 `.github/workflows/deploy.yml`：
   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [ main ]
   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: '18'
         - run: npm ci
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

---

## 方案五：Surge.sh（极简命令行部署）

适合快速临时分享。

### 步骤：

```bash
# 安装 Surge
npm install -g surge

# 进入构建目录
cd dist

# 部署
surge

# 按提示输入邮箱、密码、域名
# 获得 xxx.surge.sh 链接
```

---

## 🔑 API Key 安全说明

### 当前方案（环境变量）
- 开发时使用 `.env` 文件
- 生产时在托管平台设置环境变量
- **注意**：Vite 的环境变量会以明文打包到前端代码中

### 更安全的方案（推荐用于生产）
创建简单的后端代理：

**使用 Vercel Serverless Function：**
创建 `api/gemini.js`：
```javascript
export default async function handler(req, res) {
  const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': process.env.GEMINI_API_KEY
    },
    body: JSON.stringify(req.body)
  });
  const data = await response.json();
  res.status(200).json(data);
}
```

前端改为调用 `/api/gemini` 而非直接调用 Google API。

---

## 📋 部署检查清单

- [ ] 构建成功 (`npm run build`)
- [ ] `dist` 文件夹包含 `index.html` 和 `assets/`
- [ ] 所有页面路由正常（刷新不 404）
- [ ] AI 聊天功能正常（API Key 已设置）
- [ ] 自定义域名（可选）
- [ ] HTTPS 启用（自动）

---

## 🆘 常见问题

**Q: 部署后页面空白？**
A: 检查 `vite.config.ts` 中的 `base` 配置，如果是子目录需要设置为 `/子目录名/`

**Q: 刷新页面 404？**
A: 需要配置 SPA 回退规则，Vercel/Netlify 会自动处理，GitHub Pages 需要添加 404.html

**Q: AI 聊天不工作？**
A: 检查环境变量 `VITE_GEMINI_API_KEY` 是否已设置，且 API Key 有效

---

## 🎯 推荐选择

| 平台 | 适合场景 | 自定义域名 | 国内访问 |
|------|---------|-----------|---------|
| Vercel | 大多数项目 | ✅ 免费 | 一般 |
| Netlify | 大多数项目 | ✅ 免费 | 一般 |
| Cloudflare Pages | 需要全球加速 | ✅ 免费 | 较好 |
| GitHub Pages | 开源项目 | ✅ 免费 | 较慢 |
| Surge.sh | 快速临时分享 | ✅ 免费 | 一般 |

**新手推荐：Vercel** — 最简单，功能最全，文档丰富。
