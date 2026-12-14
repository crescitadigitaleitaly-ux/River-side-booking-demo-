# Lab 02 build kit (contact form emails not arriving)

Lab: native Apache + PHP 8.3 + MariaDB + WordPress 7.2 copy of the Riverside demo at https://riverside.example (lab CA cert, /etc/hosts -> 127.0.0.1). Mailpit plays the clinic's mail provider (SMTP 587 STARTTLS + auth, UI/API :8025).
Fault: PHP `sendmail_path=/usr/sbin/sendmail -t -i` (missing binary) = "new server with no mail service". Fix: WP Mail SMTP 4.11.0, Other SMTP, TLS 587, auth.

- `kit/`: Playwright scripts for each phase (p1 before, p2 broken, p3a-e diagnosis/fix steps, p4 after), `watch.sh` 10-minute post-fix check. Run through `run.sh` (unsets proxy vars). Passwords come from env: `LAB_ADMIN_PASS`, `LAB_SMTP_PASS` (lab-only values, never committed).
- `build/`: `render.js` renders 16:9 and 9:16 frames from screenshots, `trip.js` the before/fault/after triptychs, `shot5.js` the offer card (`card5.html`), `texts.py` the voice segment timings + IT/EN subtitle chunks, `build.py` assembles video (face bubble, burned EN subs, voice + ducked music loop, loudnorm).
- Music loop: Lab 01 `build-v3/compose.py`. Face photo: My-Portfolio-web `public/images/about/mouzzam-channa-800.jpg`.
