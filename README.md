# Sardinia Rent Experience — sito web

Sito statico (HTML + CSS + JavaScript, nessuna installazione richiesta), ricostruito a partire dal codice originale.

## Struttura
```
index.html      intestazione, menu, footer
css/style.css   stile grafico (colori in cima al file, in :root)
js/data.js      TUTTI i contenuti: case, servizi, foto, escursioni, contatti
js/app.js       logica: pagine, caroselli, filtri, form
```

## Provarlo in locale
Apri `index.html` nel browser, oppure:
```
python3 -m http.server 8000
```
e vai su http://localhost:8000

## Pagine
- `#/` home con filtri (fronte mare, piscina, giardino… e numero ospiti)
- `#/strutture/<nome>` dettaglio casa (es. `#/strutture/shardana`)
- `#/escursioni`, `#/chi-siamo`, `#/contatti`, `#/lavora-con-noi`

## Come modificare i contenuti
Tutto è in `js/data.js`. Per aggiungere una casa copia un blocco `{ slug: ..., }` dentro `STRUTTURE`.

## Da completare
1. **Foto reali**: solo Shardana House ha foto vere; le altre case usano foto segnaposto di Unsplash.
2. **Link di prenotazione**: solo Shardana ha il codice camera Octorate (`roomId: "770505"`). Aggiungi `roomId` alle altre case, altrimenti il link apre il calendario generale.
3. **Dati da verificare** (incoerenze nel vecchio sito):
   - Shardana: la scheda dice 6 ospiti, il dettaglio diceva "2 camere, fino a 4 persone".
   - Mirto: 6 ospiti nella scheda, "fino a 4 persone" nel dettaglio.
   - The View: "Due/tre camere da letto".
   - Prezzo del noleggio gommone senza skipper mancante.
4. **Recensioni**: quelle del vecchio sito erano d'esempio; sono nascoste. Inserisci recensioni reali in `RECENSIONI` e imposta `mostraRecensioni: true`.
5. **Form**: senza server, i form aprono una email già compilata. Per ricevere i messaggi direttamente si può collegare Formspree o Netlify Forms.
6. **Privacy/Cookie policy** e dati legali (P.IVA, CIN/CIR delle strutture) nel footer.

## Pubblicazione
Essendo statico si pubblica gratis su Netlify, GitHub Pages o Cloudflare Pages caricando la cartella.
