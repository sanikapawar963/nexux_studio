# 🚀 Complete Deployment Guide: Vercel + Render

This guide will walk you through the exact steps to deploy your split-stack application.
- **Frontend** (HTML/CSS/JS) will be hosted on **Vercel**.
- **Backend** (Node.js/Express API) will be hosted on **Render**.

---

## 🗄️ Step 1: Push Your Code to GitHub
Both Vercel and Render deploy automatically from GitHub.

1. Create a new repository on [GitHub](https://github.com/new).
2. Open your terminal in VS Code (in the `webapp_nodejs` folder).
3. Run the following commands:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

---

## ⚙️ Step 2: Deploy Backend to Render

1. Go to [Render Dashboard](https://dashboard.render.com/) and create a free account.
2. Click **New +** at the top and select **Web Service**.
3. Connect your GitHub account and select your repository.
4. Fill in the deployment details:
   - **Name**: `nexa-studio-backend` (or whatever you prefer)
   - **Branch**: `main`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Instance Type**: `Free`
5. Click **Create Web Service** at the bottom.
6. Wait for the deployment to finish (it might take 2-3 minutes).
7. **Important:** Once deployed, look at the top left of the Render dashboard and **copy your Render URL** (it looks like `https://nexa-studio-backend.onrender.com`).

---

## 🔗 Step 3: Link Frontend to Backend

Now you need to tell your frontend code where the backend lives on the internet.

1. Go back to your code in VS Code.
2. Open `public/script.js`.
3. At the top of the file (around line 7), you will see the `API_BASE` variable. 
4. Replace the placeholder URL with the Render URL you just copied:
   ```javascript
   const API_BASE = window.location.hostname === 'localhost'
     ? 'http://localhost:3000'
     : 'https://nexa-studio-backend.onrender.com'; // <--- PASTE RENDER URL HERE
   ```
5. Save the file, commit, and push this change to GitHub:
   ```bash
   git add public/script.js
   git commit -m "Update API URL for production"
   git push
   ```
*(Note: Render will automatically see this push and re-deploy, which is completely fine).*

---

## 🌐 Step 4: Deploy Frontend to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard) and create a free account.
2. Click **Add New...** and select **Project**.
3. Import your GitHub repository.
4. In the **Configure Project** section, you MUST change the Root Directory:
   - Look for **Root Directory**.
   - Click **Edit**.
   - Select the **`public`** folder.
   - Click **Save**.
5. Leave everything else as default and click **Deploy**.
6. Wait 1-2 minutes. Vercel will give you a live URL (e.g., `https://nexa-studio.vercel.app`).

---

## 🔒 Step 5: Secure Your API (Final Step)

Right now, anyone can send requests to your Render backend. Let's lock it down so only your Vercel frontend can use it.

1. Copy your new **Vercel URL** (e.g., `https://nexa-studio.vercel.app`). Do not include a slash `/` at the end.
2. Go back to your **Render Dashboard** and open your Web Service.
3. On the left sidebar, click **Environment**.
4. Click **Add Environment Variable**:
   - **Key**: `FRONTEND_URL`
   - **Value**: Your Vercel URL (`https://nexa-studio.vercel.app`)
5. Click **Save Changes**. Render will automatically restart your backend with this new security setting.

---

### 🎉 You're Done!
Your professional website is now live! 
- Your users visit the **Vercel URL**.
- When they submit the contact form, Vercel securely talks to your **Render URL** to process the data.
