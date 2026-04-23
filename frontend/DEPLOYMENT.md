# Frontend Deployment Guide

## Deploy on Vercel

### Prerequisites
- GitHub account with code pushed
- Backend deployed and running

### Steps

1. **Push Code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo>
   git push -u origin main
   ```

2. **Create Vercel Account**
   - Go to https://vercel.com
   - Sign up with GitHub

3. **Import Project**
   - Click "Add New..."
   - Select "Project"
   - Import your GitHub repo
   - Select frontend folder as root

4. **Configure Build**
   - Framework: React
   - Build Command: `npm run build`
   - Output Directory: `build`

5. **Add Environment Variables**
   - `REACT_APP_API_URL`: Your Render backend URL
     (e.g., `https://social-connect-backend.onrender.com/api`)

6. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your site URL will be provided

## Environment Variables

Create `.env.production`:
```
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```

## Testing Deployment

After deployment:
1. Visit your Vercel URL
2. Create account (signup)
3. Login
4. Create a post
5. Follow other users
6. Like and comment on posts

Everything should work! 🎉
