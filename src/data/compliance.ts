export interface ComplianceGuide {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  readTime: string;
  summary: string;
  uniqueIntro: string;
  specRows: { requirement: string; rule: string; example: string }[];
  checklist: string[];
  copyableTemplate: string;
  faqs: { q: string; a: string }[];
}

export const COMPLIANCE_GUIDES: ComplianceGuide[] = [
  {
    slug: 'fda-mocra-2026-small-business',
    title: '2026 FDA MoCRA Small Business Cosmetic Labeling Guide',
    shortTitle: 'FDA MoCRA 2026 Rules',
    badge: 'US FDA · MoCRA',
    readTime: '6 min read',
    summary: 'Exact MoCRA small-business exemptions (<$1M US sales), mandatory adverse-event contact lines, safety substantiation & cosmetic label rules for indie makers.',
    uniqueIntro:
      'The Modernization of Cosmetics Regulation Act (MoCRA) reshaped US cosmetic compliance—yet thousands of Etsy soap, lip balm, and tallow makers still confuse which parts apply to micro-brands and which parts are exempt. If your 3-year average gross US cosmetic sales are under $1,000,000 (and you do not make eye-area or injectable products), you are exempt from facility registration and product listing—but you MUST still meet 21 CFR 701 labeling, safety substantiation, and adverse-event contact rules.',
    specRows: [
      { requirement: 'Small Business Threshold', rule: 'Average gross annual US cosmetic sales < $1,000,000 (prior 3 years)', example: 'Exempt from FDA facility registration & product listing (unless eye-area product)' },
      { requirement: 'Adverse Event Contact (MoCRA)', rule: 'Domestic US address, phone number, OR electronic contact (email/URL) on label', example: 'Questions / Adverse Events: care@yourbrand.com · yourbrand.com' },
      { requirement: 'Safety Substantiation', rule: 'Maintain written proof that ingredients/usage levels are safe (e.g. IFRA & supplier COAs)', example: 'Keep IFRA 51st Amendment certificates & formula sheets on file' },
      { requirement: 'Principal Display Panel (PDP)', rule: 'Product identity + Dual Net Weight on lower 30% of front face', example: 'Whipped Tallow Balm · Net Wt. 2.0 oz (56 g)' },
    ],
    checklist: [
      'Print an exact Product Identity on the front panel (e.g., "Beeswax Lip Balm", not just a whimsical scent name).',
      'Declare Net Weight or Fluid Volume in both US customary and metric units on the lower 30% of the front panel.',
      'List every ingredient above 1% in descending order of weight using official INCI nomenclature.',
      'Include your business name, city/state/ZIP (street address required unless listed in a public directory), and an electronic adverse-event contact.',
      'Stamp or print a Batch / Lot Code on every batch so you can trace raw oils and fragrance certificates if ever needed.',
    ],
    copyableTemplate: `Manufactured by [Your Studio Name]
[City, State ZIP] · [you@yourbrand.com]
Batch / Lot: [2026-12A] · External Cosmetic Use Only
Keep out of eyes. Discontinue use if irritation occurs.`,
    faqs: [
      { q: 'Do small Etsy soap and lip balm sellers have to register with the FDA under MoCRA?', a: 'Small businesses averaging under $1,000,000 in annual US cosmetic sales over the previous 3 years are exempt from FDA facility registration and product listing—except for eye-area cosmetics, injectables, or products altering appearance >24 hours.' },
      { q: 'Does MoCRA require putting my home phone number on handmade balm labels?', a: 'No! MoCRA explicitly allows an electronic contact such as your business email address or website URL to receive adverse event reports.' },
    ],
  },
  {
    slug: 'fda-soap-exemption-vs-cosmetic',
    title: 'FDA Soap Exemption vs Cosmetic & OTC Drug Claims (21 CFR 701.20)',
    shortTitle: 'Soap Exemption vs Drug Claims',
    badge: 'US FDA · 21 CFR 701.20',
    readTime: '5 min read',
    summary: 'When handmade bar soap qualifies for the FDA soap exemption—and the exact trigger words ("moisturizing", "eczema", "antibacterial") that turn soap into a cosmetic or drug.',
    uniqueIntro:
      'Under 21 CFR 701.20, a bar is legally "true soap" (regulated by CPSC rather than FDA) only if (1) the bulk of the nonvolatile matter consists of alkali salts of fatty acids, (2) its detergent properties come from those fatty-acid compounds, and (3) it is labeled and marketed solely for cleansing. Adding a single word like "hydrating" makes it an FDA cosmetic, while adding "eczema relief" or "antibacterial" makes it an unapproved OTC drug.',
    specRows: [
      { requirement: 'True Soap (CPSC Only)', rule: 'Alkali fatty-acid salts + strictly cleansing claims only', example: '"Handmade Bar Soap — Cleanses hands and body"' },
      { requirement: 'Cosmetic Soap (FDA 21 CFR 701)', rule: 'Contains synthetic surfactants (melt & pour) OR makes beauty/moisturizing claims', example: '"Nourishing, Moisturizing Lavender Soap" → Requires full INCI list' },
      { requirement: 'OTC Drug Trap (FDA Approval Required)', rule: 'Claims to treat, cure, prevent disease or alter body structure/function', example: 'AVOID: "Cures eczema", "Antibacterial", "Heals acne", "Anti-inflammatory"' },
    ],
    checklist: [
      'Audit every word on your cigar band, Etsy title, and Instagram captions—FDA enforces claims across BOTH packaging and website listings.',
      'Replace "moisturizing" or "soothing" if you want strict true-soap exemption, OR simply print a clean full INCI list so cosmetic claims are 100% compliant.',
      'Never use "antibacterial," "antiseptic," "antifungal," "eczema," "psoriasis," "acne," or "healing" on handmade soap or balm labels.',
    ],
    copyableTemplate: `FDA-SAFE COSMETIC COPY SWAPS:
✗ "Heals eczema & psoriasis" → ✓ "Gentle, fragrance-free cleansing for sensitive-feeling skin"
✗ "Antibacterial tea tree wash" → ✓ "Refreshing tea tree & rosemary cleansing bar"
✗ "Heals cracked lips" → ✓ "Softens and conditions dry lips"`,
    faqs: [
      { q: 'Is melt-and-pour soap covered by the FDA soap exemption?', a: 'Almost never. Most melt-and-pour bases include synthetic surfactants and humectants, classifying them as FDA cosmetics that require a full INCI ingredient declaration.' },
      { q: 'If I add essential oil for scent, does my cold-process soap lose the FDA soap exemption?', a: 'Adding scent purely for pleasant aroma does not automatically disqualify true soap, unless you market aromatherapy or mood/skin-treatment benefits.' },
    ],
  },
  {
    slug: 'inci-ingredient-order-1-percent-rule',
    title: 'FDA INCI Ingredient Order & The 1% Rule Explained',
    shortTitle: 'INCI Order & 1% Rule',
    badge: 'INCI · 21 CFR 701.3',
    readTime: '5 min read',
    summary: 'How to order cosmetic ingredients by descending weight, apply the 1% rule for essential oils & preservatives, and declare fragrance, colorants, and saponified oils.',
    uniqueIntro:
      'Every FDA cosmetic ingredient list follows three strict rules under 21 CFR 701.3: use official INCI nomenclature (or recognized common names in parentheses), list everything above 1% in strict descending order by weight, and place ingredients at or below 1% in any order at the end—followed by color additives in any order.',
    specRows: [
      { requirement: 'Above 1% by Weight', rule: 'Strict descending order of predominance by weight (not volume)', example: 'Butyrospermum Parkii (Shea) Butter, Simmondsia Chinensis (Jojoba) Seed Oil...' },
      { requirement: '1% or Less by Weight', rule: 'May be listed in ANY order after all >1% ingredients', example: 'Tocopherol, Lavandula Angustifolia (Lavender) Oil, Phenoxyethanol' },
      { requirement: 'Color Additives', rule: 'Listed at the very end in any order (use FDA certified/approved names)', example: 'Mica, Titanium Dioxide (CI 77891), Iron Oxides (CI 77491)' },
      { requirement: 'Fragrance & Flavor', rule: 'Trade-secret fragrance blends may be listed as "Fragrance" or "Parfum (Fragrance)"', example: 'Parfum (Fragrance) — EU/UK requires allergen breakout above 0.001% leave-on' },
    ],
    checklist: [
      'Convert all formula amounts to grams or ounces by weight (never teaspoons or cups) before sorting descending order.',
      'Expand multi-ingredient trade blends (like Emulsifying Wax NF, BTMS-50, or Optiphen Plus) into their individual INCI constituents.',
      'Choose one consistent soap declaration method: either raw oils + Sodium Hydroxide OR finished saponified salts (Sodium Olivate, Sodium Cocoate, Glycerin).',
    ],
    copyableTemplate: `EXAMPLE 1% RULE BREAKDOWN (Whipped Tallow Balm):
>1%: Adeps Bovis (Tallow) [72%], Simmondsia Chinensis (Jojoba) Seed Oil [22%], Cera Alba (Beeswax) [5%]
≤1% (any order): Tocopherol [0.5%], Boswellia Carterii (Frankincense) Oil [0.5%]`,
    faqs: [
      { q: 'Can I put common English names in parentheses next to Latin INCI names?', a: 'Yes! Writing "Butyrospermum Parkii (Shea) Butter" satisfies US FDA clarity expectations while remaining universally readable for shoppers.' },
      { q: 'Do I have to break down a fragrance oil blend into individual aroma chemicals in the US?', a: 'No—under FDA 21 CFR 701.3(a), fragrance blends are protected trade secrets and may be declared simply as "Fragrance" (note that EU/UK requires listing 24–80+ fragrance allergens above threshold).' },
    ],
  },
  {
    slug: 'net-weight-oz-grams-cosmetic-labels',
    title: 'Dual Net Weight (oz / g & fl oz / mL) Cosmetic Label Calculator Guide',
    shortTitle: 'Net Weight (oz/g & fl oz/mL)',
    badge: 'FPLA · 21 CFR 701.13',
    readTime: '4 min read',
    summary: 'Exact US FPLA dual net quantity placement (lower 30% of front panel), solid weight vs liquid fluid ounce rules, minimum font heights & conversion table.',
    uniqueIntro:
      'Under the Fair Packaging and Labeling Act (FPLA) and 21 CFR 701.13, your Net Quantity of Contents must appear on the **lower 30% of the Principal Display Panel (front face)**, parallel to the base, in both US customary and metric units. Getting weight vs fluid volume right is one of the easiest wins for retail readiness.',
    specRows: [
      { requirement: 'Solid / Semi-Solid / Viscous', rule: 'Declare by Net Weight (Net Wt. oz / g)', example: 'Soap bars, lip balm, tallow balm, whipped body butter, bath bombs, sugar scrubs' },
      { requirement: 'Liquid / Pourable / Pump', rule: 'Declare by Fluid Measure (fl oz / mL)', example: 'Beard oil, facial serum, body oil, liquid castile soap, pump lotion' },
      { requirement: 'Minimum Type Height (PDP ≤ 5 sq in)', rule: 'At least 1/16 inch (approx. 4.5–6 pt uppercase)', example: 'Lip balm tubes (0.15 oz), 1 oz serum bottles, 2 oz tins' },
      { requirement: 'Minimum Type Height (PDP 5–25 sq in)', rule: 'At least 1/8 inch (approx. 9–10 pt uppercase)', example: '4–8 oz jars, 8 oz lotion bottles, standard soap boxes' },
    ],
    checklist: [
      'Always tare your empty jar/tube/wrapper on a 0.01 g digital scale before measuring actual net product fill.',
      'For cured handmade soap bars, print the guaranteed minimum post-cure weight (e.g., 4.0 oz / 113 g for bars averaging 4.3 oz).',
      'Use standard FPLA conversion factors: 1 oz (weight) = 28.35 g · 1 fl oz (US) = 29.57 mL.',
    ],
    copyableTemplate: `COMMON COSMETIC DUAL NET QUANTITY FORMATS:
• 0.15 oz Lip Balm Tube  → Net Wt. 0.15 oz (4.25 g)
• 2 oz Salve / Balm Tin  → Net Wt. 2.0 oz (56 g)
• 4.5 oz Soap Bar        → Net Wt. 4.5 oz (128 g)
• 1 oz Beard / Face Oil  → 1 fl oz (30 mL)
• 4 oz Hand Lotion Pump  → 4 fl oz (118 mL)`,
    faqs: [
      { q: 'Can I put the net weight on the back of a soap cigar band instead of the front?', a: 'No—FDA 21 CFR 701.13 requires the Net Quantity of Contents to appear in the lower 30% of the Principal Display Panel (the front face shoppers see first).' },
      { q: 'Why does a 4 oz jar of whipped body butter weigh less than 4 oz?', a: 'Jar vendors size jars by fluid volume (4 fl oz of water). Whipped butter is lighter and full of air, so always weigh your actual net fill in grams and convert to ounces.' },
    ],
  },
  {
    slug: 'uk-eu-cpnp-cosmetic-label-rules',
    title: 'UK SCPN & EU CPNP Cosmetic Label Requirements (PAO, Allergens & Batch)',
    shortTitle: 'UK & EU Cosmetic Labels',
    badge: 'UK / EU Regulation 1223/2009',
    readTime: '5 min read',
    summary: 'Key differences when selling handmade soap or balms in the UK or EU: mandatory CPSR safety assessment, PAO open-jar symbol (12M), metric-first net weight & fragrance allergens.',
    uniqueIntro:
      'If you ship handmade soaps or skincare to the United Kingdom or European Union, US FDA rules alone are not enough. UK/EU Regulation 1223/2009 requires a qualified Cosmetic Product Safety Report (CPSR), a Responsible Person address inside the UK/EU, metric weight (g/mL), a Period After Opening (PAO) or Best Before date, and explicit disclosure of regulated fragrance allergens.',
    specRows: [
      { requirement: 'Responsible Person (RP)', rule: 'Physical UK address (for GB) or EU address (for EU/NI) on packaging', example: 'RP: Studio Name, 14 High St, London SW1A 1AA, UK' },
      { requirement: 'PAO vs Best Before', rule: 'Shelf life >30 months → PAO open-jar symbol (e.g. 12M); ≤30 months → hourglass Best Before date', example: 'PAO 12M (water-free balm) or Best Before 12/2027 (emulsion)' },
      { requirement: 'Fragrance Allergens', rule: 'Declare regulated allergens exceeding 0.001% (leave-on) or 0.01% (rinse-off)', example: 'Limonene, Linalool, Citral, Eugenol (from essential oils or parfum)' },
      { requirement: 'INCI Format', rule: 'Pure Latin/INCI without English parentheses; metric g / mL mandatory', example: 'Aqua, Olea Europaea Fruit Oil, Butyrospermum Parkii Butter · 100g e' },
    ],
    checklist: [
      'Obtain a CPSR (Cosmetic Product Safety Report) from a chartered chemist and submit to the UK SCPN / EU CPNP portal before selling.',
      'Check your essential oil & fragrance oil SDS/Allergen declarations and append every allergen over 0.001% (leave-on) or 0.01% (rinse-off) to the INCI list.',
      'Print a permanent Batch Code and PAO (e.g., 12M) or Best Before date on every unit.',
    ],
    copyableTemplate: `UK / EU LABEL BLOCK EXAMPLE:
Ingredients: Butyrospermum Parkii Butter, Simmondsia Chinensis Seed Oil, Cera Alba, Tocopherol, Lavandula Angustifolia Oil, Linalool*, Limonene*. (*Naturally occurring in essential oils)
100g e · Batch: BL2612 · PAO: 12M`,
    faqs: [
      { q: 'Does the UK/EU have a soap exemption like the US FDA?', a: 'No! Under UK and EU cosmetic regulations, ALL handmade soaps—including pure olive oil cold-process bars—are regulated cosmetics requiring a CPSR, portal notification, and full INCI + allergen labeling.' },
      { q: 'Do natural essential oils trigger EU/UK allergen labeling?', a: 'Yes—natural constituents inside lavender, citrus, peppermint, and rose oils (such as Linalool, Limonene, Geraniol, and Citral) must be declared whenever they exceed threshold.' },
    ],
  },
  {
    slug: 'canada-health-cosmetic-bilingual-labels',
    title: 'Health Canada Bilingual Cosmetic Label Rules (English + French)',
    shortTitle: 'Canada Bilingual Rules',
    badge: 'Health Canada · CNF',
    readTime: '4 min read',
    summary: 'Health Canada Cosmetic Notification Form (CNF) 10-day filing rule, mandatory English/French bilingual identity & warnings, metric net quantity, and pure INCI lists.',
    uniqueIntro:
      'Selling handmade soap, lip balm, or body butter across Canada requires bilingual English and French product identity, directions, and caution statements under the Consumer Packaging and Labelling Act—plus filing a free Cosmetic Notification Form (CNF) with Health Canada within 10 days of first sale.',
    specRows: [
      { requirement: 'Bilingual Identity & Warnings', rule: 'Product identity, directions & cautions in BOTH English and French', example: 'Handmade Soap / Savon Fait Main · External Use Only / Usage Externe Seulement' },
      { requirement: 'Ingredient List (INCI)', rule: 'Pure INCI names (single universal list — no translation required)', example: 'Ingredients / Ingrédients: Olea Europaea (Olive) Fruit Oil, Aqua...' },
      { requirement: 'Metric Net Quantity', rule: 'Metric units (g or mL) mandatory on front panel; US oz optional', example: '115 g / 4 oz' },
      { requirement: 'Cosmetic Notification (CNF)', rule: 'Submit online to Health Canada within 10 days of first Canadian sale', example: 'Free online filing; required for all soaps & cosmetics sold in Canada' },
    ],
    checklist: [
      'Include both English and French product identity on the Principal Display Panel (e.g., "Lip Balm / Baume à Lèvres").',
      'Lead your Net Quantity with metric grams (g) or milliliters (mL) on the front panel.',
      'Submit your free Health Canada Cosmetic Notification Form (CNF) within 10 days of launching each formula.',
    ],
    copyableTemplate: `CANADA BILINGUAL LABEL SNIPPET:
Lip Balm / Baume à Lèvres · 4.25 g (0.15 oz)
Directions / Mode d'emploi: Apply to lips as needed. / Appliquer sur les lèvres au besoin.
Ingredients / Ingrédients: Prunus Amygdalus Dulcis Oil, Cera Alba, Butyrospermum Parkii Butter, Tocopherol.`,
    faqs: [
      { q: 'Do I have to translate INCI names into French for Canada?', a: 'No—INCI names are standardized internationally, so you only need the bilingual header "Ingredients / Ingrédients:" followed by one official INCI list.' },
      { q: 'Is handmade cold-process soap exempt in Canada?', a: 'No. Unlike the US, Health Canada classifies all handmade soap as a cosmetic requiring bilingual labeling, INCI ingredients, and a CNF submission.' },
    ],
  },
];
