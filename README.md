# Danish Riaz — Portfolio

Personal portfolio website for **Danish Riaz** (Full-Stack, Mobile, AI & DevOps Engineer).

## Folder Structure

```text
danish-portfolio/
├── index.html          # Main single-page portfolio
├── style.css           # Dark & gold HUD design system and animations
├── script.js           # Scroll reveal, stats counter, 3D project modal, contact form
├── 404.html            # Fallback redirect page
├── .nojekyll           # Bypass Jekyll processing on GitHub Pages
└── assets/
    ├── fonts/          # Self-hosted .woff2 display and UI fonts
    ├── images/         # Hero and footer portraits
    └── projects/       # Featured project card visuals
```

## Deploy Online (Zero Build Step)

This is a pure static frontend (`HTML + CSS + JS`) with no bundler or build step required.

### Option 1: GitHub Pages
1. Open **Settings → Pages** in `https://github.com/danish554554/portfolio`.
2. Under **Source**, choose **Deploy from a branch**.
3. Select **Branch: `main`** and **Folder: `/ (root)`**, then click **Save**.
4. Live URL: `https://danish554554.github.io/portfolio/`

### Option 2: Vercel / Netlify / Cloudflare Pages
- **Framework Preset**: `Other` (Static)
- **Build Command**: *(leave empty)*
- **Output Directory**: `.` (root)
- Or drag and drop the `danish-portfolio` folder directly into Netlify Drop.

## Optional Configuration
- **Contact Form**: Replace `YOUR_WEB3FORMS_ACCESS_KEY` in `index.html` with your free [Web3Forms](https://web3forms.com/) access key.
- **Live Project Links**: Add `data-url="https://..."` to any `.ring-card` in `index.html` to enable the **Visit live site** button in its modal.
