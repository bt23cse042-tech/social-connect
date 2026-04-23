# 🚀 Quick Commands Reference

## Starting the Application Locally

### Terminal 1 - Backend
```powershell
cd c:\Users\arnav\Desktop\web\backend
$env:Path = "C:\nodejs\node-v20.11.0-win-x64;$env:Path"
npm run dev
```
**Should see**: `✅ MongoDB connected` and `🚀 Server running on port 5000`

### Terminal 2 - Frontend
```powershell
cd c:\Users\arnav\Desktop\web\frontend
$env:Path = "C:\nodejs\node-v20.11.0-win-x64;$env:Path"
npm start
```
**Should see**: React app opens on `http://localhost:3000`

---

## Stopping Servers
Press `Ctrl+C` in each terminal

---

## Pushing to GitHub

```bash
cd c:\Users\arnav\Desktop\web
git init
git add .
git commit -m "Full-stack Social Connect app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/social-connect.git
git push -u origin main
```

---

## Environment Variables (.env files)

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/socialconnect
JWT_SECRET=your_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Deployment Services

- **Backend**: https://render.com
- **Frontend**: https://vercel.com
- **Database**: https://www.mongodb.com/cloud/atlas
- **GitHub**: https://github.com

---

## Testing API Endpoints

```powershell
# Backend is running on http://localhost:5000

# Test if backend is alive
curl http://localhost:5000

# Signup
curl -X POST http://localhost:5000/api/auth/signup `
  -H "Content-Type: application/json" `
  -d '{"username":"testuser","email":"test@test.com","password":"Test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{"email":"test@test.com","password":"Test123"}'

# Get all users
curl http://localhost:5000/api/users
```

---

## Useful Commands

```bash
# Check if Node.js is installed
node --version
npm --version

# Check if ports are in use
netstat -ano | findstr :5000   # Backend
netstat -ano | findstr :3000   # Frontend

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -r node_modules
npm install
```

---

## File Structure Summary

```
web/
├── backend/              # Express API server
│   ├── models/           # Database schemas
│   ├── routes/           # API routes
│   ├── controllers/       # Route handlers
│   ├── middleware/        # Auth middleware
│   ├── server.js         # Main file
│   ├── .env              # Config
│   └── package.json
│
├── frontend/             # React app
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── services/     # API client
│   │   ├── styles/       # CSS
│   │   └── App.js        # Main component
│   ├── public/
│   ├── .env.local        # Config
│   └── package.json
│
├── README.md             # Project docs
├── SETUP_GUIDE.md        # Setup instructions
└── DEPLOYMENT_AND_SUBMISSION.md  # This deployment guide
```

---

## Deployment Checklist

- [ ] MongoDB Atlas account created
- [ ] Backend code on GitHub
- [ ] Frontend code on GitHub
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Vercel
- [ ] Signup/Login working
- [ ] Posts working
- [ ] Follow system working
- [ ] Like/Comment working
- [ ] Submitted Google Form
- [ ] All links verified working

---

## Contact & Support

- **Project**: Social Connect - Full Stack Social Media App
- **Status**: ✅ Production Ready
- **Last Build**: April 23, 2026
- **Tech Stack**: MERN (MongoDB, Express, React, Node.js)

Good luck with your submission! 🚀
