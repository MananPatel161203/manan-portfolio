# Manan Patel | Final V3 multipage portfolio

Seven independently addressable HTML pages, shared styles and JavaScript. No build step, npm, or server required for GitHub Pages.

| File | Purpose |
| --- | --- |
| index.html | Home and portfolio overview |
| about.html | Profile and résumé |
| experience.html | Work and internships |
| projects.html | Project cards |
| skills.html | Technical toolkit and recruiter FAQs |
| education.html | Degrees and certifications |
| contact.html | Email, LinkedIn, GitHub and résumé |
| content.js | Central content and links |
| script.js | Shared rendering and interactions |
| style.css | Shared responsive design |
| .nojekyll | Publish as plain static files |

## Before uploading

- Keep the `fonts/` folder already in your repository. If it is missing, copy it from your original portfolio ZIP into this folder. The custom font files are not included in this update archive. Your original ZIP contains the complete fonts folder; retain or copy it into the repository root for the approved appearance. System fonts serve as fallbacks.
- Review the photo, résumé and public contact details. The hidden phone number has been removed from `content.js`; the original résumé PDF is unchanged. Check it for any details you do not want public.
- Open `index.html` in your browser to preview. All internal links use relative paths.

## Update your existing GitHub repository

1. Clone your existing repository (if you have not cloned it already):
   ```bash
   git clone https://github.com/MananPatel161203/MananPatel161203.github.io.git
   cd MananPatel161203.github.io
   ```
2. Copy the **contents** of the extracted update ZIP into the cloned repository root. Replace matching files, keep the original `fonts/` folder and any other repository settings. Do not copy a parent folder or the ZIP itself.
3. From the cloned repository folder, run:
   ```bash
   git status
   git add .
   git diff --cached --stat
   git commit -m "Publish final V3 portfolio"
   git push origin main
   ```
   Use your repository's actual branch if not `main`. Review the staged files before committing. If you are using an existing local clone, pull first with `git pull --ff-only` when your working tree is clean.
4. On GitHub, open Settings > Pages. If needed, set Source to Deploy from a branch, branch `main`, folder `/(root)`, and Save. If already configured to publish this branch and folder, leave it alone.
5. Check Actions for the deployment result and open https://mananpatel161203.github.io/ once it succeeds.

Alternatively, use Add file > Upload files in the GitHub website, drag the contents of the extracted archive into the repository root and commit. Keep existing fonts. Ensure `.nojekyll` remains present.

## Edit later

Edit `content.js` for text, project links, experience and skills. All pages render from it when JavaScript is enabled. The HTML files also contain initial content for search engines and basic access without JavaScript; if you make major content changes, update the matching HTML snapshots as well. Each page's title and description live in its own HTML head. Update `Manan-Patel-Resume.pdf` with the same filename to replace the résumé. Keep file names and relative links consistent.

## Checks performed

All seven pages were tested in Chromium at desktop (1440 px) and mobile (390 px) widths using embedded copies of the actual site assets, including the original fonts. JavaScript syntax, active navigation, local link targets, horizontal overflow, mobile menu, photo hover and scroll transitions, scroll text reveal, project grid/rail toggle and expandable panels passed. The HTML fallback snapshots match V3. Actual URL navigation, hosted security policy behavior, external links and live GitHub Pages deployment were not independently verified. The résumé is the original file from your uploaded ZIP.
