# Manan Patel — Portfolio

My personal portfolio, built with HTML, CSS and JavaScript.

The site includes my education, work experience, technical skills, resume and projects. FlowSync is my latest project: an event-driven integration monitoring platform built with Python, FastAPI, SQLite and JavaScript.

- Portfolio: https://mananpatel161203.github.io/manan-portfolio/
- FlowSync: https://github.com/MananPatel161203/flowsync

## Run locally

Open `index.html` in a browser. No build step or server is required.

## Update GitHub Pages

Copy the **contents** of this folder into the existing portfolio repository, replacing matching files. Keep the existing `fonts/` folder (not included in this ZIP), `.git` folder and repository settings. Make sure `.nojekyll` is present.

Confirm the repository with `git remote -v`, then run:

```bash
git status
git add .
git commit -m "Add FlowSync project and update resume"
git push origin main
```

Use the actual branch if it is not main. Check GitHub Actions for the Pages deployment.

## Edit content

Edit `content.js` and update the matching HTML fallback content. To replace the resume, keep the filename `Manan-Patel-Resume.pdf` unchanged. Review the PDF before publishing since it contains personal contact information.
