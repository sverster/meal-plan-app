# Antifungal Meal Plan App

A 7-day antifungal reset meal plan with recipes, snacks, drinks, fibre guide, and interactive shopping list. Built with React + Vite.

---

## Project Structure

```
meal-plan-app/
├── index.html          ← App entry point (do not edit)
├── vite.config.js      ← Build config (do not edit)
├── package.json        ← Dependencies (do not edit)
├── .gitignore
├── src/
│   ├── main.jsx        ← React mount point (do not edit)
│   └── App.jsx         ← ⭐ THIS IS YOUR MEAL PLAN — edit this file
└── public/
    └── icon.png        ← Home screen icon (replace with your own)
```

**The only file you will ever update is `src/App.jsx`.**

---

## Deploying for the First Time

### Step 1 — Create a GitHub account
Go to github.com and sign up for a free account if you don't have one.

### Step 2 — Install GitHub Desktop
Download from desktop.github.com — this is the no-code way to manage GitHub.

### Step 3 — Create a new repository
1. Open GitHub Desktop
2. Click **File → New Repository**
3. Name it `meal-plan-app`
4. Set the local path to wherever you save this folder
5. Click **Create Repository**

### Step 4 — Add your files
1. Copy all the files from this folder into the repository folder GitHub Desktop created
2. In GitHub Desktop you'll see all the files listed as changes
3. Add a summary like "Initial meal plan app"
4. Click **Commit to main**
5. Click **Publish repository** (top right) — set to Public

### Step 5 — Deploy on Vercel
1. Go to vercel.com and sign up with your GitHub account
2. Click **Add New Project**
3. Select your `meal-plan-app` repository
4. Vercel will auto-detect it as a Vite project — no settings to change
5. Click **Deploy**
6. In ~30 seconds you get a live URL like `meal-plan-app.vercel.app`

**That URL is now live and shareable. Send it to your wife.**

---

## Updating the App (After Initial Deploy)

Every time Claude gives you an updated `App.jsx`:

1. Replace `src/App.jsx` with the new file
2. Open GitHub Desktop — it will show the changes automatically
3. Add a commit message like "Added week 2 meals"
4. Click **Commit to main**
5. Click **Push origin**

Vercel detects the push and redeploys automatically in ~30 seconds.
**Your live URL never changes. Everyone who has it sees the update immediately.**

---

## Setting Up MCP (Automated Updates via Claude)

Once you're comfortable with the manual flow above, you can automate it so Claude pushes updates directly to GitHub without you touching GitHub Desktop.

### Install the GitHub MCP Server
1. Go to claude.ai → Settings → Integrations (or MCP)
2. Add the GitHub MCP server
3. Authenticate with your GitHub account
4. Select your `meal-plan-app` repository

### How it works after setup
When you ask Claude to update the meal plan, instead of downloading a file, Claude commits the updated `App.jsx` directly to your GitHub repo. Vercel picks it up and deploys. Zero manual steps.

---

## Adding a Home Screen Icon on iOS

1. Create a 180x180px PNG image (your icon — can be a simple green leaf or whatever you like)
2. Name it `icon.png`
3. Place it in the `/public` folder
4. Commit and push — Vercel will include it in the next deploy

When you or your wife save the URL to the iOS home screen via Safari → Share → Add to Home Screen, it will use this icon.

---

## Local Development (Optional)

If you ever want to preview changes before pushing:

```bash
# Install Node.js from nodejs.org first (one time)
npm install
npm run dev
# Opens at http://localhost:5173
```

---

## Notes
- Built with React 18 + Vite
- Zero external dependencies beyond React itself
- Fully mobile-optimized for iOS Safari
- Free to host on Vercel indefinitely on the free tier
