# Portfolio di Francesca Corona 👑

## Obiettivo
Sito portfolio personale: un biglietto da visita online per mostrare progetti, premi,
esperienze e contatti. Una sola pagina che scorre, con un menù che porta alle sezioni.

## Decisioni prese
- Struttura: home con "hook" in apertura, poi About, Progetti, Curriculum, Premi, Contattami.
  Tutto in un'unica pagina; il menù fa scorrere alla sezione.
- Look: pulito, solo bianco e nero.
- Font: Alte Haas Grotesk (Regular e Bold), file in `assets/fonts/`.
- Icona del sito (favicon): la coroncina disegnata accanto al nome nel CV.
- Contenuti di partenza presi dal CV 2026 (testi in inglese, come nel CV).
- Sito fatto con semplici file HTML/CSS/JS, senza strumenti complicati, così si può
  mettere online gratis (consigliato: GitHub Pages o Netlify/Cloudflare Pages).
- Prima versione: i progetti hanno testi e immagini segnaposto, da sostituire.

## File
- `index.html` – la pagina del sito
- `style.css` – grafica (colori, font, spaziature)
- `script.js` – piccole animazioni e menù su telefono
- `assets/fonts/` – font Alte Haas Grotesk
- `assets/img/corona.svg` – coroncina (icona del sito e logo)
- `assets/img/corona.png` – coroncina ritagliata dal CV in alta risoluzione
- `assets/img/francesca.jpg` – foto presa dal CV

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
- Raccogliere per ogni progetto: titolo, anno, 1-2 righe di descrizione, 3-6 immagini.
- Decidere lingua del sito (inglese, italiano o entrambe).
- Decidere se mostrare il numero di telefono pubblicamente.
- Rimettere il "Download CV" con un PDF senza numero di telefono.
