# Portfolio page draft · Slow WordPress site (WP-1)

Draft v1 · 14 Dec 2026 · Status: for Mouzzam's review. Nothing is published.
Template: **2. Portfolio (demo) page** in `pages/templates/2026-12-14_page-templates_service-portfolio-guide_en_v2.html`.
Proposed URL: `/portfolio/wordpress-lento-studio-medico` (pattern `/portfolio/wordpress-lento-<settore>` from the site architecture v2). EN twin on mouzzambuild.com: `/portfolio/slow-wordpress-site-fix`. URL style decision still open.
Built from lab run 03 (log: `2026-12-14_riverside_lab-log_v1.md`). Every number, screenshot and time on this page comes from that run.

---

## ITALIANO (testo per il sito)

**Meta title (max 60):** Sito WordPress lento: da 48 secondi a meno di 3 sul cellulare
**Meta description (max 155):** Dimostrazione tecnica: la home di una clinica su WordPress ci metteva 48 s sul cellulare. Foto troppo pesanti, feed social senza cache. Ecco come l’ho velocizzata.

**Breadcrumb:** Home › Portfolio › Sito WordPress lento

### Hero

Etichetta: **Dimostrazione tecnica · WordPress**

# Sito WordPress lento: come l’ho portato da 48 secondi a meno di 3

La home di una clinica era veloce. Poi sono arrivati uno slider con foto enormi e un feed dei social. Sul cellulare la pagina ci metteva quasi 48 secondi a caricarsi. Ecco come ho trovato le cause e come l’ho resa di nuovo veloce, senza cancellare niente.

*[Immagine: prima / lento / dopo, desktop · `2026-12-14_riverside_speed-before-slow-after_desktop_it_v1.webp`]*
*Alt (max 125):* Home WordPress di una clinica: prima veloce, poi 48 secondi per caricarsi sul cellulare, dopo la correzione 2,7 secondi.
*[Versione telefono · `..._mobile_it_v1.webp`]*

> Problema riprodotto in laboratorio su un sito dimostrativo. Le cause sono le stesse che rallentano molti siti reali.

Pulsanti: **Il tuo sito è lento? Scrivimi su WhatsApp** · Guarda il video (2 min)

### Risposta in breve

La home era lenta per due motivi. Uno slider mostrava 5 foto prese dalla fotocamera (circa 9 MB in tutto), alla misura originale e tutte insieme. E un feed dei social chiedeva i post a un servizio esterno a ogni visita, così il server aspettava 2,5 secondi prima di rispondere. Ho fatto aggiornare il feed una volta all’ora, ho fatto usare allo slider le immagini ridimensionate da WordPress, ho attivato la cache delle pagine e quella del browser. Punteggio Lighthouse sul cellulare: da 70 a 97 su 100.

### Cosa è successo

- **Il sito:** Riverside Family Health, sito dimostrativo di una clinica (WordPress 7.2, PHP 8.3, tema su misura).
- **L’evento:** nel tempo sono stati aggiunti uno slider in home con 5 foto caricate direttamente dalla fotocamera (4200 pixel di larghezza) e un riquadro «ultimi post social».
- **Il sintomo:** su un cellulare con connessione 4G lenta, la home finisce di caricarsi dopo 47,8 secondi. Prima delle modifiche ci metteva 0,8 secondi.

### La soluzione in 4 correzioni

*[Video 16:9 · `2026-12-14_riverside_slow-site-fix_16x9_it-voice_en-subs_v1.mp4` · tracce sottotitoli IT/EN `.vtt` · trascrizione sotto il video]*

0. **Prima misuro.** Lighthouse, lo strumento dietro PageSpeed Insights di Google, dà 70 su 100 sul cellulare. Il contenuto principale appare dopo 50,2 secondi. I suggerimenti indicano le immagini (8.954 KiB da risparmiare) e l’attesa del server (2.470 ms).
   Con il plugin gratuito Query Monitor vedo cosa fa il server: il feed social chiama un servizio esterno a ogni visita e aspetta 2,53 secondi. È quasi tutta l’attesa.
1. **Il feed si aggiorna una volta all’ora.** Nelle impostazioni del feed attivo «tieni una copia» per 1 ora. Il server ora risponde in 0,06 secondi invece di 2,58.
2. **Foto della giusta misura.** Lo slider usa la misura «Large» che WordPress crea da solo, carica subito solo la prima foto (le altre quando servono) e gli script vanno in fondo alla pagina. La home passa da 9.221 KB a 337 KB.
3. **Cache delle pagine.** Attivo il plugin gratuito WP Super Cache. Il suo test conferma che il secondo visitatore riceve la copia già pronta.
4. **Cache del browser.** Aggiungo poche regole nel file `.htaccess`: chi torna sul sito non scarica di nuovo immagini, font e script.

Alla fine disattivo Query Monitor (serviva solo per la diagnosi). Le foto originali restano nella Libreria media: non ho cancellato niente.

*[Immagini dei passaggi: `step-1-lighthouse-70` · `step-2-insights` · `step-3-query-monitor` · `step-4-feed-cache` · `step-5-slider-images` · `step-6-page-cache` · `step-6b-cache-test` · `step-7-lighthouse-97` · `step-8-originals-kept`]*

**Trascrizione (sotto il video)**
Il tuo sito WordPress è lento? Allora stai perdendo clienti. Secondo Google, più della metà delle visite da cellulare viene abbandonata, se la pagina ci mette più di tre secondi a caricarsi. Ho riprodotto il problema in laboratorio, su un sito dimostrativo di una clinica. All’inizio era velocissimo. Poi sono stati aggiunti uno slider con foto enormi, prese direttamente dalla fotocamera, e un feed dei social. Risultato: su un cellulare, la home ci mette quasi quarantotto secondi a caricarsi. Prima di toccare qualcosa, misuro. Lighthouse, lo strumento dietro PageSpeed di Google, dà settanta su cento. Con il plugin Query Monitor vedo cosa fa il server: il feed dei social chiede i post a un servizio esterno a ogni visita, e aspetta due secondi e mezzo. Prima correzione: il feed si aggiorna una volta all’ora. Ora il server risponde in meno di un decimo di secondo. Il problema più grande sono le foto: nove megabyte, solo sulla home. Faccio usare allo slider le immagini ridimensionate da WordPress, carico subito solo la prima, e sposto gli script in fondo alla pagina. Poi attivo la cache delle pagine con WP Super Cache, e la cache del browser per chi torna sul sito. Risultato: da settanta a novantasette su cento. Da nove megabyte a poco più di trecento kilobyte. E sul cellulare la pagina si carica in meno di tre secondi, invece di quarantotto. E le foto originali sono ancora tutte lì: non ho cancellato niente.

### La verifica finale

| Controllo (home, cellulare) | Prima | Sito lento | Dopo |
|---|---|---|---|
| Caricamento completo (4G lento, CPU 4x più lenta) | 0,8 s | 47,8 s | 2,7 s |
| Punteggio Lighthouse (prestazioni) | 100 | 70 | 97 |
| Contenuto principale visibile (LCP) | 1,6 s | 50,2 s | 2,5 s |
| Attesa del server (misurata 5 volte) | 0,06–0,08 s | 2,58 s | 0,02–0,03 s |
| Peso della pagina | 73 KB | 9.221 KB | 337 KB |
| Richieste | 5 | 13 | 12 |

Lighthouse: 3 misure per stato, valore centrale. Dopo la correzione anche le pagine Servizi, Medici, Prenotazione, Contatti e Pazienti rispondono normalmente.

**Video della gara** *(nel video, scena «prima e dopo»)*: lo stesso cellulare carica la home lenta e quella corretta una accanto all’altra.

### Cosa significa per il tuo sito

- **Le foto sono la causa più comune.** Una foto dal telefono o dalla fotocamera pesa 1–3 MB. WordPress crea da solo le versioni più piccole: il tema o lo slider devono usarle.
- **Un plugin può far aspettare tutte le pagine.** Feed social, recensioni, meteo: se chiedono dati a un altro sito a ogni visita, il tuo sito aspetta lui. Basta una copia salvata.
- **Misura prima di cambiare.** Senza misura non sai cosa ha funzionato. Io misuro prima, dopo ogni correzione e alla fine.

### Domande frequenti

**Il punteggio 97 lo avrò anche sul mio sito?**
Non posso promettere un numero. Dipende dall’hosting, dal tema e dai plugin. Ti dico prima cosa trovo e cosa si può migliorare, con le misure.

**Devo cambiare hosting?**
Non sempre. In questo caso no: la lentezza veniva da foto e plugin. Se il server è davvero il limite, te lo dico con i numeri.

**Perderò foto o contenuti?**
No. Qui le foto originali sono rimaste nella Libreria media. Prima di ogni lavoro faccio un backup completo.

**Quanto costa?**
[PREZZO: proposta diagnosi €49, velocizzazione da €149, da confermare]. Lavori a pagamento da gennaio 2027.

### CTA finale

**Vuoi che lo sistemi io?**

1. **Scrivimi** su WhatsApp, per email o dal modulo online. Dimmi cosa non funziona sul tuo sito WordPress: per esempio «il sito è lento sul cellulare».
2. **Analizzo il problema** e ti dico cosa ho trovato e quanto costa, prima di toccare qualcosa.
3. **Lo risolvo dopo il tuo ok.**

In più hai **1 mese di assistenza gratuita** sul lavoro fatto.

Pulsanti: **Scrivimi su WhatsApp** (+39 351 110 9010) · **Prenota online** (modulo) · **Email** (crescitadigitaleitaly@gmail.com)

**Servizio collegato:** Velocizzare un sito WordPress → *Vedi il servizio e il prezzo* (`/servizi/wordpress/velocizzare-sito`)
**Guida collegata:** Sito WordPress lento: perché succede e cosa fare (`/guide/sito-wordpress-lento`)

**Schema:** Article o TechArticle (autore Mouzzam Channa, data 14/12/2026), VideoObject (video 16:9, trascrizione), BreadcrumbList, FAQPage (4 domande sopra).

---

## ENGLISH (back-translation for your review; not the mouzzambuild.com copy)

**Meta title:** Slow WordPress site: from 48 seconds to under 3 on a phone
**Meta description:** Technical demo: a clinic's WordPress home page took 48 s on a phone. Oversized photos, a social feed with no cache. Here's how I made it fast.

**Hero.** Label: Technical demo · WordPress. H1: Slow WordPress site: how I took it from 48 seconds to under 3. A clinic's home page was fast. Then came a slider with huge photos and a social feed. On a phone the page took almost 48 seconds to load. Here's how I found the causes and made it fast again, without deleting anything. [Before / slow / after image, desktop + phone.] Label: "Problem reproduced in a lab on a demo site. The causes are the same ones that slow down many real sites." Buttons: Is your site slow? Message me on WhatsApp · Watch the video (2 min).

**Short answer.** Two causes. A slider showed 5 camera photos (about 9 MB), at original size and all at once. A social feed asked an outside service for posts on every visit, so the server waited 2.5 s before answering. I made the feed refresh once an hour, made the slider use the sizes WordPress already creates, and turned on page cache and browser cache. Lighthouse mobile score: 70 → 97.

**What happened.** Site: Riverside Family Health, a demo clinic site (WordPress 7.2, PHP 8.3, custom theme). Event: over time a home slider with 5 photos straight from the camera (4200 px wide) and a "latest social posts" box were added. Symptom: on a phone with slow 4G the home page finishes loading after 47.8 s; before those changes it took 0.8 s.

**The fix in 4 corrections.** 0. Measure first: Lighthouse 70/100 on mobile, main content after 50.2 s; insights point at images (8,954 KiB to save) and server wait (2,470 ms). The free Query Monitor plugin shows the social feed calling an outside service on every visit and waiting 2.53 s, almost all of the server wait. 1. Feed refreshes once an hour ("keep a copy" for 1 hour): server answers in 0.06 s instead of 2.58. 2. Right-sized photos: the slider uses WordPress's "Large" size, loads only the first photo at once, scripts go to the bottom of the page: home goes from 9,221 KB to 337 KB. 3. Page cache with the free WP Super Cache plugin; its test confirms the second visitor gets the ready copy. 4. Browser cache: a few rules in `.htaccess` so returning visitors don't download images, fonts and scripts again. Query Monitor switched off at the end; original photos stay in the Media Library, nothing deleted.

**Final check.** Table (home, phone): full load 0.8 / 47.8 / 2.7 s; Lighthouse 100 / 70 / 97; LCP 1.6 / 50.2 / 2.5 s; server wait 0.06–0.08 / 2.58 / 0.02–0.03 s; page weight 73 / 9,221 / 337 KB; requests 5 / 13 / 12. Lighthouse: 3 runs per state, median. After the fix the other main pages also answer normally. The video shows the slow and fixed page loading side by side on the same phone.

**What this means for your site.** Photos are the most common cause: a phone or camera photo is 1–3 MB; WordPress makes smaller versions, the theme or slider must use them. One plugin can make every page wait: social feeds, reviews, weather widgets that ask another site on every visit; a saved copy fixes it. Measure before changing: I measure before, after each fix and at the end.

**FAQ.** Will my site score 97 too? I can't promise a number; it depends on hosting, theme and plugins; I tell you what I find first, with measurements. Do I need new hosting? Not always; here no, the slowness came from photos and plugins; if the server is the limit I show you the numbers. Will I lose photos or content? No; originals stayed in the Media Library, and I take a full backup before any work. How much? Diagnosis [€49 TBC], speed fix from [€149 TBC]. Paid work from January 2027.

**Final CTA.** Want me to fix it for you? 1. Message me on WhatsApp, by email or through the online form, and tell me what isn't working (e.g. "the site is slow on phones"). 2. I look into it and tell you what I found and the price before touching anything. 3. I fix it after your OK. Plus 1 month of free support on the work done. Related service: Speed up a WordPress site. Related guide: Why is my WordPress site slow.

---

## Notes for Mouzzam (not for the page)

- **Measured in the lab, 14 Dec 2026 (UTC):** slow state measured 20:51–20:52; fix 1 at 20:52:05, fix 2 at 20:53:28, fix 3 at 20:55:33, fix 4 at 20:56:15; after-measurements 20:57. I knew the setup, so I don't use the lab time as a speed claim. On a real site add time for access, a backup and checking every page.
- **What was set up on purpose:** the slider and social-feed plugins are lab stand-ins written for this test (not real products). The "outside service" is a lab server that waits 2.5 s, like a slow API. The page label covers it; plugin names are not shown in the text.
- **The 53% figure (video hook only):** Google, "The Need for Mobile Speed", 2016 (blog.google/products/admanager/the-need-for-mobile-speed). It's 2016 data; the video names the source on screen. I kept it out of the page text; add it only with the source and year.
- **Lighthouse runs locally** (same engine as PageSpeed Insights, mobile simulated throttling). A real PageSpeed Insights run needs a public URL.
- **To approve:** prices, URL, images and video, and whether to name Query Monitor and WP Super Cache (I'd keep them: people search plugin names).
