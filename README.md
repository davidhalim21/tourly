# Tourly

A touring itinerary app for music groups. Share flights, hotels, soundchecks, performances, ground transport, and meals with your whole team.

---

## How to deploy to Vercel (step by step)

### Step 1 — Install Git (if you haven't)
Download from https://git-scm.com and install it.

### Step 2 — Create a GitHub account
Go to https://github.com and sign up for a free account.

### Step 3 — Create a new GitHub repository
1. Click the **+** button at the top right → "New repository"
2. Name it `tourly`
3. Keep it **Public**
4. Click **Create repository**

### Step 4 — Push your code to GitHub
Open Terminal (Mac) and run these commands one by one:

```bash
cd /path/to/tourly          # go to your tourly folder
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/tourly.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

### Step 5 — Deploy to Vercel
1. Go to https://vercel.com and sign up (use "Continue with GitHub")
2. Click **Add New → Project**
3. Find your `tourly` repository and click **Import**
4. Leave all settings as default — Vercel auto-detects Vite
5. Click **Deploy**

In about 60 seconds, you'll get a live URL like `https://tourly.vercel.app`.

### Step 6 — Share with your team
Send that URL to everyone on the tour. They can view the itinerary without any login.

---

## Admin access

- Click **Admin login** in the top-right corner
- Default password: `tourly2024`
- To change the password: open `src/context/AuthContext.jsx`, change the `ADMIN_PASSWORD` value, then redeploy (just push to GitHub — Vercel auto-deploys)

---

## Running locally (on your computer)

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

---

## Features

- View-only mode for your team (no login needed)
- Admin mode for managing all content (password protected)
- Multiple tours
- Days organized by date and city
- 6 event types: flights, hotels, soundchecks, performances, ground transport, meals
- Full detail fields for each event type
- "Share link" button on every tour page
- Data stored in browser localStorage (persists between sessions on admin device)
