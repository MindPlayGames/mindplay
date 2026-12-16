# MindPlay V0.4 — Universal Mobile Edition

## Publish on GitHub Pages
1. Extract this ZIP on your computer.
2. Open your public GitHub repository (e.g. mindplay).
3. Add file → Upload files. Upload index.html, manifest.json, sw.js, icon-192.png and icon-512.png directly into the repository root (not a nested folder). The optional .nojekyll and this README can also be uploaded. Commit changes.
4. Settings → Pages → Deploy from a branch → main → /(root) → Save.
5. Open the URL GitHub provides in Safari or Chrome. Do not open the downloaded HTML in iPhone Files preview.
6. On iPhone in Safari, Share → Add to Home Screen (enable Open as Web App if offered). On Android use Chrome's install/add-to-home-screen option if available.

## Test
Select Just Try to play without a profile. Guest scores, saved boards and preferences are temporary; daily guest play time and device break state persist locally. Guest access is disabled when a child profile exists to reduce bypass of family limits. Guest play defaults to 10-minute rest intervals and a 30-minute daily cap. No guest account is created. To save progress, exit guest and create a profile. Guest progress is not transferred.
Open the hosted app online once, then reload while online to ensure its service worker controls the page. Test offline by enabling airplane mode and reopening. Browser or OS may clear cached data.
Use test passwords only. Existing HTML prototype storage is not migrated automatically to the hosted website. Local protection is not tamper-proof. No global leaderboards or remote push service is implemented.

## Updates
Replace root files and change the CACHE version in sw.js for each new release. Close and reopen the web app online. Source code is public on free GitHub Pages; never put credentials or private user data in the repository.
