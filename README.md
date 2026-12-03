# TUNIX THEFT AUTO (mobile build)

- `game/`             -> UPLOAD THIS to GitHub / Vercel (repo root = contents of `game/`). Code inside is minified + obfuscated.
- `source-private/`   -> your readable code + build script. DO NOT upload (already in .gitignore).

## Deploy
- Vercel: import the repo, Framework = "Other", no build command, output dir = `.` (root). `vercel.json` is included.
- GitHub Pages: push the contents of `game/`, enable Pages on the main branch.

## Before you go live
Open `source-private/js/guard.js`, put your real domain in `ALLOWED`, then rebuild:
    cd source-private && npm install && npm run build

## Edit the game later
Edit the readable files in `source-private/game/` (they are joined in order into one script),
run `npm run build`, and the new obfuscated `game/js/game.js` is written for you.

## Full screen
Android Chrome goes full screen + landscape on the first tap. iPhone Safari has no fullscreen API:
Share -> Add to Home Screen, then open TTA from the icon (manifest is set to fullscreen).
