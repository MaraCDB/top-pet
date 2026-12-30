# Top-Pet

Scegli, coccola e gioca! Un animaletto virtuale da accudire, per bambini dai 7 anni che sanno leggere.

Indirizzo: https://lab.maramelchiori.it/top-pet/

## Che cosa c'è

- Sei animaletti: gatto, cane, tartaruga, coniglio, criceto e pappagallino, con nome e colore.
- Pappa, bagno, palla, nanna, volo e foto. Le barre dei bisogni calano piano e si fermano: l'animaletto non si ammala mai.
- Trentanove vestiti (testa, occhi, corpo, mano) e tredici travestimenti, da sbloccare con i cuori.
- A 100 cuori ogni animaletto riceve il **Diploma di migliore amico**: una pergamena da salvare come immagine, che si riapre dal guardaroba.
- Dodici giochi in due livelli (7-9 e 10+ anni) e la **Sfida lampo**: 60 secondi, un errore costa 3 secondi.

## Come si vede

- **Telefono e tablet:** a tutto schermo.
- **Computer:** in un finto telefono o in una console con croce, A e B, a scelta con i pulsanti in alto a destra.
- **Dentro Top Pop Ville:** senza cornice, con le sole specie sbloccate. Vedi `integrazione/`.

Il premio sono i cuori e non le stelle, perché in Top Pop Ville le stelle indicano l'amicizia con un abitante. Nel codice e nei salvataggi il campo si chiama ancora `stars`.

Nessun account, nessuna pubblicità, nessun dato inviato. I dati salvati stanno nel browser, sotto queste chiavi:

- `toppet.v1`: i salvataggi del gioco;
- `toppet.cornice`: la cornice scelta al computer;
- `top-pet:parents`, solo con `?app=1`: il timer dell'area genitori;
- `top-pet:app`, solo con `?app=1`: ricorda che il gioco è stato aperto come app. È in `sessionStorage` e sparisce quando si chiude la scheda; le altre sono in `localStorage`.

## Struttura

| Percorso | Contenuto |
|---|---|
| `site/index.html` | pagina e stili |
| `site/pet.js` | disegni: animaletti, accessori, cibi, icone |
| `site/azione.js` | gelato al volo, segui la strada, corsa, labirinto |
| `site/giochi.js` | giochi di testa, Sfida lampo e menu |
| `site/cornice.js` | cornici al computer e tasti della console |
| `site/incorporato.js` | collegamento con il gioco che lo ospita |
| `site/game.js` | stato, bisogni, attività, suoni |
| `site/parents.js` | collegamento con l'area genitori |
| `site/parents-area/` | area genitori, copiata dal progetto `parents-area`: non si modifica qui |
| `site/sw.js` | uso senza rete |
| `assets/` | logo |
| `integrazione/` | protocollo, ponte per Top Pop Ville, script di copia, pagina di prova e prompt |
| `parents-area.json` | dove va la copia dell'area genitori |
| `test/` | prove automatiche |
| `publish.json` | scheda per lo scaffale del Lab |

È un sito statico, senza build né dipendenze.

## Provarlo in locale

```
npx serve site
```

Per eseguire le prove automatiche, dalla cartella principale (serve Node 22):

```
node --test
```

## Area genitori

Il lucchetto nella home si apre tenendolo premuto per 2 secondi e chiede una moltiplicazione. La stessa domanda compare prima di "Torna al Lab". Il tasto "Indietro" del browser o del telefono, invece, fa uscire dal gioco senza la domanda, perché non si può bloccare in modo affidabile.

Il timer del tempo di gioco c'è solo quando il gioco si apre con `?app=1`. Lo fanno l'app e l'icona del gioco installato dal sito (`start_url` in `site/manifest.webmanifest`). Chi apre l'indirizzo normale nel browser non ha il timer. Per provarlo in locale basta aggiungere `?app=1` all'indirizzo: vale finché la scheda del browser resta aperta.

Dentro Top Pop Ville l'area genitori non c'è: lo script di copia la lascia fuori.

Per aggiornare la copia, dalla cartella del progetto `parents-area`:

```
node sync.mjs ../top-pet
```

Poi controllare che i file usati dal gioco siano in `FILES` in `site/sw.js`, aumentare il numero in `CACHE` e fare il commit.

## Aggiungere un animale al Lab

1. In `site/pet.js`: una voce in `KINDS` (nome, tre nomi suggeriti, verso, tre colori) e il disegno in `pet()`.
2. In `site/giochi.js`: la parola italiana e inglese in `TUTTE`.
3. Controllare la home: oggi è pensata per sei animali.

Top Pop Ville non lo mostra: ha un elenco suo e una copia che si aggiorna solo a mano. Gli identificativi già usati non si rinominano, perché i salvataggi dipendono da quelli.

## Pubblicare

Ogni push su `main` va online da solo in circa 2 minuti. Se si aggiunge o si rinomina un file, aggiornare l'elenco `FILES` in `site/sw.js` e aumentare il numero in `CACHE`.

Per togliere l'etichetta "in sviluppo" dallo scaffale: `"inDevelopment": false` in `publish.json`.

## Caratteri

Bagel Fat One e Lexend, licenza SIL Open Font License 1.1 (testi in `site/font/`).
