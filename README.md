# Səsli.Kitab — UI/UX Prototip

A static HTML/CSS/JS prototype, split into separate files so it can be deployed
to Vercel as a normal project.

## Project structure

```
.
├── index.html      # markup only
├── styles.css       # all styles (previously inline <style>)
├── script.js        # all app logic (previously inline <script>)
├── vercel.json       # static deployment config
└── package.json      # optional, only used for local preview scripts
```

No build step is required — it's plain HTML/CSS/JS.

## Deploy to Vercel

### Option A — Vercel CLI
```bash
npm i -g vercel      # if you don't have it already
cd sesli-kitab
vercel                # follow the prompts (first deploy / preview)
vercel --prod         # promote to production
```

### Option B — Git + Vercel dashboard
1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Other** (or "Static"). No build command, no output
   directory override needed — Vercel will serve `index.html` from the root.
4. Click **Deploy**.

### Option C — Drag & drop
Go to https://vercel.com/new, and drag the whole project folder onto the
page (Vercel supports deploying a folder directly for static sites).

## Local preview
```bash
npm install -g serve   # once
npm run dev            # serves the folder at http://localhost:3000
```
or simply open `index.html` directly in a browser (all assets are relative,
so it works without a server too).

## Notes
- Everything is client-side simulation (fake upload progress, fake AI
  narration, etc.) — there's no backend/API here.
- Google Fonts are loaded from `fonts.googleapis.com`, so an internet
  connection is required for the intended typography.
