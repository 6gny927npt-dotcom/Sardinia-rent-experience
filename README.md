# Sardinia Rent Experience — sito web

Sito statico (HTML + CSS + JavaScript, nessuna installazione richiesta), ricostruito a partire dal codice originale.

## Struttura
```
js/data.js      TUTTI i contenuti: case, servizi, foto, escursioni, contatti, indirizzo del sito (SITE.url)
js/data-en.js   traduzioni inglesi dei testi di data.js
js/app.js       modelli delle pagine e comportamenti (caroselli, filtri, form, prenotazione, lingua)
css/style.css   stile grafico (colori in cima al file, in :root)
build.js        GENERA tutte le pagine HTML, sitemap.xml, robots.txt e 404.html
```

## Dopo ogni modifica ai contenuti
```
node build.js
```
Rigenera tutte le pagine (italiano e inglese) a partire da `data.js` e `data-en.js`.
Le pagine generate (`index.html`, `case/`, `en/`, `esperienze/`, ecc.) non vanno modificate a mano.
Su Netlify o Cloudflare Pages si può impostare `node build.js` come comando di build.

## Provarlo in locale
```
python3 -m http.server 8000
```
e vai su http://localhost:8000

## Pagine (una pagina vera per ogni indirizzo, utile per Google)
| Italiano | Inglese |
|---|---|
| `/` | `/en/` |
| `/case/shardana-house/` (una per casa) | `/en/homes/shardana-house/` |
| `/esperienze/` | `/en/experiences/` |
| `/chi-siamo/` | `/en/about-us/` |
| `/contatti/` | `/en/contact/` |
| `/lavora-con-noi/` | `/en/work-with-us/` |

L'indirizzo di ogni casa nasce dal suo nome (es. "Rotondo Apartment" → `rotondo-apartment`).
I vecchi indirizzi con `#` (es. `#casa-shardana`) portano automaticamente alla pagina nuova.

## SEO
- Ogni pagina ha titolo, descrizione, link canonico, versioni IT/EN collegate (hreflang) e anteprima per social e WhatsApp.
- Dati strutturati schema.org: azienda (LodgingBusiness), ogni casa (House/Apartment), percorso di navigazione.
- `sitemap.xml` e `robots.txt` usano `SITE.url` in `data.js`.
- Lingua: chi non ha ancora scelto viene portato alla versione nella lingua del suo browser; la scelta col pulsante IT/EN viene ricordata. I motori di ricerca non vengono reindirizzati.
- Dopo la messa online: registrare il sito su Google Search Console e inviare `sitemap.xml`.

## Come modificare i contenuti
Tutto è in `js/data.js` (e la traduzione in `js/data-en.js`). Per aggiungere una casa copia un blocco `{ slug: ..., }` dentro `STRUTTURE`, poi esegui `node build.js`.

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
