# Deployment Guide — Real or AI

## Option A: Deploy via Vercel CLI (Recommended)

### 1. Open a terminal in the project folder
```
cd "c:\Users\pramila\OneDrive\Desktop\siis"
```

### 2. Log into Vercel
```bash
vercel login
```
Choose **Continue with GitHub** or **Continue with Email** in the browser that opens.

### 3. Deploy to production
```bash
vercel deploy --prod
```
Answer the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No (create new)
- **Project name?** → real-or-ai (or anything you like)
- **In which directory is your code?** → ./ (press Enter)
- **Override build/output settings?** → No

### 4. Add your API key on Vercel

After deployment, go to:
**https://vercel.com → Your Project → Settings → Environment Variables**

Add this variable:
| Name | Value | Environments |
|---|---|---|
| `TRUTHSCAN_API_KEY` | your key from truthscan.com/account | Production, Preview, Development |

Then **redeploy**:
```bash
vercel deploy --prod
```

Your live URL will be: `https://your-project-name.vercel.app`

---

## Option B: Deploy via GitHub (easiest ongoing workflow)

### 1. Push to GitHub
```bash
# In the project folder:
git remote add origin https://github.com/YOUR_USERNAME/real-or-ai.git
git push -u origin master
```

### 2. Import on Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repo
3. Add environment variable: `TRUTHSCAN_API_KEY` = your key
4. Click Deploy

Every future `git push` auto-deploys.

---

## Install as a Mobile App (PWA on Chrome)

After the site is live, open it on your phone or desktop Chrome:

### On Android / Chrome (phone):
1. Open `https://your-project.vercel.app` in Chrome
2. Tap the **three-dot menu** (⋮) in the top right
3. Tap **"Add to Home Screen"** or **"Install App"**
4. Tap **"Install"**
5. The app appears on your home screen like a native app

### On Desktop Chrome:
1. Open the URL in Chrome
2. Click the **install icon** (⊕) in the address bar on the right
3. Click **"Install"**

### On iOS Safari:
1. Open the URL in Safari
2. Tap the **Share button** (□↑)
3. Tap **"Add to Home Screen"**
4. Tap **"Add"**

The app opens in standalone mode (no browser chrome) and works offline for the UI.

---

## Get Your TruthScan API Key

1. Sign up at **https://truthscan.com**
2. Go to **https://truthscan.com/account**
3. Copy the API key shown at the top of the page
4. Add it as `TRUTHSCAN_API_KEY` in Vercel environment variables
