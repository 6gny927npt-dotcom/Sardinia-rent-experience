#!/usr/bin/env node
/* =========================================================
   Sardinia Rent Experience — GENERATORE DELLE PAGINE
   Crea una pagina HTML vera per ogni indirizzo del sito (italiano e inglese),
   più sitemap.xml, robots.txt e 404.html, leggendo i contenuti da js/data.js e js/data-en.js.

   Dopo ogni modifica ai contenuti:   node build.js
   (nessuna installazione richiesta: basta Node.js)
   ========================================================= */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const ctx = vm.createContext({ __BUILD__: true, console });
for (const f of ["js/data.js", "js/data-en.js", "js/app.js"]) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
}
const { SITE, STRUTTURE, LOCALITA, EN, SRE } = vm.runInContext("({ SITE, STRUTTURE, LOCALITA, EN, SRE: globalThis.SRE })", ctx);
const { pages, url, S, waIcon } = SRE;

const BASE = SITE.url.replace(/\/+$/, "") + "/";
const abs = (p) => BASE + (p === "./" ? "" : p);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const elenco = (arr, e) => (arr.length < 2 ? arr.join("") : arr.slice(0, -1).join(", ") + ` ${e} ` + arr[arr.length - 1]);
const tel = SITE.telefono.replace(/\s/g, "");
const wa = `https://wa.me/${SITE.whatsappNumero}`;
const anno = new Date().getFullYear();

/* ---------- Testi per Google (titolo e descrizione di ogni pagina) ---------- */
const META = {
  home: {
    it: {
      title: `${SITE.nome} — Case vacanza in Sardegna a ${elenco(LOCALITA, "e")}`,
      desc: `Case vacanza selezionate nel Nord-Est della Sardegna a ${elenco(LOCALITA, "e")}, vicino alle spiagge più belle, ed escursioni in gommone a La Maddalena, Tavolara e Orosei. Prenota direttamente con noi.`,
    },
    en: {
      title: `${SITE.nome} — Holiday homes in Sardinia: ${elenco(LOCALITA, "and")}`,
      desc: `Hand-picked holiday homes in north-east Sardinia, in ${elenco(LOCALITA, "and")}, close to the most beautiful beaches, plus boat trips to La Maddalena, Tavolara and Orosei. Book directly with us.`,
    },
  },
  escursioni: {
    it: {
      title: `Noleggio gommoni e kayak in Sardegna: La Maddalena, Tavolara, Orosei — ${SITE.nome}`,
      desc: "Noleggio gommoni con o senza skipper e kayak nel Nord-Est della Sardegna: escursioni all'Arcipelago di La Maddalena, a Tavolara e Molara e nel Golfo di Orosei.",
    },
    en: {
      title: `Boat and kayak rental in Sardinia: La Maddalena, Tavolara, Orosei — ${SITE.nome}`,
      desc: "Boat rental with or without skipper and kayak rental in north-east Sardinia: trips to the La Maddalena Archipelago, Tavolara and Molara, and the Gulf of Orosei.",
    },
  },
  "chi-siamo": {
    it: {
      title: `Chi siamo — ${SITE.nome}`,
      desc: `Dal ${SITE.annoFondazione} selezioniamo case vacanza a ${elenco(LOCALITA, "e")}, con host locali e assistenza prima e durante il soggiorno.`,
    },
    en: {
      title: `About us — ${SITE.nome}`,
      desc: `Since ${SITE.annoFondazione} we have been hand-picking holiday homes in ${elenco(LOCALITA, "and")}, with local hosts and support before and during your stay.`,
    },
  },
  contatti: {
    it: {
      title: `Contatti — ${SITE.nome}`,
      desc: `Scrivici su WhatsApp, chiamaci o mandaci un'email per disponibilità e prenotazioni delle nostre case vacanza a ${elenco(LOCALITA, "e")}.`,
    },
    en: {
      title: `Contact — ${SITE.nome}`,
      desc: `Message us on WhatsApp, call or email us for availability and bookings of our holiday homes in ${elenco(LOCALITA, "and")}.`,
    },
  },
  "lavora-con-noi": {
    it: {
      title: `Affidaci la tua casa vacanza in Sardegna — ${SITE.nome}`,
      desc: "Sei proprietario di una casa in Sardegna? Affidala a Sardinia Rent Experience: gestione professionale, ospiti selezionati e promozione su tutti i nostri canali.",
    },
    en: {
      title: `Entrust us with your holiday home in Sardinia — ${SITE.nome}`,
      desc: "Do you own a home in Sardinia? Entrust it to Sardinia Rent Experience: professional management, selected guests and promotion on all our channels.",
    },
  },
};

const metaCasa = (s0, lang) => {
  const s = lang === "en" ? { ...s0, ...(EN.strutture[s0.slug] || {}) } : s0;
  return {
    title: lang === "en"
      ? `${s.nome}, holiday home in ${s.localita} (up to ${s.ospiti} guests) — ${SITE.nome}`
      : `${s.nome}, casa vacanza a ${s.localita} (fino a ${s.ospiti} ospiti) — ${SITE.nome}`,
    desc: s.breve,
    image: s.foto[0],
  };
};

/* ---------- Dati strutturati (schema.org) per Google ---------- */
const azienda = (lang) => ({
  "@type": "LodgingBusiness",
  "@id": BASE + "#azienda",
  name: SITE.nome,
  url: abs(url("home", lang)),
  logo: abs(SITE.logo),
  image: abs(SITE.heroImage),
  description: META.home[lang].desc,
  telephone: SITE.telefono,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.indirizzo.split(/\s+—\s+/)[0],
    addressLocality: "Budoni",
    addressRegion: "Sardegna",
    addressCountry: "IT",
  },
  areaServed: LOCALITA,
  petsAllowed: true,
  sameAs: [SITE.instagram, SITE.facebook],
});

const briciole = (lang, voci) => ({
  "@type": "BreadcrumbList",
  itemListElement: voci.map(([nome, p], i) => ({ "@type": "ListItem", position: i + 1, name: nome, item: abs(p) })),
});

const schedaCasa = (s0, lang) => {
  const s = lang === "en" ? { ...s0, ...(EN.strutture[s0.slug] || {}) } : s0;
  return {
    "@type": /apartment|appartamento/i.test(s.nome + " " + s0.breve) ? "Apartment" : "House",
    name: s.nome,
    url: abs(url("casa-" + s.slug, lang)),
    description: s.breve,
    image: s.foto.slice(0, 6).map(abs),
    address: { "@type": "PostalAddress", addressLocality: s.localita, addressRegion: "Sardegna", addressCountry: "IT" },
    occupancy: { "@type": "QuantitativeValue", maxValue: s.ospiti },
    petsAllowed: true,
    amenityFeature: s.servizi.map((v) => ({ "@type": "LocationFeatureSpecification", name: v, value: true })),
    provider: { "@id": BASE + "#azienda" },
  };
};

/* ---------- Modello di pagina ---------- */
const NAV = [
  ["home", "Strutture", "Homes"],
  ["escursioni", "Esperienze", "Experiences"],
  ["chi-siamo", "Chi siamo", "About us"],
  ["lavora-con-noi", "Lavora con noi", "Work with us"],
];

function documento({ page, lang, path: p, alt, title, desc, image, schema, main, home }) {
  const t = (it, en) => (lang === "en" ? en : it);
  const prof = p === "./" ? 0 : p.split("/").filter(Boolean).length;
  const base = prof ? "../".repeat(prof) : "./";
  const attivo = page.startsWith("casa-") ? "home" : page;
  const navLink = ([k, it, en], extra = "") =>
    `<a href="${url(k, lang)}"${extra}${k === attivo ? ' class="active" aria-current="page"' : ""}>${t(it, en)}</a>`;
  const ld = schema.length ? `\n  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": schema }).replace(/</g, "\\u003c")}</script>` : "";
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <base href="${base}">
  <title>${esc(title)}</title>${home && lang === "it" ? `
  <meta name="claude:search" content="Sito web di case vacanza in Sardegna con nove strutture divise per località, filtri per tipo e ospiti, pagine di dettaglio con servizi e pulsanti di prenotazione, escursioni in gommone, contatti e modulo per proprietari. Stile azzurro mare con accenti oro sabbia.">` : ""}
  <meta name="description" content="${esc(desc)}">
  <link rel="canonical" href="${abs(p)}">
  <link rel="alternate" hreflang="it" href="${abs(alt.it)}">
  <link rel="alternate" hreflang="en" href="${abs(alt.en)}">
  <link rel="alternate" hreflang="x-default" href="${abs(alt.it)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${SITE.nome}">
  <meta property="og:locale" content="${t("it_IT", "en_GB")}">
  <meta property="og:locale:alternate" content="${t("en_GB", "it_IT")}">
  <meta property="og:url" content="${abs(p)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:image" content="${abs(image || SITE.heroImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#0099cc">
  <link rel="icon" type="image/png" href="img/favicon-64.png">
  <link rel="apple-touch-icon" href="img/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital@1&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">${ld}
</head>
<body>
  <a class="skip" href="${p}#app">${t("Vai al contenuto", "Skip to content")}</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="${url("home", lang)}" aria-label="${SITE.nome} — Home">
        <img src="img/logo-192.png" alt="" width="56" height="56">
        <span><small>Sardinia Rent</small>Experience</span>
      </a>
      <button class="menu-btn" aria-controls="nav" aria-expanded="false" aria-label="${t("Apri menu", "Open menu")}">
        <span></span><span></span><span></span>
      </button>
      <div class="lang-switch" role="group" aria-label="Lingua / Language">
        <a href="${alt.it}" hreflang="it" lang="it" data-lang="it" aria-label="Italiano"${lang === "it" ? ' aria-current="true"' : ""}>IT</a>
        <a href="${alt.en}" hreflang="en" lang="en" data-lang="en" aria-label="English"${lang === "en" ? ' aria-current="true"' : ""}>EN</a>
      </div>
      <nav id="nav" class="nav" aria-label="${t("Navigazione principale", "Main navigation")}">
        ${NAV.map((n) => navLink(n)).join("\n        ")}
        <a href="${url("contatti", lang)}" class="btn btn-primary${attivo === "contatti" ? " active" : ""}"${attivo === "contatti" ? ' aria-current="page"' : ""}>${t("Contatti", "Contact")}</a>
      </nav>
    </div>
  </header>

  <main id="app" tabindex="-1">${main}</main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <img class="footer-logo" src="img/logo-320.png" alt="Logo ${SITE.nome}" width="110" height="110" loading="lazy">
        <strong>${SITE.nome}</strong>
        <p>${t("I tuoi compagni di viaggio alla scoperta dell'isola.<br>Case vacanza nel Nord-Est della Sardegna.", "Your travel companions to discover the island.<br>Holiday homes in north-east Sardinia.")}</p>
      </div>
      <div>
        <strong>${t("Contatti", "Contact")}</strong>
        <p><a href="tel:${tel}">${SITE.telefono}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a><br><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a><br><span>${esc(SITE.indirizzo)}</span></p>
      </div>
      <div>
        <strong>${t("Esplora", "Explore")}</strong>
        <p>${[...NAV, ["contatti", "Contatti", "Contact"]].map(([k, it, en]) => `<a href="${url(k, lang)}">${t(it, en)}</a>`).join(" · ")}</p>
        <p class="social-icons">
          <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg></a>
          <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/></svg></a>
        </p>
      </div>
    </div>
    <div class="container copy">© ${SITE.annoFondazione}–<span id="year">${anno}</span> ${SITE.nome}. ${t("Tutti i diritti riservati.", "All rights reserved.")}</div>
  </footer>

  <a id="float-wa" class="float-wa" href="${wa}" target="_blank" rel="noopener" aria-label="${t("Scrivici su WhatsApp", "Message us on WhatsApp")}">${waIcon}</a>

  <script src="js/data.js"></script>
  <script src="js/data-en.js"></script>
  <script src="js/app.js"></script>
</body>
</html>
`;
}

/* ---------- Generazione ---------- */
const scritte = [];
const scrivi = (p, html) => {
  const file = p === "./" ? "index.html" : p.endsWith("/") ? p + "index.html" : p;
  fs.mkdirSync(path.join(ROOT, path.dirname(file)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, file), html);
  scritte.push(file);
};

/* Pulisce le pagine generate in precedenza (così una casa tolta sparisce anche dal sito) */
for (const dir of ["case", "esperienze", "chi-siamo", "contatti", "lavora-con-noi", "en"]) {
  fs.rmSync(path.join(ROOT, dir), { recursive: true, force: true });
}

const PAGINE = ["home", ...STRUTTURE.map((s) => "casa-" + s.slug), "escursioni", "chi-siamo", "contatti", "lavora-con-noi"];
const sitemap = [];

for (const page of PAGINE) {
  const alt = { it: url(page, "it"), en: url(page, "en") };
  for (const lang of ["it", "en"]) {
    SRE.setLang(lang);
    const t = (it, en) => (lang === "en" ? en : it);
    const casa = page.startsWith("casa-") ? STRUTTURE.find((s) => s.slug === page.slice(5)) : null;
    const main = casa ? pages.struttura(casa.slug) : pages[page]();
    const m = casa ? metaCasa(casa, lang) : META[page][lang];
    const home = [t("Home", "Home"), url("home", lang)];
    const schema = page === "home" ? [azienda(lang)]
      : casa ? [schedaCasa(casa, lang), briciole(lang, [home, [S(casa).nome, alt[lang]]])]
      : [...(page === "contatti" ? [azienda(lang)] : []), briciole(lang, [home, [SRE.titolo().split(" — ")[0], alt[lang]]])];
    scrivi(alt[lang], documento({ page, lang, path: alt[lang], alt, title: m.title, desc: m.desc, image: m.image, schema, main, home: page === "home" }));
  }
  sitemap.push(alt);
}

/* Pagina 404 (usata da Netlify, GitHub Pages, Cloudflare Pages) */
SRE.setLang("it");
scrivi("404.html", documento({
  page: "404", lang: "it", path: "404.html", alt: { it: "./", en: "en/" },
  title: `Pagina non trovata — ${SITE.nome}`, desc: META.home.it.desc, schema: [],
  main: pages.notFound().replace("</div>", `<p class="lead">Page not found — <a href="en/">go to the English home page</a>.</p></div>`),
}).replace('<base href="./">', '<base href="/">').replace("<head>", '<head>\n  <meta name="robots" content="noindex">'));

/* Mappa del sito per Google */
const oggi = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.flatMap((alt) => ["it", "en"].map((lang) => `  <url>
    <loc>${abs(alt[lang])}</loc>
    <lastmod>${oggi}</lastmod>
    <xhtml:link rel="alternate" hreflang="it" href="${abs(alt.it)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${abs(alt.en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(alt.it)}"/>
  </url>`)).join("\n")}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);

console.log(`Create ${scritte.length} pagine, sitemap.xml (${sitemap.length * 2} indirizzi) e robots.txt per ${BASE}`);
