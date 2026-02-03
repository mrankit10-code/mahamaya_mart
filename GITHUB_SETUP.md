# How to Push Mahamaya Mart to GitHub

## Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com)
2. Click the `+` icon in the top-right corner
3. Select **New repository**
4. Name it: `mahamaya-mart` (or your preferred name)
5. Add description: "E-commerce application with Node.js/Express backend and React frontend"
6. Choose **Public** or **Private**
7. **Do NOT** initialize with README (we already have files)
8. Click **Create repository**

## Step 2: Add Remote and Push

Copy and paste these commands in PowerShell/Terminal:

```powershell
cd "d:\My Desktop\Project\Mahamaya Mart"

# Replace USERNAME and REPO_NAME with your GitHub username and repository name
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

**Example:**
```powershell
git remote add origin https://github.com/mrankit345/mahamaya-mart.git
git branch -M main
git push -u origin main
```

## Step 3: Verify

1. Go to your GitHub repository URL: `https://github.com/USERNAME/REPO_NAME`
2. You should see all your files uploaded

## If Using SSH (Advanced)

```powershell
git remote add origin git@github.com:USERNAME/REPO_NAME.git
git branch -M main
git push -u origin main
```

## Common Issues

**Error: "fatal: remote origin already exists"**
```powershell
git remote remove origin
git remote add origin https://github.com/USERNAME/REPO_NAME.git
```

**Error: "Authentication failed"**
- Use a Personal Access Token instead of password:
  1. Go to GitHub → Settings → Developer settings → Personal access tokens
  2. Generate a new token with `repo` scope
  3. Use this token as password when pushing

## Future Commits

After the initial push, you can commit changes with:

```powershell
git add .
git commit -m "Your commit message"
git push
```

---

**Project Details:**
- ✅ 81 files committed
- ✅ Backend: Node.js/Express API
- ✅ Frontend: React with Tailwind CSS
- ✅ Database: MySQL (10 tables)
- ✅ Features: Auth, Products, Cart, Orders
