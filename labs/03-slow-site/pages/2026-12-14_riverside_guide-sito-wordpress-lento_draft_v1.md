# Guide draft · Why is my WordPress site slow (WP-1)

Draft v1 · 14 Dec 2026 · Status: for Mouzzam's review. Nothing is published.
Template: **3. Guide (blog) page** in `pages/templates/2026-12-14_page-templates_service-portfolio-guide_en_v2.html`.
Proposed URL: `/guide/sito-wordpress-lento` (same `/guide/` style as the WP-6 draft; the architecture v2 had `/blog/sito-wordpress-lento-cause`, pick one style for all). EN twin on mouzzambuild.com: `/guides/slow-wordpress-site`.
Breadcrumb: Home › Guide › Sito WordPress lento. Author: Mouzzam Channa · 14/12/2026 · reading time about 6 minutes.
Target searches (Italian, volumes not checked yet): «sito wordpress lento», «velocizzare sito wordpress», «perché il mio sito è lento», «pagespeed punteggio basso wordpress».

---

## ITALIANO (testo per il sito)

**Meta title (max 60):** Sito WordPress lento: perché succede e cosa fare
**Meta description (max 155):** Il tuo sito WordPress è lento sul cellulare? Le cause più comuni, come misurarlo da solo in 10 minuti, cosa non fare e quando chiamare un esperto.

# Sito WordPress lento: perché succede e cosa fare

### Risposta veloce

Quasi sempre un sito WordPress è lento per quattro motivi: foto troppo pesanti, plugin che fanno aspettare il server, nessuna cache, o un hosting al limite. Prima di cambiare qualcosa, misura il sito con PageSpeed Insights di Google. Poi sistema una causa alla volta e misura di nuovo.

### Qual è il problema

Un sito lento non dà errori. Semplicemente, le persone aspettano. Sul cellulare, con una connessione normale, molti non aspettano: tornano indietro e scelgono un altro risultato su Google. Per Google una pagina è veloce quando il contenuto principale appare entro 2,5 secondi (la misura si chiama LCP).

### Le cause più comuni

1. **Foto troppo pesanti.** Una foto dal telefono o dalla fotocamera pesa 1–3 MB ed è larga 4000 pixel. Sul cellulare ne servono circa 800. WordPress crea da solo versioni più piccole, ma alcuni temi e slider usano sempre l’originale.
2. **Plugin che chiedono dati ad altri siti.** Feed social, recensioni, meteo, contatori. Se chiedono i dati a ogni visita, la tua pagina aspetta la risposta dell’altro sito.
3. **Nessuna cache.** Senza cache, WordPress prepara ogni pagina da zero per ogni visitatore. Con la cache, la prepara una volta e la riusa.
4. **Script che bloccano la pagina.** File JavaScript e CSS caricati in alto, prima del contenuto. Il browser li scarica tutti prima di mostrare qualcosa.
5. **Hosting al limite.** Un piano economico con poca memoria, o una versione vecchia di PHP. Si vede quando il server è lento anche su pagine semplici.

*Il sito è fatto con Elementor o è un negozio WooCommerce? Ci sono cause in più: guarda le guide dedicate (link quando pronte).*

### Perché è un problema per la tua attività

- **Perdi visite dal cellulare.** Secondo una ricerca di Google del 2016, il 53% delle visite da cellulare viene abbandonato se la pagina ci mette più di 3 secondi.
- **Google lo nota.** La velocità fa parte dei Core Web Vitals, che Google usa tra i tanti segnali per il posizionamento.
- **Sembra poco curato.** Un sito che si apre lentamente dà l’idea di un’attività lenta.

### Come controllare da solo (10 minuti)

1. Apri **pagespeed.web.dev**, incolla l’indirizzo della tua home e premi «Analizza».
2. Guarda la scheda **Dispositivi mobili**. Il punteggio va da 0 a 100: verde da 90 in su.
3. Guarda **Largest Contentful Paint (LCP)**: sotto 2,5 secondi è buono.
4. Scorri fino ai suggerimenti. Se leggi «Migliora la pubblicazione delle immagini» con molti KiB da risparmiare, il problema sono le foto. Se leggi un tempo lungo di risposta del server (latenza della richiesta del documento), il problema è il server o un plugin.
5. Ripeti per 2–3 pagine importanti (servizi, contatti, prenotazione).

### Cosa non fare

- **Non installare tre plugin di cache insieme.** Si danno fastidio e possono rompere il sito. Ne basta uno.
- **Non cancellare le foto originali** dalla Libreria media per «alleggerire»: le pagine che le usano si rompono. Meglio far usare la misura giusta.
- **Non cambiare hosting alla cieca.** Se la causa sono le foto, anche un hosting più caro resta lento.
- **Non modificare senza backup** e senza misurare prima: non sapresti cosa ha funzionato.

### Quando chiamare un esperto

- Il punteggio resta basso dopo aver compresso le foto.
- La risposta del server è lenta e non sai quale plugin la causa.
- Il sito si rompe quando attivi la cache o sposti gli script.
- Non hai tempo: ogni giorno con un sito lento perdi contatti.

### Guarda una dimostrazione

**Card demo:** *Sito WordPress lento: come l’ho portato da 48 secondi a meno di 3.* Foto da 9 MB e un feed social senza cache sul sito dimostrativo di una clinica. 4 correzioni, Lighthouse da 70 a 97. → `/portfolio/wordpress-lento-studio-medico`

### Vuoi che lo sistemi io?

1. Scrivimi su WhatsApp, per email o dal modulo online, e dimmi cosa non va.
2. Analizzo il problema e ti dico cosa ho trovato e quanto costa, prima di toccare qualcosa.
3. Lo risolvo dopo il tuo ok. In più: 1 mese di assistenza gratuita.

Pulsanti: **Scrivimi su WhatsApp** (+39 351 110 9010) · **Vedi il servizio** (`/servizi/wordpress/velocizzare-sito`)

### Domande frequenti

**Che punteggio PageSpeed devo avere?**
Da 90 in su è verde. Ma conta di più quanto velocemente appare il contenuto (LCP sotto 2,5 secondi) e se il sito è comodo da usare sul cellulare.

**Un plugin di cache basta?**
Aiuta il server, ma non rende leggere le foto. Se la pagina pesa molti megabyte, resta lenta sul cellulare anche con la cache.

**Perché il sito è veloce sul mio computer e lento sul telefono?**
Il computer ha una connessione e un processore più veloci. PageSpeed misura su un cellulare simulato con connessione lenta: è più vicino a quello che vedono i tuoi clienti.

**Ogni quanto devo controllare?**
Una volta al mese, e dopo ogni nuovo plugin, tema o foto in home.

### Fonti

- Google, «The Need for Mobile Speed» (2016): 53% di abbandono oltre 3 secondi. blog.google/products/admanager/the-need-for-mobile-speed/
- web.dev (Google), «Largest Contentful Paint (LCP)»: soglia buona 2,5 secondi. web.dev/articles/lcp
- WordPress Developer Resources, dimensioni delle immagini e immagini responsive. developer.wordpress.org
- Laboratorio Crescita Digitale Italia, test 03 del 14/12/2026 (sito dimostrativo).

### Guide collegate

- WordPress non invia le email (`/guide/wordpress-non-invia-email`)
- Errore critico in WordPress (bozza, link quando pronta)

**Schema:** Article (autore Mouzzam Channa, data 14/12/2026), BreadcrumbList, FAQPage (4 domande sopra). Niente HowTo (Google non lo mostra più).

---

## ENGLISH (back-translation for your review; not the mouzzambuild.com copy)

**Meta title:** Slow WordPress site: why it happens and what to do
**Meta description:** Is your WordPress site slow on phones? The most common causes, how to measure it yourself in 10 minutes, what not to do, and when to call an expert.

**Quick answer.** A WordPress site is almost always slow for four reasons: oversized photos, plugins that make the server wait, no cache, or hosting at its limit. Before changing anything, measure the site with Google PageSpeed Insights. Then fix one cause at a time and measure again.

**The problem.** A slow site shows no error; people just wait, and on phones many don't: they go back and pick another result. For Google a page is fast when its main content appears within 2.5 s (LCP).

**Common causes.** 1. Oversized photos (1–3 MB, 4000 px; a phone needs about 800; WordPress makes smaller versions but some themes and sliders use the original). 2. Plugins that ask other sites for data on every visit (social feeds, reviews, weather, counters). 3. No cache: every page is built from scratch for every visitor. 4. Render-blocking scripts loaded before the content. 5. Hosting at its limit (low memory, old PHP), visible when even simple pages are slow. Elementor or WooCommerce: see the dedicated guides.

**Why it matters.** You lose mobile visits (Google 2016: 53% of mobile visits abandoned over 3 s). Google notices: speed is part of Core Web Vitals, one of many ranking signals. A slow site looks careless.

**Check it yourself (10 minutes).** Open pagespeed.web.dev, paste your home address, Analyze. Look at Mobile: 0–100, green from 90. Look at LCP: under 2.5 s is good. In the suggestions: "Improve image delivery" with many KiB = photos; long document request latency = server or a plugin. Repeat for 2–3 key pages.

**Don't.** Install three cache plugins at once; delete original photos from the Media Library; move hosting blindly; change things without a backup and a measurement first.

**When to call an expert.** Score stays low after compressing photos; slow server and you don't know which plugin; the site breaks when you enable cache or move scripts; no time.

**Demo, CTA, FAQ.** Demo card (48 s → under 3, Lighthouse 70 → 97). CTA: message me, I diagnose and quote first, fix after your OK, 1 month free support. FAQ: Which PageSpeed score do I need? 90+ is green, but LCP under 2.5 s and usability on phones matter more. Is a cache plugin enough? It helps the server but doesn't make photos lighter. Why fast on my computer, slow on my phone? Faster connection and CPU; PageSpeed simulates a slow phone, closer to what customers see. How often to check? Monthly, and after any new plugin, theme or home photo.

**Sources.** Google "The Need for Mobile Speed" (2016); web.dev LCP article; WordPress developer docs on image sizes; Crescita Digitale Italia lab test 03 (14/12/2026).

---

## Notes for Mouzzam (not for the page)

- **The 53% figure is 2016 data.** It's still the most quoted one, but I name the year so it's honest. Remove it if you prefer only recent numbers.
- **PageSpeed label wording** («Migliora la pubblicazione delle immagini», «latenza della richiesta del documento») is my translation of the Lighthouse 12 English names; check the exact Italian labels on pagespeed.web.dev before publishing.
- **Keyword volumes** for «sito wordpress lento» etc. are not checked yet (Semrush/keyword step from the content plan).
- **No overlap** with the service page: the guide teaches self-checks; the service page sells the work; the portfolio page shows the lab.
