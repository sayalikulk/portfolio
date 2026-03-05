# Deploy

## 1) GitHub Pages

1. Create a GitHub repo and push this folder.
2. In repo settings, open `Pages`.
3. Set source to `Deploy from a branch`.
4. Select `main` branch and `/ (root)`.
5. Save and wait for the site URL.

## 2) Netlify

1. Create a new site from Git.
2. Select this repository.
3. Build command: leave empty.
4. Publish directory: `.`
5. Deploy.

## 3) Vercel

1. Import this repository.
2. Framework preset: `Other`.
3. Build command: leave empty.
4. Output directory: `.`
5. Deploy.

## Local preview

```bash
cd /Users/Patron/Documents/portfolio
python3 -m http.server 8000
```
