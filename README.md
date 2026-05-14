# 🏔 Bhutan Travels — GitHub Deployment Guide

## Step-by-Step: Deploy with GitHub Pages (Free Hosting)

---

### STEP 1 — Create a GitHub Account
If you don't have one: https://github.com/signup

---

### STEP 2 — Create a New Repository
1. Go to https://github.com/new
2. **Repository name:** `bhutan-travels`
3. Set to **Public**
4. Do NOT check "Add README"
5. Click **Create repository**

---

### STEP 3 — Upload Your Files

#### Option A: Via GitHub Website (No coding needed)
1. On your new repo page, click **"uploading an existing file"**
2. Drag and drop ALL files:
   - `index.html`
   - `style.css`
   - `script.js`
   - The entire `images/` folder
3. Scroll down → write commit message: `Add Bhutan Travels website`
4. Click **Commit changes**

#### Option B: Via Git (Command Line)
```bash
# Navigate to your project folder
cd bhutan-travels

# Initialize git
git init
git add .
git commit -m "Add Bhutan Travels website"

# Link to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/bhutan-travels.git
git branch -M main
git push -u origin main
```

---

### STEP 4 — Enable GitHub Pages
1. Go to your repo → **Settings** tab
2. Scroll to **Pages** (left sidebar)
3. Under **Source**, select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**

---

### STEP 5 — Your Site is Live! 🎉
After ~1-2 minutes, your site will be at:
```
https://YOUR_USERNAME.github.io/bhutan-travels/
```

---

## Replacing Placeholder Images with Real Photos

The `images/` folder contains gradient placeholders. To use real Bhutan photos:

1. Download free Bhutan images from:
   - https://unsplash.com/s/photos/bhutan
   - https://pixabay.com/photos/search/bhutan/

2. Rename downloaded files to match:
   - `hero.jpg` — Wide landscape (Tiger's Nest / panorama)
   - `monk.jpg` — Portrait (monk or monastery interior)
   - `tigernest.jpg` — Tiger's Nest Monastery
   - `punakha.jpg` — Punakha Dzong
   - `dochula.jpg` — Dochula Pass or chortens
   - `haa.jpg` — Haa Valley / green valley
   - `gallery1.jpg` through `gallery5.jpg` — Any Bhutan scenery

3. Replace files in `images/` folder and push to GitHub again.

---

## Customizing the Website

| What to Change | Where |
|---|---|
| Company name / logo text | `index.html` line 16 & 166 |
| Colors | `style.css` lines 4–16 (CSS variables) |
| Contact email | `index.html` footer section |
| Destinations | `index.html` `.dest-card` sections |
| Phone number | `index.html` footer |

---

## Project Structure
```
bhutan-travels/
├── index.html       ← Main webpage
├── style.css        ← All styling
├── script.js        ← Animations & interactivity
└── images/
    ├── hero.jpg
    ├── monk.jpg
    ├── tigernest.jpg
    ├── punakha.jpg
    ├── dochula.jpg
    ├── haa.jpg
    ├── gallery1.jpg
    ├── gallery2.jpg
    ├── gallery3.jpg
    ├── gallery4.jpg
    └── gallery5.jpg
```

---

*Made with ❤️ for the Land of the Thunder Dragon*
