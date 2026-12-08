/* Sardinia Rent Experience — logica del sito (routing, rendering, caroselli, form) */
(() => {
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const app = $("#app");

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const wa = (testo) => `https://wa.me/${SITE.whatsappNumero}` + (testo ? `?text=${encodeURIComponent(testo)}` : "");
  const waCasa = (s) => wa(`Ciao! Vorrei informazioni su ${s.nome} a ${s.localita}.`);
  /* Testo con paragrafi (riga vuota) e **grassetto** */
  const testo = (str) => str.split(/\n\n+/).map((p) => `<p>${p.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>`).join("");
  const fotoAlt = (s) => s.foto.map((src, i) => ({ src, alt: `${s.nome} — foto ${i + 1} di ${s.foto.length}` }));
  const eur = (n) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")} €`;
  const prenotaBtn = (s, cls = "") => LISTINI[s.slug]
    ? `<a class="btn btn-primary ${cls}" href="#casa-${s.slug}">Prenota</a>`
    : `<a class="btn btn-primary ${cls}" href="${waCasa(s)}" target="_blank" rel="noopener">Disponibilità</a>`;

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
        <button class="car-btn prev" data-prev aria-label="Foto precedente">‹</button>
        <button class="car-btn next" data-next aria-label="Foto successiva">›</button>
        ${imgs.length > 8
          ? `<div class="car-count"><span data-current>1</span> / ${imgs.length}</div>`
          : `<div class="car-dots">${imgs.map((_, i) => `<span class="${i === 0 ? "on" : ""}"></span>`).join("")}</div>`}` : ""}
    </div>`;

  const waIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.41A11.8 11.8 0 0 0 12.05 0Zm0 21.79a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.88 9.88 0 0 1 9.88 9.9c0 5.45-4.44 9.87-9.89 9.87Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.23-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35Z"/></svg>`;

  const card = (s) => `
    <article class="card" data-slug="${s.slug}">
      ${carousel(s.anteprima ? s.anteprima.map((src, i) => ({ src, alt: `${s.nome} — foto ${i + 1}` })) : fotoAlt(s).slice(0, 4), "card-media")}
      <span class="badge">${s.localita}</span>
      <div class="card-body">
        <h3><a href="#casa-${s.slug}">${s.nome}</a></h3>
        <p class="meta">${s.localita} · fino a ${plural(s.ospiti, "ospite", "ospiti")}</p>
        <p>${s.breve}</p>
        <div class="card-actions">
          <a class="btn btn-ghost" href="#casa-${s.slug}">Dettagli</a>
          ${prenotaBtn(s)}
          <a class="btn-wa" href="${waCasa(s)}" target="_blank" rel="noopener" aria-label="Scrivici su WhatsApp per ${s.nome}">${waIcon}</a>
        </div>
      </div>
    </article>`;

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

  /* ---------- Pagine ---------- */

  const pages = {
    home() {
      document.title = `${SITE.nome} — Case vacanza in Sardegna`;
      return `
      <section class="hero">
        <span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
        <div class="hero-inner">
          <img class="hero-logo fade-up" src="${SITE.logo}" alt="Logo Sardinia Rent Experience" width="150" height="150">
          <p class="kicker light fade-up">${SITE.motto}</p>
          <h1 class="fade-up d1">Sardinia Rent<br><span class="gold">Experience</span></h1>
          <p class="lead fade-up d2">${SITE.intro}</p>
          <form class="hero-search fade-up d3" data-hero-search>
            ${LOCALITA.length > 1 ? `<label>Località
              <select name="loc">
                <option value="tutte">Tutte le località</option>
                ${LOCALITA.map((l) => `<option value="${slugLoc(l)}">${l}</option>`).join("")}
              </select>
            </label>` : ""}
            <label>Ospiti
              <select name="ospiti">
                <option value="0">Qualsiasi</option>
                ${[2, 4, 6, 8].map((n) => `<option value="${n}">${n}+</option>`).join("")}
              </select>
            </label>
            <button class="btn btn-primary" type="submit">Cerca la tua casa</button>
          </form>
        </div>
        <svg class="wave" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0,100 Q360,0 720,100 T1440,100 L1440,200 L0,200 Z" fill="#f8fafb"/></svg>
      </section>

      <section class="container features" aria-label="I nostri punti di forza">
        ${PUNTI_FORZA.map(([ic, t, d]) => `<div class="feature"><span class="feature-ic" aria-hidden="true">${ICONE[ic] || ""}</span><div><h3>${t}</h3><p>${d}</p></div></div>`).join("")}
      </section>

      <section class="container section" id="strutture">
        <div class="section-head">
          <div>
            <h2>Le nostre strutture</h2>
          </div>
          <div class="filters" role="group" aria-label="Filtra le strutture">
            ${FILTRI.map(([k, l], i) => `<button class="chip${i === 0 ? " on" : ""}" data-filter="${k}">${l}</button>`).join("")}
            <label class="guests">Ospiti
              <select data-guests>
                <option value="0">Qualsiasi</option>
                ${[2, 4, 6, 8].map((n) => `<option value="${n}">${n}+</option>`).join("")}
              </select>
            </label>
          </div>
        </div>
        <div class="grid">${STRUTTURE.map(card).join("")}</div>
        <p class="empty" hidden>Nessuna struttura corrisponde ai filtri scelti.</p>
      </section>

      <section class="band">
        <div class="container band-inner">
          <div>
            <p class="kicker light">Esperienze</p>
            <h2>Il mare visto dal mare</h2>
            <p>Noleggio gommoni con o senza skipper verso Maddalena, Tavolara e Orosei, e kayak per esplorare le calette vicino casa.</p>
          </div>
          <a class="btn btn-light btn-lg" href="#escursioni">Scopri le esperienze</a>
        </div>
      </section>`;
    },

    struttura(slug) {
      const s = STRUTTURE.find((x) => x.slug === slug);
      if (!s) return pages.notFound();
      document.title = `${s.nome} — ${SITE.nome}`;
      const altre = STRUTTURE.filter((x) => x !== s && x.localita === s.localita).concat(STRUTTURE.filter((x) => x.localita !== s.localita)).slice(0, 3);
      return `
      <div class="container section">
        <a class="back" href="#home">← Tutte le strutture</a>
        <div class="detail">
          <div class="detail-main">
            ${carousel(fotoAlt(s), "detail-media")}
            ${s.foto.length > 1 ? `<div class="thumbs">${s.foto.map((src, i) => `<button data-goto="${i}"${i === 0 ? ' class="on"' : ""} aria-label="Mostra foto ${i + 1}"><img src="${src}" alt="" loading="lazy" onerror="this.parentElement.classList.add('img-missing')"></button>`).join("")}</div>` : ""}
            <p class="kicker">${s.localita}</p>
            <h1>${s.nome}</h1>
            <p class="lead">${s.breve}</p>
            <div class="prose">${testo(s.descrizione)}</div>
            <h2>Servizi e comfort</h2>
            <ul class="services">
              ${s.servizi.map((v) => `<li>${v}</li>`).join("")}
            </ul>
          </div>
          <aside class="booking">
            <div class="booking-box">
              <p class="booking-facts"><span>Fino a ${plural(s.ospiti, "ospite", "ospiti")}</span><span>${s.localita}</span></p>
              ${LISTINI[s.slug] ? `
              <p class="book-from">da <strong>${eur(Math.min(...Object.entries(LISTINI[s.slug]).filter(([k]) => k === "altri" || +k).map(([, v]) => v)))}</strong> / notte</p>
              <div class="book-form" data-book="${s.slug}">
                <div class="book-dates">
                  <label>Arrivo<input type="date" name="arrivo"></label>
                  <label>Partenza<input type="date" name="partenza"></label>
                </div>
                <label>Ospiti
                  <select name="ospiti">${Array.from({ length: s.ospiti }, (_, i) => `<option value="${i + 1}"${i + 1 === Math.min(2, s.ospiti) ? " selected" : ""}>${plural(i + 1, "ospite", "ospiti")}</option>`).join("")}</select>
                </label>
                <div class="book-sum" hidden></div>
                <p class="book-msg" aria-live="polite"></p>
                <a class="btn btn-primary btn-block btn-lg" data-book-pay href="#" target="_blank" rel="noopener">Prenota e paga l'acconto</a>
              </div>
              <a class="btn btn-wa-full btn-block" data-book-wa href="${waCasa(s)}" target="_blank" rel="noopener">${waIcon} Chiedi su WhatsApp</a>` : `
              <a class="btn btn-wa-full btn-block btn-lg" href="${waCasa(s)}" target="_blank" rel="noopener">${waIcon} Prenota su WhatsApp</a>`}
              <a class="btn btn-ghost btn-block" href="tel:${SITE.telefono.replace(/\s/g, "")}">Chiama ${SITE.telefono}</a>
              <p class="small">${LISTINI[s.slug] ? `Oggi paghi solo l'acconto del ${PAGAMENTO.acconto}% con PayPal o carta. Ti confermiamo la prenotazione entro 2 ore: se le date non sono disponibili ti rimborsiamo tutto. ` : ""}Rispondiamo tutti i giorni, ${SITE.orari.split(", ")[1]}.</p>
            </div>
          </aside>
        </div>
        <h2 class="more-title">Potrebbero piacerti anche</h2>
        <div class="grid">${altre.map(card).join("")}</div>
      </div>`;
    },

    escursioni() {
      document.title = `Esperienze in mare — ${SITE.nome}`;
      const noleggio = (n, i) => `
        <section class="rental${i % 2 ? " flip" : ""}${n.volantino ? "" : " no-flyer"}" id="noleggio-${n.id}">
          ${n.volantino ? `<a class="rental-flyer" href="${n.volantino}" target="_blank" rel="noopener" aria-label="Apri il volantino: ${n.nome}">
            <img src="${n.volantino}" alt="Volantino ${n.nome} — Sardinia Rent Experience" loading="lazy">
          </a>` : ""}
          <div class="rental-body">
            <p class="kicker">${n.kicker}</p>
            <h2>${n.nome}</h2>
            <p class="rental-motto">${n.motto}</p>
            <p>${n.testo}</p>
            <ul class="services">${n.punti.map((p) => `<li>${p}</li>`).join("")}</ul>
            ${n.dove ? `<p class="rental-where"><strong>Dove:</strong> ${n.dove}</p>` : ""}
            <a class="btn btn-wa-full btn-lg" href="${wa(n.whatsapp)}" target="_blank" rel="noopener">${waIcon} ${n.bottone}</a>
          </div>
        </section>`;
      return `
      <div class="container section">
        ${pageHead("Esperienze", "Il mare della Sardegna, in gommone o in kayak",
          "Due modi per vivere la costa: scegli la tua avventura e ti aiutiamo noi a organizzarla.")}
        <div class="exp-choice">
          <a class="exp-card" href="#escursioni" data-jump="noleggio-gommoni">
            <span class="exp-ic" aria-hidden="true">${ICONE.barca}</span>
            <span class="kicker">Con o senza skipper</span>
            <h2>In gommone</h2>
            <p>Una giornata in mare verso Maddalena, Tavolara e Orosei, guidando tu o con il nostro skipper.</p>
            <span class="exp-go">Scopri il gommone e le destinazioni <span aria-hidden="true">↓</span></span>
          </a>
          <a class="exp-card" href="#escursioni" data-jump="noleggio-kayak">
            <span class="exp-ic" aria-hidden="true">${ICONE.kayak}</span>
            <span class="kicker">Esplora in tranquillità</span>
            <h2>In kayak</h2>
            <p>Kayak biposto per scoprire calette e acque trasparenti, con consegna in spiaggia o alla tua casa.</p>
            <span class="exp-go">Scopri il kayak <span aria-hidden="true">↓</span></span>
          </a>
        </div>
        ${noleggio(NOLEGGI[0], 0)}
        <section id="destinazioni" class="dest">
          <p class="kicker">In gommone</p>
          <h2>Le destinazioni</h2>
          <p class="dest-lead">Tre itinerari tra le acque più belle della Sardegna: scegli quello che preferisci e scrivici per disponibilità e prezzi.</p>
          <div class="tours">
            ${ESCURSIONI.map((t) => `
              <article class="tour">
                <img class="tour-img" src="${t.foto}" alt="${t.nome}" loading="lazy" onerror="this.classList.add('img-missing')">
                <div class="tour-body">
                  <h3>${t.nome}</h3>
                  <p>${t.descrizione}</p>
                  <div class="tour-foot">
                    <span class="muted">${t.orari ? "Orari " + t.orari : "Con o senza skipper"}</span>
                    <a class="btn btn-wa-full" href="${wa(`Ciao! Vorrei informazioni sull'escursione: ${t.nome}.`)}" target="_blank" rel="noopener">${waIcon} Richiedi info</a>
                  </div>
                </div>
              </article>`).join("")}
          </div>
        </section>
        ${NOLEGGI.slice(1).map((n, i) => noleggio(n, i + 1)).join("")}
      </div>`;
    },

    "chi-siamo"() {
      document.title = `Chi siamo — ${SITE.nome}`;
      return `
      <div class="container narrow section">
        <img class="page-logo" src="${SITE.logo}" alt="Logo Sardinia Rent Experience" width="160" height="160">
        ${pageHead("Chi siamo", "Ospitalità autentica, nel cuore della Sardegna",
          `Dal ${SITE.annoFondazione}, Sardinia Rent Experience nasce dalla passione per il mare, la natura e l'ospitalità autentica. Selezioniamo strutture curate nei dettagli, per garantire ai nostri ospiti comfort, privacy e un contatto diretto con la bellezza della Sardegna.`)}
        <h2>La nostra filosofia</h2>
        <p>Crediamo in un turismo attento e rispettoso del territorio: ogni casa è scelta per la sua posizione, per la qualità degli spazi e per l'atmosfera che sa trasmettere.</p>
        <p>Accompagniamo i nostri ospiti dalla richiesta di informazioni al rientro a casa, offrendo consigli su spiagge, ristoranti, escursioni e piccole esperienze locali.</p>
        <div class="why boxed">
          ${[
            ["Selezione curata", "Strutture selezionate con attenzione"],
            ["Assistenza dedicata", "Prima e durante il soggiorno"],
            ["Conoscenza locale", "Esperienza diretta del territorio"],
            ["Consigli personalizzati", "Spiagge, ristoranti e attività"],
          ].map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}
        </div>
        ${SITE.mostraRecensioni ? `
          <h2>Cosa dicono i nostri ospiti</h2>
          <div class="reviews">
            ${RECENSIONI.map((r) => `<blockquote><p>“${r.testo}”</p><footer>${r.autore}${r.provenienza ? " · " + r.provenienza : ""}${r.struttura ? " · " + r.struttura : ""}</footer></blockquote>`).join("")}
          </div>` : ""}
      </div>`;
    },

    contatti() {
      document.title = `Contatti — ${SITE.nome}`;
      return `
      <div class="container narrow section">
        ${pageHead("Contatti", "Parliamo della tua vacanza",
          "Scrivici per informazioni, disponibilità o richieste personalizzate. Saremo felici di aiutarti a organizzare la tua prossima esperienza in Sardegna.")}
        <div class="contact-cards">
          <a class="contact-card" href="${wa()}" target="_blank" rel="noopener">
            <span class="cc-ic wa">${waIcon}</span>
            <strong>WhatsApp</strong><span>${SITE.telefono}<br>Il modo più veloce per contattarci.</span>
          </a>
          <a class="contact-card" href="tel:${SITE.telefono.replace(/\s/g, "")}">
            <span class="cc-ic">☎</span>
            <strong>Telefono</strong><span>${SITE.telefono}<br>${SITE.orari}</span>
          </a>
          <a class="contact-card" href="mailto:${SITE.email}">
            <span class="cc-ic">✉</span>
            <strong>Email</strong><span>${SITE.email}</span>
          </a>
          <a class="contact-card" href="${SITE.mappa}" target="_blank" rel="noopener">
            <span class="cc-ic">⌖</span>
            <strong>Dove siamo</strong><span>${SITE.indirizzo}</span>
          </a>
        </div>
        <p class="social">Seguici su <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a> e <a href="${SITE.facebook}" target="_blank" rel="noopener">Facebook</a></p>
        <h2>Oppure compila il form</h2>
        <form class="form" data-form="contatti" novalidate>
          <div class="row2">
            <label>Nome *<input name="nome" required autocomplete="name"></label>
            <label>Email *<input name="email" type="email" required autocomplete="email"></label>
          </div>
          <div class="row2">
            <label>Telefono<input name="telefono" type="tel" autocomplete="tel"></label>
            <label>Struttura di interesse
              <select name="struttura"><option value="">Nessuna in particolare</option>
                ${STRUTTURE.map((s) => `<option>${s.nome}</option>`).join("")}</select></label>
          </div>
          <div class="row2">
            <label>Arrivo<input name="arrivo" type="date"></label>
            <label>Partenza<input name="partenza" type="date"></label>
          </div>
          <label>Messaggio *<textarea name="messaggio" rows="5" required></textarea></label>
          <label class="check"><input type="checkbox" name="privacy" required> Acconsento al trattamento dei miei dati personali secondo la normativa sulla privacy (GDPR) *</label>
          <button class="btn btn-primary btn-lg" type="submit">Invia messaggio</button>
          <p class="form-msg" role="status" hidden></p>
        </form>
      </div>`;
    },

    "lavora-con-noi"() {
      document.title = `Lavora con noi — ${SITE.nome}`;
      return `
      <div class="container narrow section">
        ${pageHead("Proprietari", "Affidaci la tua casa",
          "Sei proprietario di una casa in Sardegna? Entra a far parte del nostro network di strutture selezionate.")}
        <div class="why boxed">
          ${[
            ["Visibilità garantita", "Promozione su tutti i nostri canali"],
            ["Gestione professionale", "Ci occupiamo di tutto noi"],
            ["Clientela selezionata", "Ospiti attenti e rispettosi"],
            ["Tutela della proprietà", "Controlli e assistenza continua"],
          ].map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join("")}
        </div>
        <h2>Raccontaci la tua proprietà</h2>
        <p class="muted">Ti ricontatteremo entro 48 ore per valutarla insieme.</p>
        <form class="form" data-form="lavora" novalidate>
          <div class="row2">
            <label>Nome *<input name="nome" required autocomplete="given-name"></label>
            <label>Cognome *<input name="cognome" required autocomplete="family-name"></label>
          </div>
          <div class="row2">
            <label>Email *<input name="email" type="email" required autocomplete="email"></label>
            <label>Telefono *<input name="telefono" type="tel" required autocomplete="tel"></label>
          </div>
          <div class="row2">
            <label>Località *<input name="localita" required placeholder="es. Orosei, Budoni, San Teodoro"></label>
            <label>Tipologia
              <select name="tipologia"><option>Villa</option><option>Villetta</option><option>Appartamento</option><option>Casa indipendente</option></select></label>
          </div>
          <div class="row2">
            <label>Posti letto<input name="posti" type="number" min="1" max="20"></label>
            <label>Distanza dal mare
              <select name="distanza"><option>Fronte mare</option><option>A piedi (entro 500 m)</option><option>A piedi (500 m – 1 km)</option><option>Raggiungibile in auto (oltre 1 km)</option></select></label>
          </div>
          <fieldset><legend>Servizi disponibili</legend>
            ${["Piscina", "Giardino privato", "Aria condizionata", "Parcheggio privato", "Wi-Fi", "Vista mare"]
              .map((v) => `<label class="check"><input type="checkbox" name="servizi" value="${v}"> ${v}</label>`).join("")}
          </fieldset>
          <label>Messaggio aggiuntivo<textarea name="messaggio" rows="4" placeholder="Raccontaci qualcosa in più sulla tua proprietà..."></textarea></label>
          <label class="check"><input type="checkbox" name="privacy" required> Acconsento al trattamento dei miei dati personali secondo la normativa sulla privacy (GDPR) *</label>
          <button class="btn btn-primary btn-lg" type="submit">Invia richiesta</button>
          <p class="form-msg" role="status" hidden></p>
        </form>
      </div>`;
    },

    notFound() {
      document.title = `Pagina non trovata — ${SITE.nome}`;
      return `<div class="container narrow section">${pageHead("404", "Pagina non trovata")}<a class="btn btn-primary" href="#home">Torna alla home</a></div>`;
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
  /* Modulo date davanti a Octorate: l'ospite sceglie qui le date e passa a Octorate solo per conferma e pagamento */
  /* Prenotazione dal sito: date e ospiti, calcolo del prezzo dal listino, acconto con PayPal */
  const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  function initBooking(root) {
    const box = $("[data-book]", root);
    if (!box) return;
    const s = STRUTTURE.find((x) => x.slug === box.dataset.book), L = LISTINI[s.slug];
    const arr = $("[name=arrivo]", box), par = $("[name=partenza]", box), osp = $("[name=ospiti]", box);
    const sum = $(".book-sum", box), msg = $(".book-msg", box), pay = $("[data-book-pay]", box), waBtn = $("[data-book-wa]", root);
    const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const giorno = (v) => new Date(v + "T12:00:00");
    const it = (v) => giorno(v).toLocaleDateString("it-IT");
    const oggi = new Date(); oggi.setHours(12, 0, 0, 0);
    arr.min = iso(oggi);

    const calcola = () => {
      if (!arr.value || !par.value) return null;
      const notti = Math.round((giorno(par.value) - giorno(arr.value)) / 864e5);
      if (notti < 1) return null;
      const righe = [];
      for (let d = giorno(arr.value); d < giorno(par.value); d.setDate(d.getDate() + 1)) {
        const prezzo = L[d.getMonth() + 1] ?? L.altri, mese = MESI[d.getMonth()];
        const r = righe.at(-1);
        if (r && r.prezzo === prezzo && r.mese === mese) r.notti++; else righe.push({ prezzo, mese, notti: 1 });
      }
      const totale = righe.reduce((t, r) => t + r.notti * r.prezzo, 0) + (L.pulizia || 0);
      const acconto = Math.round((totale * PAGAMENTO.acconto) / 100);
      return { notti, righe, totale, acconto };
    };

    const aggiorna = () => {
      if (arr.value) {
        const dopo = giorno(arr.value); dopo.setDate(dopo.getDate() + 1);
        par.min = iso(dopo);
        if (par.value && par.value <= arr.value) par.value = "";
      }
      msg.textContent = ""; msg.className = "book-msg";
      const c = calcola();
      sum.hidden = !c;
      if (c) {
        sum.innerHTML = c.righe.map((r) => `<p><span>${plural(r.notti, "notte", "notti")} ${/^[ao]/.test(r.mese) ? "ad" : "a"} ${r.mese} × ${eur(r.prezzo)}</span><span>${eur(r.notti * r.prezzo)}</span></p>`).join("") +
          (L.pulizia ? `<p><span>Pulizia finale</span><span>${eur(L.pulizia)}</span></p>` : "") +
          `<p class="tot"><span>Totale · ${plural(c.notti, "notte", "notti")}, ${plural(+osp.value, "ospite", "ospiti")}</span><span>${eur(c.totale)}</span></p>` +
          `<p class="acc"><span>Acconto oggi (${PAGAMENTO.acconto}%)</span><span>${eur(c.acconto)}</span></p>` +
          `<p class="saldo"><span>Saldo all'arrivo</span><span>${eur(c.totale - c.acconto)}</span></p>`;
        if (c.notti < L.minNotti) { msg.className = "book-msg err"; msg.textContent = `Soggiorno minimo ${plural(L.minNotti, "notte", "notti")}.`; }
      }
      pay.href = c && PAGAMENTO.paypalMe ? `https://www.paypal.me/${PAGAMENTO.paypalMe}/${c.acconto}EUR` : "#";
      if (waBtn) waBtn.href = wa(c
        ? `Ciao! Vorrei prenotare ${s.nome} a ${s.localita} dal ${it(arr.value)} al ${it(par.value)} (${plural(c.notti, "notte", "notti")}), ${plural(+osp.value, "ospite", "ospiti")}. Totale indicato sul sito: ${eur(c.totale)}.`
        : `Ciao! Vorrei informazioni su ${s.nome} a ${s.localita}.`);
    };
    [arr, par, osp].forEach((el) => { el.addEventListener("change", aggiorna); el.addEventListener("input", aggiorna); });

    pay.addEventListener("click", (e) => {
      aggiorna();
      const c = calcola();
      if (!c) { e.preventDefault(); msg.className = "book-msg err"; msg.textContent = "Scegli le date di arrivo e partenza."; return; }
      if (c.notti < L.minNotti) { e.preventDefault(); return; }
      if (!PAGAMENTO.paypalMe) {
        e.preventDefault();
        msg.className = "book-msg info";
        msg.textContent = `Bozza: qui si aprirà PayPal per pagare ${eur(c.acconto)} di acconto.`;
      }
    });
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
          msg.textContent = "Controlla i campi obbligatori evidenziati.";
          $(":invalid", form)?.focus();
          return;
        }
        const fd = new FormData(form);
        const lines = [];
        for (const [k, v] of fd.entries()) if (k !== "privacy" && v) lines.push(`${k}: ${v}`);
        const subject = form.dataset.form === "lavora"
          ? `Proposta struttura — ${fd.get("localita")}`
          : `Richiesta informazioni${fd.get("struttura") ? " — " + fd.get("struttura") : ""}`;
        location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
        msg.hidden = false;
        msg.className = "form-msg ok";
        msg.textContent = "Si sta aprendo il tuo programma di posta con il messaggio già compilato: premi Invia per completare.";
      });
    });
  }

  /* ---------- Router (hash) ---------- */

  function render() {
    const key = (location.hash || "#home").slice(1);
    if (key === "app" || key === "strutture") return; // ancore interne, non pagine
    const page = key === "" ? "home" : key;
    const html = page.startsWith("casa-") ? pages.struttura(page.slice(5))
      : pages[page] && page !== "struttura" && page !== "notFound" ? pages[page]() : pages.notFound();
    app.innerHTML = html;
    $$(".nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${page}`));
    $("#nav").classList.remove("open");
    $(".menu-btn").setAttribute("aria-expanded", "false");
    initCarousels(app);
    initFilters(app);
    initForms(app);
    initBooking(app);
    window.scrollTo({ top: 0 });
  }

  document.addEventListener("click", (e) => {
    const j = e.target.closest("[data-jump]");
    if (j) { e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: "smooth" }); return; }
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
  $("#footer-email").href = `mailto:${SITE.email}`;
  $("#footer-email").textContent = SITE.email;
  $("#footer-tel").href = `tel:${SITE.telefono.replace(/\s/g, "")}`;
  $("#footer-tel").textContent = SITE.telefono;
  $("#footer-addr").textContent = SITE.indirizzo;
  $("#footer-ig").href = SITE.instagram;
  $("#footer-fb").href = SITE.facebook;
  $("#footer-wa").href = wa();
  $("#float-wa").href = wa();
  $("#float-wa").innerHTML = waIcon;

  window.addEventListener("hashchange", render);
  render();
})();
