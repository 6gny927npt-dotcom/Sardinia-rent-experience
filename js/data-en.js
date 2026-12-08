/* =========================================================
   Sardinia Rent Experience — TESTI IN INGLESE
   Traduzione dei testi di data.js per la versione inglese del sito.
   Quando cambi un testo in data.js, aggiorna anche qui la sua traduzione.
   Se qui manca una voce, il sito mostra il testo italiano.
   ========================================================= */

const EN = {
  site: {
    motto: "Your travel companions to discover the island",
    intro:
      "Hand-picked holiday homes in north-east Sardinia, close to the most beautiful beaches, with dedicated hosts and exclusive excursions for an authentic experience of sea, nature and relaxation.",
    orari: "Monday – Sunday, 9:00 – 22:00",
  },

  /* Case: stesse chiavi (slug) di STRUTTURE in data.js */
  strutture: {
    shardana: {
      composizione: ["3 double bedrooms", "Sofa bed in the living room", "2 bathrooms with shower", "Outdoor shower", "Open-plan kitchen with sea view", "Large terrace", "Large garden"],
      breve:
        "Villa with a unique sea view and a large private garden, ideal for families and groups looking for an exclusive location with comfort and tranquillity.",
      descrizione:
        "Beachfront villa with a private garden, perfect for a unique experience close to nature. Direct beach access and breathtaking sea views. Ideal for families looking for the utmost comfort and tranquillity.",
      servizi: ["Wi-Fi", "Sea view", "Beach access", "Private garden", "Air conditioning", "Smart TV", "2 bathrooms", "Barbecue", "Equipped kitchen", "Pets allowed"],
    },
    conchiglia: {
      composizione: ["2 double bedrooms", "Sofa bed in the living room", "1 bathroom with shower", "Outdoor shower", "Open-plan kitchen", "Patio with outdoor terrace", "Private garden", "Garden view"],
      breve: "Bright house surrounded by nature, perfect for those looking for comfort and tranquillity near the sea.",
      descrizione:
        "Conchiglia House welcomes you for a summer holiday close to nature. A bright home, perfect for those looking for comfort and tranquillity near the sea.\n\n" +
        "**Bedrooms.** Two spacious double bedrooms with comfortable beds and bed linen included, wardrobes and windows that let in plenty of natural light.\n\n" +
        "**Living area.** Spacious, with a comfortable sofa bed, ideal for relaxing.\n\n" +
        "**Kitchen.** Fully equipped with fridge, freezer, hob, microwave and everything you need.\n\n" +
        "**Outdoor spaces.** Patio with table and chairs, barbecue and a private garden for sunbathing or dining under the stars. The washing machine is also outside.\n\n" +
        "**Bathroom.** Shower, washbasin, WC and bidet, with towels and toiletries provided.",
      servizi: ["Wi-Fi", "Private garden", "Patio with barbecue", "Air conditioning", "TV", "Fully equipped kitchen", "Washing machine", "Close to the sea", "Pets allowed"],
    },
    seadas: {
      composizione: ["1 double bedroom", "Double sofa bed in the living room", "1 bathroom", "Outdoor shower", "Open-plan kitchen", "Garden view"],
      breve:
        "Cosy apartment surrounded by greenery just a few metres from the sea, ideal for couples and small groups looking for relaxation and nature.",
      descrizione:
        "Cosy apartment surrounded by greenery just a few metres from the sea, in a strategic location for visiting the many beaches in the area. Ideal for couples and small groups looking for relaxation and nature.",
      servizi: ["Wi-Fi", "Lawn garden", "Covered patio", "Small terrace with sun lounger", "Barbecue", "Air conditioning", "TV", "Kitchen with microwave", "Sofa bed", "Parking", "Close to the sea", "Pets allowed"],
    },
    mirto: {
      composizione: ["2 double bedrooms", "Double sofa bed in the living room", "1 bathroom", "Outdoor shower", "Open-plan kitchen with lounge", "Private garden"],
      breve: "Spacious apartment in the pine forest, just 100 metres from the sea, with a private garden and patio.",
      descrizione:
        "Lovely apartment just 100 metres from the sea, inside a private residential village in the pine forest. In a strategic area to reach over 100 beaches within about 20 minutes. Surrounded by Mediterranean vegetation, Mirto House is the ideal retreat for those looking for peace, nature and comfort, with the beach within walking distance.",
      servizi: ["Wi-Fi", "100 m from the sea", "Private garden", "Covered patio with barbecue", "Equipped kitchen with oven", "Air conditioning", "TV", "Pets allowed"],
    },
    vermentino: {
      composizione: ["1 double bedroom", "Double sofa bed in the living room", "1 bathroom", "Outdoor shower", "Open-plan kitchen", "Garden view"],
      breve: "Apartment a few metres from the sea with a large outdoor terrace and a shared garden.",
      descrizione:
        "Apartment a few metres from the sea with a large outdoor terrace and a shared garden, ideal for discovering all the wonderful beaches in the area. Perfect for those who want a strategic base to explore the coast.",
      servizi: ["Wi-Fi", "Close to the beach", "Shared garden", "Terrace with outdoor lounge", "Covered patio", "Barbecue", "Sofa bed", "Kitchen with microwave", "Air conditioning", "TV", "Parking", "Pets allowed"],
    },
    carasau: {
      composizione: ["1 double bedroom", "Double sofa bed in the living room", "1 bathroom", "Outdoor shower", "Open-plan kitchen", "Garden view"],
      breve: "Apartment a few metres from the sea with a large terrace and a shared garden, a perfect base for families.",
      descrizione:
        "Apartment a few metres from the sea with a large outdoor terrace and a shared garden, ideal for discovering all the wonderful beaches in the area. A perfect base for families who want to combine relaxation with exploring the coast.",
      servizi: ["Wi-Fi", "Close to the beach", "Shared garden", "Terrace with outdoor lounge", "Covered patio", "Barbecue", "Kitchen with microwave", "Air conditioning", "TV", "Parking", "Pets allowed"],
    },
    "the-view": {
      breve: "Apartment with a unique sea view, reached through a private garden, to fully enjoy the colours of the area.",
      descrizione:
        "The View House is the perfect retreat for those who want to wake up to an extraordinary view of the Sardinian sea. The apartment offers a privileged outlook over the coast, with direct access from the private garden.\n\n" +
        "**Location.** The sea is reached through the private garden, and the panoramic view can be enjoyed from almost every corner of the house.\n\n" +
        "**Outdoor spaces.** The garden is furnished with tables and seating, perfect for dinners at sunset or a coffee gazing at the horizon. A private path leads down to the sea.\n\n" +
        "**Interiors.** Comfortable rooms, a modern fully equipped kitchen and a living area designed to enjoy the view.\n\n" +
        "**Ideal for** couples and small groups looking for privacy and an authentic connection with the sea.",
      servizi: ["Wi-Fi", "Air conditioning", "Kitchen with oven and induction hob", "Sea view through the pines", "Private garden in the pine forest", "Sea access", "Terrace with dining table", "Built-in barbecue", "TV", "Sofa", "Parking", "Pets allowed"],
    },
    central: {
      breve: "In the heart of San Teodoro, a short walk from bars, restaurants and shops, with a covered veranda and a well-kept garden.",
      descrizione:
        "Central House is the ideal home to enjoy San Teodoro without a car: right in the centre, a short walk from bars, restaurants, shops and the town's nightlife, with the area's most famous beaches just a few minutes away.\n\n" +
        "**Bedroom.** Bright double bedroom with air conditioning, wardrobe and bed linen included.\n\n" +
        "**Living area.** Cosy living room with sofa bed, dining table and TV, decorated in the colours of the sea.\n\n" +
        "**Kitchen.** Fully equipped with gas hob, oven, fridge and everything you need to cook on holiday.\n\n" +
        "**Outdoor spaces.** Covered veranda with table and chairs for lunch and dinner outdoors, surrounded by a garden with hedges and bougainvillea. Private entrance with gate.\n\n" +
        "**Bathroom.** Shower, washbasin, WC and bidet, with towels and toiletries provided.\n\n" +
        "**Ideal for** couples and small families who want everything within reach, between the beach and the nightlife.",
      servizi: ["Wi-Fi", "In the centre of San Teodoro", "Covered veranda with table", "Garden", "Air conditioning", "TV", "Kitchen with oven and gas hob", "Sofa bed", "Bathroom with shower", "Close to restaurants and bars", "Pets allowed"],
    },
    rotondo: {
      breve: "Apartment for two in the centre of Porto Rotondo, with a covered terrace overlooking the sea.",
      descrizione:
        "Rotondo Apartment is the perfect hideaway for a couple's holiday in Porto Rotondo: a bright apartment in a central location, a short walk from the piazzetta, the marina, restaurants and shops, with a splendid view of the sea and the hills of Gallura.\n\n" +
        "**Sea view.** From the living room's French window you step out onto the covered terrace, furnished with a small table and seating: the ideal spot for breakfast or a sunset aperitif overlooking the gulf.\n\n" +
        "**Bedroom.** Cosy double bedroom with bed linen included and a window opening onto the greenery.\n\n" +
        "**Living area and kitchen.** Living room with sofa and dining table, kitchenette with oven, induction hob, fridge and coffee machine.\n\n" +
        "**Bathroom.** Shower cubicle, washbasin, WC and bidet, with towels and toiletries provided.\n\n" +
        "**Ideal for** couples who want to enjoy the sea and the Porto Rotondo lifestyle while keeping their peace and quiet.",
      servizi: ["Wi-Fi", "Sea view", "Covered terrace with table", "In the centre of Porto Rotondo", "Air conditioning", "TV", "Kitchen with oven and induction hob", "Coffee machine", "Bathroom with shower", "Close to restaurants and bars", "Pets allowed"],
    },
  },

  /* Punti di forza: stesso ordine di PUNTI_FORZA in data.js ([titolo, descrizione]) */
  puntiForza: [
    ["Close to the sea", "Beaches just a few minutes away"],
    ["Hand-picked homes", "Cared for in every detail, with garden or terrace"],
    ["Pets welcome", "In all our homes"],
    ["Boats and kayaks", "With or without skipper, to Maddalena, Tavolara and Orosei"],
    ["Local hosts", "WhatsApp support before and during your stay"],
    ["Direct booking", "No middlemen, you deal with us"],
  ],

  /* Filtri in home (le località restano col loro nome) */
  filtri: { tutte: "All", "giardino-privato": "Private garden", "vista-mare": "Sea view" },

  /* Noleggi: stesse chiavi (id) di NOLEGGI in data.js */
  noleggi: {
    gommoni: {
      kicker: "With or without skipper",
      nome: "Boat rental",
      motto: "The freedom to explore the most beautiful sea in the world.",
      testo:
        "Unforgettable experiences among crystal-clear waters and breathtaking scenery. Choose whether to drive the boat yourself, even without a boating licence, or to be accompanied by an expert skipper who knows every cove.",
      punti: [
        "Modern, safe RIB boats",
        "With or without skipper, you choose",
        "Tailor-made itineraries",
        "Support before, during and after the rental",
        "Fuel not included",
      ],
      whatsapp: "Hi! I'd like some information about renting a boat.",
      bottone: "Check availability",
    },
    kayak: {
      kicker: "Explore. Relax. Live the experience.",
      nome: "Kayak rental",
      motto: "Your adventure starts here!",
      testo:
        "Inflatable two-seater kayak, stable and safe: perfect for exploring the Sardinian coast at your own pace, among coves and crystal-clear waters.",
      punti: [
        "Life jackets included",
        "Light, sturdy paddles",
        "Waterproof bag for your belongings",
        "Map with routes and coves not to be missed",
        "Delivery and pick-up at the beach or at your accommodation",
      ],
      whatsapp: "Hi! I'd like some information about renting the kayak.",
      bottone: "Book the kayak",
    },
  },

  /* Destinazioni in gommone: stesso ordine di ESCURSIONI in data.js */
  escursioni: [
    {
      nome: "La Maddalena Archipelago",
      descrizione:
        "A day among crystal-clear waters and unspoilt islands: secluded coves, white-sand beaches and corners of sea that can only be reached by boat.",
    },
    {
      nome: "Tavolara and Molara Marine Area",
      descrizione: "Depart at 9:00 and return at 18:00, to make the most of the colours this magical island has to offer.",
    },
    {
      nome: "Gulf of Orosei",
      descrizione: "Towering cliffs, sea caves and wild beaches: Cala Luna, Cala Mariolu, Cala Goloritzé and much more.",
    },
  ],
};
