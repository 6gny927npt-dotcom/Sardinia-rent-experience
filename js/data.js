/* =========================================================
   Sardinia Rent Experience — DATI DEL SITO
   Modifica qui testi, foto, servizi e link di prenotazione.
   Non serve toccare app.js per aggiungere o cambiare una casa.
   ========================================================= */

const SITE = {
  nome: "Sardinia Rent Experience",
  sottotitolo: "Villette e case nella costa est della Sardegna",
  logo: "https://i.imgur.com/PeSraIq.png",
  email: "info@sardiniarentexperience.com",
  whatsapp: "https://wa.me/message/EII3SRQHAIBXG1",
  // Link base del motore di prenotazione Octorate
  octorateBase: "https://book.octorate.com/octobook/site/reservation/calendar.xhtml?codice=503660",
  heroImage: "https://i.imgur.com/HAim09K.jpeg",
  // Le recensioni restano nascoste finché non inserisci quelle vere (vedi RECENSIONI sotto)
  mostraRecensioni: false,
};

/* Immagini segnaposto: sostituiscile con le foto reali delle case */
const U = (id) => `https://images.unsplash.com/${id}?w=1200&q=75&auto=format&fit=crop`;

const STRUTTURE = [
  {
    slug: "shardana",
    nome: "Shardana House",
    etichetta: "Fronte mare",
    ospiti: 6,
    camere: 2,
    tag: ["fronte-mare", "giardino"],
    breve: "Villetta fronte mare con giardino privato, vista aperta e accesso diretto alla spiaggia.",
    titolo: "La casa dei tuoi sogni, con i piedi nella sabbia e il cuore nel mare",
    descrizione:
      "Immagina di svegliarti con il rumore delle onde, fare colazione sulla terrazza guardando l'orizzonte infinito e scendere in spiaggia in pochi secondi. Shardana House è tutto questo: una villetta luminosa e accogliente, perfetta per chi vuole vivere il mare dalla mattina alla sera.",
    roomId: "770505",
    immagini: [
      { src: "https://i.imgur.com/HAim09K.jpeg", alt: "Vista mare dalla terrazza" },
      { src: "https://i.imgur.com/8L71jcY.jpeg", alt: "Esterno della casa" },
    ],
    servizi: [
      ["🏖️", "Fronte mare", "Accesso diretto alla spiaggia, senza attraversare strade"],
      ["🌅", "Terrazza vista mare", "Perfetta per colazioni, aperitivi e cene sotto le stelle"],
      ["❄️", "Aria condizionata", "In tutti gli ambienti per il massimo comfort"],
      ["📶", "Wi-Fi veloce", "Connessione ad alta velocità in tutta la casa"],
      ["🍳", "Cucina attrezzata", "Tutto il necessario per cucinare come a casa"],
      ["🚙", "Parcheggio privato", "Posto auto riservato e custodito"],
      ["🛏️", "2 camere matrimoniali", "Spaziose e luminose"],
      ["📺", "Smart TV", "Con Netflix e servizi streaming"],
      ["🚿", "Doccia esterna", "Comoda per risciacquarsi dopo il mare"],
      ["🌳", "Giardino privato", "Spazio verde recintato per momenti di relax"],
    ],
  },
  {
    slug: "mirto",
    nome: "Mirto House",
    etichetta: "100 m dal mare",
    ospiti: 6,
    camere: 2,
    tag: ["vicino-mare", "giardino"],
    breve: "Appartamento con giardino privato a pochi passi dalla spiaggia, ideale per famiglie e coppie.",
    titolo: "Praticità e comfort a due passi dal mare",
    descrizione:
      "Perfetta per chi vuole godersi la spiaggia senza rinunciare alla comodità di un appartamento funzionale e ben organizzato. Mirto House è a soli 100 metri dal mare: esci, attraversi la strada e sei già in spiaggia. Ideale per famiglie con bambini o coppie che cercano semplicità e relax.",
    immagini: [
      { src: U("photo-1502672260266-1c1ef2d93688"), alt: "Spiaggia raggiungibile a piedi in 2 minuti" },
      { src: U("photo-1556912173-46c336c7fd55"), alt: "Zona giorno con cucina open space" },
      { src: U("photo-1600596542815-ffad4c1539a9"), alt: "Balcone abitabile per colazioni all'aperto" },
    ],
    servizi: [
      ["📏", "100 m dal mare", "Spiaggia raggiungibile a piedi in 2 minuti"],
      ["🛏️", "2 camere da letto", "Una matrimoniale e una doppia"],
      ["❄️", "Aria condizionata", "In zona living per il massimo comfort"],
      ["🍽️", "Cucina attrezzata", "Con lavastoviglie e tutto il necessario"],
      ["🧺", "Lavatrice", "Per soggiorni più lunghi e pratici"],
      ["📶", "Wi-Fi", "Connessione internet gratuita"],
      ["☕", "Balcone abitabile", "Perfetto per colazioni e cene all'aperto"],
      ["🅿️", "Parcheggio pubblico", "Disponibile nelle immediate vicinanze"],
      ["🌳", "Giardino privato", "Spazio verde recintato per momenti all'aperto"],
    ],
  },
  {
    slug: "conchiglia",
    nome: "Conchiglia House",
    etichetta: "Giardino & Mare",
    ospiti: 6,
    camere: 3,
    tag: ["giardino", "barbecue"],
    breve: "Villetta con giardino privato e area esterna attrezzata, perfetta per serate all'aperto.",
    titolo: "Giardino, veranda e mare a pochi minuti",
    descrizione:
      "Villetta con giardino privato e area esterna attrezzata, ideale per famiglie e gruppi di amici. La veranda coperta è il cuore della casa: pranzi lunghi, grigliate e serate all'aperto.",
    immagini: [
      { src: U("photo-1564013799919-ab600027ffc6"), alt: "Giardino verde a pochi minuti dal mare" },
      { src: U("photo-1600607687939-ce8a6c25118c"), alt: "Veranda coperta per cene all'aperto" },
      { src: U("photo-1600566753190-17f0baa2a6c3"), alt: "Spazi interni luminosi e funzionali" },
    ],
    servizi: [
      ["🌳", "Giardino privato recintato", "Ampio spazio verde per relax e giochi"],
      ["🏡", "Veranda coperta arredata", "Perfetta per pranzi e cene all'aperto"],
      ["🍖", "Barbecue", "Per grigliate in compagnia"],
      ["🛏️", "3 camere da letto", "Spaziose e confortevoli"],
      ["❄️", "Aria condizionata", "In tutti gli ambienti"],
      ["📶", "Wi-Fi", "Connessione veloce gratuita"],
      ["🚙", "Posto auto", "Parcheggio privato riservato"],
      ["🍳", "Cucina accessoriata", "Completa di tutto il necessario"],
    ],
  },
  {
    slug: "seadas",
    nome: "Seadas House",
    etichetta: "Pineta & Mare",
    ospiti: 4,
    camere: 2,
    tag: ["pineta"],
    breve: "Casa immersa nella pineta, a pochi passi dal mare, per chi cerca quiete e ombra naturale.",
    titolo: "Il profumo dei pini e il fresco naturale",
    descrizione:
      "Casa avvolta dal verde della pineta, perfetta per chi ama il profumo dei pini e il fresco naturale. La spiaggia si raggiunge a piedi e la veranda ombreggiata è il posto ideale per riposare dopo il mare.",
    immagini: [
      { src: U("photo-1512917774080-9991f1c4c750"), alt: "Casa immersa nella pineta" },
      { src: U("photo-1600585154340-be6161a56a0c"), alt: "Veranda ombreggiata per il relax" },
      { src: U("photo-1600607687644-c7171b42498b"), alt: "Zona living" },
    ],
    servizi: [
      ["🌲", "Pineta privata"],
      ["🏡", "Veranda arredata"],
      ["🛏️", "2 camere da letto"],
      ["🍳", "Cucina attrezzata"],
      ["❄️", "Aria condizionata"],
      ["📶", "Wi-Fi"],
      ["🚙", "Posto auto"],
      ["🥾", "Percorsi natura nei dintorni"],
    ],
  },
  {
    slug: "vermentino",
    nome: "Vermentino House",
    etichetta: "Giardino & Natura",
    ospiti: 4,
    camere: 3,
    tag: ["giardino"],
    breve: "Villetta con ampio giardino, ideale per chi desidera privacy e contatto con la natura.",
    titolo: "Privacy e spazi verdi curati",
    descrizione:
      "Villetta circondata dal verde, con spazi esterni ampi e curati, perfetta per chi cerca privacy. Interni luminosi e moderni e una zona solarium tutta per voi.",
    immagini: [
      { src: U("photo-1600585154526-990dced4db0d"), alt: "Giardino curato e recintato" },
      { src: U("photo-1600566753086-00f18fb6b3ea"), alt: "Interni luminosi e moderni" },
      { src: U("photo-1600607687920-4e2a09cf159d"), alt: "Zona solarium esterna" },
    ],
    servizi: [
      ["🌳", "Ampio giardino privato"],
      ["🍽️", "Zona pranzo esterna"],
      ["🛏️", "3 camere da letto"],
      ["❄️", "Aria condizionata"],
      ["🍳", "Cucina attrezzata"],
      ["📶", "Wi-Fi"],
      ["🚙", "Posto auto"],
      ["🤫", "Contesto tranquillo e riservato"],
    ],
  },
  {
    slug: "carasau",
    nome: "Carasau House",
    etichetta: "Natura & Relax",
    ospiti: 4,
    camere: 2,
    tag: [],
    breve: "Spazi luminosi e zona living accogliente per momenti di puro relax dopo il mare.",
    titolo: "Una vacanza lenta, tra natura, letture e tramonti",
    descrizione:
      "Una casa pensata per chi desidera una vacanza lenta, tra natura, letture e tramonti sul mare. Salotto accogliente, angolo lettura e uno spazio esterno perfetto per l'aperitivo.",
    immagini: [
      { src: U("photo-1600607687939-ce8a6c25118c"), alt: "Salotto accogliente per il relax serale" },
      { src: U("photo-1600566752355-35792bedcfea"), alt: "Zona lettura e musica" },
      { src: U("photo-1600573472550-8090b5e0745e"), alt: "Spazio esterno per aperitivi al tramonto" },
    ],
    servizi: [
      ["🛋️", "Zona living ampia e luminosa"],
      ["📚", "Angolo lettura"],
      ["🛏️", "2 camere da letto"],
      ["❄️", "Aria condizionata"],
      ["📶", "Wi-Fi"],
      ["🍳", "Cucina attrezzata"],
      ["🌿", "Spazio esterno arredato"],
      ["🚙", "Parcheggio"],
    ],
  },
  {
    slug: "the-view",
    nome: "The View House",
    etichetta: "Vista panoramica",
    ospiti: 4,
    camere: 2,
    tag: ["vista-mare"],
    breve: "Attico con terrazza panoramica sul mare, perfetto per aperitivi al tramonto.",
    titolo: "Aperitivi e cene con vista sul tramonto",
    descrizione:
      "Attico con terrazza panoramica sul mare, per chi sogna aperitivi e cene con vista sul tramonto. Ampia zona living con vetrate e camere affacciate sul mare.",
    immagini: [
      { src: U("photo-1600607687644-aac4c3eac7f4"), alt: "Terrazza panoramica sul mare" },
      { src: U("photo-1600607687920-4e2a09cf159d"), alt: "Zona living con vista" },
      { src: U("photo-1600566753151-384129cf4e3e"), alt: "Camere con affaccio sul mare" },
    ],
    servizi: [
      ["🌅", "Terrazza panoramica fronte mare"],
      ["🍽️", "Zona pranzo esterna"],
      ["🪟", "Ampia zona living con vetrate"],
      ["❄️", "Aria condizionata"],
      ["📶", "Wi-Fi ad alta velocità"],
      ["🍳", "Cucina moderna attrezzata"],
      ["🛏️", "Due/tre camere da letto"],
      ["🚙", "Posto auto"],
    ],
  },
  {
    slug: "sa-petra-ruja",
    nome: "Sa Petra Ruja House",
    etichetta: "Pietra rossa",
    ospiti: 6,
    camere: 3,
    tag: ["giardino"],
    breve: "Casa caratteristica in pietra rossa, con fascino autentico e comfort moderni.",
    titolo: "Il fascino autentico della pietra rossa",
    descrizione:
      "Una casa che racconta la storia della Sardegna attraverso la sua architettura tradizionale in pietra rossa. Spazi ampi e luminosi si fondono con il calore dei materiali naturali, creando un'atmosfera unica e accogliente.",
    immagini: [
      { src: U("photo-1522708323590-d24dbb6b0267"), alt: "Facciata in pietra rossa caratteristica" },
      { src: U("photo-1560448204-e02f11c3d0e2"), alt: "Interni con travi a vista" },
      { src: U("photo-1600607687939-ce8a6c25118c"), alt: "Veranda con vista panoramica" },
    ],
    servizi: [
      ["🏛️", "Architettura tradizionale", "Pietra rossa locale e travi a vista"],
      ["🛏️", "3 camere da letto", "Spaziose e confortevoli, fino a 6 persone"],
      ["🏡", "Veranda panoramica", "Perfetta per pranzi e cene all'aperto"],
      ["❄️", "Aria condizionata", "In tutti gli ambienti"],
      ["🍳", "Cucina attrezzata", "Completa di tutti gli elettrodomestici"],
      ["📶", "Wi-Fi veloce", "Connessione ad alta velocità"],
      ["🚙", "Parcheggio privato", "Posto auto riservato"],
      ["🌳", "Giardino mediterraneo", "Con piante tipiche della macchia sarda"],
      ["🏖️", "Vicino al mare", "Spiaggia raggiungibile in pochi minuti"],
    ],
  },
  {
    slug: "the-pool",
    nome: "The Pool House",
    etichetta: "Piscina privata",
    ospiti: 8,
    camere: 4,
    tag: ["piscina", "giardino", "barbecue"],
    breve: "Villa esclusiva con piscina privata, ideale per famiglie numerose e gruppi.",
    titolo: "Villa esclusiva con piscina privata",
    descrizione:
      "La soluzione perfetta per famiglie numerose e gruppi di amici. Una villa spaziosa con piscina privata, ampi spazi esterni e tutti i comfort per una vacanza all'insegna del relax e del divertimento.",
    immagini: [
      { src: U("photo-1602343168117-bb8ffe3e2e9f"), alt: "Piscina privata con zona solarium" },
      { src: U("photo-1600585154340-be6161a56a0c"), alt: "Ampia zona living con vista piscina" },
      { src: U("photo-1600607687920-4e2a09cf159d"), alt: "Area esterna attrezzata per pranzi" },
    ],
    servizi: [
      ["🏊", "Piscina privata", "Grande piscina ad uso esclusivo con zona solarium"],
      ["🛏️", "4 camere da letto", "Spaziose e luminose, fino a 8 persone"],
      ["🏡", "Ampio giardino", "Spazio verde recintato con zona pranzo"],
      ["🍖", "Barbecue", "Per grigliate in compagnia a bordo piscina"],
      ["❄️", "Aria condizionata", "In tutti gli ambienti della villa"],
      ["📺", "Smart TV", "Con servizi streaming"],
      ["🍳", "Cucina professionale", "Attrezzata per grandi gruppi"],
      ["📶", "Wi-Fi veloce", "Connessione ad alta velocità"],
      ["🚙", "Parcheggio multiplo", "Spazio per più auto"],
      ["🧺", "Lavatrice e asciugatrice", "Per soggiorni prolungati"],
    ],
  },
  {
    slug: "rosso",
    nome: "Rosso House",
    etichetta: "Casa rossa",
    ospiti: 5,
    camere: 2,
    tag: ["giardino", "vicino-mare"],
    breve: "Appartamento accogliente con giardino, perfetto per coppie e piccole famiglie.",
    titolo: "Un rifugio intimo con giardino privato",
    descrizione:
      "Un rifugio intimo e confortevole, perfetto per coppie e piccole famiglie. Rosso House combina la praticità di un appartamento moderno con il piacere di avere uno spazio verde privato dove rilassarsi dopo una giornata al mare.",
    immagini: [
      { src: U("photo-1512917774080-9991f1c4c750"), alt: "Esterno con giardino privato" },
      { src: U("photo-1600566753190-17f0baa2a6c3"), alt: "Interni moderni e luminosi" },
      { src: U("photo-1600607687644-c7171b42498b"), alt: "Giardino con zona relax" },
    ],
    servizi: [
      ["🌳", "Giardino privato", "Spazio verde recintato con zona relax"],
      ["🛏️", "2 camere da letto", "Confortevoli, fino a 5 persone"],
      ["🛋️", "Zona living moderna", "Luminosa e ben arredata"],
      ["❄️", "Aria condizionata", "In zona giorno e camere"],
      ["🍳", "Cucina attrezzata", "Completa di elettrodomestici"],
      ["📶", "Wi-Fi", "Connessione internet gratuita"],
      ["🚙", "Posto auto", "Parcheggio riservato"],
      ["🏖️", "Vicino al mare", "Spiaggia a pochi minuti a piedi"],
      ["🧺", "Lavatrice", "Per soggiorni più lunghi"],
    ],
  },
];

/* Filtri mostrati in home (chiave = valore in "tag") */
const FILTRI = [
  ["tutte", "Tutte"],
  ["fronte-mare", "Fronte mare"],
  ["vicino-mare", "Vicino al mare"],
  ["piscina", "Piscina"],
  ["giardino", "Giardino"],
  ["vista-mare", "Vista mare"],
  ["pineta", "Pineta"],
];

const ESCURSIONI = {
  intro:
    "Vivi un'esperienza indimenticabile esplorando l'Arcipelago della Maddalena e l'Isola di Tavolara. Scegli tra escursioni guidate con skipper esperto o noleggio autonomo per chi ha la patente nautica.",
  immagine: U("photo-1559827260-dc66d52bef19"),
  tour: [
    {
      tipo: "Giornata intera",
      nome: "Tour completo con skipper",
      zona: "Arcipelago della Maddalena",
      descrizione:
        "Giornata intera alla scoperta delle isole più belle: La Maddalena, Caprera, Spargi, Budelli (Spiaggia Rosa), Santa Maria e Razzoli. Soste per bagno e snorkeling nelle acque cristalline.",
      durata: "8 ore · 9:00 – 17:00",
      capacita: "Fino a 8 persone",
      include: "Skipper, carburante, attrezzatura snorkeling, aperitivo a bordo",
      prezzo: "da €600 / giornata",
    },
    {
      tipo: "Mezza giornata al tramonto",
      nome: "Sunset tour con skipper",
      zona: "Arcipelago della Maddalena",
      descrizione:
        "Escursione pomeridiana per ammirare il tramonto tra le isole. Visita a Spargi e Budelli con aperitivo al tramonto in una caletta esclusiva. Un'esperienza romantica e rilassante.",
      durata: "4 ore · 16:00 – 20:00",
      capacita: "Fino a 6 persone",
      include: "Skipper, carburante, aperitivo con prosecco",
      prezzo: "da €350 / tour",
    },
    {
      tipo: "Esplora in autonomia",
      nome: "Noleggio gommone senza skipper",
      zona: "Arcipelago della Maddalena",
      descrizione:
        "Per chi ha la patente nautica: noleggia il gommone e crea il tuo itinerario. Libertà totale di esplorare calette nascoste e spiagge segrete al tuo ritmo.",
      durata: "Giornata intera o mezza giornata · orari flessibili",
      capacita: "Fino a 7 persone",
      include: "Patente nautica obbligatoria",
      prezzo: "Prezzo su richiesta",
    },
  ],
};

/* ATTENZIONE: queste sono recensioni d'esempio presenti nel vecchio sito.
   Sostituiscile con recensioni reali (es. copiate da Booking/Airbnb/Google)
   prima di impostare SITE.mostraRecensioni = true. */
const RECENSIONI = [
  { testo: "Una settimana indimenticabile! La casa era esattamente come nelle foto, pulitissima e a pochi passi dal mare.", autore: "Marco & Famiglia", data: "Agosto 2024" },
  { testo: "Posizione perfetta, casa accogliente e proprietari disponibilissimi. Torneremo sicuramente!", autore: "Sofia & Luca", data: "Luglio 2024" },
  { testo: "La vista mare dalla terrazza è spettacolare. Tutto curato nei minimi dettagli.", autore: "Anna", data: "Settembre 2024" },
];
