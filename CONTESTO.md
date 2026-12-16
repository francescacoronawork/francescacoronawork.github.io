# Portfolio di Francesca Corona 👑

## Obiettivo
Sito portfolio personale: un biglietto da visita online per mostrare progetti, premi,
esperienze e contatti. Una sola pagina che scorre, con un menù che porta alle sezioni.

## Decisioni prese
- Struttura home (dic 2026): hook → Experience (subito dopo il titolo) → caso studio
  OffSisters in evidenza → Awards → About → Education → Contact.
- Priorità: il lavoro di comunicazione, PR, marketing ed eventi per OffSisters
  (pagina `offsisters.html`, con la sezione "What I bring" sul valore trasferibile).
- Cliccando Piano B nell'Experience si apre `piano-b.html` con WAVE by Vento,
  Green&Blue Festival 2026 e La Terra chiamò (quest'ultimo senza foto per ora).
- Premi in evidenza con icone "quasi 3D" disegnate da noi (SVG in `assets/img/premi/`,
  generate da uno script): compasso d'oro, medaglia d'argento, coppa, stella.
  Non usiamo i loghi ufficiali dei premi.
- La coroncina accanto al nome, scorrendo, diventa un personaggino con occhi, braccia
  e gambe che cammina in basso nello schermo (codice in `script.js`).
- Look: pulito, solo bianco e nero.
- Font: Alte Haas Grotesk (Regular e Bold), file in `assets/fonts/`.
- Icona del sito (favicon): la coroncina disegnata accanto al nome nel CV.
- Contenuti di partenza presi dal CV 2026 (testi in inglese, come nel CV).
- Sito fatto con semplici file HTML/CSS/JS, senza strumenti complicati, così si può
  mettere online gratis (consigliato: GitHub Pages o Netlify/Cloudflare Pages).

## File
- `index.html` – home page
- `offsisters.html` – caso studio OffSisters (foto ed estratti dalla presentazione 2026)
- `piano-b.html` – progetti con Piano B (foto dal sito pianob.it, credito "Photos: Piano B")
- `style.css` – grafica (colori, font, spaziature)
- `script.js` – piccole animazioni e menù su telefono
- `assets/fonts/` – font Alte Haas Grotesk
- `assets/img/corona.svg` – coroncina (icona del sito e logo)
- `assets/img/corona.png` – coroncina ritagliata dal CV in alta risoluzione
- `assets/img/francesca.jpg` – foto presa dal CV
- `assets/img/offsisters/`, `assets/img/pianob/` – foto delle pagine progetto
- `assets/img/premi/` – icone 3D dei premi

- CV in PDF: tolto per ora (il telefono non deve essere pubblico). Il pulsante
  "Download CV" è nascosto in `index.html`; da rimettere con un PDF senza telefono.

## Online
- Indirizzo del sito: https://francescacoronawork.github.io/
- Repository GitHub (pubblica): https://github.com/francescacoronawork/francescacoronawork.github.io
- La repo sta nell'organizzazione GitHub gratuita `francescacoronawork` (creata a dic 2026),
  che appartiene all'account personale di Francesca `francescacorona00-fraco`.
  Il nome "francescacorona" su GitHub non era disponibile.
- Pubblicato con GitHub Pages dal ramo `main`: ogni `git push` aggiorna il sito in ~1 minuto.
- Il Mac è collegato all'account GitHub `francescacorona00-fraco` tramite GitHub CLI
  (`~/.local/bin/gh`), login salvato nel portachiavi.
- Possibile evoluzione: dominio `francescacorona.it` (era libero a dic 2026;
  `francescacorona.com` è già preso). Se cambia l'indirizzo, aggiornare gli URL in
  `index.html`, `robots.txt` e `sitemap.xml`.

## Come vederlo sul computer
Dalla cartella del progetto: `python3 -m http.server 4321` e poi aprire http://127.0.0.1:4321

## Da fare / prossimi passi
- Verificare l'anno del Distributed Design Award per Virgilio: il CV dice 2024, il sito
  distributeddesign.eu lo indica tra i vincitori 2023.
- Foto per La Terra chiamò; ruolo preciso di Francesca nei singoli progetti Piano B.
- Pagine progetto per Stain Eraser, Virgilio, Pandistelle (immagini e descrizioni).
- Decidere lingua del sito (inglese, italiano o entrambe).
- Decidere se mostrare il numero di telefono pubblicamente.
- Rimettere il "Download CV" con un PDF senza numero di telefono.
