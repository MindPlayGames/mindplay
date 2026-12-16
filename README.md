# MindPlay V0.5 — Mastery & Rewards

## Upgrade your existing GitHub Pages website
Replace **index.html** and **sw.js** at the root of your existing repository. Commit both in the same change. No other files need replacing, and you do not need a new repository. For a fresh installation upload every file in this ZIP (including .nojekyll). Settings → Pages → Deploy from a branch → main → /(root).

Keep the existing website address and browser storage. Do not clear website data or uninstall the app just to update it: this may remove profiles and scores. Open online and refresh; if the old version still appears, close all MindPlay browser tabs/home-screen instances and reopen online. The new service worker uses a new cache name. Check About for V0.5. Offline reopening depends on successful installation/cache loading.

## What's new
- 12 games retained; nine PairPlay modes (the original five plus picture/picture, symbol/symbol, synonym and country/capital).
- 3 free PairPlay lifelines per board (one peek, pair hint and shield). Combo and unassisted completion bonuses.
- One 50/50 hint per eligible untimed quiz round; no such hints in rapid or date-seeded daily rounds. Existing Sudoku hints and word clues retained.
- Ten mastery levels for each of the 12 games, stars, variable XP and MindCoins, six achievement badges, personal records separated by setup and assistance.
- Three unassisted rounds with at least two stars advance one mastery level. Games are not locked. Existing XP, coins, stars, profiles, and history remain stored under their original keys; the new mastery records begin with V0.5. MindCoins are collectibles only; there is no store.
- MindCompass shows recent unassisted accuracy after three comparable rounds, and change against preceding three if six are available. These are gameplay indicators, not cognitive assessments.
- 30 rotating daily tips. Existing Just Try, local profiles, six themes, journeys, MindPause, daily challenges, eye rests and family limits remain.
- PairPlay draft restoration includes lifelines and combo state. Exact board resume remains available in PairPlay, Sudoku and Slide & Solve only.

## Live feedback
The existing Google Forms responder URL is unchanged. Home → Give Feedback → Give Feedback Online opens the published questionnaire. Submitted responses are managed in your existing Google Form and its linked response sheet. Offline feedback still requires manual sharing. No profile details are sent automatically. The form was not modified and no live test response was submitted by the developer of this package.

## Test checklist
- Open as guest, select a new PairPlay mode, use a lifeline, complete a round and view rewards.
- Start another board, return home and use Continue. Verify spent lifelines stay spent.
- Complete three unassisted rounds earning at least two stars; see level 2 on Mastery & Rewards.
- Use a local test profile; verify existing progress remains. Switch profiles and confirm records are separate.
- Test an untimed quiz, daily challenge, mandatory break, MindPause, and feedback on your own phone.
- Confirm V0.5 on the hosted site; test reopening the PWA offline after loading online.

## Validation and limitations
Parent and embedded PairPlay JavaScript passed syntax checks. Chromium mobile-sized interaction harness passed guest entry, peek/hint/shield, assisted results, three unassisted rounds and mastery advancement, saved PairPlay state, legacy counters/profile isolation, quiz hint and results, comparable insights, daily hint restriction and exact feedback URL. 1,800 generated decks (nine modes × four levels × 50) checked for correct card counts, two cards per pair and no duplicate visible labels between pairs. Direct file/HTTPS navigation was blocked by the test environment; these interaction tests used injected HTML and simulated storage. Physical iPhone/Android, actual hosted storage/password verification, service worker installation and offline launch remain unverified. No live global ranking, cloud accounts, remote group challenges, push notifications or production-grade child account security yet. Use test credentials. The interface is English. Google Forms needs Internet access.
