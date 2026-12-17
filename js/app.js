/* Albion Bridge Motors (UK -> Nigeria & West Africa) demo — vanilla JS, no dependencies. */
(() => {
  "use strict";

  const I18N = {
    en: {
      skip: "Skip to content",
      brandSub: "MOTORS · UK ⇄ WEST AFRICA",
      demoStrip: "DEMO CONCEPT · “Albion Bridge Motors” is a placeholder brand — all vehicles, prices, scores and contact details are examples",
      navProcess: "How it works", navInspection: "Inspection", navStock: "Example cars", navCalc: "Cost calculator", navJobs: "Jobs", navContact: "Request a car",
      heroEyebrow: "UK LHD sourcing · 150-point inspection · Lagos, Tema & Cotonou handover",
      heroTitle: "UK-sourced LHD cars.<br><em>Inspected</em>, guaranteed<br>in writing, shipped to West Africa.",
      heroLead: "An independent UK mechanic checks the car — including Left-Hand Drive and destination age-limit compliance — before you pay. Our West Africa clearing & delivery partners bring it safely from Tilbury or Southampton to Lagos, Tema, Cotonou, or Dakar.",
      ctaCalc: "Estimate landed cost", ctaInspect: "See how inspection works",
      statPoints: "inspection points", statVideo: "port-compliant stock only", statTeams: "regional teams, one bridge", statLang: "support across West Africa",
      processEyebrow: "The two-region model", processTitle: "Two teams, one car, zero port surprises",
      processLead: "A UK-based specialist finds, verifies LHD & age compliance, and inspects the car on site. A West Africa team clears it through customs and hands you the keys — creating skilled jobs in both regions.",
      ukKicker: "United Kingdom side", ukTitle: "Sourcing, inspection & port export",
      uk1t: "Brief & LHD-compliant shortlist", uk1d: "Tell us the model, destination port and budget. Our UK sourcing buyers shortlist verified Left-Hand Drive (LHD) export stock within Nigeria (12-yr) or Ghana (15-yr) age limits.",
      uk2t: "HPI, VIN & export eligibility check", uk2d: "Full check for outstanding UK finance, stolen markers, Cat S/N write-offs, MOT mileage continuity, and V5C / export paperwork before anyone travels.",
      uk3t: "150-point physical inspection", uk3d: "An independent UK mechanic checks engine, cooling & AC performance, paint depth in microns, OBD-II diagnostics, and road behaviour.",
      uk4t: "Live HD video & UK port drop-off", uk4d: "You review the unedited HD video and signed report before committing. Approved cars are delivered to Tilbury, Southampton, or Sheerness for RoRo or container sailing.",
      waKicker: "Nigeria & West Africa side", waTitle: "Clearing, secured haulage & handover",
      wa1t: "Tracked sea freight (RoRo or Container)", wa1d: "Insured ocean transit from UK ports to Lagos (Tin Can Island / PTML), Tema (Ghana), Cotonou (Benin), or Dakar (Senegal) with Bill of Lading tracking.",
      wa2t: "Licensed customs clearing", wa2d: "Vetted local clearing agents handle NCS / GRA / WAEMU customs duty, NAC levy, VAT, and terminal release with official receipts — no hidden demurrage.",
      wa3t: "Arrival audit & pre-delivery check", wa3d: "Our partner workshop verifies arrival condition against the UK 150-point dossier, checks battery, fluids, tyres and AC, and prepares local registration papers.",
      wa4t: "Secured city delivery & handover", wa4d: "Flatbed delivery to Lagos, Abuja, Port Harcourt, Accra, Cotonou, or regional cities — with key handover to you or your family.",
      inspEyebrow: "Guaranteed 150-point inspection", inspTitle: "Every point, written down before it sails",
      inspLead: "Explore the four scorecard areas. Each car receives a signed report, paint-depth map, AC & cooling audit, LHD/age verification, and unedited HD video before leaving the UK.",
      ringLabel: "points checked", ptsLabel: "points",
      inspCaption: "Independent mechanic on the ground in the UK — stock photo for illustration.",
      stockEyebrow: "Example inspected LHD listings", stockTitle: "What an export-ready car looks like on paper",
      stockLead: "These four Left-Hand Drive (LHD) export candidates are illustrative examples only — not real stock for sale. Prices, scores and reports show the inspection format.",
      fAll: "All examples", fBudget: "Under £25,000 UK price", noResults: "No example cars match this filter.",
      exampleBadge: "Example LHD listing", ukPrice: "Example UK price", landed: "Est. landed ({port})",
      viewReport: "View sample inspection report", requestSimilar: "Request a similar car", miles: "mi",
      calcEyebrow: "UK → West Africa landed cost", calcTitle: "Estimate the full landed cost to your port",
      calcLead: "Pick Nigeria (Lagos), Ghana (Tema), or Benin (Cotonou), choose RoRo or Container shipping, and adjust any rate or fee live.",
      cDest: "Destination country & port", cPrice: "UK purchase price (GBP)", cShip: "Shipping method (Tilbury / Southampton)",
      cRate: "FX rate (GBP → {cur})", cFreight: "Sea freight + UK export (GBP)", cInspection: "UK 150-pt inspection & sourcing (GBP)",
      cClearing: "Port clearing & delivery ({cur})", cReset: "Reset to port defaults", exampleEstimate: "Example estimate",
      rSub: "≈ {gbp} car + shipping · at {rate} {cur} per £ · incl. estimated customs & port clearing",
      bCar: "Car price ({cur})", bFreight: "Sea freight & UK export ({cur})", bCif: "CIF customs value (car + freight)",
      bDuty: "Import duty ({pct})", bLevy: "{name}", bVat: "Import VAT ({pct})",
      bInspection: "UK 150-pt inspection & sourcing (example)", bClearing: "Port clearing & delivery (example)", bTotal: "Estimated landed total",
      lCar: "Car", lShip: "Freight", lTax: "Customs + levies + VAT", lFees: "Inspection & clearing",
      discTitle: "Indicative estimate only.",
      discText: "Final customs valuation, exchange rate, duty, NAC/regional levies, and port terminal charges are set by Nigeria Customs Service (NCS), Ghana Revenue Authority (GRA), or destination customs authorities. Confirm every figure and vehicle age/LHD eligibility with a licensed clearing agent before buying.",
      src1: "Nigeria 2026 used-car duty & 5% NAC levy (Nov 2026)", src2: "Ghana 15-year used-car import rules (Oct/Nov 2026)", src3: "UK–Lagos RoRo shipping & NCS summary (Dec 2026)",
      jobsEyebrow: "Creating jobs in both regions", jobsTitle: "Skilled work in the UK and across West Africa",
      jobsLead: "Every car we export creates real, skilled employment on both sides: inspectors, LHD buyers and port coordinators in the UK; licensed clearing agents, flatbed drivers, mechanics and client reps in Nigeria, Ghana, Benin & Senegal.",
      ukTeamTag: "UK team", ukTeamTitle: "On the ground in Britain", waTeamTag: "West Africa team", waTeamTitle: "Lagos · Tema · Cotonou · Dakar",
      jobsCtaText: "UK inspector, licensed clearing agent, flatbed transport partner, or local workshop?", jobsCtaBtn: "Apply / Partner with us",
      contactEyebrow: "Start your search", contactTitle: "Tell us the car you want shipped from the UK",
      contactLead: "Share the model, destination port and budget. This demo form stays in your browser and does not send anything.",
      cfEmail: "Email", cfUk: "UK hub", cfWa: "West Africa hubs",
      fName: "Name", fContact: "Email, phone or WhatsApp", fCar: "Car / model wanted (LHD)", fBudgetField: "Budget (GBP or local, landed)", fPort: "Destination port", fMsg: "Anything else?",
      fSend: "Send request (demo)", aSend: "Submit application (demo)",
      demoOk: "Demo only — nothing was sent or stored. Connect a real form endpoint before launch.",
      formErr: "Please fill in your name and a contact (email, phone or WhatsApp).",
      footDemo: "Placeholder brand for a demo concept. Not a registered business name claim.",
      footPhotos: "Photography: free-licence Pexels / Unsplash stock, used for illustration only.",
      demoForm: "Demo form", reqTitle: "Request a similar car", qMsg: "Notes (destination port, budget, colour)",
      applyTitle: "Apply / Partner with us", aSide: "Region", aRole: "Role", aExp: "Experience / clearing licence / partnership idea",
      repTitle: "Sample inspection report", repExample: "Example scorecard",
      repInspector: "Inspector", repHpi: "HPI & LHD check", repObd: "Diagnostics & AC", repTyres: "Tyres", repNotes: "Inspector notes",
      paintTitle: "Paint-depth map (example readings, µm)",
      pHood: "Bonnet", pRoof: "Roof", pTrunk: "Boot", pFlF: "L front wing", pFlD: "L front door", pRlD: "L rear door", pRlQ: "L rear quarter",
      pFrF: "R front wing", pFrD: "R front door", pRrD: "R rear door", pRrQ: "R rear quarter",
      lgOk: "Factory range", lgFilm: "Protective film / thicker finish", lgRespray: "Repainted panel",
      repFoot: "Sample report for demonstration only. Not a real vehicle inspection.",
      close: "Close",
      docTitle: "Albion Bridge Motors (Demo) — Inspected UK Export Cars, Delivered to Nigeria & West Africa"
    },
    fr: {
      skip: "Aller au contenu",
      brandSub: "MOTORS · UK ⇄ AFRIQUE DE L'OUEST",
      demoStrip: "CONCEPT DÉMO · « Albion Bridge Motors » est une marque fictive — véhicules, prix, notes et contacts sont des exemples",
      navProcess: "Comment ça marche", navInspection: "Inspection", navStock: "Exemples", navCalc: "Calculateur", navJobs: "Emplois", navContact: "Demander un véhicule",
      heroEyebrow: "Sourcing LHD au UK · Inspection 150 points · Livraison Lagos, Tema & Cotonou",
      heroTitle: "Voitures LHD sourcées au UK.<br><em>Inspectées</em>, garanties<br>par écrit, expédiées en Afrique de l'Ouest.",
      heroLead: "Un mécanicien indépendant au Royaume-Uni inspecte le véhicule — y compris la conduite à gauche (LHD) et la limite d'âge — avant tout paiement. Nos partenaires en Afrique de l'Ouest assurent le dédouanement et la livraison de Tilbury/Southampton jusqu'à Lagos, Tema, Cotonou ou Dakar.",
      ctaCalc: "Estimer le coût rendu", ctaInspect: "Voir l'inspection",
      statPoints: "points inspectés", statVideo: "stock LHD conforme au port", statTeams: "équipes régionales, un pont", statLang: "service bilingue EN / FR",
      processEyebrow: "Le modèle birégional", processTitle: "Deux équipes, un véhicule, zéro mauvaise surprise au port",
      processLead: "Un spécialiste au Royaume-Uni trouve, vérifie la conformité LHD/âge et inspecte la voiture sur place. Une équipe en Afrique de l'Ouest la dédouane et vous remet les clés — créant des emplois qualifiés dans les deux régions.",
      ukKicker: "Côté Royaume-Uni", ukTitle: "Sourcing, inspection & export portuaire",
      uk1t: "Cahier des charges & sélection LHD", uk1d: "Indiquez modèle, port de destination et budget. Nos acheteurs au UK sélectionnent des véhicules LHD vérifiés respectant les limites d'âge (12 ans Nigeria, 15 ans Ghana).",
      uk2t: "Contrôle HPI, VIN & éligibilité export", uk2d: "Vérification complète : aucun crédit en cours, vol ou épave Cat S/N, continuité kilométrique MOT et documents V5C/export avant déplacement.",
      uk3t: "Inspection physique 150 points", uk3d: "Un mécanicien indépendant vérifie moteur, refroidissement et climatisation, épaisseur de peinture en microns, scan OBD-II et essai routier.",
      uk4t: "Vidéo HD en direct & dépôt au port UK", uk4d: "Vous validez la vidéo HD non montée et le rapport signé avant d'acheter. Le véhicule rejoint Tilbury, Southampton ou Sheerness en RoRo ou conteneur.",
      waKicker: "Côté Nigeria & Afrique de l'Ouest", waTitle: "Dédouanement, transport sécurisé & livraison",
      wa1t: "Fret maritime suivi (RoRo ou Conteneur)", wa1d: "Traversée assurée depuis les ports britanniques vers Lagos (Tin Can / PTML), Tema (Ghana), Cotonou (Bénin) ou Dakar (Sénégal) avec suivi Bill of Lading.",
      wa2t: "Dédouanement par transitaire agréé", wa2d: "Nos transitaires agréés gèrent droits de douane (NCS / GRA / UEMOA), taxe NAC, TVA et mainlevée portuaire sur justificatifs officiels.",
      wa3t: "Audit à l'arrivée & contrôle pré-livraison", wa3d: "Notre atelier partenaire compare l'état à l'arrivée au dossier UK 150 points, contrôle batterie, fluides, pneus et clim, et prépare l'immatriculation.",
      wa4t: "Transport sécurisé & remise des clés", wa4d: "Livraison sur plateau vers Lagos, Abuja, Port Harcourt, Accra, Cotonou ou votre ville — remise en main propre à vous ou votre famille.",
      inspEyebrow: "Inspection garantie 150 points", inspTitle: "Chaque point écrit noir sur blanc avant l'embarquement",
      inspLead: "Explorez les quatre domaines de contrôle. Chaque véhicule reçoit un rapport signé, une carte peinture, un test clim/refroidissement, une vérification LHD/âge et une vidéo HD non montée.",
      ringLabel: "points vérifiés", ptsLabel: "points",
      inspCaption: "Mécanicien indépendant au Royaume-Uni — photo stock illustrative.",
      stockEyebrow: "Exemples de véhicules LHD inspectés", stockTitle: "À quoi ressemble un dossier prêt à l'export",
      stockLead: "Ces quatre véhicules conduite à gauche (LHD) sont des exemples illustratifs uniquement — pas un stock réel à vendre.",
      fAll: "Tous les exemples", fBudget: "Moins de 25 000 £ au UK", noResults: "Aucun exemple ne correspond à ce filtre.",
      exampleBadge: "Exemple LHD", ukPrice: "Prix exemple UK", landed: "Est. rendu ({port})",
      viewReport: "Voir l'exemple de rapport", requestSimilar: "Demander un modèle similaire", miles: "mi",
      calcEyebrow: "Coût rendu UK → Afrique de l'Ouest", calcTitle: "Estimez le coût total rendu à votre port",
      calcLead: "Choisissez Nigeria (Lagos), Ghana (Tema) ou Bénin (Cotonou), RoRo ou Conteneur, et ajustez librement chaque taux ou frais.",
      cDest: "Pays et port de destination", cPrice: "Prix d'achat au UK (GBP)", cShip: "Mode d'expédition (Tilbury / Southampton)",
      cRate: "Taux de change (GBP → {cur})", cFreight: "Fret maritime + export UK (GBP)", cInspection: "Inspection 150 pts & sourcing UK (GBP)",
      cClearing: "Dédouanement port & livraison ({cur})", cReset: "Réinitialiser les valeurs du port", exampleEstimate: "Estimation exemple",
      rSub: "≈ {gbp} véhicule + fret · à {rate} {cur} par £ · droits estimés et dédouanement inclus",
      bCar: "Prix du véhicule ({cur})", bFreight: "Fret maritime & export UK ({cur})", bCif: "Valeur en douane CIF (auto + fret)",
      bDuty: "Droits de douane ({pct})", bLevy: "{name}", bVat: "TVA import ({pct})",
      bInspection: "Inspection 150 pts & sourcing UK (exemple)", bClearing: "Dédouanement & livraison (exemple)", bTotal: "Coût total rendu estimé",
      lCar: "Véhicule", lShip: "Fret", lTax: "Douane + taxes + TVA", lFees: "Inspection & transit",
      discTitle: "Estimation indicative uniquement.",
      discText: "La valeur en douane, le taux de change, les droits, la taxe NAC/régionale et les frais portuaires finaux sont fixés par Nigeria Customs (NCS), GRA (Ghana) ou les douanes locales. Confirmez chaque montant et l'éligibilité âge/LHD avec un transitaire agréé avant l'achat.",
      src1: "Droits & taxe NAC 5 % Nigeria 2026 (nov. 2026)", src2: "Règles import 15 ans Ghana (oct./nov. 2026)", src3: "Fret RoRo UK–Lagos & résumé NCS (déc. 2026)",
      jobsEyebrow: "Créer des emplois dans les deux régions", jobsTitle: "Des métiers qualifiés au UK et en Afrique de l'Ouest",
      jobsLead: "Chaque véhicule exporté crée des emplois réels des deux côtés : inspecteurs, acheteurs LHD et coordinateurs portuaires au UK ; transitaires agréés, chauffeurs plateau, mécaniciens et conseillers au Nigeria, Ghana, Bénin et Sénégal.",
      ukTeamTag: "Équipe UK", ukTeamTitle: "Sur le terrain au Royaume-Uni", waTeamTag: "Équipe Afrique de l'Ouest", waTeamTitle: "Lagos · Tema · Cotonou · Dakar",
      jobsCtaText: "Inspecteur UK, transitaire agréé, transporteur plateau ou atelier partenaire ?", jobsCtaBtn: "Postuler / Devenir partenaire",
      contactEyebrow: "Lancer votre recherche", contactTitle: "Indiquez le véhicule que vous souhaitez importer du UK",
      contactLead: "Précisez modèle, port de destination et budget. Ce formulaire démo reste dans votre navigateur et n'envoie rien.",
      cfEmail: "E-mail", cfUk: "Hub UK", cfWa: "Hubs Afrique de l'Ouest",
      fName: "Nom complet", fContact: "E-mail, téléphone ou WhatsApp", fCar: "Véhicule / modèle souhaité (LHD)", fBudgetField: "Budget (GBP ou devise locale, rendu)", fPort: "Port de destination", fMsg: "Autres précisions ?",
      fSend: "Envoyer la demande (démo)", aSend: "Envoyer la candidature (démo)",
      demoOk: "Mode démo — rien n'a été envoyé ni enregistré. Connectez un serveur de formulaire avant mise en ligne.",
      formErr: "Veuillez indiquer votre nom et un contact (e-mail, téléphone ou WhatsApp).",
      footDemo: "Marque fictive pour démonstration. Ne constitue pas une société enregistrée.",
      footPhotos: "Photos : banques d'images libres Pexels / Unsplash, à titre illustratif uniquement.",
      demoForm: "Formulaire démo", reqTitle: "Demander un véhicule similaire", qMsg: "Notes (port, budget, couleur)",
      applyTitle: "Postuler / Devenir partenaire", aSide: "Région", aRole: "Poste", aExp: "Expérience / agrément douane / idée de partenariat",
      repTitle: "Exemple de rapport d'inspection", repExample: "Fiche d'évaluation exemple",
      repInspector: "Inspecteur", repHpi: "Contrôle HPI & LHD", repObd: "Diagnostic & Clim", repTyres: "Pneus", repNotes: "Notes de l'inspecteur",
      paintTitle: "Carte d'épaisseur de peinture (exemples, µm)",
      pHood: "Capot", pRoof: "Toit", pTrunk: "Coffre", pFlF: "Aile AV G", pFlD: "Porte AV G", pRlD: "Porte AR G", pRlQ: "Aile AR G",
      pFrF: "Aile AV D", pFrD: "Porte AV D", pRrD: "Porte AR D", pRrQ: "Aile AR D",
      lgOk: "Plage d'usine", lgFilm: "Film PPF / couche épaisse", lgRespray: "Panneau repeint",
      repFoot: "Rapport exemple uniquement démonstratif. Ne concerne aucun véhicule réel.",
      close: "Fermer",
      docTitle: "Albion Bridge Motors (Démo) — Véhicules LHD inspectés au UK, livrés en Afrique de l'Ouest"
    }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = "en";
  try { const saved = localStorage.getItem("abm-wa-lang"); if (saved === "fr" || saved === "en") lang = saved; } catch (e) {}
  const t = (k) => (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;
  const L = (obj, key) => obj[key + (lang === "fr" ? "Fr" : "En")] ?? obj[key + "En"];

  const data = { config: null, inspection: null, listings: [], jobs: null };
  let activeTab = 0;
  let filter = "all";
  let currentReport = null;
  let currentRequestCar = null;

  const locale = () => (lang === "fr" ? "fr-FR" : "en-GB");
  const fmtGbp = (n) => new Intl.NumberFormat(locale(), { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(Math.round(n));
  const fmtLocal = (n, cur) => {
    try { return new Intl.NumberFormat(locale(), { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(Math.round(n)); }
    catch { return new Intl.NumberFormat(locale(), { maximumFractionDigits: 0 }).format(Math.round(n)) + " " + cur; }
  };
  const fmtPct = (r) => new Intl.NumberFormat(locale(), { maximumFractionDigits: 2 }).format(r * 100) + "%";
  const fmtNum = (n) => new Intl.NumberFormat(locale()).format(n);

  function computeLandedWA(o) {
    const rate = Math.max(0, +o.fxRate || 0);
    const carLocal = Math.max(0, +o.priceGbp || 0) * rate;
    const freightLocal = Math.max(0, +o.freightGbp || 0) * rate;
    const cif = carLocal + freightLocal;
    const duty = cif * (+o.dutyRate || 0);
    const levy = cif * (+o.levyRate || 0);
    const vat = (cif + duty + levy) * (+o.vatRate || 0);
    const inspectionLocal = Math.max(0, +o.inspectionGbp || 0) * rate;
    const clearingLocal = Math.max(0, +o.clearingLocal || 0);
    const taxes = duty + levy + vat;
    const fees = inspectionLocal + clearingLocal;
    const total = carLocal + freightLocal + taxes + fees;
    return { carLocal, freightLocal, cif, duty, levy, vat, inspectionLocal, clearingLocal, taxes, fees, total };
  }
  window.ABM = { computeLandedWA };

  function currentDest() {
    const list = data.config?.calculatorDefaults?.destinations || [];
    const sel = $("#c-dest")?.value;
    return list.find((d) => d.id === sel) || list[0];
  }
  function currentShip() {
    const list = data.config?.calculatorDefaults?.shippingMethods || [];
    const sel = $("#c-ship")?.value;
    return list.find((s) => s.id === sel) || list[0];
  }
  function estimateListing(car) {
    const dest = currentDest();
    const d = data.config.calculatorDefaults;
    const r = computeLandedWA({
      priceGbp: car.ukPriceGbp, freightGbp: d.shippingMethods[0].freightGbp, inspectionGbp: d.inspectionGbp,
      fxRate: dest.fxRate, dutyRate: dest.dutyRate, levyRate: dest.levyRate, vatRate: dest.vatRate, clearingLocal: dest.clearingLocal
    });
    return { total: r.total, cur: dest.currency, port: L(dest, "port") };
  }

  function applyStaticI18n() {
    document.documentElement.lang = lang;
    document.title = t("docTitle");
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$("[data-close]").forEach((b) => b.setAttribute("aria-label", t("close")));
  }

  function renderInspection() {
    const tabsEl = $("#insp-tabs"), panelsEl = $("#insp-panels");
    const cats = data.inspection.categories;
    tabsEl.innerHTML = cats.map((c, i) => '<button class="tab" role="tab" id="tab-' + c.id + '" aria-controls="panel-' + c.id + '" aria-selected="' + (i === activeTab) + '" tabindex="' + (i === activeTab ? 0 : -1) + '" data-idx="' + i + '"><b>' + c.code + '</b>' + esc(L(c, "title")) + '</button>').join("");
    const c = cats[activeTab];
    panelsEl.innerHTML = '<div class="tab-panel" role="tabpanel" id="panel-' + c.id + '" aria-labelledby="tab-' + c.id + '" tabindex="0">' +
      '<div class="panel-top"><h3>' + esc(L(c, "title")) + '</h3><div class="pts"><strong>' + c.points + '</strong><span>' + esc(t("ptsLabel")) + '</span></div></div>' +
      '<p class="summary">' + esc(L(c, "summary")) + '</p>' +
      '<ul class="checks">' + L(c, "checks").map((x) => '<li>' + esc(x) + '</li>').join("") + '</ul></div>';
    const cum = cats.slice(0, activeTab + 1).reduce((s, x) => s + x.points, 0);
    const total = data.inspection.totalPoints || 150;
    $("#ring-num").textContent = String(cum);
    $("#ring-fg").style.strokeDashoffset = String(326.7 * (1 - cum / total));

    const g = data.inspection.guaranteeDraft;
    $("#guarantee-badge").textContent = L(g, "badge");
    $("#guarantee-title").textContent = L(g, "title");
    $("#guarantee-cards").innerHTML = L(g, "points").map((p) => '<div class="g-card"><h4>' + esc(p.title) + '</h4><p>' + esc(p.text) + '</p></div>').join("");
  }

  function renderFilters() {
    const cats = [
      ["all", t("fAll")],
      ["suv", "SUV / 4x4"],
      ["saloon", lang === "fr" ? "Berlines" : "Saloons"],
      ["ev", lang === "fr" ? "Électrique" : "Electric"],
      ["coupe", lang === "fr" ? "GT Prestige" : "Prestige GT"],
      ["budget", t("fBudget")]
    ];
    $("#filters").innerHTML = cats.map(([id, label]) => '<button type="button" class="chip" data-filter="' + id + '" aria-pressed="' + (filter === id) + '">' + esc(label) + '</button>').join("");
  }

  function renderListings() {
    const items = data.listings.map((c) => ({ ...c, est: estimateListing(c) })).filter((c) => {
      if (filter === "all") return true;
      if (filter === "budget") return c.ukPriceGbp < 25000;
      return c.category === filter;
    });
    $("#empty-note").hidden = items.length > 0;
    $("#cards").innerHTML = items.map((c) => '<article class="card" data-id="' + c.id + '">' +
      '<div class="card-media"><img src="' + c.image + '" alt="' + esc(c.title) + ' — ' + esc(t("exampleBadge")) + '" width="1000" height="680" loading="lazy" decoding="async">' +
      '<span class="card-example">' + esc(t("exampleBadge")) + '</span>' +
      '<div class="card-score"><strong>' + esc(c.score) + '</strong><span>' + esc(L(c, "grade")) + '</span></div></div>' +
      '<div class="card-body"><span class="card-cat">' + esc(L(c, "categoryLabel")) + '</span>' +
      '<h3>' + esc(c.title) + '</h3>' +
      '<p class="sub">' + esc(L(c, "subtitle")) + ' · ' + esc(c.locationUk) + '</p>' +
      '<div class="specs"><span>' + c.year + '</span><span>' + fmtNum(c.mileageMiles) + ' ' + esc(t("miles")) + '</span><span>' + esc(c.engine) + '</span><span>' + esc(L(c, "transmission")) + '</span></div>' +
      '<div class="prices"><div><span>' + esc(t("ukPrice")) + '</span><strong>' + fmtGbp(c.ukPriceGbp) + '</strong></div>' +
      '<div class="landed"><span>' + esc(t("landed").replace("{port}", c.est.port)) + '</span><strong>' + fmtLocal(c.est.total, c.est.cur) + '</strong></div></div>' +
      '<ul class="hl">' + L(c, "highlights").map((h) => '<li>' + esc(h) + '</li>').join("") + '</ul>' +
      '<div class="card-actions"><button class="btn btn-ghost" type="button" data-report="' + c.id + '">' + esc(t("viewReport")) + '</button>' +
      '<button class="btn btn-dark" type="button" data-request="' + c.id + '">' + esc(t("requestSimilar")) + '</button></div></div></article>').join("");
  }

  function renderCalcSelects() {
    const d = data.config.calculatorDefaults;
    const prevDest = $("#c-dest").value;
    $("#c-dest").innerHTML = d.destinations.map((x) => '<option value="' + x.id + '">' + esc(L(x, "label")) + '</option>').join("");
    if (prevDest) $("#c-dest").value = prevDest;

    const prevShip = $("#c-ship").value;
    $("#c-ship").innerHTML = d.shippingMethods.map((x) => '<option value="' + x.id + '">' + esc(L(x, "label")) + '</option>').join("");
    if (prevShip) $("#c-ship").value = prevShip;
  }

  function syncPortDefaults() {
    const dest = currentDest();
    const ship = currentShip();
    $("#c-rate").value = dest.fxRate;
    $("#c-clearing").value = dest.clearingLocal;
    $("#c-freight").value = ship.freightGbp;
    $("#c-inspection").value = data.config.calculatorDefaults.inspectionGbp;
  }

  function num(id) { const v = parseFloat($(id).value); return Number.isFinite(v) && v >= 0 ? v : 0; }

  function renderCalc() {
    const dest = currentDest();
    const cur = dest.currency;
    $("#l-rate").textContent = t("cRate").replace("{cur}", cur);
    $("#l-clearing").textContent = t("cClearing").replace("{cur}", cur);

    const r = computeLandedWA({
      priceGbp: num("#c-price"), freightGbp: num("#c-freight"), inspectionGbp: num("#c-inspection"),
      fxRate: num("#c-rate"), dutyRate: dest.dutyRate, levyRate: dest.levyRate, vatRate: dest.vatRate, clearingLocal: num("#c-clearing")
    });
    $("#r-total").textContent = fmtLocal(r.total, cur);
    $("#r-sub").textContent = t("rSub")
      .replace("{gbp}", fmtGbp(num("#c-price") + num("#c-freight")))
      .replace("{rate}", new Intl.NumberFormat(locale(), { maximumFractionDigits: 2 }).format(num("#c-rate")))
      .replace("{cur}", cur);
    $("#r-rule").textContent = L(dest, "ruleNote");

    const rows = [
      [t("bCar").replace("{cur}", cur), r.carLocal],
      [t("bFreight").replace("{cur}", cur), r.freightLocal],
      [t("bCif"), r.cif, "cv"],
      [t("bDuty").replace("{pct}", fmtPct(dest.dutyRate)), r.duty],
      [t("bLevy").replace("{name}", L(dest, "levyName")), r.levy],
      [t("bVat").replace("{pct}", fmtPct(dest.vatRate)), r.vat],
      [t("bInspection"), r.inspectionLocal],
      [t("bClearing"), r.clearingLocal]
    ];
    $("#r-breakdown").innerHTML = rows.map(([k, v, cls]) => '<div' + (cls ? ' class="cv"' : '') + '><dt>' + esc(k) + '</dt><dd>' + fmtLocal(v, cur) + '</dd></div>').join("") +
      '<div class="total"><dt>' + esc(t("bTotal")) + '</dt><dd>' + fmtLocal(r.total, cur) + '</dd></div>';

    const segs = [
      [t("lCar"), r.carLocal, "#1a1d22"], [t("lShip"), r.freightLocal, "#8c8577"], [t("lTax"), r.taxes, "#c89d54"], [t("lFees"), r.fees, "#4f8a63"]
    ];
    const sum = segs.reduce((s, x) => s + x[1], 0) || 1;
    $("#r-bar").innerHTML = segs.map(([k, v, col]) => '<i style="width:' + ((v / sum) * 100) + '%;background:' + col + '"></i>').join("");
    $("#r-legend").innerHTML = segs.map(([k, v, col]) => '<span><i style="background:' + col + '"></i>' + esc(k) + ' · ' + Math.round((v / sum) * 100) + '%</span>').join("");
  }

  function jobCard(j) {
    return '<article class="job"><h4>' + esc(L(j, "title")) + '</h4>' +
      '<div class="job-meta"><span>' + esc(L(j, "region")) + '</span><span>·</span><span>' + esc(L(j, "type")) + '</span></div>' +
      '<p>' + esc(L(j, "desc")) + '</p>' +
      '<ul>' + L(j, "reqs").map((x) => '<li>' + esc(x) + '</li>').join("") + '</ul></article>';
  }
  function renderJobs() {
    $("#jobs-uk").innerHTML = data.jobs.ukTeam.map(jobCard).join("");
    $("#jobs-wa").innerHTML = data.jobs.waTeam.map(jobCard).join("");
    renderRoleOptions();
  }
  function renderRoleOptions() {
    const side = $("#a-side").value;
    const list = side === "wa" ? data.jobs.waTeam : data.jobs.ukTeam;
    $("#a-role").innerHTML = list.map((j) => '<option value="' + j.id + '">' + esc(L(j, "title")) + '</option>').join("");
  }

  function renderContactFacts() {
    const b = data.config.brand;
    $("#cf-email").textContent = b.email;
    $("#cf-uk").textContent = b.hqUk;
    $("#cf-wa").textContent = b.hqWa;
  }

  function paintClass(v) {
    if (v >= 250) return "p-film";
    if (v >= 160) return "p-respray";
    return "p-ok";
  }
  function cell(pm, key, labelKey) {
    const v = pm[key];
    return '<div class="panel-cell ' + paintClass(v) + '"><span>' + esc(t(labelKey)) + '</span><b>' + v + '</b></div>';
  }
  function renderReport() {
    if (!currentReport) return;
    const c = currentReport, s = c.sampleReport, pm = s.paintMicrons;
    $("#report-body").innerHTML = '<button class="modal-x" type="button" data-close aria-label="' + esc(t("close")) + '">×</button>' +
      '<p class="eyebrow"><span class="example-badge">' + esc(t("repExample")) + '</span></p>' +
      '<div class="rep-head"><img src="' + c.image + '" alt="" width="112" height="76"><div><h3 id="report-title">' + esc(c.title) + '</h3><p class="muted">' + esc(t("repTitle")) + ' · ' + esc(c.locationUk) + '</p></div></div>' +
      '<div class="rep-score"><span class="hl-score">' + esc(c.score) + '</span><span>' + esc(L(c, "grade")) + '</span><span>' + esc(L(c, "categoryLabel")) + '</span></div>' +
      '<dl class="rep-grid">' +
      '<div><dt>' + esc(t("repInspector")) + '</dt><dd>' + esc(L(s, "inspector")) + '</dd></div>' +
      '<div><dt>' + esc(t("repHpi")) + '</dt><dd>' + esc(L(s, "hpiStatus")) + '</dd></div>' +
      '<div><dt>' + esc(t("repObd")) + '</dt><dd>' + esc(L(s, "obdStatus")) + '</dd></div>' +
      '<div><dt>' + esc(t("repTyres")) + '</dt><dd>' + esc(L(s, "tyres")) + '</dd></div>' +
      '<div style="grid-column:1/-1"><dt>' + esc(t("repNotes")) + '</dt><dd>' + esc(L(s, "notes")) + '</dd></div></dl>' +
      '<div class="paint"><h4>' + esc(t("paintTitle")) + '</h4>' +
      '<div class="car-map">' +
      cell(pm, "flFender", "pFlF") + cell(pm, "hood", "pHood") + cell(pm, "frFender", "pFrF") +
      cell(pm, "flDoor", "pFlD") + '<div style="display:grid;gap:6px">' + cell(pm, "roof", "pRoof") + cell(pm, "trunk", "pTrunk") + '</div>' + cell(pm, "frDoor", "pFrD") +
      cell(pm, "rlDoor", "pRlD") + '<div></div>' + cell(pm, "rrDoor", "pRrD") +
      cell(pm, "rlQuarter", "pRlQ") + '<div></div>' + cell(pm, "rrQuarter", "pRrQ") +
      '</div><div class="paint-legend"><span><i style="background:#cfe3cf"></i>' + esc(t("lgOk")) + '</span><span><i style="background:#c9d6ee"></i>' + esc(t("lgFilm")) + '</span><span><i style="background:#f0dcb4"></i>' + esc(t("lgRespray")) + '</span></div></div>' +
      '<div class="rep-actions"><button class="btn btn-dark" type="button" data-request="' + c.id + '">' + esc(t("requestSimilar")) + '</button></div>' +
      '<p class="rep-note">' + esc(t("repFoot")) + '</p>';
  }

  function openDialog(d) { if (typeof d.showModal === "function") d.showModal(); else d.setAttribute("open", ""); }
  function closeDialog(d) { if (typeof d.close === "function") d.close(); else d.removeAttribute("open"); }

  function renderAll() {
    applyStaticI18n();
    if (!data.config) return;
    renderInspection(); renderFilters(); renderCalcSelects(); renderListings(); renderCalc(); renderJobs(); renderContactFacts();
    if ($("#report-modal").open) renderReport();
    if (currentRequestCar) $("#request-car").textContent = currentRequestCar.title;
  }
  function setLang(next) {
    if (next !== "en" && next !== "fr") return;
    lang = next;
    try { localStorage.setItem("abm-wa-lang", lang); } catch (e) {}
    renderAll();
  }

  function handleForm(form, statusEl, nameSel, contactSel) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $(nameSel, form).value.trim();
      const contact = $(contactSel, form).value.trim();
      if (!name || !contact) { statusEl.textContent = t("formErr"); statusEl.classList.add("err"); return; }
      statusEl.classList.remove("err");
      statusEl.textContent = t("demoOk");
    });
    form.addEventListener("input", () => { if (statusEl.classList.contains("err")) { statusEl.textContent = ""; statusEl.classList.remove("err"); } });
  }

  async function loadJSON(p) { const r = await fetch(p, { cache: "no-cache" }); if (!r.ok) throw new Error(p + " " + r.status); return r.json(); }

  function initUI() {
    $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

    const burger = $("#burger"), nav = $("#nav");
    const backdrop = document.createElement("div"); backdrop.className = "menu-backdrop"; document.body.appendChild(backdrop);
    const setMenu = (open) => { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); backdrop.classList.toggle("show", open); document.body.style.overflow = open ? "hidden" : ""; };
    burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    backdrop.addEventListener("click", () => setMenu(false));
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); burger.focus(); } });
    window.addEventListener("resize", () => { if (window.innerWidth > 1040 && nav.classList.contains("open")) setMenu(false); });

    const tabsEl = $("#insp-tabs");
    tabsEl.addEventListener("click", (e) => { const b = e.target.closest(".tab"); if (!b) return; activeTab = +b.dataset.idx; renderInspection(); $("#insp-tabs .tab[aria-selected='true']").focus({ preventScroll: true }); });
    tabsEl.addEventListener("keydown", (e) => {
      const n = data.inspection.categories.length;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        activeTab = (activeTab + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
        renderInspection(); $("#insp-tabs .tab[aria-selected='true']").focus({ preventScroll: true });
      }
    });

    $("#filters").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; filter = b.dataset.filter; renderFilters(); renderListings(); });

    document.addEventListener("click", (e) => {
      const rep = e.target.closest("[data-report]");
      if (rep) { currentReport = data.listings.find((c) => c.id === rep.dataset.report); renderReport(); openDialog($("#report-modal")); return; }
      const req = e.target.closest("[data-request]");
      if (req) {
        currentRequestCar = data.listings.find((c) => c.id === req.dataset.request);
        if ($("#report-modal").open) closeDialog($("#report-modal"));
        $("#request-car").textContent = currentRequestCar ? currentRequestCar.title : "";
        $("#request-status").textContent = "";
        openDialog($("#request-modal"));
        return;
      }
      const close = e.target.closest("[data-close]");
      if (close) { closeDialog(close.closest("dialog")); return; }
      if (e.target.tagName === "DIALOG") { closeDialog(e.target); }
    });

    $("#open-apply").addEventListener("click", () => { $("#apply-status").textContent = ""; openDialog($("#apply-modal")); });
    $("#a-side").addEventListener("change", renderRoleOptions);

    $("#c-dest").addEventListener("change", () => { syncPortDefaults(); renderListings(); renderCalc(); });
    $("#c-ship").addEventListener("change", () => { $("#c-freight").value = currentShip().freightGbp; renderCalc(); });
    $("#calc-form").addEventListener("input", renderCalc);
    $("#calc-form").addEventListener("submit", (e) => e.preventDefault());
    $("#c-reset").addEventListener("click", () => { $("#c-price").value = data.config.calculatorDefaults.ukPriceGbp; syncPortDefaults(); renderCalc(); });

    handleForm($("#contact-form"), $("#contact-status"), "#f-name", "#f-contact");
    handleForm($("#request-form"), $("#request-status"), "#q-name", "#q-contact");
    handleForm($("#apply-form"), $("#apply-status"), "#a-name", "#a-contact");

    const reveals = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => { entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }); }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      reveals.forEach((el) => io.observe(el));
    } else reveals.forEach((el) => el.classList.add("in"));
  }

  async function main() {
    initUI();
    applyStaticI18n();
    try {
      const [config, inspection, listings, jobs] = await Promise.all([
        loadJSON("data/config.json?v=4"), loadJSON("data/inspection.json?v=4"), loadJSON("data/listings.json?v=4"), loadJSON("data/jobs.json?v=4")
      ]);
      Object.assign(data, { config, inspection, listings, jobs });
      renderCalcSelects();
      syncPortDefaults();
      renderAll();
    } catch (err) {
      console.error("Data load failed", err);
    }
  }
  main();
})();
