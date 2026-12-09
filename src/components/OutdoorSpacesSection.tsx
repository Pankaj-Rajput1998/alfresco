import React, { useMemo, useState } from 'react';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Ruler } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product } from '../types/store';
import { formatINR } from '../utils/formatters';

interface OutdoorSpacesSectionProps {
  onQuickView: (product: Product) => void;
  onAddBundleToBag: (products: Product[]) => void;
}

interface SpaceProfile {
  id: string;
  label: string;
  minSqFt: number;
  typicalSize: string;
  title: string;
  description: string;
  clearanceNote: string;
  productIds: [string, string];
  bundleDiscountPct: number;
  image: string;
}

const SPACE_PROFILES: SpaceProfile[] = [
  {
    id: 'balcony',
    label: 'City Balcony · 6×10 ft',
    minSqFt: 55,
    typicalSize: '60 – 95 sq ft',
    title: 'Compact Balcony Retreat',
    description:
      'Designed for high-rise apartment balconies where circulation space matters. Pair a sculptural swing or bistro table with slender-profile seating without blocking sliding balcony doors.',
    clearanceNote: 'Maintains 75 cm clear walkway along sliding glass doors.',
    productIds: ['ae-rope-swing-01', 'ae-cast-bistro-10'],
    bundleDiscountPct: 8,
    image: '/src/assets/images/product_braided_rope_swing_1796718522777.jpg',
  },
  {
    id: 'terrace',
    label: 'Rooftop Terrace · 14×18 ft',
    minSqFt: 180,
    typicalSize: '200 – 320 sq ft',
    title: 'Evening Rooftop Lounge',
    description:
      'Turn an open terrace into an outdoor living room. Low-slung teak and braided rope sectionals keep skyline sightlines open while resisting direct afternoon heat.',
    clearanceNote: 'Fits comfortably with perimeter planter border and side circulation.',
    productIds: ['ae-rope-sofa-02', 'ae-occasional-chair-12'],
    bundleDiscountPct: 10,
    image: '/src/assets/images/product_rope_sofa_set_1796718525227.jpg',
  },
  {
    id: 'courtyard',
    label: 'Garden Dining · 12×16 ft',
    minSqFt: 160,
    typicalSize: '180 – 280 sq ft',
    title: 'Shaded Al-Fresco Dining Courtyard',
    description:
      'Combine solid sand-cast aluminium dining comfort with our 360° side-pole cantilever parasol so noon brunch and twilight dinners stay shaded without a center pole obstruction.',
    clearanceNote: 'Allows 95 cm chair pull-back clearance on all four table sides.',
    productIds: ['ae-cast-dining-05', 'ae-parasol-cantilever-04'],
    bundleDiscountPct: 10,
    image: '/src/assets/images/product_cantilever_parasol_1796718525879.jpg',
  },
  {
    id: 'poolside',
    label: 'Pool Deck · 18×24 ft',
    minSqFt: 260,
    typicalSize: '300+ sq ft',
    title: 'Resort Poolside Sanctuary',
    description:
      'Hospitality-grade Sunbrella canopy daybeds paired with modular courtyard seating deliver five-star resort lounging with rapid 30-minute post-swim cushion drainage.',
    clearanceNote: 'Engineered with 120 cm wet-deck perimeter apron clearance.',
    productIds: ['ae-wicker-daybed-03', 'ae-courtyard-sectional-06'],
    bundleDiscountPct: 12,
    image: '/src/assets/images/product_wicker_daybed_1796718525287.jpg',
  },
];

const FOOTPRINT_PRESETS = [
  { label: '6×10 ft', w: '6', l: '10', targetId: 'balcony' },
  { label: '12×16 ft', w: '12', l: '16', targetId: 'courtyard' },
  { label: '18×24 ft', w: '18', l: '24', targetId: 'poolside' },
];

export const OutdoorSpacesSection: React.FC<OutdoorSpacesSectionProps> = ({
  onQuickView,
  onAddBundleToBag,
}) => {
  const [activeSpaceId, setActiveSpaceId] = useState<string>(SPACE_PROFILES[0].id);
  const [widthFt, setWidthFt] = useState<string>('12');
  const [lengthFt, setLengthFt] = useState<string>('16');
  const [bundleAdded, setBundleAdded] = useState(false);

  const activeSpace =
    SPACE_PROFILES.find((s) => s.id === activeSpaceId) ?? SPACE_PROFILES[0];

  const pairedProducts = useMemo(
    () =>
      activeSpace.productIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [activeSpace]
  );

  const combinedPrice = pairedProducts.reduce((sum, p) => sum + p.priceInr, 0);
  const bundleSavings = Math.round(combinedPrice * (activeSpace.bundleDiscountPct / 100));
  const bundleNetPrice = combinedPrice - bundleSavings;

  const userSqFt = useMemo(() => {
    const w = parseFloat(widthFt);
    const l = parseFloat(lengthFt);
    if (Number.isNaN(w) || Number.isNaN(l) || w <= 0 || l <= 0) return 0;
    return Math.round(w * l);
  }, [widthFt, lengthFt]);

  const activeFits = userSqFt >= activeSpace.minSqFt;

  const matchingSpacesCount = useMemo(
    () => SPACE_PROFILES.filter((s) => userSqFt >= s.minSqFt).length,
    [userSqFt]
  );

  const handleAddPair = () => {
    onAddBundleToBag(pairedProducts);
    setBundleAdded(true);
    window.setTimeout(() => setBundleAdded(false), 1800);
  };

  return (
    <section id="spaces" className="w-full py-16 lg:py-20 bg-white border-t border-[#DCE3EC]">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
              Space Planning &amp; Curated Sets
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F213B]">
              Shop by Your Outdoor Space &amp; Footprint
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#344861] leading-relaxed">
              Not sure what fits your terrace or balcony? Pick a quick room size below or enter your
              measurements to verify walking clearance before ordering.
            </p>
          </div>

          {/* Interactive Balcony / Terrace Dimension Fit Checker */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#F6F8FB] border border-[#DCE3EC] shrink-0 w-full lg:w-auto">
            <div className="flex items-center justify-between gap-4 mb-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F213B]">
                <Ruler className="w-4 h-4 text-[#9A7426]" aria-hidden="true" />
                <span>Quick Dimension Fit Checker (ft)</span>
              </div>
              <div className="flex items-center gap-1">
                {FOOTPRINT_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setWidthFt(preset.w);
                      setLengthFt(preset.l);
                      setActiveSpaceId(preset.targetId);
                    }}
                    className="px-2 py-1 text-[11px] font-mono rounded border border-[#DCE3EC] bg-white text-[#344861] hover:border-[#0F213B] hover:text-[#0F213B] transition-colors whitespace-nowrap"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              <label className="sr-only" htmlFor="space-width">
                Width in feet
              </label>
              <input
                id="space-width"
                type="number"
                min={4}
                max={100}
                value={widthFt}
                onChange={(e) => setWidthFt(e.target.value)}
                className="w-20 h-10 px-2.5 text-sm font-mono tabular-nums border border-[#DCE3EC] rounded-md bg-white text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
              />
              <span className="text-xs text-[#6A7B91]">×</span>
              <label className="sr-only" htmlFor="space-length">
                Length in feet
              </label>
              <input
                id="space-length"
                type="number"
                min={4}
                max={100}
                value={lengthFt}
                onChange={(e) => setLengthFt(e.target.value)}
                className="w-20 h-10 px-2.5 text-sm font-mono tabular-nums border border-[#DCE3EC] rounded-md bg-white text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
              />
              <span className="text-xs font-mono tabular-nums font-medium text-[#0F213B] pl-1">
                = {userSqFt} sq ft
              </span>
            </div>
            <p className="mt-2 text-xs text-[#344861]">
              {userSqFt < 55
                ? 'Compact footprint: single accent swing or 2-seat bistro recommended.'
                : `${matchingSpacesCount} of ${SPACE_PROFILES.length} full room configurations fit comfortably.`}
            </p>
          </div>
        </div>

        {/* Space Profile Selector Tabs */}
        <div
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Outdoor space configurations"
        >
          {SPACE_PROFILES.map((space) => {
            const active = space.id === activeSpace.id;
            const fitsUserSpace = userSqFt >= space.minSqFt;
            return (
              <button
                key={space.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSpaceId(space.id)}
                className={`px-4 py-2.5 min-h-[42px] text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
                  active
                    ? 'bg-[#0F213B] text-white border-[#0F213B]'
                    : 'bg-[#F6F8FB] text-[#344861] border-[#DCE3EC] hover:border-[#0F213B] hover:text-[#0F213B]'
                }`}
              >
                {space.label}
                {userSqFt > 0 && !fitsUserSpace ? ' · Tight' : ''}
              </button>
            );
          })}
        </div>

        {/* Active Space Showcase Split */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#F6F8FB] border border-[#DCE3EC] rounded-2xl overflow-hidden shadow-xs">
          {/* Left Photography */}
          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[430px] bg-[#EEF2F7]">
            <img
              src={activeSpace.image}
              alt={activeSpace.title}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Right Curated Pairing Details */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DCE3EC]">
                <div className="flex items-center gap-2 text-xs text-[#344861] font-mono tabular-nums">
                  <span>Ideal: {activeSpace.typicalSize}</span>
                  <span aria-hidden="true">·</span>
                  <span>Min. {activeSpace.minSqFt} sq ft</span>
                </div>

                {userSqFt > 0 && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-medium tabular-nums ${
                      activeFits ? 'text-[#0F213B]' : 'text-[#9A7426]'
                    }`}
                  >
                    {activeFits ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Fits your {userSqFt} sq ft space</span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Needs {activeSpace.minSqFt}+ sq ft</span>
                      </>
                    )}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#0F213B]">
                {activeSpace.title}
              </h3>
              <p className="mt-3 text-sm text-[#344861] leading-relaxed">
                {activeSpace.description}
              </p>
              <p className="mt-2.5 text-xs font-medium text-[#0F213B]">
                Clearance Note: {activeSpace.clearanceNote}
              </p>

              {/* Paired Products Breakdown */}
              <div className="mt-6 divide-y divide-[#DCE3EC] border-y border-[#DCE3EC]">
                {pairedProducts.map((item) => (
                  <div
                    key={item.id}
                    className="py-3.5 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onQuickView(item)}
                        className="text-sm font-semibold text-[#0F213B] hover:text-[#1E4477] text-left transition-colors"
                      >
                        {item.name} →
                      </button>
                      <p className="text-xs text-[#6A7B91] font-mono tabular-nums mt-0.5">
                        {item.dimensions} · {item.category}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-sm font-semibold text-[#0F213B] tabular-nums">
                        {formatINR(item.priceInr)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Paired Set Action */}
            <div className="mt-6 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#344861]">
                  Complete Pair Price ({activeSpace.bundleDiscountPct}% Lookbook Advantage)
                </p>
                <div className="flex items-baseline gap-2.5 mt-0.5">
                  <span className="text-xl font-semibold text-[#0F213B] tabular-nums">
                    {formatINR(bundleNetPrice)}
                  </span>
                  <span className="text-xs text-[#78899E] line-through tabular-nums">
                    {formatINR(combinedPrice)}
                  </span>
                  <span className="text-xs font-semibold text-[#9A7426] tabular-nums">
                    Save {formatINR(bundleSavings)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddPair}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
                  bundleAdded
                    ? 'bg-[#19355D] text-[#DEC18C]'
                    : 'bg-[#0F213B] text-white hover:bg-[#19355D]'
                }`}
              >
                {bundleAdded ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Both Pieces Added</span>
                  </>
                ) : (
                  <>
                    <span>Add Paired Set to Bag</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
