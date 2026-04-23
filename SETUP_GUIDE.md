# 🚀 Social Connect - Full Stack Setup

## Complete Setup Guide

### Step 1: GitHub Repository Setup

```bash
# Initialize git in project root
cd c:\Users\arnav\Desktop\web
git init
git add .
git commit -m "Initial commit: Full stack social media app"
git branch -M main

# Add your GitHub repo
git remote add origin https://github.com/YOUR_USERNAME/social-connect.git
git push -u origin main
```

### Step 2: Backend Setup & Run Locally

```bash
cd backend

# Install dependencies
npm install

# Create .env file (already created, update MongoDB URI)
# MONGODB_URI=your_mongodb_connection_string
# Or use the provided Atlas connection

# Start backend server
npm run dev
```

**Backend running on:** http://localhost:5000

### Step 3: Frontend Setup & Run Locally

```bash
cd ../frontend

# Install dependencies
npm install

# Start frontend
npm start
```

**Frontend running on:** http://localhost:3000

### Step 4: Test Locally

1. Open http://localhost:3000
2. Click "Sign up"
3. Create account:
   - Username: testuser
   - Email: test@example.com
   - Password: Test123
4. Create a post
5. Logout and login again
6. Test all features

### Step 5: Deploy Backend (Render)

1. Push to GitHub (from Step 1)
2. Go to https://render.com
3. Create new Web Service
4. Connect GitHub repo → select backend folder
5. Set environment variables:
   - MONGODB_URI: MongoDB connection string
   - JWT_SECRET: your-secret-key
   - FRONTEND_URL: (will update after frontend deployment)
6. Deploy!
7. Copy your backend URL (e.g., https://social-connect-backend.onrender.com)

### Step 6: Deploy Frontend (Vercel)

1. Go to https://vercel.com
2. Import project from GitHub → select frontend folder
3. Set environment variables:
   - REACT_APP_API_URL: https://social-connect-backend.onrender.com/api
4. Deploy!
5. Copy your Vercel URL

### Step 7: Update Deployment Links

Go back to Render backend settings:
- Update FRONTEND_URL to your Vercel URL
- Redeploy

## 🎉 Done!

Your live application is now deployed! Share links:
- **Frontend:** Your Vercel URL
- **Backend:** Your Render URL
- **GitHub:** Your GitHub repo URL

## MongoDB Setup (If needed)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Create database user
5. Get connection string
6. Use in MONGODB_URI

## Features Included

✅ User Authentication (JWT)
✅ User Profiles & Follow System
✅ Posts with Likes & Comments
✅ Real-time Feed
✅ Beautiful UI
✅ Responsive Design
✅ Database Integration

## Troubleshooting

**"Cannot connect to MongoDB"**
- Check MONGODB_URI in .env
- Ensure IP is whitelisted in MongoDB Atlas

**"CORS errors"**
- Update FRONTEND_URL in backend .env
- Verify API URL in frontend .env

**"Port already in use"**
- Change PORT in backend .env
- Or kill process: `lsof -i :5000`

Need help? Check DEPLOYMENT.md files!
