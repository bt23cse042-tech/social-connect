# Social Connect - Full Stack Application

A modern, fully functional social media platform built with the MERN stack.

## 🚀 Features

- ✅ User authentication (signup/login with JWT)
- ✅ User profiles with follow/unfollow
- ✅ Create, read, delete posts
- ✅ Like posts and add comments
- ✅ Real-time user feed
- ✅ Beautiful, responsive UI
- ✅ Database integration with MongoDB

## 📱 Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Axios
- Modern CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Bcrypt

## 🏃 Quick Start

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account
- Git

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file with your MongoDB URI:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
FRONTEND_URL=http://localhost:3000
```

4. Start the server:
```bash
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the app:
```bash
npm start
```

App will open on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/:userId/follow` - Follow user
- `POST /api/users/:userId/unfollow` - Unfollow user

### Posts
- `POST /api/posts` - Create post
- `GET /api/posts` - Get feed
- `POST /api/posts/:postId/like` - Like post
- `POST /api/posts/:postId/unlike` - Unlike post
- `POST /api/posts/:postId/comment` - Add comment
- `DELETE /api/posts/:postId` - Delete post

## 🌍 Deployment

### Deploy Backend (Render)
1. Push code to GitHub
2. Go to https://render.com
3. Create new Web Service
4. Connect GitHub repo
5. Set environment variables
6. Deploy

### Deploy Frontend (Vercel)
1. Push code to GitHub
2. Go to https://vercel.com
3. Import project
4. Add `.env.production` with backend URL
5. Deploy

## 📝 License

MIT License

## 👨‍💻 Author

Created as a full-stack portfolio project
