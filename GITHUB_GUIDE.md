# 📘 GitHub 上传完整指南

## 第一步：注册/登录 GitHub 账号

1. 访问 https://github.com
2. 点击右上角 "Sign up" 注册新账号（如果已有账号直接登录）
3. 按照提示完成邮箱验证

---

## 第二步：创建新仓库

1. 登录后，点击右上角 **+** 号 → **"New repository"**
   
   或直接访问：https://github.com/new

2. 填写仓库信息：
   - **Repository name**: `dragonvein-fengshui` （建议用这个名称）
   - **Description**: `龙脉风水企业官网 - React + TypeScript + Vite`
   - **Visibility**: 选择 **Public**（公开，免费）
   - **Initialize this repository with**: 
     - ✅ 勾选 "Add a README file"
     - ✅ 勾选 "Add .gitignore" → 选择 "Node"

3. 点击 **"Create repository"**

---

## 第三步：安装 Git（如未安装）

### Windows:
1. 访问 https://git-scm.com/download/win
2. 下载并安装（全部默认选项即可）
3. 打开命令提示符或 PowerShell，输入验证：
   ```bash
   git --version
   ```

### Mac:
```bash
# 打开终端，输入
xcode-select --install
# 或安装 Homebrew 后
brew install git
```

---

## 第四步：配置 Git

打开终端/PowerShell，配置你的身份信息：

```bash
git config --global user.name "你的GitHub用户名"
git config --global user.email "你的GitHub注册邮箱"
```

---

## 第五步：上传项目到 GitHub

### 方法 A：命令行方式（推荐）

1. **打开终端，进入项目目录**：
   ```bash
   cd c:/Users/Admin/WorkBuddy/20260325205646/dragonvein
   ```

2. **初始化 Git 仓库**：
   ```bash
   git init
   ```

3. **添加所有文件到暂存区**：
   ```bash
   git add .
   ```

4. **提交更改**：
   ```bash
   git commit -m "Initial commit: DragonVein Fengshui website"
   ```

5. **连接远程仓库**（将下面的 URL 替换为你创建的仓库地址）：
   ```bash
   git remote add origin https://github.com/你的用户名/dragonvein-fengshui.git
   ```

6. **推送到 GitHub**：
   ```bash
   git branch -M main
   git push -u origin main
   ```

7. **输入用户名和密码**：
   - 用户名：你的 GitHub 用户名
   - 密码：不是登录密码，而是 **Personal Access Token**
     - 访问 https://github.com/settings/tokens
     - 点击 "Generate new token (classic)"
     - 勾选 "repo" 权限
     - 生成后复制 token 作为密码使用

---

### 方法 B：GitHub Desktop（图形界面，更简单）

1. **下载安装 GitHub Desktop**：
   - 访问 https://desktop.github.com
   - 下载并安装

2. **登录 GitHub Desktop**：
   - 打开软件，点击 "Sign in to GitHub.com"
   - 完成授权登录

3. **添加本地仓库**：
   - 点击 "File" → "Add local repository"
   - 选择项目文件夹：`c:/Users/Admin/WorkBuddy/20260325205646/dragonvein`
   - 点击 "Add repository"

4. **提交并推送**：
   - 在左侧填写 Summary: `Initial commit`
   - 点击 "Commit to main"
   - 点击 "Publish repository"
   - 选择 GitHub.com，填写仓库名，点击 "Publish"

---

### 方法 C：VS Code 内置 Git（如果你用 VS Code）

1. **打开项目文件夹** 在 VS Code 中

2. **初始化仓库**：
   - 点击左侧源代码管理图标（或按 Ctrl+Shift+G）
   - 点击 "Initialize Repository"

3. **提交文件**：
   - 在消息框输入 "Initial commit"
   - 点击 ✓ Commit

4. **推送到 GitHub**：
   - 点击 "..." → "Remote" → "Add Remote"
   - 粘贴你的仓库 URL
   - 点击 "Publish Branch"

---

## 第六步：验证上传成功

1. 刷新你的 GitHub 仓库页面
2. 应该能看到所有项目文件：
   ```
   dragonvein-fengshui/
   ├── .github/
   ├── src/
   ├── public/
   ├── index.html
   ├── package.json
   ├── vite.config.ts
   └── ...
   ```

---

## 第七步：设置环境变量（用于部署）

1. 在 GitHub 仓库页面，点击 **Settings**
2. 左侧菜单选择 **Secrets and variables** → **Actions**
3. 点击 **New repository secret**
4. 添加：
   - Name: `VITE_GEMINI_API_KEY`
   - Value: 你的 Gemini API Key
5. 点击 **Add secret**

---

## 第八步：启用 GitHub Pages 自动部署

1. 进入仓库 **Settings** → **Pages**
2. **Source** 选择：
   - Deploy from a branch
   - Branch: `gh-pages` / (root)
3. 点击 **Save**

4. 等待几分钟，访问：
   ```
   https://你的用户名.github.io/dragonvein-fengshui
   ```

---

## 🔄 后续更新代码

当修改代码后，需要更新到 GitHub：

```bash
# 进入项目目录
cd c:/Users/Admin/WorkBuddy/20260325205646/dragonvein

# 查看修改状态
git status

# 添加修改的文件
git add .

# 提交
git commit -m "描述这次修改的内容"

# 推送到 GitHub
git push
```

---

## 🆘 常见问题

### Q: 提示 "fatal: not a git repository"
A: 先运行 `git init` 初始化仓库

### Q: 提示 "Permission denied"
A: 需要使用 Personal Access Token 代替密码，或配置 SSH 密钥

### Q: 提示 "failed to push some refs"
A: 先运行 `git pull origin main` 拉取远程更新，再 push

### Q: 文件太大上传失败
A: 检查 `.gitignore` 是否排除了 `node_modules` 和 `dist` 文件夹

---

## 📋 快速命令参考

```bash
# 完整流程（首次上传）
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/用户名/仓库名.git
git branch -M main
git push -u origin main

# 日常更新
git add .
git commit -m "更新描述"
git push

# 查看状态
git status

# 查看提交历史
git log --oneline
```

---

完成以上步骤后，你的项目就成功上传到 GitHub 了！🎉
