# Submission checklist

1. Review the personalized portfolio for Gayathri V. Optionally add your institution and public contact links. Publish only details you want publicly visible.
2. Run `npm ci` and `npm run build`.
3. Review the blog, component playground and `/portfolio/` at desktop and mobile widths.
4. Read the assignment report and understand the code before submitting. Follow your internship's policy on assistance and attribution.
5. Submit the GitHub repository URL for the project. Include `docs/assignment-report.pdf` for the written assignment if a file is requested.
6. If the portal requests separate assignment links, use the portfolio folder and React components folder URLs in GitHub, plus the repository URL for the mini project.

## Upload manually if GitHub publishing is unavailable

Create a new repository in your GitHub account, then run these commands inside this folder. Replace YOUR_USERNAME with your username.

```bash
git init
git add .
git commit -m "Complete Week 1 frontend assignments and blog project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mern-week-1.git
git push -u origin main
```

Do not upload node_modules. The included .gitignore excludes dependencies and build output.
