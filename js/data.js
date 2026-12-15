/* =========================================================
   Sardinia Rent Experience — DATI DEL SITO
   Modifica qui testi, foto, servizi e link di prenotazione.
   Non serve toccare app.js per aggiungere o cambiare una casa.
   ========================================================= */

const SITE = {
  nome: "Sardinia Rent Experience",
  // Indirizzo del sito online (serve a Google: sitemap, link canonici, anteprime). Dopo averlo cambiato, rigenera le pagine (vedi README)
  url: "https://www.sardiniarentexperience.com",
  motto: "I tuoi compagni di viaggio alla scoperta dell'isola",
  intro:
    "Case vacanza selezionate nel Nord-Est della Sardegna, vicino alle spiagge più belle, con host dedicati ed escursioni esclusive per vivere un'esperienza autentica tra mare, natura e relax.",
  logo: "img/logo-320.png",
  heroImage: "img/shardana/esterni-01.jpg",
  telefono: "+39 379 195 0214",
  email: "sardiniarentexperience@gmail.com",
  whatsappNumero: "393791950214",
  indirizzo: "Via Parigi, 1 — Budoni (SS)",
  mappa: "https://maps.google.com/maps?q=Via+Parigi,+1+Budoni,+Sardegna",
  orari: "Lunedì – Domenica, 9:00 – 22:00",
  facebook: "https://www.facebook.com/sardiniarentexperience",
  instagram: "https://www.instagram.com/sardiniarentexperience/",
  annoFondazione: 2021,
  // Le recensioni restano nascoste finché non inserisci quelle vere (vedi RECENSIONI sotto)
  mostraRecensioni: false,
};

const OCTORATE = (codice, room) =>
  `https://book.octorate.com/octobook/site/reservation/calendar.xhtml?codice=${codice}&room=${room}`;
const IMG = (id) => `https://i.imgur.com/${id}`;

/* composizione: camere, letti, bagni ecc. (mostrati con icone nella pagina della casa; se manca, la sezione non compare)
   tag usati dai filtri: piscina, vista-mare, giardino, fronte-mare */
const STRUTTURE = [
  {
    slug: "shardana",
    nome: "Shardana House",
    localita: "Budoni",
    ospiti: 8,
    composizione: ["3 camere matrimoniali", "Divano letto in soggiorno", "2 bagni con doccia", "Doccia esterna", "Cucina living con vista mare", "Ampia terrazza", "Ampio giardino"],
    tag: ["giardino-privato", "vista-mare", "giardino", "fronte-mare"],
    breve:
      "Villetta con vista unica sul mare e ampio giardino privato, ideale per famiglie e gruppi in cerca di una posizione esclusiva tra comfort e tranquillità.",
    descrizione:
      "Villetta fronte mare con giardino privato, ideale per un'esperienza unica a contatto con la natura. Accesso diretto alla spiaggia e panorama mozzafiato sul mare. Perfetta per famiglie che cercano il massimo del comfort e della tranquillità.",
    // Foto nella cartella img/shardana.
    // "anteprima" = le foto del carosello nella scheda in home (la prima è la copertina).
    // "foto" = tutte le foto, nell'ordine della galleria nella pagina della casa.
    anteprima: ["esterni-01", "esterni-07", "esterni-03", "esterni-02", "esterni-06", "interni-03", "interni-02"].map((f) => `img/shardana/${f}.jpg`),
    foto: [
      "esterni-01", "esterni-07", "esterni-03", "esterni-02", "esterni-06", "esterni-05", "esterni-04", "esterni-08", "esterni-09",
      "interni-03", "interni-08", "interni-02", "interni-06", "interni-01", "interni-04", "interni-05", "interni-07",
    ].map((f) => `img/shardana/${f}.jpg`),
    servizi: ["Wi-Fi", "Vista mare", "Accesso alla spiaggia", "Giardino privato", "Aria condizionata", "Smart TV", "2 bagni", "Barbecue", "Cucina attrezzata", "Animali ammessi"],
    prenota: OCTORATE("503660", "770505"),
  },
  {
    slug: "conchiglia",
    nome: "Conchiglia House",
    localita: "Budoni",
    ospiti: 6,
    composizione: ["2 camere matrimoniali", "Divano letto in soggiorno", "1 bagno con doccia", "Doccia esterna", "Cucina living", "Patio con terrazza esterna", "Giardino privato", "Vista giardino"],
    tag: ["giardino-privato", "giardino"],
    breve: "Casa luminosa a contatto con la natura, perfetta per chi cerca comfort e tranquillità vicino al mare.",
    descrizione:
      "Conchiglia House ti accoglie per la tua vacanza estiva a contatto con la natura. Una casa luminosa, perfetta per chi cerca comfort e tranquillità vicino al mare.\n\n" +
      "**Camere da letto.** Due camere matrimoniali spaziose, con letti confortevoli e biancheria inclusa, armadi e finestre che garantiscono luce naturale.\n\n" +
      "**Zona living.** Ampia e dotata di un comodo divano letto, ideale per rilassarsi.\n\n" +
      "**Cucina.** Completamente attrezzata con frigorifero, freezer, piano cottura, microonde e tutto il necessario.\n\n" +
      "**Spazi esterni.** Patio attrezzato con tavolo e sedie, barbecue e giardino privato per prendere il sole o cenare sotto le stelle. All'esterno è presente anche la lavatrice.\n\n" +
      "**Bagno.** Doccia, lavabo, WC e bidet, con asciugamani e prodotti da bagno a disposizione.",
    // Foto nella cartella img/conchiglia ("anteprima" = scheda in home, "foto" = galleria completa).
    anteprima: ["esterni-02", "esterni-01", "esterni-03", "interni-01", "interni-04", "interni-05"].map((f) => `img/conchiglia/${f}.jpg`),
    foto: ["esterni-02", "esterni-01", "esterni-03", "interni-01", "interni-02", "interni-03", "interni-04", "interni-05"].map((f) => `img/conchiglia/${f}.jpg`),
    servizi: ["Wi-Fi", "Giardino privato", "Patio con barbecue", "Aria condizionata", "TV", "Cucina completa", "Lavatrice", "Vicino al mare", "Animali ammessi"],
    prenota: OCTORATE("970007", "770658"),
  },
  {
    slug: "seadas",
    nome: "Seadas House",
    localita: "Budoni",
    ospiti: 4,
    composizione: ["1 camera matrimoniale", "Divano letto matrimoniale in salotto", "1 bagno", "Doccia esterna", "Cucina living", "Vista giardino"],
    tag: ["giardino"],
    breve: "Accogliente appartamento immerso nel verde a pochi metri dal mare, ideale per coppie e piccoli gruppi in cerca di relax e natura.",
    descrizione:
      "Accogliente appartamento immerso nel verde a pochi metri dal mare, in posizione strategica per visitare le numerose spiagge della zona. Ideale per coppie e piccoli gruppi in cerca di relax e natura.",
    anteprima: ["esterni-01", "esterni-02", "esterni-03", "esterni-04", "esterni-06", "interni-01", "interni-02"].map((f) => `img/seadas/${f}.jpg`),
    foto: ["esterni-01", "esterni-02", "esterni-03", "esterni-04", "esterni-05", "esterni-06", "esterni-07", "esterni-08", "interni-01", "interni-04", "interni-03", "interni-05", "interni-02", "interni-06", "interni-07"].map((f) => `img/seadas/${f}.jpg`),
    servizi: ["Wi-Fi", "Giardino con prato", "Patio coperto", "Terrazzino con lettino", "Barbecue", "Aria condizionata", "TV", "Cucina con microonde", "Divano letto", "Parcheggio", "Vicino al mare", "Animali ammessi"],
    prenota: OCTORATE("307691", "793140"),
  },
  {
    slug: "mirto",
    nome: "Mirto House",
    localita: "Budoni",
    ospiti: 6,
    composizione: ["2 camere matrimoniali", "Divano letto matrimoniale in soggiorno", "1 bagno", "Doccia esterna", "Cucina living con salotto", "Giardino privato"],
    tag: ["giardino-privato", "giardino"],
    breve: "Appartamento spazioso immerso nella pineta, a soli 100 metri dal mare, con giardino privato e patio.",
    descrizione:
      "Splendido appartamento a soli 100 metri dal mare, all'interno di un villaggio residenziale privato in pineta. In zona strategica per raggiungere oltre 100 spiagge in circa 20 minuti. Circondata dalla vegetazione mediterranea, Mirto House è il rifugio ideale per chi cerca tranquillità, natura e comfort, con la spiaggia raggiungibile a piedi.",
    anteprima: ["esterni-01", "esterni-02", "esterni-03", "esterni-04", "interni-01", "interni-02", "interni-03"].map((f) => `img/mirto/${f}.jpg`),
    foto: ["esterni-01", "esterni-02", "esterni-03", "esterni-04", "interni-01", "interni-02", "interni-06", "interni-07", "interni-03", "interni-04", "interni-05", "interni-08"].map((f) => `img/mirto/${f}.jpg`),
    servizi: ["Wi-Fi", "100 m dal mare", "Giardino privato", "Patio coperto con barbecue", "Cucina attrezzata con forno", "Aria condizionata", "TV", "Animali ammessi"],
    prenota: OCTORATE("319410", "770706"),
  },
  {
    slug: "vermentino",
    nome: "Vermentino House",
    localita: "Budoni",
    ospiti: 4,
    composizione: ["1 camera matrimoniale", "Divano letto matrimoniale in salotto", "1 bagno", "Doccia esterna", "Cucina living", "Vista giardino"],
    tag: ["giardino"],
    breve: "Appartamento a pochi metri dal mare con ampia terrazza esterna e giardino condiviso.",
    descrizione:
      "Appartamento a pochi metri dal mare con ampia terrazza esterna e giardino condiviso, ideale per scoprire tutte le meravigliose spiagge della zona. Perfetto per chi desidera una posizione strategica per esplorare la costa.",
    anteprima: ["esterni-01", "esterni-02", "esterni-03", "interni-01", "interni-02", "interni-03", "interni-04"].map((f) => `img/vermentino/${f}.jpg`),
    foto: ["esterni-01", "esterni-02", "esterni-03", "interni-01", "interni-02", "interni-04", "interni-06", "interni-05", "interni-03", "interni-07"].map((f) => `img/vermentino/${f}.jpg`),
    servizi: ["Wi-Fi", "Vicino alla spiaggia", "Giardino condiviso", "Terrazza con salottino esterno", "Patio coperto", "Barbecue", "Divano letto", "Cucina con microonde", "Aria condizionata", "TV", "Parcheggio", "Animali ammessi"],
    prenota: OCTORATE("732412", "793161"),
  },
  {
    slug: "carasau",
    nome: "Carasau House",
    localita: "Budoni",
    ospiti: 4,
    composizione: ["1 camera matrimoniale", "Divano letto matrimoniale in salotto", "1 bagno", "Doccia esterna", "Cucina living", "Vista giardino"],
    tag: ["giardino"],
    breve: "Appartamento a pochi metri dal mare con ampia terrazza e giardino condiviso, base perfetta per famiglie.",
    descrizione:
      "Appartamento a pochi metri dal mare con ampia terrazza esterna e giardino condiviso, ideale per scoprire tutte le meravigliose spiagge della zona. Una base perfetta per famiglie che vogliono unire il relax all'esplorazione della costa.",
    anteprima: ["esterni-00", "esterni-01", "esterni-02", "esterni-03", "interni-01", "interni-02"].map((f) => `img/carasau/${f}.jpg`),
    foto: ["esterni-00", "esterni-01", "esterni-02", "esterni-03", "interni-01", "interni-03", "interni-04", "interni-02", "interni-05"].map((f) => `img/carasau/${f}.jpg`),
    servizi: ["Wi-Fi", "Vicino alla spiaggia", "Giardino condiviso", "Terrazza con salottino esterno", "Patio coperto", "Barbecue", "Cucina con microonde", "Aria condizionata", "TV", "Parcheggio", "Animali ammessi"],
    prenota: OCTORATE("926167", "793094"),
  },
  {
    slug: "the-view",
    nome: "The View House",
    localita: "Budoni",
    ospiti: 4,
    tag: ["giardino-privato", "vista-mare", "giardino"],
    breve: "Appartamento con vista unica sul mare raggiungibile tramite giardino privato, per vivere a pieno i colori della zona.",
    descrizione:
      "The View House è il rifugio perfetto per chi desidera svegliarsi con una vista straordinaria sul mare della Sardegna. L'appartamento offre una prospettiva privilegiata sulla costa, accessibile direttamente dal giardino privato.\n\n" +
      "**Posizione.** Il mare si raggiunge attraverso il giardino privato, e la vista panoramica è visibile da quasi ogni angolo della casa.\n\n" +
      "**Spazi esterni.** Il giardino è arredato con tavoli e posti a sedere, perfetto per cene al tramonto o un caffè con lo sguardo sull'orizzonte. Un percorso privato conduce verso il mare.\n\n" +
      "**Interni.** Camere confortevoli, cucina moderna completamente attrezzata e zona living pensata per godersi la vista.\n\n" +
      "**Ideale per** coppie e piccoli gruppi che cercano privacy e un contatto autentico con il mare.",
    // Vecchie foto Imgur: tko56xP, H6CQUAC, QwwZ7e0, 3FBdq1F, AHbexqI, GdhTFks
    anteprima: ["esterni-08", "esterni-06", "esterni-07", "esterni-04", "interni-01", "interni-02"].map((f) => `img/the-view/${f}.jpg`),
    foto: ["esterni-08", "esterni-06", "esterni-07", "esterni-04", "interni-01", "interni-02"].map((f) => `img/the-view/${f}.jpg`),
    servizi: ["Wi-Fi", "Aria condizionata", "Cucina con forno e piano a induzione", "Vista mare tra i pini", "Giardino privato in pineta", "Accesso al mare", "Terrazza con tavolo da pranzo", "Barbecue in muratura", "TV", "Divano", "Parcheggio", "Animali ammessi"],
    prenota: null, // aggiungi il link Octorate quando disponibile
  },
  {
    slug: "central",
    nome: "Central House",
    localita: "San Teodoro",
    ospiti: 4,
    tag: ["giardino-privato", "giardino"],
    breve: "Nel cuore di San Teodoro, a pochi passi da locali, ristoranti e negozi, con veranda coperta e giardino curato.",
    descrizione:
      "Central House è la casa ideale per vivere San Teodoro senza bisogno dell'auto: in pieno centro, a pochi passi da locali, ristoranti, negozi e dalla vita serale del paese, con le spiagge più famose della zona raggiungibili in pochi minuti.\n\n" +
      "**Camera da letto.** Camera matrimoniale luminosa con aria condizionata, armadio e biancheria inclusa.\n\n" +
      "**Zona living.** Soggiorno accogliente con divano letto, tavolo da pranzo e TV, arredato con i colori del mare.\n\n" +
      "**Cucina.** Completamente attrezzata con piano cottura a gas, forno, frigorifero e tutto il necessario per cucinare in vacanza.\n\n" +
      "**Spazi esterni.** Veranda coperta con tavolo e sedie per pranzi e cene all'aperto, circondata da un giardino con siepi e bouganville. Ingresso indipendente con cancello.\n\n" +
      "**Bagno.** Doccia, lavabo, WC e bidet, con asciugamani e prodotti da bagno a disposizione.\n\n" +
      "**Ideale per** coppie e piccole famiglie che vogliono avere tutto a portata di mano, tra mare e movida.",
    anteprima: ["esterni-01", "interni-01", "interni-02", "interni-03", "interni-04"].map((f) => `img/central/${f}.jpg`),
    foto: ["esterni-01", "interni-01", "interni-02", "interni-03", "interni-04"].map((f) => `img/central/${f}.jpg`),
    servizi: ["Wi-Fi", "In centro a San Teodoro", "Veranda coperta con tavolo", "Giardino", "Aria condizionata", "TV", "Cucina con forno e piano a gas", "Divano letto", "Bagno con doccia", "Vicino a ristoranti e locali", "Animali ammessi"],
    prenota: null, // aggiungi il link Octorate quando disponibile
  },  {
    slug: "rotondo",
    nome: "Rotondo Apartment",
    localita: "Porto Rotondo",
    ospiti: 2,
    tag: ["vista-mare"],
    breve: "Appartamento per due nel centro di Porto Rotondo, con terrazzino coperto affacciato sul mare.",
    descrizione:
      "Rotondo Apartment è il nido perfetto per una vacanza di coppia a Porto Rotondo: un appartamento luminoso in posizione centrale, a pochi passi dalla piazzetta, dal porto turistico, da ristoranti e negozi, con una splendida vista sul mare e sulle colline della Gallura.\n\n" +
      "**Vista mare.** Dalla porta finestra del soggiorno si esce sul terrazzino coperto, arredato con tavolino e sedute: il posto ideale per la colazione o un aperitivo al tramonto guardando il golfo.\n\n" +
      "**Camera da letto.** Camera matrimoniale accogliente, con biancheria inclusa e una finestra che si apre sul verde.\n\n" +
      "**Zona living e cucina.** Soggiorno con divano e tavolo da pranzo, angolo cottura completo di forno, piano a induzione, frigorifero e macchina del caffè.\n\n" +
      "**Bagno.** Box doccia, lavabo, WC e bidet, con asciugamani e prodotti da bagno a disposizione.\n\n" +
      "**Ideale per** coppie che vogliono godersi il mare e la vita di Porto Rotondo senza rinunciare alla tranquillità.",
    anteprima: ["interni-01", "interni-02", "interni-03"].map((f) => `img/rotondo/${f}.jpg`),
    foto: ["interni-01", "interni-02", "interni-03"].map((f) => `img/rotondo/${f}.jpg`),
    servizi: ["Wi-Fi", "Vista mare", "Terrazzino coperto con tavolo", "In centro a Porto Rotondo", "Aria condizionata", "TV", "Cucina con forno e piano a induzione", "Macchina del caffè", "Bagno con doccia", "Vicino a ristoranti e locali", "Animali ammessi"],
    prenota: null, // aggiungi il link Octorate quando disponibile
  },

];

/* Filtri mostrati in home: [chiave, etichetta, funzione di confronto] */
/* Punti di forza mostrati sotto l'apertura della home (solo informativi).
   Icone disponibili: mare, casa, zampa, barca, chat, chiave */
const PUNTI_FORZA = [
  ["mare", "Vicino al mare", "Spiagge raggiungibili in pochi minuti"],
  ["casa", "Case selezionate", "Curate nei dettagli, con giardino o terrazza"],
  ["zampa", "Animali ammessi", "In tutte le nostre case"],
  ["barca", "Gommoni e kayak", "Con o senza skipper, a Maddalena, Tavolara e Orosei"],
  ["chat", "Host locali", "Assistenza su WhatsApp prima e durante il soggiorno"],
  ["chiave", "Prenotazione diretta", "Nessun intermediario, parli con noi"],
];

/* Località: se le case sono in più paesi compaiono in automatico la scelta in home e i filtri */
const LOCALITA = [...new Set(STRUTTURE.map((s) => s.localita))];
const slugLoc = (l) => l.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const FILTRI = [
  ["tutte", "Tutte", () => true],
  ...(LOCALITA.length > 1 ? LOCALITA.map((l) => [slugLoc(l), l, (s) => s.localita === l]) : []),
  ["giardino-privato", "Giardino privato", (s) => s.tag.includes("giardino-privato")],
  ["vista-mare", "Vista mare", (s) => s.tag.includes("vista-mare")],
];

/* Pagina Esperienze: noleggi (gommoni, kayak) e destinazioni */
const NOLEGGI = [
  {
    id: "gommoni",
    kicker: "Con e senza skipper",
    nome: "Noleggio gommoni",
    motto: "La libertà di esplorare il mare più bello del mondo.",
    testo:
      "Esperienze indimenticabili tra acque cristalline e paesaggi mozzafiato. Scegli se guidare in autonomia, anche senza patente nautica, o farti accompagnare da uno skipper esperto che conosce ogni caletta.",
    punti: [
      "Gommoni moderni e sicuri",
      "Con o senza skipper, tu scegli",
      "Itinerari su misura",
      "Assistenza prima, durante e dopo il noleggio",
      "Carburante escluso",
    ],
    whatsapp: "Ciao! Vorrei informazioni sul noleggio di un gommone.",
    bottone: "Chiedi disponibilità",
  },
  {
    id: "kayak",
    kicker: "Esplora. Rilassati. Vivi l'esperienza.",
    nome: "Noleggio kayak",
    motto: "La tua avventura inizia qui!",
    testo:
      "Kayak gonfiabile biposto, stabile e sicuro: perfetto per esplorare le coste della Sardegna in tranquillità, tra calette e acque trasparenti.",
    punti: [
      "Giubbotti salvagente inclusi",
      "Pagaie leggere e resistenti",
      "Borsa waterproof per i tuoi oggetti",
      "Mappa con itinerari e calette da non perdere",
      "Consegna e ritiro in spiaggia o presso la tua struttura",
    ],
    dove: "Matta e Peru, Budoni (SS)",
    volantino: "img/escursioni/volantino-kayak.jpg",
    whatsapp: "Ciao! Vorrei informazioni sul noleggio del kayak.",
    bottone: "Prenota il kayak",
  },
];

const ESCURSIONI = [
  {
    nome: "Arcipelago della Maddalena",
    foto: "img/escursioni/maddalena-gommone.jpg",
    descrizione:
      "Una giornata tra acque cristalline e isole incontaminate: calette esclusive, spiagge bianchissime e angoli di mare raggiungibili solo dal mare.",
  },
  {
    nome: "Area marina di Tavolara e Molara",
    foto: "img/escursioni/tavolara-gommone.jpg",
    descrizione:
      "Partenza alle 9:00 e rientro alle 18:00, per vivere al meglio i colori che quest'isola magica sa regalare.",
    orari: "9:00 – 18:00",
  },
  {
    nome: "Golfo di Orosei",
    foto: "img/escursioni/orosei-gommone.jpg",
    descrizione:
      "Alte falesie, grotte marine e spiagge selvagge: Cala Luna, Cala Mariolu, Cala Goloritzé e molto altro.",
  },
];

/* ATTENZIONE: le recensioni del vecchio sito erano testi d'esempio.
   Inserisci qui recensioni reali (es. da Booking, Airbnb, Google) e poi
   imposta SITE.mostraRecensioni = true. */
const RECENSIONI = [
  // { testo: "...", autore: "...", provenienza: "...", struttura: "Shardana House" },
];
