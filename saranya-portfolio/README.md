# Saranya S portfolio
React, Vite, Tailwind CSS, Framer Motion, Lucide. Requires Node 20.19+ or 22.12+.

## Run
    npm install
    npm run dev
    npm run build

## Edit
Add your GitHub, LinkedIn, repository and demo URLs in `src/data.js`.
The contact form opens the visitor's email app; it has no backend.

## GitHub
Create an empty repository, then:

    git init
    git add .
    git commit -m "Portfolio"
    git branch -M main
    git remote add origin YOUR_REPO_URL
    git push -u origin main

## Vercel
Import the repository. Settings come from `vercel.json` (Vite, `npm run build`, output `dist`).
