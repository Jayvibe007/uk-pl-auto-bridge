# Albion Bridge Motors (Demo Site) — UK-to-Poland Car Sourcing & Guaranteed Inspection

Static, bilingual (**EN / PL**) demo website for a UK-to-Poland car sourcing, dealership, and guaranteed 150-point pre-purchase inspection service that creates skilled jobs in both the United Kingdom and Poland.

> **Important:** Brand name (**Albion Bridge Motors**), example vehicles, contact details, fee defaults, and draft guarantee terms are **clearly marked placeholders** ready to swap with real business details before commercial launch.

## Low-Maintenance Configuration (`data/*.json`)
All dynamic content lives in four clean JSON files:
- `data/config.json` — Brand name, placeholder contact details, default GBP/PLN rate, and editable fee/tax defaults.
- `data/listings.json` — Example vehicles, prices, categories, and full 150-point sample inspection reports (including 11-panel paint-depth micron maps).
- `data/inspection.json` — The 4 interactive 150-point inspection tabs and draft guarantee framework.
- `data/jobs.json` — UK Team and Poland Team roles for the two-country careers & partner network.

## Before Going Live (Replace Placeholders)
1. Update brand name, legal entity details, email, and real UK/PL phone numbers in `data/config.json` and `index.html`.
2. Replace the 4 example vehicles in `data/listings.json` with real inspected inventory (and remove `EXAMPLE` badges).
3. Have a solicitor/radca prawny review and finalise the written inspection guarantee terms in `data/inspection.json`.
4. Connect the inquiry and job-application forms to a real backend endpoint (e.g. Formspree, Cloudflare Workers, or CRM webhook).
5. Confirm customs/VAT/akcyza workflow with your licensed Polish customs agency (*agencja celna*).
