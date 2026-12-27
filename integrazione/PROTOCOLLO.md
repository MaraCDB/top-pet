# Top-Pet dentro un altro gioco: protocollo versione 1

Top-Pet si apre in un `iframe` dello stesso sito, con `index.html#incorporato`. I messaggi passano con `postMessage` e hanno sempre `type` e `version: 1`. Ognuno dei due controlla origine e mittente.

## Da Top-Pet al gioco

| `type` | Contenuto | Quando |
|---|---|---|
| `top-pet:ready` | `catalog`: `species`, `colors`, `wear`, `games` | è pronto; si ripete finché non riceve `open` |
| `top-pet:state` | `state` | a ogni cambiamento, al massimo ogni 400 ms |
| `top-pet:close` | `state` finale | si torna a casa: togliere l'`iframe` |
| `top-pet:error` | `code`: `version`, `open`, `state` | richiesta non valida |

## Dal gioco a Top-Pet

| `type` | Contenuto |
|---|---|
| `top-pet:open` | `state` (o `null`), `species` sbloccate, `wear` e `games` permessi (assenti = tutti), `pet` toccato (assente = cuccia), `sound`, `reducedMotion` |
| `top-pet:key` | `key`: `ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`, `a`, `b`; `down`: premuto o rilasciato |
| `top-pet:pause` | `on` |
| `top-pet:close` | chiede di salvare e chiudere |

## Regole

- Chi ospita conserva `state` così com'è e legge solo `sel` e `pets`. In questa modalità Top-Pet non usa mai `localStorage`.
- Un pet è adottato quando `pets[specie].at` è maggiore di 0. Ce n'è uno per specie.
- Il pet che segue il giocatore è `sel`; il suo colore è `catalog.colors[sel][pets[sel].col]`.
- Specie e vestiti sconosciuti o non permessi restano nello stato, ma non si vedono, nemmeno in Memory, Ombre e Inglese.
- Uno stato rovinato viene corretto: Top-Pet si apre comunque.
- Gli identificativi non si rinominano e non si riusano.

Identificativi attuali:

- **specie:** `gatto`, `cane`, `tartaruga`, `coniglio`, `criceto`, `pappagallo`
- **giochi:** `lampo`, `gelato`, `traccia`, `corsa`, `labirinto`, `memory`, `musica`, `nascondino`, `inglese`, `orologio`, `forme`, `ombre`, `riciclo`
- **vestiti:** elenco `WEAR` in `site/game.js`

## Provarlo

Dalla cartella `top-pet`: `npx serve .`, poi aprire `/integrazione/prova`. Simula la casa di Top Pop Ville, le specie sbloccate e i tasti della console.
