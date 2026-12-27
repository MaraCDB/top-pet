# Prompt per Top Pop Ville

Da incollare in Claude Code, aperto nella cartella `top-pop`, dopo la chiusura della F2. La cartella `top-pet` deve stare accanto.

```
Dobbiamo integrare Top-Pet, il minigioco dei pet, in Top Pop Ville. È nel repository accanto,
../top-pet, già pronto per essere incorporato: leggi README.md e integrazione/PROTOCOLLO.md.

PRIMA DI TUTTO
Leggi CLAUDE.md, docs/game-notes.md, docs/content/world-ideas.md (sezione pet), il design doc,
il piano e, su Archivist (progetto top-pop), le voci home-and-pets e top-pop-ville-overview.
Se la F2 non è chiusa, fermati e dimmelo.
In questa sessione scrivi solo documenti e piano: nessun codice prima del sì di Mara.

DECISIONI GIÀ PRESE, da non richiedere
- Animali: gatto, cane, tartaruga, coniglio, criceto, pappagallino.
- Si adottano solo al rifugio, senza monete. Il rifugio sblocca la specie andando avanti nella
  storia; nome e colore si scelgono a casa, in Top-Pet.
- Si possono avere più pet. Toccando un pet in casa, o la cuccia, si apre Top-Pet: lì si
  sceglie con chi giocare e lo si veste. Il pet scelto segue il giocatore in città.
- Le barre dei bisogni ci sono anche qui: calano piano, si fermano e il pet non si ammala mai.
  Nessuna energia che limiti il gioco. Correggi "Nessuna barra che scende" se c'è ancora.
- Il premio di Top-Pet sono i cuori: le stelle restano l'amicizia con gli abitanti.
- In città il pet mostra solo specie e colore, senza vestiti.

COME INTEGRARLO
- ../top-pet è l'unica fonte. La copia si fa con:
  node ../top-pet/integrazione/sync-top-pet.mjs
  Crea public/top-pet (con VERSION.json) e src/top-pet/top-pet-bridge.ts. Mai modificarli a
  mano; escludi public/top-pet da ESLint e dal controllo dei tipi. Aggiornare la copia è sempre
  una scelta, mai automatico.
- Usa openTopPet() e followingPet() del ponte. L'indirizzo parte da import.meta.env.BASE_URL.
  L'iframe si crea solo quando serve e riempie lo schermo del gioco; intanto il 3D si ferma.
- Collega croce, A e B della console a handle.key(), anche il rilascio del tasto.
- I file copiati devono funzionare senza rete insieme a Top Pop Ville.

CATALOGHI SEPARATI
- Il Lab può avere più animali. Specie, vestiti e giochi ammessi in Top Pop Ville stanno in una
  scheda di Top Pop Ville, che li passa a openTopPet(). Il resto non si vede.
- Una specie entra nell'elenco solo se ha storia, sblocco al rifugio e modello 3D che segue il
  giocatore con il colore scelto.
- Un test controlla che ogni specie, vestito e gioco in elenco esista nella copia di Top-Pet.

SALVATAGGI
Lo stato di Top-Pet sta nel salvataggio di Top Pop Ville (top-pop:save), conservato com'è.
I salvataggi già esistenti devono continuare a funzionare. Entra anche nella copia dei progressi.

CONSEGNA
1. Aggiorna i documenti nel repository, poi le pagine del progetto TOP sul Workspace.
2. Scrivi design e piano a fasi, con test: salvataggi vecchi, nessuna specie sbloccata, chiusura
   a metà gioco, ricarica della pagina, senza rete, telefono, tasti della console. Prevedi la
   misura sul Pocophone.
3. Elenca le domande per Mara, con una tua proposta per ognuna. Almeno: in quale uscita arrivano
   i pet; se un pet per specie, come ora in Top-Pet, va bene; quali giochi e vestiti ammettere.
4. Fermati e aspetta il sì di Mara.

Commit con l'identità git di questo computer, senza firme o co-autori Claude. Non fare push
senza chiedere.
```

Dopo il sì, nella stessa sessione: "Mara ha approvato, esegui la prima fase del piano".
