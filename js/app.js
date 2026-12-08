/* Sardinia Rent Experience — logica del sito (routing, rendering, caroselli, form) */
(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  /* Lo stesso file serve al browser e a build.js, che genera le pagine HTML (una per indirizzo) */
  const BROWSER = typeof document !== "undefined" && !globalThis.__BUILD__;

  /* ---------- Lingua (IT / EN) ---------- */
  /* Ogni pagina ha la sua lingua: le pagine inglesi stanno sotto /en/ */
  let LANG = BROWSER && document.documentElement.lang === "en" ? "en" : "it";
  let titolo = SITE.nome;
  const t = (it, en) => (LANG === "en" ? en : it);
  /* Testi delle case, dei noleggi e delle destinazioni nella lingua scelta (vedi data-en.js) */
  const S = (s) => (LANG === "en" && EN.strutture[s.slug] ? { ...s, ...EN.strutture[s.slug] } : s);
  const N = (x) => (LANG === "en" && EN.noleggi[x.id] ? { ...x, ...EN.noleggi[x.id] } : x);
  const E = (x, i) => (LANG === "en" && EN.escursioni[i] ? { ...x, ...EN.escursioni[i] } : x);
  const site = (k) => (LANG === "en" && EN.site[k]) || SITE[k];
  const ospitiTxt = (n) => plural(n, t("ospite", "guest"), t("ospiti", "guests"));
  const nottiTxt = (n) => plural(n, t("notte", "night"), t("notti", "nights"));

  /* ---------- Indirizzi delle pagine ---------- */
  const slugUrl = (s) => s.nome.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const ROUTES = {
    home: { it: "./", en: "en/" },
    escursioni: { it: "esperienze/", en: "en/experiences/" },
    "chi-siamo": { it: "chi-siamo/", en: "en/about-us/" },
    contatti: { it: "contatti/", en: "en/contact/" },
    "lavora-con-noi": { it: "lavora-con-noi/", en: "en/work-with-us/" },
  };
  /* Indirizzo relativo alla radice del sito (ogni pagina ha <base href> verso la radice) */
  const url = (page, lang = LANG) => {
    if (page.startsWith("casa-")) {
      const s = STRUTTURE.find((x) => x.slug === page.slice(5));
      return (lang === "en" ? "en/homes/" : "case/") + slugUrl(s) + "/";
    }
    return ROUTES[page][lang];
  };

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const wa = (testo) => `https://wa.me/${SITE.whatsappNumero}` + (testo ? `?text=${encodeURIComponent(testo)}` : "");
  const waCasa = (s) => wa(t(`Ciao! Vorrei informazioni su ${s.nome} a ${s.localita}.`, `Hi! I'd like some information about ${s.nome} in ${s.localita}.`));
  /* Testo con paragrafi (riga vuota) e **grassetto** */
  const testo = (str) => str.split(/\n\n+/).map((p) => `<p>${p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>`).join("");
  const fotoAlt = (s) => s.foto.map((src, i) => ({ src, alt: `${s.nome}, ${t("casa vacanza a", "holiday home in")} ${s.localita} — ${t("foto", "photo")} ${i + 1} ${t("di", "of")} ${s.foto.length}` }));
  const prenotaBtn = (s, cls = "") => s.prenota
    ? `<a class="btn btn-primary ${cls}" href="${s.prenota}" target="_blank" rel="noopener">${t("Prenota", "Book")}</a>`
    : `<a class="btn btn-primary ${cls}" href="${waCasa(s)}" target="_blank" rel="noopener">${t("Disponibilità", "Availability")}</a>`;

  /* ---------- Componenti ---------- */

  const carousel = (imgs, cls = "") => `
    <div class="carousel ${cls}" data-carousel>
      <div class="carousel-track">
        ${imgs.map((im, i) => `
          <figure class="slide${i === 0 ? " is-active" : ""}">
            <img src="${im.src}" alt="${im.alt}" loading="${i === 0 ? "eager" : "lazy"}"
                 onerror="this.closest('figure').classList.add('img-missing')">
            <figcaption>${im.caption || ""}</figcaption>
          </figure>`).join("")}
      </div>
      ${imgs.length > 1 ? `
        <button class="car-btn prev" data-prev aria-label="${t("Foto precedente", "Previous photo")}">‹</button>
        <button class="car-btn next" data-next aria-label="${t("Foto successiva", "Next photo")}">›</button>
        ${imgs.length > 8
          ? `<div class="car-count"><span data-current>1</span> / ${imgs.length}</div>`
          : `<div class="car-dots">${imgs.map((_, i) => `<span class="${i === 0 ? "on" : ""}"></span>`).join("")}</div>`}` : ""}
    </div>`;

  const waIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.41A11.8 11.8 0 0 0 12.05 0Zm0 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.88 9.88 0 0 1 9.88 9.9c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35Z"/></svg>`;

  const card = (s0) => {
    const s = S(s0);
    return `
    <article class="card" data-slug="${s.slug}">
      ${carousel(s.anteprima ? s.anteprima.map((src, i) => ({ src, alt: `${s.nome}, ${s.localita} — ${t("foto", "photo")} ${i + 1}` })) : fotoAlt(s).slice(0, 4), "card-media")}
      <span class="badge">${s.localita}</span>
      <div class="card-body">
        <h3><a href="${url("casa-" + s.slug)}">${s.nome}</a></h3>
        <p class="meta">${s.localita} · ${t("fino a", "up to")} ${ospitiTxt(s.ospiti)}</p>
        <p>${s.breve}</p>
        <div class="card-actions">
          <a class="btn btn-ghost" href="${url("casa-" + s.slug)}">${t("Dettagli", "Details")}</a>
          ${prenotaBtn(s)}
          <a class="btn-wa" href="${waCasa(s)}" target="_blank" rel="noopener" aria-label="${t("Scrivici su WhatsApp per", "Message us on WhatsApp about")} ${s.nome}">${waIcon}</a>
        </div>
      </div>
    </article>`;
  };

  const pageHead = (kicker, title, text = "") => `
    <header class="page-head">
      <p class="kicker">${kicker}</p>
      <h1>${title}</h1>
      ${text ? `<p class="lead">${text}</p>` : ""}
    </header>`;

  /* Icone a linea per i punti di forza */
  const svg = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const ICONE = {
    mare: svg('<path d="M2 15c2 0 2-1.5 4-1.5S8 15 10 15s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><path d="M2 19c2 0 2-1.5 4-1.5S8 19 10 19s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><circle cx="17" cy="7" r="3"/>'),
    casa: svg('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>'),
    zampa: svg('<circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14" cy="6" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12 11c-3 0-5.5 4-5.5 6.2 0 1.6 1.4 2.3 3 1.8l1.5-.5c.6-.2 1.4-.2 2 0l1.5.5c1.6.5 3-.2 3-1.8C17.5 15 15 11 12 11z"/>'),
    kayak: svg('<path d="M2 15c3 2.5 17 2.5 20 0-3-2-17-2-20 0z"/><path d="M5 5l14 14"/><path d="M3.5 6.5l3-3M17.5 20.5l3-3"/>'),
    barca: svg('<path d="M3 15h15l3-3"/><path d="M4 15l1.5 4h11l2.5-4"/><path d="M9 15V9h4l2 6"/><path d="M2 21c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1"/>'),
    chat: svg('<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/>'),
    chiave: svg('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9"/><path d="M16 7l3 3"/><path d="M18 5l2 2"/>'),
  };

  /* Icone dei servizi delle case: scelte in base al testo italiano del servizio (data.js) */
  const SERVIZI_ICONE = [
    [/wi-?fi/i, svg('<path d="M2 9a15 15 0 0 1 20 0"/><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".6" fill="currentColor"/>')],
    [/animali/i, ICONE.zampa],
    [/aria condizionata/i, svg('<path d="M12 2v20M4 7l16 10M20 7L4 17"/><path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5"/>')],
    [/\btv\b/i, svg('<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>')],
    [/caff/i, svg('<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 2.5c-.6 1 .6 2 0 3M12 2.5c-.6 1 .6 2 0 3"/>')],
    [/lavatrice/i, svg('<rect x="4" y="2.5" width="16" height="19" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M7.5 6h.01M10.5 6h.01"/>')],
    [/parcheggio/i, svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>')],
    [/ristoranti/i, svg('<path d="M7 2v20M4.5 2v5a2.5 2.5 0 0 0 5 0V2"/><path d="M17 22V2c-2.5 1.5-3.5 4-3.5 7.5V13H17"/>')],
    [/centro/i, svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')],
    [/cucina/i, svg('<path d="M3 10h18v3a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z"/><path d="M1.5 10H3M21 10h1.5"/><path d="M9 3.5c-.7 1.2.7 2.3 0 3.5M15 3.5c-.7 1.2.7 2.3 0 3.5"/>')],
    [/vista/i, svg('<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>')],
    [/patio|veranda|terrazz/i, svg('<path d="M3 10c1.5-4 5-6 9-6s7.5 2 9 6z"/><path d="M12 10v11M8 21h8"/>')],
    [/barbecue/i, svg('<path d="M12 22c4 0 7-2.7 7-6.5 0-3.5-2.5-5.5-3.5-9-1.5 2-2.5 3-3.5 3 0-2.5-1-5-3-7.5C9 6 5 9.5 5 15.5 5 19.3 8 22 12 22z"/>')],
    [/mare|spiaggia/i, ICONE.mare],
    [/giardino/i, svg('<path d="M12 22v-7"/><path d="M12 15c-4 0-7-2.5-7-6a7 7 0 0 1 14 0c0 3.5-3 6-7 6z"/><path d="M5 22h14"/>')],
    [/divano letto|soppalco/i, svg('<path d="M2 19V6M22 19v-5a3 3 0 0 0-3-3h-8v6"/><path d="M2 14h20"/><circle cx="6.5" cy="11" r="2"/>')],
    [/divano/i, svg('<path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/>')],
    [/doccia esterna/i, svg('<path d="M5 22V6a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v1"/><path d="M10 7h8l-1.5 3h-5z"/><path d="M12 13v.01M14.5 14v.01M17 13v.01M13 16.5v.01M16 16.5v.01"/>')],
    [/camer/i, svg('<path d="M3 19V7M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="2"/>')],
    [/bagn/i, svg('<path d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V5.5A2.5 2.5 0 0 1 10.5 4"/><path d="M7 19l-1 2M17 19l1 2"/>')],
  ];
  const iconaServizio = (it) => (SERVIZI_ICONE.find(([re]) => re.test(it)) || [null, svg('<path d="M5 13l4 4L19 7"/>')])[1];

  /* ---------- Pagine ---------- */

  const pages = {
    home() {
      titolo = `${SITE.nome} — ${t("Case vacanza in Sardegna", "Holiday homes in Sardinia")}`;
      return `
      <section class="hero">
        <span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
        <div class="hero-inner">
          <img class="hero-logo fade-up" src="${SITE.logo}" alt="Logo Sardinia Rent Experience" width="150" height="150">
          <p class="kicker light fade-up">${site("motto")}</p>
          <h1 class="fade-up d1">Sardinia Rent<br><span class="gold">Experience</span></h1>
          <p class="lead fade-up d2">${site("intro")}</p>
          <form class="hero-search fade-up d3" data-hero-search>
            ${LOCALITA.length > 1 ? `<label>${t("Località", "Location")}
              <select name="loc">
                <option value="tutte">${t("Tutte le località", "All locations")}</option>
                ${LOCALITA.map((l) => `<option value="${slugLoc(l)}">${l}</option>`).join("")}
              </select>
            </label>` : ""}
            <label>${t("Ospiti", "Guests")}
              <select name="ospiti">
                <option value="0">${t("Qualsiasi", "Any")}</option>
                ${[2, 4, 6, 8].map((n) => `<option value="${n}">${n}+</option>`).join("")}
              </select>
            </label>
            <button class="btn btn-primary" type="submit">${t("Cerca la tua casa", "Find your home")}</button>
          </form>
        </div>
        <svg class="wave" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0,100 Q360,0 720,100 T1440,100 L1440,200 L0,200 Z" fill="#f8fafb"/></svg>
      </section>

      <section class="container features" aria-label="${t("I nostri punti di forza", "Why choose us")}">
        ${PUNTI_FORZA.map(([ic, tit, d], i) => { const [tt, dd] = LANG === "en" && EN.puntiForza[i] ? EN.puntiForza[i] : [tit, d]; return `<div class="feature"><span class="feature-ic" aria-hidden="true">${ICONE[ic] || ""}</span><div><h3>${tt}</h3><p>${dd}</p></div></div>`; }).join("")}
      </section>

      <section class="container section" id="strutture">
        <div class="section-head">
          <div>
            <h2>${t("Le nostre strutture", "Our homes")}</h2>
          </div>
          <div class="filters" role="group" aria-label="${t("Filtra le strutture", "Filter homes")}">
            ${FILTRI.map(([k, l], i) => `<button class="chip${i === 0 ? " on" : ""}" data-filter="${k}">${(LANG === "en" && EN.filtri[k]) || l}</button>`).join("")}
            <label class="guests">${t("Ospiti", "Guests")}
              <select data-guests>
                <option value="0">${t("Qualsiasi", "Any")}</option>
                ${[2, 4, 6, 8].map((n) => `<option value="${n}">${n}+</option>`).join("")}
              </select>
            </label>
          </div>
        </div>
        <div class="grid">${STRUTTURE.map(card).join("")}</div>
        <p class="empty" hidden>${t("Nessuna struttura corrisponde ai filtri scelti.", "No homes match the selected filters.")}</p>
      </section>

      <section class="band">
        <div class="container band-inner">
          <div>
            <p class="kicker light">${t("Esperienze", "Experiences")}</p>
            <h2>${t("Il mare visto dal mare", "The sea, seen from the sea")}</h2>
            <p>${t("Noleggio gommoni con o senza skipper verso Maddalena, Tavolara e Orosei, e kayak per esplorare le calette vicino casa.", "Boat rental with or without skipper to Maddalena, Tavolara and Orosei, and kayaks to explore the coves near your home.")}</p>
          </div>
          <a class="btn btn-light btn-lg" href="${url("escursioni")}">${t("Scopri le esperienze", "Discover our experiences")}</a>
        </div>
      </section>`;
    },

    struttura(slug) {
      const s0 = STRUTTURE.find((x) => x.slug === slug);
      if (!s0) return pages.notFound();
      const s = S(s0);
      titolo = `${s.nome} — ${SITE.nome}`;
      const altre = STRUTTURE.filter((x) => x !== s0 && x.localita === s.localita).concat(STRUTTURE.filter((x) => x.localita !== s.localita)).slice(0, 3);
      return `
      <div class="container section">
        <a class="back" href="${url("home")}">← ${t("Tutte le strutture", "All homes")}</a>
        <div class="detail">
          <div class="detail-main">
            ${carousel(fotoAlt(s), "detail-media")}
            ${s.foto.length > 1 ? `<div class="thumbs">${s.foto.map((src, i) => `<button data-goto="${i}"${i === 0 ? ' class="on"' : ""} aria-label="${t("Mostra foto", "Show photo")} ${i + 1}"><img src="${src}" alt="" loading="lazy" onerror="this.parentElement.classList.add('img-missing')"></button>`).join("")}</div>` : ""}
            <p class="kicker">${s.localita}</p>
            <h1>${s.nome}</h1>
            <p class="lead">${s.breve}</p>
            ${s.composizione && s.composizione.length ? `
            <ul class="compo" aria-label="${t("Composizione della casa", "Home layout")}">
              ${s.composizione.map((v, i) => `<li><span class="am-ic" aria-hidden="true">${iconaServizio(s0.composizione[i] || v)}</span>${v}</li>`).join("")}
            </ul>
            <details class="more-desc"><summary>${t("Leggi la descrizione completa", "Read the full description")}</summary><div class="prose">${testo(s.descrizione)}</div></details>`
            : `<div class="prose">${testo(s.descrizione)}</div>`}
            <h2>${t("Servizi e comfort", "Amenities")}</h2>
            <ul class="amenities">
              ${s.servizi.map((v, i) => `<li><span class="am-ic" aria-hidden="true">${iconaServizio(s0.servizi[i] || v)}</span>${v}</li>`).join("")}
            </ul>
          </div>
          <aside class="booking">
            <div class="booking-box">
              <p class="booking-facts"><span>${t("Fino a", "Up to")} ${ospitiTxt(s.ospiti)}</span><span>${s.localita}</span></p>
              <div class="book-form" data-book="${s.slug}">
                <div class="book-dates">
                  <label>${t("Arrivo", "Check-in")}<input type="date" name="arrivo"></label>
                  <label>${t("Partenza", "Check-out")}<input type="date" name="partenza"></label>
                </div>
                <label>${t("Ospiti", "Guests")}
                  <select name="ospiti">${Array.from({ length: s.ospiti }, (_, i) => `<option value="${i + 1}"${i + 1 === Math.min(2, s.ospiti) ? " selected" : ""}>${ospitiTxt(i + 1)}</option>`).join("")}</select>
                </label>
                <p class="book-msg" aria-live="polite"></p>
              </div>
              <a class="btn btn-wa-full btn-block btn-lg" data-book-wa href="${waCasa(s)}" target="_blank" rel="noopener">${waIcon} ${t("Invia su WhatsApp", "Send on WhatsApp")}</a>
              <a class="btn btn-ghost btn-block" data-book-mail href="mailto:${SITE.email}">${t("Invia per email", "Send by email")}</a>
              <a class="btn btn-ghost btn-block" href="tel:${SITE.telefono.replace(/\s/g, "")}">${t("Chiama", "Call")} ${SITE.telefono}</a>
              ${s.prenota ? `<a class="btn btn-primary btn-block" href="${s.prenota}" target="_blank" rel="noopener">${t("Prenota online su Octorate", "Book online with Octorate")}</a>` : ""}
              <p class="small">${s.prenota ? t("Prenotazione sicura tramite Octorate. ", "Secure booking via Octorate. ") : ""}${t("Rispondiamo tutti i giorni", "We reply every day")}, ${SITE.orari.split(", ")[1]}.</p>
            </div>
          </aside>
        </div>
        <h2 class="more-title">${t("Potrebbero piacerti anche", "You might also like")}</h2>
        <div class="grid">${altre.map(card).join("")}</div>
      </div>`;
    },

    escursioni() {
      titolo = `${t("Esperienze in mare", "Sea experiences")} — ${SITE.nome}`;
      const noleggio = (n0, i) => { const n = N(n0); return `
        <section class="rental${i % 2 ? " flip" : ""}${n.volantino ? "" : " no-flyer"}" id="noleggio-${n.id}">
          ${n.volantino ? `<a class="rental-flyer" href="${n.volantino}" target="_blank" rel="noopener" aria-label="${t("Apri il volantino", "Open the flyer")}: ${n.nome}">
            <img src="${n.volantino}" alt="${t("Volantino", "Flyer")} ${n.nome} — Sardinia Rent Experience" loading="lazy">
          </a>` : ""}
          <div class="rental-body">
            <p class="kicker">${n.kicker}</p>
            <h2>${n.nome}</h2>
            <p class="rental-motto">${n.motto}</p>
            <p>${n.testo}</p>
            <ul class="services">${n.punti.map((p) => `<li>${p}</li>`).join("")}</ul>
            ${n.dove ? `<p class="rental-where"><strong>${t("Dove", "Where")}:</strong> ${n.dove}</p>` : ""}
            <a class="btn btn-wa-full btn-lg" href="${wa(n.whatsapp)}" target="_blank" rel="noopener">${waIcon} ${n.bottone}</a>
          </div>
        </section>`; };
      return `
      <div class="container section">
        ${pageHead(t("Esperienze", "Experiences"), t("Il mare della Sardegna, in gommone o in kayak", "The Sardinian sea, by boat or by kayak"),
          t("Due modi per vivere la costa: scegli la tua avventura e ti aiutiamo noi a organizzarla.", "Two ways to enjoy the coast: choose your adventure and we'll help you organise it."))}
        <div class="exp-choice">
          <a class="exp-card" href="${url("escursioni")}#noleggio-gommoni" data-jump="noleggio-gommoni">
            <span class="exp-ic" aria-hidden="true">${ICONE.barca}</span>
            <span class="kicker">${t("Con o senza skipper", "With or without skipper")}</span>
            <h2>${t("In gommone", "By boat")}</h2>
            <p>${t("Una giornata in mare verso Maddalena, Tavolara e Orosei, guidando tu o con il nostro skipper.", "A day at sea to Maddalena, Tavolara and Orosei, driving the boat yourself or with our skipper.")}</p>
            <span class="exp-go">${t("Scopri il gommone e le destinazioni", "Discover the boat and destinations")} <span aria-hidden="true">↓</span></span>
          </a>
          <a class="exp-card" href="${url("escursioni")}#noleggio-kayak" data-jump="noleggio-kayak">
            <span class="exp-ic" aria-hidden="true">${ICONE.kayak}</span>
            <span class="kicker">${t("Esplora in tranquillità", "Explore at your own pace")}</span>
            <h2>${t("In kayak", "By kayak")}</h2>
            <p>${t("Kayak biposto per scoprire calette e acque trasparenti, con consegna in spiaggia o alla tua casa.", "Two-seater kayak to discover coves and crystal-clear waters, delivered to the beach or to your home.")}</p>
            <span class="exp-go">${t("Scopri il kayak", "Discover the kayak")} <span aria-hidden="true">↓</span></span>
          </a>
        </div>
        ${noleggio(NOLEGGI[0], 0)}
        <section id="destinazioni" class="dest">
          <p class="kicker">${t("In gommone", "By boat")}</p>
          <h2>${t("Le destinazioni", "Destinations")}</h2>
          <p class="dest-lead">${t("Tre itinerari tra le acque più belle della Sardegna: scegli quello che preferisci e scrivici per disponibilità e prezzi.", "Three routes through Sardinia's most beautiful waters: pick your favourite and message us for availability and prices.")}</p>
          <div class="tours">
            ${ESCURSIONI.map(E).map((x) => `
              <article class="tour">
                <img class="tour-img" src="${x.foto}" alt="${x.nome}" loading="lazy" onerror="this.classList.add('img-missing')">
                <div class="tour-body">
                  <h3>${x.nome}</h3>
                  <p>${x.descrizione}</p>
                  <div class="tour-foot">
                    <span class="muted">${x.orari ? t("Orari ", "Times ") + x.orari : t("Con o senza skipper", "With or without skipper")}</span>
                    <a class="btn btn-wa-full" href="${wa(t(`Ciao! Vorrei informazioni sull'escursione: ${x.nome}.`, `Hi! I'd like some information about the excursion: ${x.nome}.`))}" target="_blank" rel="noopener">${waIcon} ${t("Richiedi info", "Ask for info")}</a>
                  </div>
                </div>
              </article>`).join("")}
          </div>
        </section>
        ${NOLEGGI.slice(1).map((n, i) => noleggio(n, i + 1)).join("")}
      </div>`;
    },

    "chi-siamo"() {
      titolo = `${t("Chi siamo", "About us")} — ${SITE.nome}`;
      return `
      <div class="container narrow section">
        <img class="page-logo" src="${SITE.logo}" alt="Logo Sardinia Rent Experience" width="160" height="160">
        ${pageHead(t("Chi siamo", "About us"), t("Ospitalità autentica, nel cuore della Sardegna", "Authentic hospitality, in the heart of Sardinia"),
          t(`Dal ${SITE.annoFondazione}, Sardinia Rent Experience nasce dalla passione per il mare, la natura e l'ospitalità autentica. Selezioniamo strutture curate nei dettagli, per garantire ai nostri ospiti comfort, privacy e un contatto diretto con la bellezza della Sardegna.`,
            `Since ${SITE.annoFondazione}, Sardinia Rent Experience has grown out of a passion for the sea, nature and authentic hospitality. We hand-pick homes cared for in every detail, to give our guests comfort, privacy and a direct connection with the beauty of Sardinia.`))}
        <h2>${t("La nostra filosofia", "Our philosophy")}</h2>
        <p>${t("Crediamo in un turismo attento e rispettoso del territorio: ogni casa è scelta per la sua posizione, per la qualità degli spazi e per l'atmosfera che sa trasmettere.", "We believe in thoughtful tourism that respects the land: every home is chosen for its location, the quality of its spaces and the atmosphere it conveys.")}</p>
        <p>${t("Accompagniamo i nostri ospiti dalla richiesta di informazioni al rientro a casa, offrendo consigli su spiagge, ristoranti, escursioni e piccole esperienze locali.", "We look after our guests from their first enquiry until they head home, with tips on beaches, restaurants, excursions and small local experiences.")}</p>
        <div class="why boxed">
          ${(LANG === "en" ? [
            ["Careful selection", "Homes chosen with care"],
            ["Dedicated support", "Before and during your stay"],
            ["Local knowledge", "First-hand experience of the area"],
            ["Personal tips", "Beaches, restaurants and activities"],
          ] : [
            ["Selezione curata", "Strutture selezionate con attenzione"],
            ["Assistenza dedicata", "Prima e durante il soggiorno"],
            ["Conoscenza locale", "Esperienza diretta del territorio"],
            ["Consigli personalizzati", "Spiagge, ristoranti e attività"],
          ]).map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}
        </div>
        ${SITE.mostraRecensioni ? `
          <h2>${t("Cosa dicono i nostri ospiti", "What our guests say")}</h2>
          <div class="reviews">
            ${RECENSIONI.map((r) => `<blockquote><p>“${r.testo}”</p><footer>${r.autore}${r.provenienza ? " · " + r.provenienza : ""}${r.struttura ? " · " + r.struttura : ""}</footer></blockquote>`).join("")}
          </div>` : ""}
      </div>`;
    },

    contatti() {
      titolo = `${t("Contatti", "Contact")} — ${SITE.nome}`;
      return `
      <div class="container narrow section">
        ${pageHead(t("Contatti", "Contact"), t("Parliamo della tua vacanza", "Let's talk about your holiday"),
          t("Scrivici per informazioni, disponibilità o richieste personalizzate. Saremo felici di aiutarti a organizzare la tua prossima esperienza in Sardegna.", "Write to us for information, availability or special requests. We'll be happy to help you plan your next experience in Sardinia."))}
        <div class="contact-cards">
          <a class="contact-card" href="${wa()}" target="_blank" rel="noopener">
            <span class="cc-ic wa">${waIcon}</span>
            <strong>WhatsApp</strong><span>${SITE.telefono}<br>${t("Il modo più veloce per contattarci.", "The fastest way to reach us.")}</span>
          </a>
          <a class="contact-card" href="tel:${SITE.telefono.replace(/\s/g, "")}">
            <span class="cc-ic">☎</span>
            <strong>${t("Telefono", "Phone")}</strong><span>${SITE.telefono}<br>${site("orari")}</span>
          </a>
          <a class="contact-card" href="mailto:${SITE.email}">
            <span class="cc-ic">✉</span>
            <strong>Email</strong><span>${SITE.email}</span>
          </a>
          <a class="contact-card" href="${SITE.mappa}" target="_blank" rel="noopener">
            <span class="cc-ic">⌖</span>
            <strong>${t("Dove siamo", "Where we are")}</strong><span>${SITE.indirizzo}</span>
          </a>
        </div>
        <p class="social">${t("Seguici su", "Follow us on")} <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a> ${t("e", "and")} <a href="${SITE.facebook}" target="_blank" rel="noopener">Facebook</a></p>
        <h2>${t("Oppure compila il form", "Or fill in the form")}</h2>
        <form class="form" data-form="contatti" novalidate>
          <div class="row2">
            <label>${t("Nome", "Name")} *<input name="nome" required autocomplete="name"></label>
            <label>Email *<input name="email" type="email" required autocomplete="email"></label>
          </div>
          <div class="row2">
            <label>${t("Telefono", "Phone")}<input name="telefono" type="tel" autocomplete="tel"></label>
            <label>${t("Struttura di interesse", "Home you're interested in")}
              <select name="struttura"><option value="">${t("Nessuna in particolare", "None in particular")}</option>
                ${STRUTTURE.map((s) => `<option>${s.nome}</option>`).join("")}</select></label>
          </div>
          <div class="row2">
            <label>${t("Arrivo", "Check-in")}<input name="arrivo" type="date"></label>
            <label>${t("Partenza", "Check-out")}<input name="partenza" type="date"></label>
          </div>
          <label>${t("Messaggio", "Message")} *<textarea name="messaggio" rows="5" required></textarea></label>
          <label class="check"><input type="checkbox" name="privacy" required> ${t("Acconsento al trattamento dei miei dati personali secondo la normativa sulla privacy (GDPR)", "I consent to the processing of my personal data in accordance with privacy law (GDPR)")} *</label>
          <button class="btn btn-primary btn-lg" type="submit">${t("Invia messaggio", "Send message")}</button>
          <p class="form-msg" role="status" hidden></p>
        </form>
      </div>`;
    },

    "lavora-con-noi"() {
      titolo = `${t("Lavora con noi", "Work with us")} — ${SITE.nome}`;
      return `
      <div class="container narrow section">
        ${pageHead(t("Proprietari", "Owners"), t("Affidaci la tua casa", "Entrust us with your home"),
          t("Sei proprietario di una casa in Sardegna? Entra a far parte del nostro network di strutture selezionate.", "Do you own a home in Sardinia? Join our network of hand-picked holiday homes."))}
        <div class="why boxed">
          ${(LANG === "en" ? [
            ["Guaranteed visibility", "Promotion on all our channels"],
            ["Professional management", "We take care of everything"],
            ["Selected guests", "Considerate, respectful guests"],
            ["Property protection", "Regular checks and ongoing support"],
          ] : [
            ["Visibilità garantita", "Promozione su tutti i nostri canali"],
            ["Gestione professionale", "Ci occupiamo di tutto noi"],
            ["Clientela selezionata", "Ospiti attenti e rispettosi"],
            ["Tutela della proprietà", "Controlli e assistenza continua"],
          ]).map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}
        </div>
        <h2>${t("Raccontaci la tua proprietà", "Tell us about your property")}</h2>
        <p class="muted">${t("Ti ricontatteremo entro 48 ore per valutarla insieme.", "We'll get back to you within 48 hours to assess it together.")}</p>
        <form class="form" data-form="lavora" novalidate>
          <div class="row2">
            <label>${t("Nome", "First name")} *<input name="nome" required autocomplete="given-name"></label>
            <label>${t("Cognome", "Last name")} *<input name="cognome" required autocomplete="family-name"></label>
          </div>
          <div class="row2">
            <label>Email *<input name="email" type="email" required autocomplete="email"></label>
            <label>${t("Telefono", "Phone")} *<input name="telefono" type="tel" required autocomplete="tel"></label>
          </div>
          <div class="row2">
            <label>${t("Località", "Location")} *<input name="localita" required placeholder="${t("es. Orosei, Budoni, San Teodoro", "e.g. Orosei, Budoni, San Teodoro")}"></label>
            <label>${t("Tipologia", "Property type")}
              <select name="tipologia">${(LANG === "en" ? ["Villa", "Small villa", "Apartment", "Detached house"] : ["Villa", "Villetta", "Appartamento", "Casa indipendente"]).map((v) => `<option>${v}</option>`).join("")}</select></label>
          </div>
          <div class="row2">
            <label>${t("Posti letto", "Beds")}<input name="posti" type="number" min="1" max="20"></label>
            <label>${t("Distanza dal mare", "Distance from the sea")}
              <select name="distanza">${(LANG === "en" ? ["Seafront", "Walking distance (within 500 m)", "Walking distance (500 m – 1 km)", "By car (over 1 km)"] : ["Fronte mare", "A piedi (entro 500 m)", "A piedi (500 m – 1 km)", "Raggiungibile in auto (oltre 1 km)"]).map((v) => `<option>${v}</option>`).join("")}</select></label>
          </div>
          <fieldset><legend>${t("Servizi disponibili", "Available amenities")}</legend>
            ${(LANG === "en" ? ["Swimming pool", "Private garden", "Air conditioning", "Private parking", "Wi-Fi", "Sea view"] : ["Piscina", "Giardino privato", "Aria condizionata", "Parcheggio privato", "Wi-Fi", "Vista mare"])
              .map((v) => `<label class="check"><input type="checkbox" name="servizi" value="${v}"> ${v}</label>`).join("")}
          </fieldset>
          <label>${t("Messaggio aggiuntivo", "Additional message")}<textarea name="messaggio" rows="4" placeholder="${t("Raccontaci qualcosa in più sulla tua proprietà...", "Tell us a bit more about your property...")}"></textarea></label>
          <label class="check"><input type="checkbox" name="privacy" required> ${t("Acconsento al trattamento dei miei dati personali secondo la normativa sulla privacy (GDPR)", "I consent to the processing of my personal data in accordance with privacy law (GDPR)")} *</label>
          <button class="btn btn-primary btn-lg" type="submit">${t("Invia richiesta", "Send request")}</button>
          <p class="form-msg" role="status" hidden></p>
        </form>
      </div>`;
    },

    notFound() {
      titolo = `${t("Pagina non trovata", "Page not found")} — ${SITE.nome}`;
      return `<div class="container narrow section">${pageHead("404", t("Pagina non trovata", "Page not found"))}<a class="btn btn-primary" href="${url("home")}">${t("Torna alla home", "Back to home")}</a></div>`;
    },
  };

  /* ---------- Comportamenti ---------- */

  function initCarousels(root) {
    $$("[data-carousel]", root).forEach((c) => {
      const slides = $$(".slide", c), dots = $$(".car-dots span", c);
      let i = 0;
      let go = (n) => {
        i = (n + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle("is-active", k === i));
        dots.forEach((d, k) => d.classList.toggle("on", k === i));
        const cur = $("[data-current]", c);
        if (cur) cur.textContent = i + 1;
      };
      c.parentElement.querySelectorAll("[data-goto]").forEach((b) => b.addEventListener("click", () => go(+b.dataset.goto)));
      const sync = go;
      go = (n) => {
        sync(n);
        c.parentElement.querySelectorAll("[data-goto]").forEach((b, k) => {
          b.classList.toggle("on", k === i);
          if (k === i) b.parentElement.scrollTo({ left: b.offsetLeft - b.parentElement.clientWidth / 2 + b.clientWidth / 2, behavior: "smooth" });
        });
      };
      $("[data-prev]", c)?.addEventListener("click", (e) => { e.preventDefault(); go(i - 1); });
      $("[data-next]", c)?.addEventListener("click", (e) => { e.preventDefault(); go(i + 1); });
      let x0 = null;
      c.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
      c.addEventListener("touchend", (e) => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
        x0 = null;
      });
    });
  }

  /* Foto a schermo intero: tocca una foto nella pagina della casa per ingrandirla */
  function initLightbox(root) {
    const car = $(".detail-media", root);
    if (!car) return;
    const imgs = $$(".slide img", car).map((im) => ({ src: im.getAttribute("src"), alt: im.alt }));
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.hidden = true;
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", t("Foto ingrandita", "Enlarged photo"));
    lb.innerHTML = `
      <button class="lb-close" type="button" aria-label="${t("Chiudi", "Close")}">×</button>
      ${imgs.length > 1 ? `<button class="lb-btn prev" type="button" aria-label="${t("Foto precedente", "Previous photo")}">‹</button>
      <button class="lb-btn next" type="button" aria-label="${t("Foto successiva", "Next photo")}">›</button>` : ""}
      <img alt="">
      <p class="lb-count" aria-live="polite"></p>`;
    document.body.appendChild(lb);
    const big = $("img", lb), count = $(".lb-count", lb);
    let i = 0, prima = null;
    const show = (n) => {
      i = (n + imgs.length) % imgs.length;
      big.src = imgs[i].src;
      big.alt = imgs[i].alt;
      count.textContent = `${i + 1} / ${imgs.length}`;
    };
    const open = (n) => {
      prima = document.activeElement;
      show(n);
      lb.hidden = false;
      document.body.classList.add("lb-open");
      $(".lb-close", lb).focus();
    };
    const close = () => {
      lb.hidden = true;
      document.body.classList.toggle("lb-open", false);
      /* il carosello della pagina resta sulla foto vista per ultima */
      $$("[data-goto]", root)[i]?.click();
      prima?.focus();
    };
    /* le foto sono sovrapposte: si apre quella visibile in quel momento */
    const track = $(".carousel-track", car);
    track.style.cursor = "zoom-in";
    track.addEventListener("click", () => open(Math.max(0, $$(".slide", car).findIndex((f) => f.classList.contains("is-active")))));
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-btn.prev", lb)?.addEventListener("click", () => show(i - 1));
    $(".lb-btn.next", lb)?.addEventListener("click", () => show(i + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(i - 1);
      else if (e.key === "ArrowRight") show(i + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  function initFilters(root) {
    const chips = [...$$("[data-filter]", root)], guests = $("[data-guests]", root);
    if (!chips.length) return;
    let tag = "tutte";
    const apply = () => {
      const min = +guests.value;
      let shown = 0;
      $$(".grid .card", root).forEach((card) => {
        const s = STRUTTURE.find((x) => x.slug === card.dataset.slug);
        const ok = FILTRI.find(([k]) => k === tag)[2](s) && s.ospiti >= min;
        card.hidden = !ok;
        shown += ok;
      });
      $(".empty", root).hidden = shown > 0;
    };
    chips.forEach((ch) => ch.addEventListener("click", () => {
      chips.forEach((c) => c.classList.toggle("on", c === ch));
      tag = ch.dataset.filter;
      apply();
    }));
    guests.addEventListener("change", apply);
    const hs = $("[data-hero-search]", root);
    if (hs) hs.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(hs);
      guests.value = f.get("ospiti");
      const chip = chips.find((c) => c.dataset.filter === (f.get("loc") || "tutte")) || chips[0];
      chip.click();
      $("#strutture").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* I form non hanno un server: compongono una email già compilata.
     Per ricevere i messaggi direttamente, vedi README (Formspree / Netlify Forms). */
  /* Richiesta di prenotazione: date e ospiti scelti finiscono nel messaggio WhatsApp e nell'email */
  function initBooking(root) {
    const box = $("[data-book]", root);
    if (!box) return;
    const s = S(STRUTTURE.find((x) => x.slug === box.dataset.book));
    const arr = $("[name=arrivo]", box), par = $("[name=partenza]", box), osp = $("[name=ospiti]", box), msg = $(".book-msg", box);
    const waBtn = $("[data-book-wa]", root), mailBtn = $("[data-book-mail]", root);
    const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const giorno = (v) => new Date(v + "T12:00:00");
    const it = (v) => giorno(v).toLocaleDateString(t("it-IT", "en-GB"));
    const oggi = new Date(); oggi.setHours(12, 0, 0, 0);
    arr.min = iso(oggi);
    const aggiorna = () => {
      if (arr.value) {
        const dopo = giorno(arr.value); dopo.setDate(dopo.getDate() + 1);
        par.min = iso(dopo);
        if (par.value && par.value <= arr.value) par.value = "";
      }
      const notti = arr.value && par.value ? Math.round((giorno(par.value) - giorno(arr.value)) / 864e5) : 0;
      msg.textContent = notti > 0 ? `${nottiTxt(notti)} · ${ospitiTxt(+osp.value)}` : "";
      const righe = [t(`Ciao! Vorrei prenotare ${s.nome} a ${s.localita}.`, `Hi! I'd like to book ${s.nome} in ${s.localita}.`)];
      if (arr.value) righe.push(`${t("Arrivo", "Check-in")}: ${it(arr.value)}`);
      if (par.value) righe.push(`${t("Partenza", "Check-out")}: ${it(par.value)}${notti > 0 ? ` (${nottiTxt(notti)})` : ""}`);
      righe.push(`${t("Ospiti", "Guests")}: ${osp.value}`);
      const testo = righe.join("\n");
      waBtn.href = wa(testo);
      mailBtn.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${t("Richiesta prenotazione", "Booking request")} — ${s.nome}`)}&body=${encodeURIComponent(testo + "\n")}`;
    };
    [arr, par, osp].forEach((el) => { el.addEventListener("change", aggiorna); el.addEventListener("input", aggiorna); });
    aggiorna();
  }

  function initForms(root) {
    $$("form[data-form]", root).forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const msg = $(".form-msg", form);
        if (!form.checkValidity()) {
          form.classList.add("touched");
          msg.hidden = false;
          msg.className = "form-msg err";
          msg.textContent = t("Controlla i campi obbligatori evidenziati.", "Please check the highlighted required fields.");
          $(":invalid", form)?.focus();
          return;
        }
        const fd = new FormData(form);
        const lines = [];
        for (const [k, v] of fd.entries()) if (k !== "privacy" && v) lines.push(`${k}: ${v}`);
        const subject = form.dataset.form === "lavora"
          ? `${t("Proposta struttura", "Property proposal")} — ${fd.get("localita")}`
          : `${t("Richiesta informazioni", "Information request")}${fd.get("struttura") ? " — " + fd.get("struttura") : ""}`;
        location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
        msg.hidden = false;
        msg.className = "form-msg ok";
        msg.textContent = t("Si sta aprendo il tuo programma di posta con il messaggio già compilato: premi Invia per completare.", "Your email app is opening with the message already filled in: press Send to complete.");
      });
    });
  }

  /* ---------- Generazione delle pagine (usata da build.js) ---------- */

  if (!BROWSER) {
    globalThis.SRE = {
      pages, url, slugUrl, ROUTES, S, waIcon,
      setLang: (l) => { LANG = l; },
      titolo: () => titolo,
    };
    return;
  }

  /* ---------- Nel browser ---------- */
  /* Il contenuto della pagina è già nell'HTML: qui si attivano solo caroselli, filtri, form e prenotazione */

  const app = $("#app");

  /* Vecchi indirizzi con # (es. #casa-shardana): porta alla pagina nuova */
  const vecchio = (location.hash || "").slice(1);
  if (vecchio === "home" || ROUTES[vecchio] || (vecchio.startsWith("casa-") && STRUTTURE.some((x) => x.slug === vecchio.slice(5)))) {
    location.replace(new URL(url(vecchio), document.baseURI).href);
    return;
  }

  /* Lingua automatica: se il visitatore non ha ancora scelto, va alla versione nella lingua del suo browser.
     I motori di ricerca restano sulla pagina che hanno chiesto. */
  const bot = /bot|crawl|spider|slurp|google|bing|yandex|baidu|duckduck|facebookexternalhit|whatsapp|lighthouse|headless/i.test(navigator.userAgent);
  let scelta = null;
  try { scelta = localStorage.getItem("lang"); } catch (e) { /* storage non disponibile */ }
  const preferita = scelta === "it" || scelta === "en" ? scelta : /^it/i.test(navigator.language || "it") ? "it" : "en";
  const altra = $(`.lang-switch a[data-lang="${preferita}"]`);
  if (!bot && preferita !== LANG && altra) {
    location.replace(altra.href);
    return;
  }
  $$("[data-lang]").forEach((a) => a.addEventListener("click", () => {
    try { localStorage.setItem("lang", a.dataset.lang); } catch (e) { /* storage non disponibile */ }
  }));

  document.addEventListener("click", (e) => {
    const j = e.target.closest("[data-jump]");
    if (j && document.getElementById(j.dataset.jump)) { e.preventDefault(); document.getElementById(j.dataset.jump).scrollIntoView({ behavior: "smooth" }); return; }
    const a = e.target.closest("[data-scroll]");
    if (!a) return;
    e.preventDefault();
    $(a.getAttribute("href"))?.scrollIntoView({ behavior: "smooth" });
  });

  $(".menu-btn").addEventListener("click", (e) => {
    const open = $("#nav").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });

  $("#year").textContent = new Date().getFullYear();
  initCarousels(app);
  initLightbox(app);
  initFilters(app);
  initForms(app);
  initBooking(app);
})();
