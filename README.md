<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1c-Xj9qsL_PIjC6cw8qa7_pjOBhpGyz0L

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Publish (GitHub Pages)

To publish this site for free using GitHub Pages (automatic build + deploy via GitHub Actions):

1. Create a new GitHub repository (set to Public).

2. On your machine, push the local repo (replace `<your-repo-url>`):

```
git init
git add .
git commit -m "chore: initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

3. The included GitHub Actions workflow will build the site and publish the `dist/` output to the `gh-pages` branch automatically whenever you push to `main`.

If you prefer the GitHub CLI, you can replace steps 1–2 with:

```
gh repo create <owner>/<repo> --public --source=. --remote=origin --push
```

After the first successful workflow run, enable GitHub Pages in the repository settings (if not already enabled) and set the source to the `gh-pages` branch.
