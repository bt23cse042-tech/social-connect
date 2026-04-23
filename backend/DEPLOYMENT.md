# Social Connect Backend

Full-stack social media application backend built with Node.js, Express, and MongoDB.

## Deployment Instructions

### Deploy on Render

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo>
   git push -u origin main
   ```

2. **Create Render Account**
   - Go to https://render.com
   - Sign up with GitHub

3. **Create New Web Service**
   - Click "New +"
   - Select "Web Service"
   - Connect your GitHub repo
   - Choose backend folder

4. **Configure Environment**
   - Name: `social-connect-backend`
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
   - Add environment variables:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `JWT_SECRET`: Your secret key
     - `FRONTEND_URL`: Your Vercel frontend URL

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment (2-3 minutes)
   - Your backend URL will be: `https://social-connect-backend.onrender.com`

### MongoDB Atlas Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Create database user
4. Get connection string
5. Update `.env` with connection string

## API is Ready!

Once deployed, test with:
```bash
curl https://your-backend-url/api
```

Should return: `{"message":"🚀 Social Connect Backend Running"}`
