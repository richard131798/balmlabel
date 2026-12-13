export interface InciIngredient {
  common: string;
  aliases: string[];
  inciLeaveOn: string;
  inciSaponified?: string;
  category: 'base-oil' | 'butter-wax' | 'liquid-lye' | 'essential-oil' | 'clay-botanical' | 'active-preservative';
  note?: string;
}

export const INCI_DATABASE: InciIngredient[] = [
  // Base Oils
  { common: 'Olive Oil', aliases: ['extra virgin olive oil', 'evoo', 'pomace olive oil'], inciLeaveOn: 'Olea Europaea (Olive) Fruit Oil', inciSaponified: 'Sodium Olivate', category: 'base-oil' },
  { common: 'Coconut Oil', aliases: ['virgin coconut oil', 'refined coconut oil', '76 degree coconut oil'], inciLeaveOn: 'Cocos Nucifera (Coconut) Oil', inciSaponified: 'Sodium Cocoate', category: 'base-oil' },
  { common: 'Fractionated Coconut Oil', aliases: ['mct oil', 'caprylic capric triglyceride'], inciLeaveOn: 'Caprylic/Capric Triglyceride', category: 'base-oil' },
  { common: 'Castor Oil', aliases: ['organic castor oil'], inciLeaveOn: 'Ricinus Communis (Castor) Seed Oil', inciSaponified: 'Sodium Castorate', category: 'base-oil' },
  { common: 'Sweet Almond Oil', aliases: ['almond oil'], inciLeaveOn: 'Prunus Amygdalus Dulcis (Sweet Almond) Oil', inciSaponified: 'Sodium Sweet Almondate', category: 'base-oil' },
  { common: 'Jojoba Oil', aliases: ['golden jojoba oil', 'jojoba'], inciLeaveOn: 'Simmondsia Chinensis (Jojoba) Seed Oil', inciSaponified: 'Sodium Jojobate', category: 'base-oil' },
  { common: 'Avocado Oil', aliases: ['unrefined avocado oil'], inciLeaveOn: 'Persea Gratissima (Avocado) Oil', inciSaponified: 'Sodium Avocadoate', category: 'base-oil' },
  { common: 'Sunflower Oil', aliases: ['high oleic sunflower oil', 'sunflower seed oil'], inciLeaveOn: 'Helianthus Annuus (Sunflower) Seed Oil', inciSaponified: 'Sodium Sunflowerseedate', category: 'base-oil' },
  { common: 'Grapeseed Oil', aliases: ['grape seed oil'], inciLeaveOn: 'Vitis Vinifera (Grape) Seed Oil', inciSaponified: 'Sodium Grapeseedate', category: 'base-oil' },
  { common: 'Argan Oil', aliases: ['moroccan argan oil'], inciLeaveOn: 'Argania Spinosa (Argan) Kernel Oil', category: 'base-oil' },
  { common: 'Rosehip Oil', aliases: ['rosehip seed oil'], inciLeaveOn: 'Rosa Canina (Rosehip) Fruit Oil', category: 'base-oil' },
  { common: 'Hemp Seed Oil', aliases: ['hemp oil'], inciLeaveOn: 'Cannabis Sativa (Hemp) Seed Oil', inciSaponified: 'Sodium Hempseedate', category: 'base-oil' },
  { common: 'Apricot Kernel Oil', aliases: ['apricot oil'], inciLeaveOn: 'Prunus Armeniaca (Apricot) Kernel Oil', category: 'base-oil' },
  { common: 'Palm Oil', aliases: ['sustainable palm oil', 'rspo palm oil'], inciLeaveOn: 'Elaeis Guineensis (Palm) Oil', inciSaponified: 'Sodium Palmate', category: 'base-oil' },
  { common: 'Palm Kernel Oil', aliases: ['pko'], inciLeaveOn: 'Elaeis Guineensis (Palm) Kernel Oil', inciSaponified: 'Sodium Palm Kernelate', category: 'base-oil' },
  { common: 'Babassu Oil', aliases: ['babassu'], inciLeaveOn: 'Orbignya Oleifera (Babassu) Seed Oil', inciSaponified: 'Sodium Babassuate', category: 'base-oil' },
  { common: 'Rice Bran Oil', aliases: ['rice oil'], inciLeaveOn: 'Oryza Sativa (Rice) Bran Oil', inciSaponified: 'Sodium Ricebranate', category: 'base-oil' },
  { common: 'Safflower Oil', aliases: ['high oleic safflower oil'], inciLeaveOn: 'Carthamus Tinctorius (Safflower) Seed Oil', inciSaponified: 'Sodium Safflowerate', category: 'base-oil' },
  { common: 'Meadowfoam Seed Oil', aliases: ['meadowfoam oil'], inciLeaveOn: 'Limnanthes Alba (Meadowfoam) Seed Oil', category: 'base-oil' },
  { common: 'Tamanu Oil', aliases: ['tamanu'], inciLeaveOn: 'Calophyllum Inophyllum (Tamanu) Seed Oil', category: 'base-oil' },
  { common: 'Sea Buckthorn Oil', aliases: ['sea buckthorn'], inciLeaveOn: 'Hippophae Rhamnoides (Sea Buckthorn) Oil', category: 'base-oil' },
  { common: 'Neem Oil', aliases: ['neem'], inciLeaveOn: 'Melia Azadirachta (Neem) Seed Oil', category: 'base-oil' },
  { common: 'Squalane', aliases: ['olive squalane', 'sugarcane squalane'], inciLeaveOn: 'Squalane', category: 'base-oil' },

  // Butters, Waxes & Animal Fats
  { common: 'Shea Butter', aliases: ['unrefined shea butter', 'raw shea butter', 'refined shea butter'], inciLeaveOn: 'Butyrospermum Parkii (Shea) Butter', inciSaponified: 'Sodium Shea Butterate', category: 'butter-wax' },
  { common: 'Cocoa Butter', aliases: ['cacao butter', 'deodorized cocoa butter'], inciLeaveOn: 'Theobroma Cacao (Cocoa) Seed Butter', inciSaponified: 'Sodium Cocoa Butterate', category: 'butter-wax' },
  { common: 'Mango Butter', aliases: ['mango seed butter'], inciLeaveOn: 'Mangifera Indica (Mango) Seed Butter', inciSaponified: 'Sodium Mangoseedate', category: 'butter-wax' },
  { common: 'Kokum Butter', aliases: ['kokum'], inciLeaveOn: 'Garcinia Indica (Kokum) Seed Butter', category: 'butter-wax' },
  { common: 'Beef Tallow', aliases: ['grass-fed tallow', 'grass fed beef tallow', 'tallow', 'suet tallow'], inciLeaveOn: 'Adeps Bovis (Tallow)', inciSaponified: 'Sodium Tallowate', category: 'butter-wax', note: 'FDA 21 CFR 701 accepts Tallow or Adeps Bovis (Tallow).' },
  { common: 'Lard', aliases: ['pork lard'], inciLeaveOn: 'Adeps Suillus (Lard)', inciSaponified: 'Sodium Lardate', category: 'butter-wax' },
  { common: 'Beeswax', aliases: ['yellow beeswax', 'white beeswax', 'raw beeswax'], inciLeaveOn: 'Cera Alba (Beeswax)', category: 'butter-wax' },
  { common: 'Candelilla Wax', aliases: ['candelilla'], inciLeaveOn: 'Euphorbia Cerifera (Candelilla) Wax', category: 'butter-wax' },
  { common: 'Carnauba Wax', aliases: ['carnauba'], inciLeaveOn: 'Copernicia Cerifera (Carnauba) Wax', category: 'butter-wax' },
  { common: 'Lanolin', aliases: ['anhydrous lanolin'], inciLeaveOn: 'Lanolin', category: 'butter-wax' },

  // Liquids, Milks & Alkalis
  { common: 'Distilled Water', aliases: ['water', 'purified water', 'aqua'], inciLeaveOn: 'Aqua (Water)', inciSaponified: 'Aqua (Water)', category: 'liquid-lye' },
  { common: 'Goat Milk', aliases: ['fresh goat milk', 'goat milk powder'], inciLeaveOn: 'Caprae Lac (Goat Milk)', inciSaponified: 'Caprae Lac (Goat Milk)', category: 'liquid-lye' },
  { common: 'Oat Milk', aliases: ['colloidal oat milk'], inciLeaveOn: 'Avena Sativa (Oat) Kernel Extract', category: 'liquid-lye' },
  { common: 'Aloe Vera Juice', aliases: ['aloe vera gel', 'aloe juice'], inciLeaveOn: 'Aloe Barbadensis Leaf Juice', category: 'liquid-lye' },
  { common: 'Witch Hazel', aliases: ['witch hazel distillate'], inciLeaveOn: 'Hamamelis Virginiana (Witch Hazel) Water', category: 'liquid-lye' },
  { common: 'Rose Water', aliases: ['rose hydrosol'], inciLeaveOn: 'Rosa Damascena Flower Water', category: 'liquid-lye' },
  { common: 'Sodium Hydroxide', aliases: ['lye', 'naoh', 'caustic soda'], inciLeaveOn: 'Sodium Hydroxide', inciSaponified: '', category: 'liquid-lye', note: 'Consumed during saponification when declaring finished salts (Sodium Olivate, etc.).' },
  { common: 'Potassium Hydroxide', aliases: ['koh', 'liquid soap lye'], inciLeaveOn: 'Potassium Hydroxide', inciSaponified: '', category: 'liquid-lye' },
  { common: 'Glycerin', aliases: ['vegetable glycerin', 'glycerine'], inciLeaveOn: 'Glycerin', inciSaponified: 'Glycerin', category: 'liquid-lye' },

  // Essential Oils & Fragrances
  { common: 'Lavender Essential Oil', aliases: ['lavender oil', 'lavender eo'], inciLeaveOn: 'Lavandula Angustifolia (Lavender) Oil', category: 'essential-oil' },
  { common: 'Peppermint Essential Oil', aliases: ['peppermint oil', 'peppermint eo'], inciLeaveOn: 'Mentha Piperita (Peppermint) Oil', category: 'essential-oil' },
  { common: 'Tea Tree Essential Oil', aliases: ['tea tree oil', 'tea tree eo'], inciLeaveOn: 'Melaleuca Alternifolia (Tea Tree) Leaf Oil', category: 'essential-oil' },
  { common: 'Eucalyptus Essential Oil', aliases: ['eucalyptus oil', 'eucalyptus eo'], inciLeaveOn: 'Eucalyptus Globulus Leaf Oil', category: 'essential-oil' },
  { common: 'Sweet Orange Essential Oil', aliases: ['orange essential oil', 'orange oil'], inciLeaveOn: 'Citrus Aurantium Dulcis (Orange) Peel Oil', category: 'essential-oil' },
  { common: 'Lemon Essential Oil', aliases: ['lemon oil'], inciLeaveOn: 'Citrus Limon (Lemon) Peel Oil', category: 'essential-oil' },
  { common: 'Rosemary Essential Oil', aliases: ['rosemary oil'], inciLeaveOn: 'Rosmarinus Officinalis (Rosemary) Leaf Oil', category: 'essential-oil' },
  { common: 'Cedarwood Essential Oil', aliases: ['cedarwood oil'], inciLeaveOn: 'Cedrus Atlantica (Cedarwood) Bark Oil', category: 'essential-oil' },
  { common: 'Frankincense Essential Oil', aliases: ['frankincense oil'], inciLeaveOn: 'Boswellia Carterii (Frankincense) Oil', category: 'essential-oil' },
  { common: 'Lemongrass Essential Oil', aliases: ['lemongrass oil'], inciLeaveOn: 'Cymbopogon Schoenanthus (Lemongrass) Oil', category: 'essential-oil' },
  { common: 'Chamomile Essential Oil', aliases: ['roman chamomile oil'], inciLeaveOn: 'Anthemis Nobilis (Chamomile) Flower Oil', category: 'essential-oil' },
  { common: 'Bergamot Essential Oil', aliases: ['bergamot oil'], inciLeaveOn: 'Citrus Aurantium Bergamia (Bergamot) Fruit Oil', category: 'essential-oil' },
  { common: 'Fragrance Oil', aliases: ['fragrance', 'parfum', 'phthalate-free fragrance'], inciLeaveOn: 'Parfum (Fragrance)', category: 'essential-oil', note: 'US FDA allows "Fragrance"; EU/UK also requires allergen breakout above threshold.' },
  { common: 'Flavor Oil', aliases: ['lip balm flavor oil', 'natural flavor'], inciLeaveOn: 'Aroma (Flavor)', category: 'essential-oil' },

  // Clays, Salts, Exfoliants & Botanicals
  { common: 'Kaolin Clay', aliases: ['white kaolin clay', 'white clay'], inciLeaveOn: 'Kaolin', category: 'clay-botanical' },
  { common: 'Bentonite Clay', aliases: ['bentonite'], inciLeaveOn: 'Bentonite', category: 'clay-botanical' },
  { common: 'French Green Clay', aliases: ['green clay', 'illite'], inciLeaveOn: 'Montmorillonite (French Green Clay)', category: 'clay-botanical' },
  { common: 'Activated Charcoal', aliases: ['bamboo charcoal', 'charcoal powder'], inciLeaveOn: 'Charcoal Powder', category: 'clay-botanical' },
  { common: 'Colloidal Oatmeal', aliases: ['oats', 'oat flour', 'oatmeal'], inciLeaveOn: 'Avena Sativa (Oat) Kernel Flour', category: 'clay-botanical' },
  { common: 'Raw Honey', aliases: ['honey', 'manuka honey'], inciLeaveOn: 'Mel (Honey)', category: 'clay-botanical' },
  { common: 'Calendula Petals', aliases: ['calendula extract', 'calendula'], inciLeaveOn: 'Calendula Officinalis Flower', category: 'clay-botanical' },
  { common: 'Arrowroot Powder', aliases: ['arrowroot'], inciLeaveOn: 'Maranta Arundinacea (Arrowroot) Root Powder', category: 'clay-botanical' },
  { common: 'Baking Soda', aliases: ['sodium bicarbonate'], inciLeaveOn: 'Sodium Bicarbonate', category: 'clay-botanical' },
  { common: 'Citric Acid', aliases: ['citric acid powder'], inciLeaveOn: 'Citric Acid', category: 'clay-botanical' },
  { common: 'Epsom Salt', aliases: ['magnesium sulfate'], inciLeaveOn: 'Magnesium Sulfate', category: 'clay-botanical' },
  { common: 'Sea Salt', aliases: ['himalayan pink salt', 'dead sea salt', 'sodium chloride'], inciLeaveOn: 'Maris Sal (Sea Salt)', category: 'clay-botanical' },
  { common: 'Cane Sugar', aliases: ['sugar', 'organic cane sugar', 'brown sugar'], inciLeaveOn: 'Sucrose', category: 'clay-botanical' },
  { common: 'Mica', aliases: ['cosmetic mica', 'mica powder'], inciLeaveOn: 'Mica', category: 'clay-botanical' },
  { common: 'Titanium Dioxide', aliases: ['ci 77891'], inciLeaveOn: 'Titanium Dioxide (CI 77891)', category: 'clay-botanical' },
  { common: 'Zinc Oxide', aliases: ['non-nano zinc oxide'], inciLeaveOn: 'Zinc Oxide', category: 'clay-botanical', note: 'Avoid SPF/sunscreen drug claims unless registered as an OTC drug.' },

  // Actives, Surfactants & Preservatives
  { common: 'Vitamin E', aliases: ['vitamin e oil', 'tocopherol', 't-50 vitamin e'], inciLeaveOn: 'Tocopherol', category: 'active-preservative' },
  { common: 'Sodium Cocoyl Isethionate', aliases: ['sci', 'sci noodles', 'sci powder'], inciLeaveOn: 'Sodium Cocoyl Isethionate', category: 'active-preservative' },
  { common: 'Cocamidopropyl Betaine', aliases: ['capb'], inciLeaveOn: 'Cocamidopropyl Betaine', category: 'active-preservative' },
  { common: 'BTMS-50', aliases: ['btms 50', 'conditioning emulsifier'], inciLeaveOn: 'Behentrimonium Methosulfate (and) Cetyl Alcohol (and) Butylene Glycol', category: 'active-preservative' },
  { common: 'Emulsifying Wax NF', aliases: ['ewax', 'e-wax'], inciLeaveOn: 'Cetearyl Alcohol (and) Polysorbate 60', category: 'active-preservative' },
  { common: 'Cetyl Alcohol', aliases: ['cetyl'], inciLeaveOn: 'Cetyl Alcohol', category: 'active-preservative' },
  { common: 'Stearic Acid', aliases: ['stearic'], inciLeaveOn: 'Stearic Acid', category: 'active-preservative' },
  { common: 'Magnesium Chloride', aliases: ['magnesium flakes'], inciLeaveOn: 'Magnesium Chloride', category: 'active-preservative' },
  { common: 'Panthenol', aliases: ['vitamin b5', 'dl-panthenol'], inciLeaveOn: 'Panthenol', category: 'active-preservative' },
  { common: 'Optiphen Plus', aliases: ['optiphen'], inciLeaveOn: 'Phenoxyethanol, Caprylyl Glycol, Sorbic Acid', category: 'active-preservative' },
  { common: 'Geogard ECT', aliases: ['preservative eco'], inciLeaveOn: 'Benzyl Alcohol, Salicylic Acid, Glycerin, Sorbic Acid', category: 'active-preservative' },
  { common: 'Sodium Lactate', aliases: ['sodium lactate 60%'], inciLeaveOn: 'Sodium Lactate', category: 'active-preservative' },
  { common: 'Polysorbate 80', aliases: ['poly 80'], inciLeaveOn: 'Polysorbate 80', category: 'active-preservative' },
];

export type InciMode = 'leave-on' | 'saponified-inci' | 'saponified-common';

export function convertToInci(raw: string, mode: InciMode = 'leave-on'): {
  formatted: string;
  matchedCount: number;
  unmatched: string[];
  notes: string[];
} {
  const tokens = raw
    .split(/[\n,;]+/)
    .map((t) => t.replace(/\([^)]*\)/g, '').replace(/\d+(?:\.\d+)?\s*%/g, '').trim())
    .filter(Boolean);

  const out: string[] = [];
  const unmatched: string[] = [];
  const notes: string[] = [];
  let matchedCount = 0;

  for (const tok of tokens) {
    const lc = tok.toLowerCase();
    const hit = INCI_DATABASE.find(
      (item) =>
        item.common.toLowerCase() === lc ||
        item.inciLeaveOn.toLowerCase() === lc ||
        (item.inciSaponified && item.inciSaponified.toLowerCase() === lc) ||
        item.aliases.some((a) => a.toLowerCase() === lc)
    );
    if (!hit) {
      out.push(tok);
      unmatched.push(tok);
      continue;
    }
    matchedCount++;
    if (hit.note && !notes.includes(hit.note)) notes.push(hit.note);

    if (mode === 'saponified-inci') {
      if (hit.inciSaponified === '') continue; // Sodium/Potassium Hydroxide consumed
      out.push(hit.inciSaponified || hit.inciLeaveOn);
    } else if (mode === 'saponified-common') {
      if (hit.inciSaponified === '') continue;
      if (hit.inciSaponified) out.push(`Saponified ${hit.common}`);
      else out.push(hit.common);
    } else {
      out.push(hit.inciLeaveOn);
    }
  }

  const deduped = Array.from(new Set(out));
  return {
    formatted: deduped.join(', '),
    matchedCount,
    unmatched,
    notes,
  };
}
