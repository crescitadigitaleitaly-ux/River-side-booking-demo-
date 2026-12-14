# Lab 03 · Slow WordPress site (WP-1)

Cloud lab, 14 Dec 2026. A copy of the Riverside Family Health demo on a fresh WordPress 7.2
(Apache 2.4 + PHP 8.3 + MariaDB, https://riverside.example with a lab CA). The live site was not touched.

**Fault (simulated, lab only):** `lab-plugins/rh-home-slider` (5 camera photos at full size,
all loaded at once, unminified script + jQuery in the header) and `lab-plugins/rh-social-feed`
(calls `server/feed.php`, which waits 2.5 s, on every page view, no cache). Both are stand-ins
written for this test, labelled "LAB ONLY", not real products. No page cache.

**Fix:** feed cache 1 h · slider "Large" size + lazy-load + scripts in footer · WP Super Cache ·
browser cache rules in `.htaccess`. Results in `2026-12-14_riverside_lab-log_v1.md` and
`lighthouse-summary.txt` (mobile Lighthouse 100 → 70 → 97; phone load 0.8 → 47.8 → 2.7 s).

## Rebuild
- `kit/`: Playwright scripts (p1 before, p2 broken, p3 Query Monitor, p4 fixes, p5 after, p6 media,
  `shot_report.js` for Lighthouse report shots), `lh.sh` (Lighthouse 3 runs). The admin password is
  read from `LAB_ADMIN_PASS`; it is not in this repo.
- `images-build/`: before/slow/after triptychs and step images (IT + EN).
- `video-build/`: `texts.py` (voice + subtitle text), `timeline.py`, `motion.html` (seek(t) motion
  video, `?f=16` / `?f=9`), `build_audio.py` (mix + SRT/VTT). Render with
  `claude-video-skills-/.claude/skills/business-reels/scripts/render.mjs motion.html --query f=16`.
  Screenshots, filmstrips, audio and finished videos are on Drive (Portfolio/Lab-03-Riverside-slow-site), not here.
- `pages/`: portfolio, service and guide drafts (IT + EN back-translation).
