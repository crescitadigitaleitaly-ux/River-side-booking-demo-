# Voice segments of the main take (seconds, from silencedetect on vo-main.mp3) and subtitle chunks.
SEG=[(0.0,7.41),(8.64,16.97),(19.05,21.65),(23.64,30.45),(32.13,40.40),(41.62,46.89),(48.16,59.51),(60.81,62.81),(64.06,70.58),(71.80,80.99),(82.21,90.87),(92.06,95.50)]
IT=[["Il modulo contatti dice «inviato», ma le email non arrivano.","L'ho riprodotto in laboratorio, su un sito dimostrativo."],
["Il sito di una clinica passa a un nuovo server.","Un paziente scrive dal modulo contatti,\ne il sito risponde: richiesta inviata."],
["Ma nella casella della clinica non arriva niente."],
["Nel pannello di WordPress il messaggio c'è.","Quindi il modulo funziona:\nè l'invio dell'email che si è rotto."],
["Faccio una prova di invio con il plugin WP Mail SMTP.","L'errore dice:\n«Could not instantiate mail function»."],
["Vuol dire che il nuovo server non ha un servizio di posta,\ne WordPress non riesce a spedire."],
["La soluzione: mando le email dal server di posta\ndella clinica, con SMTP.","Porta 587, connessione cifrata,\ne accesso con la casella della clinica."],
["Nuova prova: email inviata."],
["Ora la prova vera: un messaggio dal modulo contatti.","E questa volta arriva nella casella della clinica."],
["I messaggi scritti durante il guasto non sono persi:\nsono nel pannello.","Li recupero, così nessun paziente\nresta senza risposta."],
["Su un sito vero controllo anche SPF, DKIM e DMARC del dominio,","così le email non finiscono nello spam."],
["Email di nuovo in arrivo, e nessun messaggio perso."]]
EN=[["The contact form says \"sent\", but the emails don't arrive.","I reproduced it in a lab, on a demo site."],
["A clinic's website moves to a new server.","A patient writes through the contact form,\nand the site says: request sent."],
["But nothing arrives in the clinic's inbox."],
["In the WordPress dashboard, the message is there.","So the form works:\nit's the email sending that broke."],
["I run a test send with the WP Mail SMTP plugin.","The error says:\n\"Could not instantiate mail function\"."],
["It means the new server has no mail service,\nso WordPress can't send."],
["The fix: I send the emails through\nthe clinic's mail server, with SMTP.","Port 587, an encrypted connection,\nand login with the clinic's mailbox."],
["New test: email sent."],
["Now the real test: a message from the contact form.","And this time it arrives in the clinic's inbox."],
["The messages written during the fault aren't lost:\nthey're in the dashboard.","I recover them, so no patient\nis left without an answer."],
["On a real site I also check the domain's\nSPF, DKIM and DMARC,","so the emails don't end up in spam."],
["Emails arriving again, and no message lost."]]
CTA_SEG=[(0,1.393),(2.276,6.502),(7.639,10.437),(11.285,13.108),(13.99,16.649),(17.577,20.898)]
CTA_IT=[["Vuoi che lo sistemi io?"],["Scrivimi su WhatsApp, per email,\no dal modulo online,"],["e dimmi cosa non funziona\nsul tuo sito WordPress."],["Prima analizzo il problema."],["Poi, con il tuo ok, lo risolvo."],["E hai un mese di assistenza gratuita\nsul lavoro fatto."]]
CTA_EN=[["Want me to fix it for you?"],["Message me on WhatsApp, by email,\nor through the online form,"],["and tell me what isn't working\non your WordPress site."],["First, I look into the problem."],["Then, with your OK, I fix it."],["And you get one month of free\nsupport on the work done."]]
