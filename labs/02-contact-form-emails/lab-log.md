# Lab run 02 · contact form emails not arriving · log

Date: 2026-12-14 (times UTC). Lab: copy of Riverside Family Health (theme riverside-health 1.3.0, plugins riverside-booking 1.1.0, riverside-hardening 1.0.0, from the project repo) on a fresh WordPress 7.2 in the cloud lab: Apache 2.4 + PHP 8.3.6 + MariaDB, HTTPS with a lab certificate, site address https://riverside.example (fictional, lab only). Mail side: a lab mail server (Mailpit) plays the clinic's email provider at smtp.riverside.example:587 (STARTTLS required, login required) and its web inbox is the clinic's test inbox reception@riverside.example. No real email leaves the lab. Live site dental.mouzzambuild.com untouched.

- 19:43:42 "Old server" setup: PHP mail() hands email to a local relay (msmtp, like many shared hosts), which logs in to the clinic's mail server. Search engines discouraged (noindex).
- 19:43:43 Backup saved: database 24K + wp-content 18M
- 19:43:55 Before (desktop): contact form submitted, page says "Thank you, your request has been sent."
- 19:43:58 Before (desktop): test inbox holds 1 message(s); newest: "[Riverside demo] Message – Emma Carter"
- 19:44:02 Before (mobile): contact form submitted, page says "Thank you, your request has been sent."
- 19:44:05 Before (mobile): test inbox holds 2 message(s); newest: "[Riverside demo] Message – Emma Carter"
- 19:44:25 Test inbox emptied before the fault, so the broken state is easy to see.
- 19:44:26 FAULT (private, lab only): simulated a move to a new server with no mail service. PHP now points to /usr/sbin/sendmail, which does not exist on this server (same as a new VPS/container or a host that blocks PHP mail()). Nothing in WordPress was changed.
- 19:44:30 Broken (desktop): contact form submitted, page still says "Thank you, your request has been sent."
- 19:44:34 Broken (desktop): test inbox holds 0 message(s) after 3 s.
- 19:44:37 Broken (mobile): contact form submitted, page still says "Thank you, your request has been sent."
- 19:44:41 Broken (mobile): test inbox holds 0 message(s) after 3 s.
- 19:44:50 Step 1: I send a test message from the contact form, like a patient would.
- 19:44:53 Step 1: The form says "Thank you, your request has been sent."
- 19:44:56 Step 2: The clinic inbox is empty: no email arrived.
- 19:44:59 Step 3: In WordPress > Requests the messages are saved (3 during the fault). So the form works; the email sending is what broke.
- 19:45:07 Step 4: installed the free plugin WP Mail SMTP  (from wordpress.org) to test sending from inside WordPress. Mailer left on the default (PHP mail).
- 19:45:19 Step 4: WP Mail SMTP > Tools > Email Test sends a test email and fails.
- 19:46:53 Step 4: The error log says: "Mailer: mail · Error: Could not instantiate mail function." WordPress (PHPMailer) cannot hand the email to the server.
- 19:47:16 Step 4: The error log says: "Mailer: mail · Error: Could not instantiate mail function." WordPress (PHPMailer) cannot hand the email to the server.
- 19:47:33 Step 5: Fix: send through the clinic's mail server with SMTP instead of PHP mail().
- 19:47:34 Step 5: Mailer "Other SMTP": host smtp.riverside.example, TLS, port 587, login with the clinic mailbox and its password (shown as dots). From address stays reception@riverside.example, the same mailbox that logs in.
- 19:47:35 Step 5: Settings saved.
- 19:47:37 Step 6: Email Test again: sent successfully.
- 19:47:56 Step 7: Real test: I send a message from the contact form again.
- 19:48:00 Step 7: The email arrives in the clinic inbox (2 message(s): "[Riverside demo] Message – Sofia Martin", "WP Mail SMTP: HTML test email to reception@riverside.example").
- 19:48:04 Step 8: The 3 messages sent during the fault are still in WordPress > Requests (2 from Luca Bianchi, 1 from Sofia Martin). On a real site I forward them to the clinic so nobody is left without an answer.
- 19:48:09 Test inbox emptied again before the after-shots.
- 19:48:13 After (desktop): contact form submitted, page says "Thank you, your request has been sent."
- 19:48:16 After (desktop): test inbox holds 1 message(s); newest: "[Riverside demo] Message – Emma Carter"
- 19:48:19 After (mobile): contact form submitted, page says "Thank you, your request has been sent."
- 19:48:22 After (mobile): test inbox holds 2 message(s); newest: "[Riverside demo] Message – Emma Carter"
- 19:58:35 Post-fix check (10 minutes): 5 test sends every 2 minutes, 5 ok / 0 failed, 5 arrived in the test inbox; new 'sendmail: not found' lines in the server error log: 0.

## Not tested in this lab
- SPF, DKIM and DMARC: the lab has no real public domain, so there is no DNS to check. Real proof of spam -> inbox exists from the Brightline HVAC test (20 Nov 2026).
- Delivery to real Gmail/Outlook inboxes: the clinic inbox here is Mailpit, playing the clinic's mail provider.
- PageSpeed: not relevant to this fault (no front-end change).
- Docker: Docker Hub pulls were rate-limited and other registries blocked, so the lab ran natively (Apache + PHP 8.3 + MariaDB) with the same WordPress, theme and plugins.
