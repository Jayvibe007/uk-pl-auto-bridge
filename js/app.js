/* Albion Bridge Motors demo — vanilla JS, no dependencies. */
(() => {
  "use strict";

  const I18N = {
    en: {
      skip: "Skip to content",
      demoStrip: "DEMO CONCEPT · “Albion Bridge Motors” is a placeholder brand — all vehicles, prices, scores and contact details are examples",
      navProcess: "How it works", navInspection: "Inspection", navStock: "Example cars", navCalc: "Cost calculator", navJobs: "Jobs", navContact: "Request a car",
      heroEyebrow: "UK sourcing · 150-point inspection · Poland handover",
      heroTitle: "British cars.<br><em>Inspected</em>, guaranteed<br>in writing, delivered to Poland.",
      heroLead: "An independent UK mechanic checks the car before you commit. Our Poland team handles transport, customs, excise and registration. One written report, one handover.",
      ctaCalc: "Estimate landed cost", ctaInspect: "See how inspection works",
      statPoints: "inspection points", statVideo: "live video walkaround", statTeams: "country teams, one process", statLang: "support in both languages",
      processEyebrow: "The two-country model", processTitle: "Two teams, one car, one clear journey",
      processLead: "A UK-based specialist finds and inspects the car. A Poland-based team brings it home, clears it and hands you the keys — with skilled work created on both sides of the bridge.",
      ukKicker: "UK side", ukTitle: "Sourcing & inspection team",
      uk1t: "Brief & shortlist", uk1d: "Tell us the model, budget and must-haves. A UK sourcing buyer shortlists candidates from dealers, trade and private sellers.",
      uk2t: "History & paperwork checks", uk2d: "HPI-style check for outstanding finance, stolen markers and insurance write-off categories (Cat S/N), plus DVSA MOT history and V5C logbook verification.",
      uk3t: "150-point physical inspection", uk3d: "An independent UK mechanic inspects the car on site: paint-depth readings, ramp check, diagnostics and road test.",
      uk4t: "Live HD video walkaround", uk4d: "You see the car live or on unedited video, with the signed report, before any purchase decision.",
      plKicker: "Poland side", plTitle: "Import, workshop & handover team",
      pl1t: "Insured transport UK → Poland", pl1d: "Carrier transport with photo check-in and check-out, arranged by our Poland-based logistics team.",
      pl2t: "Customs, VAT & excise (akcyza)", pl2d: "Import customs declaration, duty, import VAT and akcyza handled with a licensed customs agency.",
      pl3t: "Workshop & road compliance", pl3d: "Headlamp beam for right-hand traffic, mirrors, km/h speedometer and the Polish technical inspection (przegląd techniczny) — or RHD-to-LHD conversion where registration requires it.",
      pl4t: "Registration & handover", pl4d: "Registration paperwork prepared and the car handed over to you in Gdańsk or delivered across Poland.",
      inspEyebrow: "Guaranteed 150-point inspection", inspTitle: "Every point, written down",
      inspLead: "Explore the four scorecard areas. Each car gets a signed report, a paint-depth map and a video, so you know exactly what you are buying.",
      ringLabel: "points checked", ptsLabel: "points",
      inspCaption: "Independent mechanic on the ground in the UK — stock photo for illustration.",
      stockEyebrow: "Example inspected listings", stockTitle: "What an inspected car looks like on paper",
      stockLead: "These four cars are illustrative examples only — not real stock for sale. Prices, scores and reports are sample data to show the format.",
      fAll: "All examples", fBudget: "Example landed under 150k PLN", noResults: "No example cars match this filter.",
      exampleBadge: "Example listing", ukPrice: "Example UK price", landed: "Est. landed in Poland",
      viewReport: "View sample inspection report", requestSimilar: "Request a similar car", miles: "mi",
      calcEyebrow: "UK → Poland landed cost", calcTitle: "Estimate the full landed cost",
      calcLead: "Enter the UK price and pick the engine type. Duty, excise (akcyza), VAT and our example service fees are calculated live. Every fee is editable.",
      cPrice: "UK purchase price (GBP)", cEngine: "Engine / drivetrain", cOrigin: "Customs duty rate",
      cOriginStd: "Standard 10% (default for UK cars)", cOriginUk: "0% — proven UK origin (confirm with customs agent)",
      cRate: "GBP → PLN rate", cTransport: "Transport UK → PL (PLN)", cInspection: "Inspection & sourcing fee (PLN)", cWorkshop: "Workshop & registration (PLN)",
      cReset: "Reset to example values", exampleEstimate: "Example estimate",
      rSub: "≈ {gbp} at {rate} PLN per £ · incl. all estimated import taxes and example service fees",
      bCar: "Car price in PLN", bTransport: "Transport (estimate)", bCustomsValue: "Customs value (car + transport)",
      bDuty: "Customs duty ({pct})", bExcise: "Excise / akcyza ({pct})", bVat: "Import VAT (23%)", bInspection: "Inspection & sourcing fee (example)", bWorkshop: "Workshop & registration (example)", bTotal: "Estimated landed total",
      lCar: "Car", lTransport: "Transport", lTax: "Duty + akcyza + VAT", lFees: "Service fees",
      discTitle: "Indicative estimate only.",
      discText: "Customs value, duty preference, excise classification and VAT base depend on documents and the customs decision. All service fees shown are example placeholders. Confirm every figure with a licensed customs agent (agencja celna) before buying.",
      src1: "Duty & VAT calculation basis (agencjacelna.uk, Oct 2026)", src2: "2026 akcyza rates table (akcyzawarszawa.pl, Dec 2026)", src3: "RHD “anglik” registration & compliance (akcyzawarszawa.pl, Nov 2026)",
      jobsEyebrow: "Creating jobs in both countries", jobsTitle: "Skilled work in the UK and in Poland",
      jobsLead: "Every car we source creates real, skilled work on both sides: inspectors and buyers in the UK; import coordinators, drivers, workshop technicians and handover specialists in Poland.",
      ukTeamTag: "UK team", ukTeamTitle: "On the ground in Britain", plTeamTag: "Poland team", plTeamTitle: "Based in Gdańsk & across Poland",
      jobsCtaText: "Inspector, mechanic, customs specialist, driver or workshop partner?", jobsCtaBtn: "Apply / Partner with us",
      contactEyebrow: "Start your search", contactTitle: "Tell us the car you want from the UK",
      contactLead: "Share the model, budget and timing. This demo form stays in your browser and does not send anything.",
      cfEmail: "Email", cfUk: "UK hub", cfPl: "Poland hub",
      fName: "Name", fContact: "Email or phone", fCar: "Car / model wanted", fBudgetField: "Budget (PLN, landed)", fLang: "Preferred language", fMsg: "Anything else?",
      fSend: "Send request (demo)", aSend: "Submit application (demo)",
      demoOk: "Demo only — nothing was sent or stored. Connect a real form endpoint before launch.",
      formErr: "Please fill in your name and a contact (email or phone).",
      footDemo: "Placeholder brand for a demo concept. Not a registered business name claim.",
      footPhotos: "Photography: free-licence Pexels / Unsplash stock, used for illustration only.",
      demoForm: "Demo form", reqTitle: "Request a similar car", qMsg: "Notes (budget, colour, mileage)",
      applyTitle: "Apply / Partner with us", aSide: "Team", aRole: "Role", aExp: "Experience / partnership idea",
      repTitle: "Sample inspection report", repExample: "Example scorecard", repMicron: "µm",
      repInspector: "Inspector", repHpi: "HPI-style check", repObd: "Diagnostics", repTyres: "Tyres", repNotes: "Inspector notes",
      paintTitle: "Paint-depth map (example readings, µm)",
      pHood: "Bonnet", pRoof: "Roof", pTrunk: "Boot", pFlF: "L front wing", pFlD: "L front door", pRlD: "L rear door", pRlQ: "L rear quarter",
      pFrF: "R front wing", pFrD: "R front door", pRrD: "R rear door", pRrQ: "R rear quarter",
      lgOk: "Factory range", lgFilm: "Protective film / thicker finish", lgRespray: "Repainted panel",
      repFoot: "Sample report for demonstration only. Not a real vehicle inspection.",
      close: "Close",
      docTitle: "Albion Bridge Motors (Demo) — Inspected UK Cars, Delivered to Poland"
    },
    pl: {
      skip: "Przejdź do treści",
      demoStrip: "KONCEPCJA DEMO · „Albion Bridge Motors” to nazwa zastępcza — wszystkie auta, ceny, oceny i dane kontaktowe są przykładowe",
      navProcess: "Jak to działa", navInspection: "Inspekcja", navStock: "Przykładowe auta", navCalc: "Kalkulator kosztów", navJobs: "Praca", navContact: "Zamów auto",
      heroEyebrow: "Zakup w UK · inspekcja 150 punktów · odbiór w Polsce",
      heroTitle: "Brytyjskie auta.<br><em>Sprawdzone</em>, z pisemną<br>gwarancją, dostarczone do Polski.",
      heroLead: "Niezależny mechanik w UK sprawdza auto, zanim się zdecydujesz. Nasz zespół w Polsce zajmuje się transportem, cłem, akcyzą i rejestracją. Jeden pisemny raport, jeden odbiór.",
      ctaCalc: "Oszacuj koszt sprowadzenia", ctaInspect: "Zobacz, jak działa inspekcja",
      statPoints: "punktów inspekcji", statVideo: "wideorelacja HD na żywo", statTeams: "zespoły w dwóch krajach, jeden proces", statLang: "obsługa po polsku i angielsku",
      processEyebrow: "Model dwóch krajów", processTitle: "Dwa zespoły, jedno auto, jedna przejrzysta droga",
      processLead: "Specjalista w UK znajduje i sprawdza auto. Zespół w Polsce sprowadza je, odprawia i przekazuje Ci kluczyki — tworząc fachową pracę po obu stronach mostu.",
      ukKicker: "Strona UK", ukTitle: "Zespół zakupów i inspekcji",
      uk1t: "Brief i wstępna selekcja", uk1d: "Podaj model, budżet i wymagania. Kupiec w UK wybiera kandydatów z salonów, handlu i od sprzedawców prywatnych.",
      uk2t: "Weryfikacja historii i dokumentów", uk2d: "Kontrola typu HPI: zastaw finansowy, kradzież i szkody całkowite (Cat S/N), a także historia przeglądów DVSA MOT i weryfikacja dowodu V5C.",
      uk3t: "Fizyczna inspekcja 150 punktów", uk3d: "Niezależny mechanik w UK sprawdza auto na miejscu: pomiar lakieru, oględziny na podnośniku, diagnostyka i jazda próbna.",
      uk4t: "Wideorelacja HD na żywo", uk4d: "Widzisz auto na żywo lub na niemontowanym wideo, razem z podpisanym raportem, zanim podejmiesz decyzję o zakupie.",
      plKicker: "Strona polska", plTitle: "Zespół importu, warsztatu i odbioru",
      pl1t: "Ubezpieczony transport UK → Polska", pl1d: "Transport lawetą z fotoprotokołem załadunku i rozładunku, organizowany przez nasz zespół logistyczny w Polsce.",
      pl2t: "Cło, VAT i akcyza", pl2d: "Zgłoszenie celne importowe, cło, VAT importowy i akcyza rozliczane we współpracy z licencjonowaną agencją celną.",
      pl3t: "Warsztat i dostosowanie do przepisów", pl3d: "Światła do ruchu prawostronnego, lusterka, licznik w km/h i polskie badanie techniczne (przegląd) — lub przekładka RHD na LHD, jeśli wymaga tego rejestracja.",
      pl4t: "Rejestracja i odbiór", pl4d: "Przygotowujemy dokumenty do rejestracji i przekazujemy auto w Gdańsku lub dostarczamy w dowolne miejsce w Polsce.",
      inspEyebrow: "Gwarantowana inspekcja 150 punktów", inspTitle: "Każdy punkt na piśmie",
      inspLead: "Poznaj cztery obszary karty oceny. Każde auto otrzymuje podpisany raport, mapę grubości lakieru i wideo, więc dokładnie wiesz, co kupujesz.",
      ringLabel: "sprawdzanych punktów", ptsLabel: "punktów",
      inspCaption: "Niezależny mechanik na miejscu w UK — zdjęcie stockowe, ilustracyjne.",
      stockEyebrow: "Przykładowe sprawdzone oferty", stockTitle: "Jak wygląda sprawdzone auto na papierze",
      stockLead: "Te cztery auta to wyłącznie przykłady ilustracyjne — nie są to prawdziwe auta na sprzedaż. Ceny, oceny i raporty to dane przykładowe pokazujące format.",
      fAll: "Wszystkie przykłady", fBudget: "Przykładowy koszt poniżej 150 tys. zł", noResults: "Brak przykładowych aut dla tego filtra.",
      exampleBadge: "Oferta przykładowa", ukPrice: "Przykładowa cena w UK", landed: "Szac. koszt w Polsce",
      viewReport: "Zobacz przykładowy raport", requestSimilar: "Zapytaj o podobne auto", miles: "mil",
      calcEyebrow: "Koszt sprowadzenia UK → Polska", calcTitle: "Oszacuj pełny koszt sprowadzenia",
      calcLead: "Wpisz cenę w UK i wybierz rodzaj napędu. Cło, akcyza, VAT i przykładowe opłaty serwisowe liczą się na bieżąco. Każdą opłatę możesz zmienić.",
      cPrice: "Cena zakupu w UK (GBP)", cEngine: "Silnik / napęd", cOrigin: "Stawka cła",
      cOriginStd: "Standardowo 10% (domyślnie dla aut z UK)", cOriginUk: "0% — udowodnione pochodzenie UK (potwierdź z agencją celną)",
      cRate: "Kurs GBP → PLN", cTransport: "Transport UK → PL (PLN)", cInspection: "Opłata za inspekcję i zakup (PLN)", cWorkshop: "Warsztat i rejestracja (PLN)",
      cReset: "Przywróć wartości przykładowe", exampleEstimate: "Szacunek przykładowy",
      rSub: "≈ {gbp} przy kursie {rate} PLN za £ · łącznie z szacowanymi podatkami importowymi i przykładowymi opłatami",
      bCar: "Cena auta w PLN", bTransport: "Transport (szacunek)", bCustomsValue: "Wartość celna (auto + transport)",
      bDuty: "Cło ({pct})", bExcise: "Akcyza ({pct})", bVat: "VAT importowy (23%)", bInspection: "Opłata za inspekcję i zakup (przykład)", bWorkshop: "Warsztat i rejestracja (przykład)", bTotal: "Szacowany koszt całkowity",
      lCar: "Auto", lTransport: "Transport", lTax: "Cło + akcyza + VAT", lFees: "Opłaty serwisowe",
      discTitle: "Wyłącznie szacunek orientacyjny.",
      discText: "Wartość celna, preferencja celna, klasyfikacja akcyzowa i podstawa VAT zależą od dokumentów i decyzji organu celnego. Wszystkie opłaty serwisowe to przykładowe wartości zastępcze. Potwierdź każdą kwotę z licencjonowaną agencją celną przed zakupem.",
      src1: "Zasady liczenia cła i VAT (agencjacelna.uk, paź 2026)", src2: "Tabela stawek akcyzy 2026 (akcyzawarszawa.pl, gru 2026)", src3: "Rejestracja i dostosowanie „anglika” (akcyzawarszawa.pl, lis 2026)",
      jobsEyebrow: "Tworzymy miejsca pracy w obu krajach", jobsTitle: "Fachowa praca w UK i w Polsce",
      jobsLead: "Każde sprowadzone auto tworzy realną, fachową pracę po obu stronach: inspektorzy i kupcy w UK; koordynatorzy importu, kierowcy, mechanicy i specjaliści ds. odbioru w Polsce.",
      ukTeamTag: "Zespół UK", ukTeamTitle: "Na miejscu w Wielkiej Brytanii", plTeamTag: "Zespół Polska", plTeamTitle: "W Gdańsku i w całej Polsce",
      jobsCtaText: "Jesteś inspektorem, mechanikiem, specjalistą celnym, kierowcą lub partnerem warsztatowym?", jobsCtaBtn: "Aplikuj / zostań partnerem",
      contactEyebrow: "Zacznij poszukiwania", contactTitle: "Powiedz nam, jakiego auta z UK szukasz",
      contactLead: "Podaj model, budżet i termin. Ten formularz demo działa tylko w przeglądarce i niczego nie wysyła.",
      cfEmail: "E-mail", cfUk: "Biuro UK", cfPl: "Biuro Polska",
      fName: "Imię i nazwisko", fContact: "E-mail lub telefon", fCar: "Szukane auto / model", fBudgetField: "Budżet (PLN, z kosztami)", fLang: "Preferowany język", fMsg: "Coś jeszcze?",
      fSend: "Wyślij zapytanie (demo)", aSend: "Wyślij zgłoszenie (demo)",
      demoOk: "Tylko demo — nic nie zostało wysłane ani zapisane. Przed startem podłącz prawdziwą obsługę formularza.",
      formErr: "Podaj imię i nazwisko oraz kontakt (e-mail lub telefon).",
      footDemo: "Nazwa zastępcza dla koncepcji demo. Nie jest to zgłoszenie zarejestrowanej nazwy firmy.",
      footPhotos: "Zdjęcia: darmowe zdjęcia stockowe Pexels / Unsplash, wyłącznie ilustracyjne.",
      demoForm: "Formularz demo", reqTitle: "Zapytaj o podobne auto", qMsg: "Uwagi (budżet, kolor, przebieg)",
      applyTitle: "Aplikuj / zostań partnerem", aSide: "Zespół", aRole: "Stanowisko", aExp: "Doświadczenie / pomysł na współpracę",
      repTitle: "Przykładowy raport z inspekcji", repExample: "Przykładowa karta oceny", repMicron: "µm",
      repInspector: "Inspektor", repHpi: "Kontrola typu HPI", repObd: "Diagnostyka", repTyres: "Opony", repNotes: "Uwagi inspektora",
      paintTitle: "Mapa grubości lakieru (przykładowe odczyty, µm)",
      pHood: "Maska", pRoof: "Dach", pTrunk: "Bagażnik", pFlF: "Lewy błotnik przód", pFlD: "Lewe drzwi przód", pRlD: "Lewe drzwi tył", pRlQ: "Lewy błotnik tył",
      pFrF: "Prawy błotnik przód", pFrD: "Prawe drzwi przód", pRrD: "Prawe drzwi tył", pRrQ: "Prawy błotnik tył",
      lgOk: "Zakres fabryczny", lgFilm: "Folia ochronna / grubsza powłoka", lgRespray: "Element lakierowany",
      repFoot: "Przykładowy raport wyłącznie demonstracyjny. Nie jest to inspekcja prawdziwego pojazdu.",
      close: "Zamknij",
      docTitle: "Albion Bridge Motors (Demo) — Sprawdzone auta z UK, dostarczone do Polski"
    }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  let lang = "en";
  try { const saved = localStorage.getItem("abm-lang"); if (saved === "pl" || saved === "en") lang = saved; } catch (e) {}
  const t = (k) => (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;
  const L = (obj, key) => obj[key + (lang === "pl" ? "Pl" : "En")] ?? obj[key + "En"];

  const data = { config: null, inspection: null, listings: [], jobs: null };
  let activeTab = 0;
  let filter = "all";
  let currentReport = null;
  let currentRequestCar = null;

  const locale = () => (lang === "pl" ? "pl-PL" : "en-GB");
  const fmtPln = (n) => new Intl.NumberFormat(locale(), { style: "currency", currency: "PLN", maximumFractionDigits: 0 }).format(Math.round(n));
  const fmtGbp = (n) => new Intl.NumberFormat(locale(), { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(Math.round(n));
  const fmtPct = (r) => new Intl.NumberFormat(locale(), { maximumFractionDigits: 2 }).format(r * 100) + "%";
  const fmtNum = (n) => new Intl.NumberFormat(locale()).format(n);

  function computeLanded(o) {
    const rate = Math.max(0, +o.rate || 0);
    const carPln = Math.max(0, +o.priceGbp || 0) * rate;
    const transport = Math.max(0, +o.transport || 0);
    const customsValue = carPln + transport;
    const dutyRate = o.ukOrigin ? +o.ukOriginDuty : +o.standardDuty;
    const duty = customsValue * dutyRate;
    const excise = (customsValue + duty) * (+o.exciseRate || 0);
    const vat = (customsValue + duty + excise) * (+o.vatRate || 0);
    const inspection = Math.max(0, +o.inspection || 0);
    const workshop = Math.max(0, +o.workshop || 0);
    const taxes = duty + excise + vat;
    const fees = inspection + workshop;
    const total = carPln + transport + taxes + fees;
    return { carPln, transport, customsValue, dutyRate, duty, excise, vat, inspection, workshop, taxes, fees, total };
  }
  window.ABM = { computeLanded };

  function bracket(id) {
    const list = data.config?.calculatorDefaults?.exciseBrackets || [];
    return list.find((b) => b.id === id) || list[0] || { rate: 0.031 };
  }

  function estimateListing(car) {
    const d = data.config.calculatorDefaults;
    return computeLanded({
      priceGbp: car.ukPriceGbp, rate: d.gbpToPln, transport: d.transportPln, inspection: d.inspectionPln, workshop: d.workshopCompliancePln,
      vatRate: d.vatRate, standardDuty: d.standardCustomsDutyRate, ukOriginDuty: d.ukOriginCustomsDutyRate,
      ukOrigin: false, exciseRate: bracket(car.exciseBracket).rate
    }).total;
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
      ["saloon", lang === "pl" ? "Limuzyny" : "Saloons"],
      ["suv", "SUV"],
      ["ev", lang === "pl" ? "Elektryczne" : "Electric"],
      ["coupe", lang === "pl" ? "Sportowe GT" : "GT coupés"],
      ["budget", t("fBudget")]
    ];
    $("#filters").innerHTML = cats.map(([id, label]) => '<button type="button" class="chip" data-filter="' + id + '" aria-pressed="' + (filter === id) + '">' + esc(label) + '</button>').join("");
  }

  function renderListings() {
    const items = data.listings.map((c) => ({ ...c, landed: estimateListing(c) })).filter((c) => {
      if (filter === "all") return true;
      if (filter === "budget") return c.landed < 150000;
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
      '<div class="landed"><span>' + esc(t("landed")) + '</span><strong>' + fmtPln(c.landed) + '</strong></div></div>' +
      '<ul class="hl">' + L(c, "highlights").map((h) => '<li>' + esc(h) + '</li>').join("") + '</ul>' +
      '<div class="card-actions"><button class="btn btn-ghost" type="button" data-report="' + c.id + '">' + esc(t("viewReport")) + '</button>' +
      '<button class="btn btn-dark" type="button" data-request="' + c.id + '">' + esc(t("requestSimilar")) + '</button></div></div></article>').join("");
  }

  function renderEngineOptions() {
    const sel = $("#c-engine");
    const prev = sel.value;
    sel.innerHTML = (data.config.calculatorDefaults.exciseBrackets || []).map((b) => '<option value="' + b.id + '">' + esc(L(b, "label")) + '</option>').join("");
    if (prev) sel.value = prev;
  }

  function num(id) { const v = parseFloat($(id).value); return Number.isFinite(v) && v >= 0 ? v : 0; }

  function renderCalc() {
    const d = data.config.calculatorDefaults;
    const br = bracket($("#c-engine").value);
    const r = computeLanded({
      priceGbp: num("#c-price"), rate: num("#c-rate"), transport: num("#c-transport"), inspection: num("#c-inspection"), workshop: num("#c-workshop"),
      vatRate: d.vatRate, standardDuty: d.standardCustomsDutyRate, ukOriginDuty: d.ukOriginCustomsDutyRate,
      ukOrigin: $("#c-origin").value === "uk", exciseRate: br.rate
    });
    $("#r-total").textContent = fmtPln(r.total);
    $("#r-sub").textContent = t("rSub").replace("{gbp}", fmtGbp(num("#c-price"))).replace("{rate}", new Intl.NumberFormat(locale(), { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(num("#c-rate")));
    const rows = [
      [t("bCar"), r.carPln], [t("bTransport"), r.transport], [t("bCustomsValue"), r.customsValue, "cv"],
      [t("bDuty").replace("{pct}", fmtPct(r.dutyRate)), r.duty],
      [t("bExcise").replace("{pct}", fmtPct(br.rate)), r.excise],
      [t("bVat"), r.vat], [t("bInspection"), r.inspection], [t("bWorkshop"), r.workshop]
    ];
    $("#r-breakdown").innerHTML = rows.map(([k, v, cls]) => '<div' + (cls ? ' class="cv"' : '') + '><dt>' + esc(k) + '</dt><dd>' + fmtPln(v) + '</dd></div>').join("") +
      '<div class="total"><dt>' + esc(t("bTotal")) + '</dt><dd>' + fmtPln(r.total) + '</dd></div>';
    const segs = [
      [t("lCar"), r.carPln, "#1a1d22"], [t("lTransport"), r.transport, "#8c8577"], [t("lTax"), r.taxes, "#c89d54"], [t("lFees"), r.fees, "#b9ad92"]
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
    $("#jobs-pl").innerHTML = data.jobs.plTeam.map(jobCard).join("");
    renderRoleOptions();
  }
  function renderRoleOptions() {
    const side = $("#a-side").value;
    const list = side === "pl" ? data.jobs.plTeam : data.jobs.ukTeam;
    $("#a-role").innerHTML = list.map((j) => '<option value="' + j.id + '">' + esc(L(j, "title")) + '</option>').join("");
  }

  function renderContactFacts() {
    const b = data.config.brand;
    $("#cf-email").textContent = b.email;
    $("#cf-uk").textContent = b.hqUk;
    $("#cf-pl").textContent = b.hqPl;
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
    renderInspection(); renderFilters(); renderListings(); renderEngineOptions(); renderCalc(); renderJobs(); renderContactFacts();
    if ($("#report-modal").open) renderReport();
    if (currentRequestCar) $("#request-car").textContent = currentRequestCar.title;
  }
  function setLang(next) {
    if (next !== "en" && next !== "pl") return;
    lang = next;
    try { localStorage.setItem("abm-lang", lang); } catch (e) {}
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

    $("#calc-form").addEventListener("input", renderCalc);
    $("#calc-form").addEventListener("change", renderCalc);
    $("#calc-form").addEventListener("submit", (e) => e.preventDefault());
    $("#calc-form").addEventListener("reset", () => setTimeout(renderCalc, 0));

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
        loadJSON("data/config.json?v=1"), loadJSON("data/inspection.json?v=1"), loadJSON("data/listings.json?v=1"), loadJSON("data/jobs.json?v=1")
      ]);
      Object.assign(data, { config, inspection, listings, jobs });
      $("#c-rate").value = config.calculatorDefaults.gbpToPln;
      renderAll();
    } catch (err) {
      console.error("Data load failed", err);
    }
  }
  main();
})();
