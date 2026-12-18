# Portfolio di Francesca Corona 👑

## Obiettivo
Sito portfolio personale: un biglietto da visita online per mostrare progetti, premi,
esperienze e contatti. Una sola pagina che scorre, con un menù che porta alle sezioni.

## Decisioni prese
- Struttura home (dic 2026, rivista): hook → About me → Projects (premi + schede
  progetto) → Career (esperienze, caso studio OffSisters, studi e competenze) → Contact.
  Menù: About, Projects, Career, Contact me.
- Premi con i loghi/simboli ufficiali (in `assets/img/premi/`): il trofeo del Compasso
  d'Oro (foto da adidesignmuseum.org), logo James Dyson Award e logo Distributed Design
  (presi dal vecchio sito Readymag di Francesca). Niente riquadri grigi.
  Cliccando un premio si apre la pagina del progetto; dentro la pagina c'è il link al sito
  ufficiale del premio:
  - Compasso d'Oro Young: https://www.adi-design.org/xxix-compasso-d-oro.html
  - James Dyson Award: https://www.jamesdysonaward.org/it-IT/2024/project/staineraser
  - Distributed Design Award (2023): https://distributeddesign.eu/and-the-winners-of-the-2023-distributed-design-awards-are/
- Pagine progetto con testi e immagini dal vecchio sito Readymag
  (https://readymag.website/u1249454974/4776211/), stesso stile di OffSisters e Piano B.
- Incontri (tesi magistrale 2025) e Breafit (2023, con Spark Reply) NON sono sotto NDA:
  hanno la loro pagina come gli altri progetti.
- Pandistelle e Prestige Italia: solo una riga di testo in home (nessuna immagine).
- La coroncina che camminava è stata tolta (dic 2026): resta ferma accanto al nome.
- Pagina OffSisters: copertina = foto del cerchio di squadra (`offsisters/cerchio.jpg`);
  sezione "On Instagram" con 4 reel scelti da Francesca dentro dei telefoni disegnati.
  Il video è quello vero di Instagram (incorporato, non scaricato: se il reel viene cancellato
  sparisce anche dal sito); sopra è disegnata da noi l'interfaccia scura dei Reel
  (scritta Reels, icone, foto profilo `offsisters/avatar.jpg`, didascalia in inglese).
- Schede progetto in home nello stile del riquadro "Some more" (bordo nero, foto, titolo grande):
  OffSisters a tutta larghezza in cima, gli altri a mezza larghezza, Some more a tutta larghezza in fondo.
  Il blocco nero "Featured case study" nella Career è stato tolto.
- Pagina OffSisters: eventi e kit/merch sono schede cliccabili che aprono una finestra a comparsa
  con foto e breve descrizione (testi dalla presentazione 2026). Foto in `assets/img/offsisters/eventi/`,
  prese dalla cartella "OFFSISTERS/materiale per sito" sulla Scrivania. Eventi: Offlympics, GGWCup,
  workshop con Scomodo, Back to the Street, Spazio Sammartini, GirlPower Copenhagen, One More Game.
  Il logo orizzontale è stato tolto (non piaceva). Le foto delle finestre hanno misure scritte
  nell'HTML e si caricano appena si passa sopra la scheda.
- I link a style.css e script.js hanno `?v=data`: quando si cambiano, aggiornare il numero
  così i visitatori non vedono la versione vecchia.
- Nella Career non compare più la fotina al passaggio del mouse.
- Cliccando Piano B nella Career si apre `piano-b.html` (WAVE by Vento, Green&Blue
  Festival 2026, La Terra chiamò senza foto per ora).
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
- `stain-eraser.html`, `virgilio.html`, `incontri.html`, `breafit.html`, `my-sandy-friend.html`, `b-cube.html`, `some-more.html` – pagine progetto
- `style.css` – grafica (colori, font, spaziature)
- `script.js` – piccole animazioni e menù su telefono
- `assets/fonts/` – font Alte Haas Grotesk
- `assets/img/corona.svg` – coroncina (icona del sito e logo)
- `assets/img/corona.png` – coroncina ritagliata dal CV in alta risoluzione
- `assets/img/francesca.jpg` – foto presa dal CV
- `assets/img/offsisters/`, `assets/img/pianob/` – foto delle pagine progetto
- `assets/img/premi/` – loghi ufficiali dei premi
- `assets/img/progetti/` – immagini delle pagine progetto (dal vecchio sito Readymag)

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
- Distributed Design Award: sul sito ora c'è 2023 (come la pagina ufficiale); nel CV c'è 2024,
  da correggere nel CV.
- Foto per La Terra chiamò; ruolo preciso di Francesca nei singoli progetti Piano B.
- Eventuali immagini per Pandistelle (Barilla) se si vuole una pagina anche per lui.
- Decidere lingua del sito (inglese, italiano o entrambe).
- Decidere se mostrare il numero di telefono pubblicamente.
- Rimettere il "Download CV" con un PDF senza numero di telefono.
- Some more: copertina = pagina rossa serigrafata del libro (`cover/more-libro.jpg`). In cima alla
  sezione Book c'è lo stop motion ripreso da Readymag: 10 foto in `assets/img/progetti/more/stop/`
  che si alternano ogni 0,5 secondi (tolta la foto ravvicinata che faceva un lampo) (si ferma quando non è visibile).
