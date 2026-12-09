import { ClientReview, Product, ProductCategory } from '../types/store';

export const BRAND_LOGO_URL = '/assets/aistudio/logo-2_05f3ba38.webp';

export const CATEGORIES: Array<'All Collections' | ProductCategory> = [
  'All Collections',
  'Braided Rope',
  'Handwoven Wicker',
  'Garden Parasols',
  'Cast Aluminium',
];

export const FREE_SHIPPING_THRESHOLD_INR = 50000;

export const PRODUCTS: Product[] = [
  {
    id: 'ae-rope-swing-01',
    sku: 'AE-BR-104',
    name: 'Udaipur Braided Rope Swing',
    category: 'Braided Rope',
    subtitle: 'Free-standing twin-arch patio swing',
    priceInr: 58900,
    compareAtInr: 72000,
    dimensions: '148 × 112 × 192 cm',
    seatingCapacity: '2 Adults (240 kg rated)',
    leadTime: 'Dispatches in 5–7 days',
    warranty: '5-Year Frame & Weave Warranty',
    featured: true,
    image: '/src/assets/images/product_braided_rope_swing_1796718522777.jpg',
    frameSwatches: [
      { id: 'matte-charcoal', name: 'Matte Charcoal', hex: '#262523' },
      { id: 'warm-taupe', name: 'Warm Taupe Rope', hex: '#8D7D6B' },
      { id: 'bronze-oxide', name: 'Architectural Bronze', hex: '#5A4634' },
    ],
    fabricSwatches: [
      { id: 'ivory-linen', name: 'Ivory Outdoor Linen', hex: '#EFECE6' },
      { id: 'sand-oat', name: 'Sandstone Oat', hex: '#D6CCB9' },
      { id: 'sage-moss', name: 'Olive Moss', hex: '#6E745E' },
    ],
    highlights: [
      'Marine-grade 12mm olefin braided cord, UV-stabilized for 4,000+ sun hours',
      'Heavy-gauge powder-coated aluminium cantilever stand with rustproof hardware',
      'Quick-dry reticulated foam core wrapped in water-repellent Sunbrella fabric',
    ],
    description:
      'Engineered for balconies, verandas, and resort pool decks, the Udaipur Swing pairs hand-tensioned braided rope acoustics with a balanced freestanding aluminium frame.',
  },
  {
    id: 'ae-rope-sofa-02',
    sku: 'AE-BR-208',
    name: 'Alibaug Teak & Rope Lounge Set',
    category: 'Braided Rope',
    subtitle: '4-piece sofa, chaise, armchair & coffee table',
    priceInr: 148500,
    compareAtInr: 179000,
    dimensions: 'Sofa 245 × 88 × 76 cm · Table 110 × 65 cm',
    seatingCapacity: '5–6 Guests',
    leadTime: 'Dispatches in 7–10 days',
    warranty: '5-Year Structural Warranty',
    featured: true,
    image: '/src/assets/images/product_rope_sofa_set_1796718525227.jpg',
    frameSwatches: [
      { id: 'teak-charcoal', name: 'Natural Teak & Charcoal Rope', hex: '#9B764E' },
      { id: 'smoked-oak', name: 'Smoked Teak & Slate', hex: '#4D4742' },
    ],
    fabricSwatches: [
      { id: 'oatmeal-canvas', name: 'Oatmeal Canvas', hex: '#E4DEC9' },
      { id: 'stone-grey', name: 'Limestone Grey', hex: '#B9B5AC' },
      { id: 'terracotta-earth', name: 'Raw Sienna', hex: '#9D6249' },
    ],
    highlights: [
      'Seasoned Burma-grade teak armrests with concealed aluminium chassis',
      'Hand-knotted double-weave polyester-olefin rope dries within 25 minutes after rain',
      'Zippered removable cushion covers for effortless seasonal laundering',
    ],
    description:
      'Designed for coastal sea breeze and monsoon endurance. Low architectural sightlines frame lawns and sea-facing decks with warm timber tactility.',
  },
  {
    id: 'ae-wicker-daybed-03',
    sku: 'AE-WK-312',
    name: 'Goa Resort Canopy Daybed',
    category: 'Handwoven Wicker',
    subtitle: 'Four-poster sun lounger with reclining backrests',
    priceInr: 164000,
    compareAtInr: 198000,
    dimensions: '215 × 175 × 208 cm',
    seatingCapacity: '2–3 Loungers',
    leadTime: 'Made to order · 12 days',
    warranty: '5-Year UV Weave Guarantee',
    featured: true,
    image: '/src/assets/images/product_wicker_daybed_1796718525287.jpg',
    frameSwatches: [
      { id: 'driftwood-wicker', name: 'Driftwood Resin Wicker', hex: '#A18E74' },
      { id: 'espresso-wicker', name: 'Espresso Java Weave', hex: '#3D3128' },
    ],
    fabricSwatches: [
      { id: 'resort-ivory', name: 'Resort Ivory Drapery', hex: '#F3EFE6' },
      { id: 'linen-taupe', name: 'Warm Sand', hex: '#CFC4B0' },
    ],
    highlights: [
      'All-weather virgin HDPE Viro wicker handwoven over TIG-welded aluminium',
      '5-position dual hydraulic recline backrest with tie-back Sunbrella curtains',
      'Includes matching woven side valet table for poolside refreshments',
    ],
    description:
      'A hospitality-grade sanctuary built for private villas, boutique resorts, and rooftop terraces. Withstands coastal humidity without cracking, peeling, or fading.',
  },
  {
    id: 'ae-parasol-cantilever-04',
    sku: 'AE-GP-401',
    name: 'Jodhpur 360° Cantilever Parasol',
    category: 'Garden Parasols',
    subtitle: 'Side-pole architectural shade with granite base',
    priceInr: 46500,
    compareAtInr: 56000,
    dimensions: '300 × 300 × 268 cm Span',
    seatingCapacity: 'Shades 6–8 Seater Dining',
    leadTime: 'Dispatches in 3–5 days',
    warranty: '3-Year Canopy & Crank Warranty',
    featured: true,
    image: '/src/assets/images/product_cantilever_parasol_1796718525879.jpg',
    frameSwatches: [
      { id: 'anthracite-alu', name: 'Anthracite Powder Coat', hex: '#2D2E30' },
      { id: 'teak-finish', name: 'Anodized Champagne', hex: '#8F826E' },
    ],
    fabricSwatches: [
      { id: 'warm-stone', name: 'Warm Stone 320gsm', hex: '#BEB19E' },
      { id: 'chalk-white', name: 'Chalk Canvas', hex: '#EBE8E0' },
      { id: 'forest-olive', name: 'Botanical Olive', hex: '#525A47' },
    ],
    highlights: [
      '360-degree foot-pedal rotation and 5-angle vertical tilt for full-day sun tracking',
      '320gsm solution-dyed acrylic canopy blocks 98% UV rays (UPF 50+)',
      'Double wind-vented top tier engineered for gusts up to 45 km/h',
    ],
    description:
      'Unobstructed dining and lounge shade without a center pole. Engineered with smooth German-grade crank gearing and a weighted rolling stone base.',
  },
  {
    id: 'ae-cast-dining-05',
    sku: 'AE-CA-502',
    name: 'Lutyens Cast Aluminium 6-Seater',
    category: 'Cast Aluminium',
    subtitle: 'Lattice outdoor dining table & 6 sculpted armchairs',
    priceInr: 118000,
    compareAtInr: 142000,
    dimensions: 'Table 185 × 102 × 74 cm',
    seatingCapacity: '6 Guests',
    leadTime: 'Dispatches in 5–8 days',
    warranty: '10-Year Zero-Rust Guarantee',
    featured: true,
    image: '/src/assets/images/product_cast_aluminium_dining_1796718525466.jpg',
    frameSwatches: [
      { id: 'antique-bronze', name: 'Hand-Brushed Antique Bronze', hex: '#3B3028' },
      { id: 'obsidian-iron', name: 'Matte Obsidian', hex: '#1C1B1A' },
      { id: 'heritage-pewter', name: 'Aged Pewter', hex: '#63615C' },
    ],
    fabricSwatches: [
      { id: 'cream-piped', name: 'Cream Piped Seat Cushion', hex: '#EFECE4' },
      { id: 'graphite-weave', name: 'Graphite Outdoor Weave', hex: '#4B4C4E' },
    ],
    highlights: [
      '100% solid sand-cast aluminium—never rusts like wrought iron in heavy monsoons',
      'Integrated center umbrella grommet with flush brass cap',
      'Micro-textured multi-stage outdoor powder coat resists chips and scratches',
    ],
    description:
      'Timeless veranda dining heritage with zero maintenance. Lightweight enough to rearrange yet anchored solidly against garden winds.',
  },
  {
    id: 'ae-courtyard-sectional-06',
    sku: 'AE-BR-605',
    name: 'Jaipur Courtyard L-Sectional Set',
    category: 'Braided Rope',
    subtitle: 'Modular L-sofa, lounge chair & travertine coffee table',
    priceInr: 186000,
    compareAtInr: 224000,
    dimensions: '310 × 240 × 76 cm',
    seatingCapacity: '7–8 Guests',
    leadTime: 'Made to order · 10–14 days',
    warranty: '5-Year Full Outdoor Warranty',
    featured: true,
    image: '/src/assets/images/hero_alfresco_terrace_1796718524671.jpg',
    frameSwatches: [
      { id: 'charcoal-teak', name: 'Deep Charcoal & Warm Teak', hex: '#2D2B29' },
      { id: 'sand-teak', name: 'Desert Rope & Natural Teak', hex: '#9A8772' },
    ],
    fabricSwatches: [
      { id: 'travertine-ivory', name: 'Travertine Ivory', hex: '#EDE8DF' },
      { id: 'dune-linen', name: 'Dune Textured Linen', hex: '#D3C7B5' },
    ],
    highlights: [
      'Modular corner and armless bays adapt cleanly to L or U terrace layouts',
      'Paired with a honed raw-edge travertine centerpiece table',
      'Ideal for luxury residences, farmhouse lawns, and hotel sky lounges',
    ],
    description:
      'Our flagship architectural lounge ensemble. Combines taut vertical braided rope tensioning, warm teak joinery, and deep-seat outdoor hospitality cushions.',
  },
  {
    id: 'ae-wicker-swing-07',
    sku: 'AE-WK-319',
    name: 'Coorg Handwoven Wicker Rocker',
    category: 'Handwoven Wicker',
    subtitle: 'Cocoon outdoor swing & gentle patio rocker',
    priceInr: 34500,
    compareAtInr: 42000,
    dimensions: '105 × 98 × 198 cm',
    seatingCapacity: '1 Adult (150 kg rated)',
    leadTime: 'Dispatches in 3–5 days',
    warranty: '3-Year Weave & Stand Warranty',
    featured: false,
    blueprintKind: 'wicker-swing',
    frameSwatches: [
      { id: 'walnut-wicker', name: 'Walnut Brown Wicker', hex: '#5D4331' },
      { id: 'ash-grey', name: 'Coastal Ash', hex: '#88837C' },
    ],
    fabricSwatches: [
      { id: 'pearl-tuft', name: 'Pearl Tufted Cushion', hex: '#F2EFE9' },
      { id: 'terracotta-tuft', name: 'Spiced Terracotta', hex: '#A45A41' },
    ],
    highlights: [
      'Ergonomic cocoon basket weave for compact city balconies and verandas',
      'Reinforced C-base steel & aluminium powder-coated suspension stand',
    ],
    description:
      'A best-selling balcony retreat crafted with dense flat-and-round synthetic rattan weave and oversized wrap-around pillows.',
  },
  {
    id: 'ae-parasol-multilayer-08',
    sku: 'AE-GP-410',
    name: 'Udaivilas Multi-Layer Garden Umbrella',
    category: 'Garden Parasols',
    subtitle: 'Double-tier vented centre-pole architectural parasol',
    priceInr: 28900,
    compareAtInr: 35500,
    dimensions: '275 cm Octagonal · 255 cm Height',
    seatingCapacity: 'Fits Dining & Poolside Loungers',
    leadTime: 'Dispatches in 2–4 days',
    warranty: '3-Year Frame & Fabric Warranty',
    featured: false,
    blueprintKind: 'centre-parasol',
    frameSwatches: [
      { id: 'teak-pole', name: 'Hardwood Teak Mast', hex: '#7E5D3B' },
      { id: 'charcoal-pole', name: 'Matte Black Aluminium', hex: '#222120' },
    ],
    fabricSwatches: [
      { id: 'ecru-canvas', name: 'Royal Ecru', hex: '#EBE5D8' },
      { id: 'emerald-canopy', name: 'Heritage Hunter Green', hex: '#2F4838' },
    ],
    highlights: [
      'Pagoda-inspired dual-tier air vent reduces heat buildup underneath by 6°C',
      'Marine brass pulley & pin-lock mechanism for quick opening',
    ],
    description:
      'Built for café courtyards, poolside loungers, and 4–6 seater dining tables requiring crisp axial shade.',
  },
  {
    id: 'ae-rope-bar-09',
    sku: 'AE-BR-702',
    name: 'Bandra Braided Rope Bar Set',
    category: 'Braided Rope',
    subtitle: 'Slatted teak bar table + 4 high-back rope stools',
    priceInr: 92000,
    compareAtInr: 112000,
    dimensions: 'Table 160 × 70 × 104 cm · Stool 75 cm SH',
    seatingCapacity: '4 Guests',
    leadTime: 'Dispatches in 6–8 days',
    warranty: '5-Year Commercial Bar Warranty',
    featured: false,
    blueprintKind: 'rope-bar-set',
    frameSwatches: [
      { id: 'charcoal-rope', name: 'Graphite Rope & Stainless Footrest', hex: '#2B2B2B' },
      { id: 'khaki-rope', name: 'Sand Rope & Matte Black', hex: '#9D8E78' },
    ],
    fabricSwatches: [
      { id: 'linen-pad', name: 'Charcoal Seat Pad', hex: '#3D3D3D' },
      { id: 'sand-pad', name: 'Oatmeal Seat Pad', hex: '#DDD6C7' },
    ],
    highlights: [
      'Commercial hospitality durability for rooftop bars and terrace kitchens',
      'Brushed 304 stainless steel kickplates resist scuffing',
    ],
    description:
      'Elevated open-air dining ergonomics with tactile rope-wrapped lumbar curves and weather-sealed timber bar top.',
  },
  {
    id: 'ae-cast-bistro-10',
    sku: 'AE-CA-515',
    name: 'Panchgani Cast Aluminium Bistro Set',
    category: 'Cast Aluminium',
    subtitle: 'Round filigree garden table & 2 armchairs',
    priceInr: 44500,
    compareAtInr: 53000,
    dimensions: 'Table Ø 90 × 74 cm',
    seatingCapacity: '2–3 Guests',
    leadTime: 'Dispatches in 3–5 days',
    warranty: '10-Year Zero-Rust Guarantee',
    featured: false,
    blueprintKind: 'cast-bistro',
    frameSwatches: [
      { id: 'bronze-patina', name: 'Antique Bronze', hex: '#44362B' },
      { id: 'ivory-enamel', name: 'Vintage Chalk White', hex: '#EAE7DF' },
    ],
    fabricSwatches: [
      { id: 'ecru-seat', name: 'Ecru Tie-On Pad', hex: '#F0ECE3' },
      { id: 'olive-seat', name: 'Sage Stripe Pad', hex: '#717B64' },
    ],
    highlights: [
      'Compact 90 cm footprint tailored for apartment balconies and tea lawns',
      'Zero rust or peeling across coastal humidity and peak summer heat',
    ],
    description:
      'Morning coffee and evening tea proportioning with ornate cast botanical metalwork and effortless year-round placement.',
  },
  {
    id: 'ae-wicker-dining-11',
    sku: 'AE-WK-324',
    name: 'Alibaug Wicker Garden Dining Set',
    category: 'Handwoven Wicker',
    subtitle: 'Tempered-glass oval table & 6 woven armchairs',
    priceInr: 108000,
    compareAtInr: 130000,
    dimensions: 'Table 200 × 100 × 75 cm',
    seatingCapacity: '6 Guests',
    leadTime: 'Dispatches in 6–9 days',
    warranty: '5-Year Structure & Weave Warranty',
    featured: false,
    blueprintKind: 'wicker-dining',
    frameSwatches: [
      { id: 'natural-rattan', name: 'Honey Rattan Tone', hex: '#A58055' },
      { id: 'espresso-tone', name: 'Deep Espresso', hex: '#382C24' },
    ],
    fabricSwatches: [
      { id: 'beige-wash', name: 'Washed Beige', hex: '#E4DACB' },
      { id: 'slate-blue', name: 'Coastal Slate', hex: '#5D6C78' },
    ],
    highlights: [
      '10mm toughened ceramic-frit glass top cleans in one wipe',
      'Stackable ergonomic armchairs save storage space off-season',
    ],
    description:
      'Built for long family brunches outdoors. Combines light-filtering resin wicker aprons with wipe-clean toughened glass.',
  },
  {
    id: 'ae-occasional-chair-12',
    sku: 'AE-BR-801',
    name: 'Kochi Rope & Cord Occasional Pair',
    category: 'Braided Rope',
    subtitle: 'Set of 2 sculpted accent lounge chairs + side stool',
    priceInr: 52000,
    compareAtInr: 64000,
    dimensions: '74 × 78 × 79 cm (Each)',
    seatingCapacity: '2 Guests',
    leadTime: 'Dispatches in 4–6 days',
    warranty: '5-Year Structural Warranty',
    featured: false,
    blueprintKind: 'occasional-chair',
    frameSwatches: [
      { id: 'teak-black', name: 'Matte Black & Olive Cord', hex: '#353B33' },
      { id: 'warm-clay', name: 'Champagne & Taupe Cord', hex: '#9E8B78' },
    ],
    fabricSwatches: [
      { id: 'canvas-cream', name: 'Natural Cream', hex: '#EFEAE0' },
      { id: 'charcoal-weave', name: 'Anthracite Weave', hex: '#3A3A38' },
    ],
    highlights: [
      'Deep raked lounge pitch designed for balconies, verandahs & reading nooks',
      'Lightweight yet hurricane-stable solid aluminium frame',
    ],
    description:
      'Versatile indoor-outdoor accent seating that pairs effortlessly with living rooms, sunroom corners, or poolside decks.',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'review-rohit',
    author: 'Rohit Mehra',
    role: 'Resort Owner',
    location: 'Goa',
    projectType: '24-Villa Coastal Resort',
    purchasedSet: 'Goa Resort Canopy Daybeds & Rope Sectionals',
    quote:
      'Furnishing 24 poolside decks right before peak monsoon season seemed daunting, but Alfresco Edition customized the wicker tones and marine fabrics to match our laterite architecture and delivered every set ahead of handover.',
  },
  {
    id: 'review-ananya',
    author: 'Ananya Verma',
    role: 'Homeowner',
    location: 'Delhi NCR',
    projectType: 'Terrace & Lawn Residence',
    purchasedSet: 'Udaipur Braided Rope Swing & Lutyens Cast Dining',
    quote:
      'Their team walked us through UV fade ratings and fabric samples before we finalized our terrace layout. Two summers and two monsoons later, the cushions and cast bronze dining set still look brand new.',
  },
  {
    id: 'review-vikram',
    author: 'Ar. Vikramaditya Rao',
    role: 'Principal Architect',
    location: 'Bengaluru',
    projectType: 'Hospitality & Luxury Villas',
    purchasedSet: 'Trade Account Partner · 14 Completed Projects',
    quote:
      'Consistent 18% GST invoicing, CAD dimension sheets, and flat 20% trade pricing make specifying outdoor furniture straightforward for our residential and club-house clients across South India.',
  },
];

export const PROOF_METRICS = [
  { value: '1', label: 'Unified Vision for Open-Air Living' },
  { value: '5,000+', label: 'Clients & Homes Furnished' },
  { value: '5', label: 'In-House Outdoor Craft Collections' },
  { value: '700+', label: 'Designers & Architects Partnered' },
  { value: '15+', label: 'UV & Weather Certifications' },
  { value: '4', label: 'National Outdoor Design Awards' },
];

export const CATEGORY_SECTIONS: Array<{
  category: ProductCategory;
  pdfTitle: string;
  subtitle: string;
}> = [
  {
    category: 'Braided Rope',
    pdfTitle: 'Rope & Style: Where Comfort Meets Contemporary Design',
    subtitle:
      'Marine-grade 12mm olefin braided cord swings, courtyard sectionals, lounge sets, and outdoor bar seating engineered to dry fast after monsoon rain.',
  },
  {
    category: 'Handwoven Wicker',
    pdfTitle: 'Classic Comfort: Wicker Furniture That Never Goes Out of Style',
    subtitle:
      'All-weather virgin HDPE synthetic rattan handwoven over rustproof aluminium frames for poolside canopy daybeds, dining sets, and balcony rockers.',
  },
  {
    category: 'Garden Parasols',
    pdfTitle: 'Elevate Your Outdoors: Fashionable & Reliable Umbrellas for All Seasons',
    subtitle:
      '360° side-pole cantilever parasols and double-tier vented centre umbrellas in 320gsm solution-dyed UPF 50+ acrylic fabric.',
  },
  {
    category: 'Cast Aluminium',
    pdfTitle: 'Elegance in Cast Aluminium Furniture: Timeless Designs',
    subtitle:
      'Solid sand-cast heritage metalwork with multi-stage outdoor powder coating and a 10-year zero-rust structural guarantee.',
  },
];
