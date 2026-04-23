# GitHub & Deployment Quick Guide

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Create repository:
   - Name: `social-connect` (or your preferred name)
   - Description: Full-stack social media app
   - Set to Public
   - Click "Create repository"

3. You'll get commands to push existing repo

## Step 2: Push Code to GitHub

Copy and run these commands in PowerShell:

```powershell
cd c:\Users\arnav\Desktop\web

git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

git init
git add .
git commit -m "Initial commit: Full-stack social media app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/social-connect.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username!

## Step 3: Deploy Backend on Render

1. Go to https://render.com
2. Sign up with GitHub
3. Click "New +" → "Web Service"
4. Select your `social-connect` repository
5. Configure:
   - Service Name: `social-connect-backend`
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: `Node`

6. Add Environment Variables:
   ```
   MONGODB_URI = mongodb+srv://arnavytb_db_user:9eUzgzx3WJMSHGHE@cluster0.fnclcr7.mongodb.net/socialconnect?retryWrites=true&w=majority&appName=Cluster0
   JWT_SECRET = your-secret-key-12345
   NODE_ENV = production
   ```

7. Click "Create Web Service"
8. Wait 2-3 minutes for deployment
9. Copy your backend URL (e.g., `https://social-connect-backend.onrender.com`)

## Step 4: Deploy Frontend on Vercel

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Add New" → "Project"
4. Import your repository
5. Configure:
   - Framework: React
   - Root Directory: `frontend`
   - Build Command: `npm run build`

6. Add Environment Variable:
   ```
   REACT_APP_API_URL = https://social-connect-backend.onrender.com/api
   ```
   (Replace with your actual Render backend URL)

7. Click "Deploy"
8. Wait 2-3 minutes
9. Your site is live! Copy the URL

## Step 5: Update Render with Frontend URL

1. Go back to Render dashboard
2. Select your backend service
3. Go to Environment
4. Add new variable:
   ```
   FRONTEND_URL = https://your-vercel-url.vercel.app
   ```

5. Click Save → Render will redeploy

## Your Links

Once deployed, you'll have:
- **GitHub Repo**: https://github.com/YOUR_USERNAME/social-connect
- **Live Frontend**: https://your-app.vercel.app
- **Backend API**: https://your-backend.onrender.com

## Submission Ready!

Submit here:
https://docs.google.com/forms/d/e/1FAIpQLSdIhfB_SfFG-4arOkDlzcUDT4Vy2yhblG2JnE_MznfZLholww/viewform

Provide:
1. GitHub repository link
2. Deployed website URL
