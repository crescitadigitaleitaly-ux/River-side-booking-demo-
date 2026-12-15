# Lab 04 · WP-2 "hacked site / malware" (14 Dec 2026)

Cloud lab only. Fictional Riverside Family Health copy at `https://riverside.example` (Apache 2.4 + PHP 8.3 + MariaDB + WordPress 7.2, lab CA; same native stack as Labs 02 and 03). The live site was never touched.

**LAB SIMULATION, harmless.** The "malware" in `lab-files/` only imitates what real infections do (cloaked spam links for Googlebot, phone redirect from Google to a fake prize page at `https://offerte-premio.example`, hidden admin via `pre_user_query`, a stray file in wp-includes, PHP in uploads, an hourly cron). It contains no real malicious code: no remote calls, no eval, no shell, the "backdoor" files just `return;` or 404.

## Folders
- `lab-files/` simulated infection files (mu-plugin, wp-includes extra, uploads PHP).
- `kit/` Playwright scripts: `run.sh phase.js before|hacked|after`, `p_2fa.js` (login code screen), `reshoot_prize.js`. `run.sh` unsets the proxy and reads the admin password from `LAB_ADMIN_PASS` (file `.adminpass` outside the repo).
- `terminal-output/` WP-CLI outputs used for the terminal cards (d* = diagnosis, f* = fix).
- `images-build/` `term.js` (terminal cards), `images.js` (compare cards, step images IT/EN, triptychs).
- `video-build/` problem-fix-explainer scene file (`head.part + scenes.part + tail.part = motion.html`), `texts.py` (segments + IT/EN subs), `timeline.py` (16:9 all 13 segments, 9:16 8 segments), `build_audio.py` (voice + reused CTA + music, ducked, loudnorm), `stills.js`, `sheet.sh`, `script_it.txt`.
- `2026-12-14_riverside_lab-log-hacked-site_v1.md` timestamped log: before, infection, diagnosis, 5 fix steps, after checks.

## Fix in short
Evidence backup → remove mu-plugin, stray core file, uploads PHP, cron → replace core from the official zip (`core verify-checksums` Success) → diff custom plugin/theme against this repo → delete hidden admin, new passwords, `shuffle-salts` → `.htaccess` in uploads denies PHP (403) → Two Factor 0.17.0 for admins, delete inactive plugins.

## Render the videos
```
node <business-reels>/scripts/render.mjs motion.html --width 1920 --height 1080 --query f=16 --fps 30 --blur 1 --audio out/a16.m4a --out out/v16.mp4
node <business-reels>/scripts/render.mjs motion.html --width 1080 --height 1920 --query f=9 --fps 30 --blur 1 --audio out/a9.m4a --out out/v9.mp4
```
Voice: ElevenLabs clone, flow nxoELTetXS6pR0KP1Rxn, generation xBC8FDoSs5I9Q1HZmZfi (827 credits). Closing offer = generic CTA from Lab 02 (reused, 0 credits). Audio files are not in git.
