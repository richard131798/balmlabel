export interface LabelSizeSpec {
  slug: string;
  name: string;
  shortName: string;
  dimensionsIn: string;
  dimensionsMm: string;
  widthIn: number;
  heightIn: number;
  sheetName: string;
  labelsPerSheet: number;
  cols: number;
  rows: number;
  marginLeftIn: number;
  marginTopIn: number;
  pitchXIn: number;
  pitchYIn: number;
  shape: 'rect' | 'round' | 'cigar-band';
  compatibleSkus: string;
  bestFor: string;
  recommendedStock: string;
  uniqueIntro: string;
  printTips: string[];
  faqs: { q: string; a: string }[];
}

export const LABEL_SIZES: LabelSizeSpec[] = [
  {
    slug: 'soap-cigar-band-2x8',
    name: '2" × 8" Handmade Soap Cigar Band (4-Up Sheet)',
    shortName: '2"×8" Soap Cigar Band',
    dimensionsIn: '2.0" × 8.0"',
    dimensionsMm: '50.8 × 203.2 mm',
    widthIn: 8.0,
    heightIn: 2.0,
    sheetName: 'US Letter (8.5" × 11")',
    labelsPerSheet: 4,
    cols: 1,
    rows: 4,
    marginLeftIn: 0.25,
    marginTopIn: 0.75,
    pitchXIn: 8.0,
    pitchYIn: 2.375,
    shape: 'cigar-band',
    compatibleSkus: 'Standard 8.5×11" Kraft, Cotton Linen or Matte Text Paper (cut along crop lines)',
    bestFor: 'Standard 3.5 oz – 5.0 oz cold-process & melt-and-pour soap bars (3.25"×2.25"×1" loaf cut)',
    recommendedStock: '28 lb – 32 lb text or 65 lb cover matte/kraft paper (folds smoothly without cracking)',
    uniqueIntro:
      'A 2" × 8" cigar band is the workhorse wrap for standard 1-inch hand-cut cold-process soap bars. It leaves both ends of the bar exposed so farmers market shoppers can smell the essential oil blend while giving you a clean front face for your brand and a spacious rear panel for full INCI ingredients, net weight, and batch codes.',
    printTips: [
      'Print at 100% Actual Size on US Letter paper and trim cleanly along the faint corner crop marks with a guillotine trimmer.',
      'Score lightly or fold around a cured bar (after 4–6 weeks cure) so water shrinkage does not loosen the band.',
      'Secure the back seam with a 1-inch acid-free glue dot or double-sided tape strip so customers can slide the band off cleanly.',
    ],
    faqs: [
      {
        q: 'Will a 2" × 8" cigar band fit a 1-inch thick handmade soap bar?',
        a: 'Yes. A typical 3.25" wide × 2.25" tall × 1.0" thick bar has a perimeter of ~6.5 inches, leaving a generous 1.5-inch overlap on the rear seam for clean adhesive closure.',
      },
      {
        q: 'What paper weight works best for soap cigar bands?',
        a: 'Use 28–32 lb uncoated matte paper or 60–65 lb kraft/cotton text stock. Heavier 110 lb cardstock cracks along the soap corners and springs open.',
      },
    ],
  },
  {
    slug: 'soap-cigar-band-1-5x8-5',
    name: '1.5" × 8.5" Slim Soap Cigar Band (6-Up Sheet)',
    shortName: '1.5"×8.5" Slim Cigar Band',
    dimensionsIn: '1.5" × 8.5"',
    dimensionsMm: '38.1 × 215.9 mm',
    widthIn: 8.0,
    heightIn: 1.5,
    sheetName: 'US Letter (8.5" × 11")',
    labelsPerSheet: 6,
    cols: 1,
    rows: 6,
    marginLeftIn: 0.25,
    marginTopIn: 0.5,
    pitchXIn: 8.0,
    pitchYIn: 1.66,
    shape: 'cigar-band',
    compatibleSkus: 'Standard 8.5×11" Matte/Kraft Paper (6 bands per sheet — 50% lower paper cost)',
    bestFor: 'Tall-skinny swirl bars, guest soap bars, shampoo bars & textured botanical tops',
    recommendedStock: '32 lb bright matte or 60 lb textured cotton linen paper',
    uniqueIntro:
      'Tall-skinny soap bars and botanical swirl tops deserve maximum visual exposure. The 1.5" slim cigar band showcases 60%+ of your soap design while printing 6 bands per single US Letter sheet—cutting home printing paper and toner cost by a third for craft fair batches.',
    printTips: [
      'Keep your product title and net weight crisp on the 1.5-inch front face and place full INCI ingredients across the back overlap panel.',
      'Use 6–7 pt minimum font size for ingredients so FDA 21 CFR 701 legibility holds up under warm boutique lighting.',
    ],
    faqs: [
      {
        q: 'How many slim cigar bands print per US Letter sheet?',
        a: 'Six 1.5" × 8.0" bands print per US Letter sheet with subtle trim guides, making 60 bands from just 10 sheets of paper.',
      },
      {
        q: 'Does a slim 1.5" band still fit full FDA INCI ingredients?',
        a: 'Yes—BalmLabel auto-scales the back panel typography to fit 12–18 INCI ingredients, net weight in oz/g, and your business city/state cleanly.',
      },
    ],
  },
  {
    slug: 'lip-balm-tube-ol1102',
    name: '2.125" × 1.6875" Lip Balm Tube Label (12-Up Sheet)',
    shortName: '2.125"×1.6875" Lip Balm',
    dimensionsIn: '2.125" × 1.6875"',
    dimensionsMm: '54.0 × 42.9 mm',
    widthIn: 2.125,
    heightIn: 1.6875,
    sheetName: 'US Letter (8.5" × 11")',
    labelsPerSheet: 12,
    cols: 3,
    rows: 4,
    marginLeftIn: 0.75,
    marginTopIn: 1.125,
    pitchXIn: 2.4375,
    pitchYIn: 2.1875,
    shape: 'rect',
    compatibleSkus: 'OnlineLabels OL1102 / Avery 94213 / Standard 0.15 oz (4.25 g) Chapstick-style tubes',
    bestFor: 'Standard 0.15 oz round lip balm tubes, cuticle balm tubes & solid perfume sticks',
    recommendedStock: 'Waterproof Weatherproof Matte BOPP or Gloss Poly (oil-resistant for beeswax & butter)',
    uniqueIntro:
      'Standard 0.15 oz lip balm tubes have tight curvature where ordinary paper labels peel and absorb beeswax oil within days. Formatted to the exact 2.125" × 1.6875" wrap spec (OnlineLabels OL1102 / Avery 94213), BalmLabel centers your flavor name cleanly on the front face while wrapping INCI ingredients and 0.15 oz / 4.25 g net weight neatly around the sides.',
    printTips: [
      'Always choose oil-resistant Weatherproof Matte BOPP or polyester film—uncoated paper stains from cocoa butter and essential oils.',
      'Wipe filled tubes with 70% isopropyl alcohol before applying so residual oil never lifts the seam edge.',
      'Print 1 test page on plain paper first and hold it against your label sheet up to a window to verify 100% scale alignment.',
    ],
    faqs: [
      {
        q: 'What is the exact label size for a standard 0.15 oz lip balm tube?',
        a: 'Standard 0.15 oz (4.25 g) round lip balm tubes use a 2.125" wide × 1.6875" tall wrap label (matching OnlineLabels OL1102 and Avery 94213).',
      },
      {
        q: 'Can I include a tamper-evident safety tab?',
        a: 'If you use OL1102W tamper-tab sheets, print your main wrap cleanly and apply clear perforated shrink sleeves over the cap seam for retail compliance.',
      },
    ],
  },
  {
    slug: 'avery-22806',
    name: 'Avery 22806 — 2" × 2" Square Jar & Balm Label (12-Up)',
    shortName: 'Avery 22806 (2"×2" Sq)',
    dimensionsIn: '2.0" × 2.0"',
    dimensionsMm: '50.8 × 50.8 mm',
    widthIn: 2.0,
    heightIn: 2.0,
    sheetName: 'US Letter (8.5" × 11")',
    labelsPerSheet: 12,
    cols: 3,
    rows: 4,
    marginLeftIn: 0.75,
    marginTopIn: 0.625,
    pitchXIn: 2.5,
    pitchYIn: 2.5,
    shape: 'rect',
    compatibleSkus: 'Avery 22806 / 22816 / 94107 / OnlineLabels OL1075 (12 per sheet)',
    bestFor: '2 oz & 4 oz amber glass balm jars, whipped body butter, bath bomb wraps & sugar scrubs',
    recommendedStock: 'Waterproof White Vinyl Film or Textured Cream Estate Paper (oil-resistant)',
    uniqueIntro:
      'Avery 22806 (2" × 2" square, 12-up) is the most versatile front-panel label for small-batch apothecary jars and shrink-wrapped bath bombs. Its balanced square canvas gives enough room for an editorial serif title, botanical subtitle, dual oz/g net weight, and compact INCI panel on one clean sticker.',
    printTips: [
      'Disable "Fit to Page" in Chrome/Preview and select "Actual Size (100%)" so all 12 square die-cuts register cleanly.',
      'For humid bathrooms (sugar scrubs & bath salts), choose waterproof film Avery 22806 / 22846 instead of standard matte paper.',
    ],
    faqs: [
      {
        q: 'How many 2" × 2" labels are on an Avery 22806 sheet?',
        a: 'Avery 22806 contains 12 square labels per US Letter sheet arranged in 3 columns × 4 rows.',
      },
      {
        q: 'Does a 2" × 2" label fit a 4 oz glass tallow balm jar?',
        a: 'Yes—a standard 4 oz straight-sided amber glass jar is ~2.4" tall × 2.3" diameter, making a 2" × 2" square label the ideal centered front face.',
      },
    ],
  },
  {
    slug: 'avery-22807',
    name: 'Avery 22807 — 2" Round Lid & Tin Label (12-Up)',
    shortName: 'Avery 22807 (2" Round)',
    dimensionsIn: '2.0" Diameter',
    dimensionsMm: '50.8 mm Round',
    widthIn: 2.0,
    heightIn: 2.0,
    sheetName: 'US Letter (8.5" × 11")',
    labelsPerSheet: 12,
    cols: 3,
    rows: 4,
    marginLeftIn: 0.75,
    marginTopIn: 0.625,
    pitchXIn: 2.5,
    pitchYIn: 2.5,
    shape: 'round',
    compatibleSkus: 'Avery 22807 / 22817 / 22830 / OnlineLabels OL5375 (12 per sheet)',
    bestFor: '2 oz & 4 oz salve tins, whipped tallow balm lids, solid lotion tins & lip scrub jars',
    recommendedStock: 'Waterproof Matte Film or Kraft Brown Round Labels',
    uniqueIntro:
      'Metal salve tins and wide-mouth balm jars look unmistakable with a crisp 2-inch circular lid label. BalmLabel automatically keeps every line of text inside the circular safe zone with an elegant double botanical ring so nothing clips near the curved die-cut edge.',
    printTips: [
      'Keep key brand text inside the inner 1.75" safe circle to tolerate ±1 mm home printer feed variance.',
      'Pair a 2" round lid label (brand + scent + net weight) with a matching bottom ingredient label for 2 oz tins with long INCI lists.',
    ],
    faqs: [
      {
        q: 'What tin sizes fit a 2-inch round Avery 22807 label?',
        a: 'Standard 2 oz screw-top tins (2.1" lid) and 4 oz deep tins (2.6" lid) both fit 2-inch round labels with a neat metallic rim reveal.',
      },
      {
        q: 'Can I print dark backgrounds on Avery 22807 without white slivers?',
        a: 'BalmLabel automatically adds a subtle bleed margin around circular designs on print-ready PDFs to prevent edge slivers.',
      },
    ],
  },
  {
    slug: 'avery-5163',
    name: 'Avery 5163 — 2" × 4" Jar & Bottle Wrap Label (10-Up)',
    shortName: 'Avery 5163 (2"×4" Wrap)',
    dimensionsIn: '2.0" × 4.0"',
    dimensionsMm: '50.8 × 101.6 mm',
    widthIn: 4.0,
    heightIn: 2.0,
    sheetName: 'US Letter (8.5" × 11")',
    labelsPerSheet: 10,
    cols: 2,
    rows: 5,
    marginLeftIn: 0.16,
    marginTopIn: 0.5,
    pitchXIn: 4.19,
    pitchYIn: 2.0,
    shape: 'rect',
    compatibleSkus: 'Avery 5163 / 8163 / 5523 Waterproof / 94207 (10 per sheet)',
    bestFor: '4 oz & 8 oz lotion bottles, beard oil dropper bottles, sugar scrub jars & bath salt pouches',
    recommendedStock: 'Avery 5523 Weatherproof Film or Gloss Poly for wet/oily bathroom use',
    uniqueIntro:
      'When your product formula includes 12+ botanical oils, emulsifiers, and preservatives plus usage directions and MoCRA contact details, Avery 5163 (2" × 4") gives you effortless 2-column breathing room—brand showcase on the left, compliant INCI & batch panel on the right.',
    printTips: [
      'Use Avery 5523 (waterproof polyester, identical 2"×4" grid as 5163) for shower scrubs, beard oils, and liquid castile soaps.',
      'Select "Paper Type: Labels / Heavy Matte" in your printer driver so toner fuses permanently and never smudges.',
    ],
    faqs: [
      {
        q: 'Are Avery 5163 and 5523 the exact same dimensions?',
        a: 'Yes—both use the identical 2" × 4" 10-up US Letter layout (2 columns × 5 rows), with 5523 offering waterproof, oil-resistant film.',
      },
      {
        q: 'Will a 2" × 4" wrap fit a 2 oz amber dropper bottle?',
        a: 'A 2 oz Boston Round bottle has a ~4.6" circumference, so a 4" wide label wraps cleanly ~87% around with a sleek vertical amber glass gap.',
      },
    ],
  },
  {
    slug: 'thermal-2x3',
    name: '2" × 3" Direct Thermal Apothecary Roll Label (1-Up)',
    shortName: '2"×3" Thermal Roll',
    dimensionsIn: '2.0" × 3.0"',
    dimensionsMm: '50.8 × 76.2 mm',
    widthIn: 2.0,
    heightIn: 3.0,
    sheetName: '2" × 3" Thermal Roll (1-Up)',
    labelsPerSheet: 1,
    cols: 1,
    rows: 1,
    marginLeftIn: 0,
    marginTopIn: 0,
    pitchXIn: 2.0,
    pitchYIn: 3.0,
    shape: 'rect',
    compatibleSkus: 'Rollo, Munbyn, Nelko, Zebra, Phomemo 2×3" Direct Thermal Matte Rolls',
    bestFor: 'High-volume Etsy apothecary batches, minimalist black-on-cream/kraft skincare bottles & pouches',
    recommendedStock: 'BPA-free Waterproof Matte Direct Thermal BOPP or Thermal Kraft Rolls',
    uniqueIntro:
      'Zero ink cartridges, zero wasted half-sheets: 2" × 3" direct thermal labels let high-volume Etsy soap and skincare studios print exact batch quantities (3 labels or 300) in seconds with crisp, high-contrast apothecary typography and fresh batch/lot codes.',
    printTips: [
      'Choose the "Minimal Apothecary" monochrome theme in BalmLabel Studio for razor-sharp 203/300 DPI thermal printing with zero halftone muddiness.',
      'Set printer page size explicitly to 2.0" × 3.0" (50×76 mm) and print density to 10–12 for dark botanical borders.',
    ],
    faqs: [
      {
        q: 'Are direct thermal labels oil- and water-resistant for skincare?',
        a: 'Standard paper thermal labels darken when exposed to oil or heat, so always buy waterproof BOPP/synthetic direct thermal rolls for balms and oils.',
      },
      {
        q: 'Does BalmLabel export native 2" × 3" thermal PDF page size?',
        a: 'Yes—selecting 2" × 3" Thermal Roll exports a true 2×3 inch single-page PDF ready to send directly to Rollo, Munbyn, or Zebra drivers.',
      },
    ],
  },
];
