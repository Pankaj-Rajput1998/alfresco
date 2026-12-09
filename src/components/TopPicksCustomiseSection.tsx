import React, { useState } from 'react';
import {
  Check,
  MessageCircleQuestion,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product } from '../types/store';
import { calculateMonthlyEmi, formatINR } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface TopPicksCustomiseSectionProps {
  onAddToBag: (product: Product, frameFinish: string, fabricTone: string, quantity: number) => void;
  onInspectProduct: (product: Product, frameFinish?: string, fabricTone?: string) => void;
  onAskQuestion: (productName: string) => void;
}

const SPOTLIGHT_IDS = [
  'ae-rope-sofa-02',
  'ae-wicker-daybed-03',
  'ae-cast-dining-05',
  'ae-rope-swing-01',
];

const CUSTOM_STEPS = [
  { step: '01', label: 'Pick Frame & Weave Tone' },
  { step: '02', label: 'Match Sunbrella Cushion' },
  { step: '03', label: 'Unlock 20% Off & 0% EMI' },
  { step: '04', label: 'Crafted & Dispatched in 5–12 Days' },
];

export const TopPicksCustomiseSection: React.FC<TopPicksCustomiseSectionProps> = ({
  onAddToBag,
  onInspectProduct,
  onAskQuestion,
}) => {
  const spotlightProducts = SPOTLIGHT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is Product => Boolean(p)
  );

  const [selectedId, setSelectedId] = useState(spotlightProducts[0]?.id ?? '');
  const activeProduct =
    spotlightProducts.find((p) => p.id === selectedId) ?? spotlightProducts[0];

  const [selectedFrames, setSelectedFrames] = useState<Record<string, string>>({});
  const [selectedFabrics, setSelectedFabrics] = useState<Record<string, string>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  if (!activeProduct) return null;

  const activeFrame =
    selectedFrames[activeProduct.id] ?? activeProduct.frameSwatches[0]?.name ?? '';
  const activeFabric =
    selectedFabrics[activeProduct.id] ?? activeProduct.fabricSwatches[0]?.name ?? '';
  const activeFrameObj =
    activeProduct.frameSwatches.find((f) => f.name === activeFrame) ??
    activeProduct.frameSwatches[0];

  const savingsInr = activeProduct.compareAtInr
    ? activeProduct.compareAtInr - activeProduct.priceInr
    : 0;
  const emiMonthly = calculateMonthlyEmi(activeProduct.priceInr, 12);

  const handleDirectBagAdd = () => {
    onAddToBag(activeProduct, activeFrame, activeFabric, 1);
    setJustAddedId(activeProduct.id);
    window.setTimeout(() => setJustAddedId(null), 2200);
  };

  return (
    <section
      id="top-picks-studio"
      className="w-full py-12 lg:py-16 bg-white border-t border-b border-[#DCE3EC]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Heading + Customisation Step Bar */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-[#DCE3EC]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#9A7426]">
              Top Picks &amp; Live Customisation Studio
            </p>
            <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0F213B]">
              Customise Finishes &amp; Order Without Guesswork
            </h2>
            <p className="mt-2 text-sm text-[#344861]">
              Preview popular patio sets side by side, match your outdoor metal and Sunbrella cushion
              palettes live, see exact savings, or ask our team before adding to bag.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 shrink-0">
            {CUSTOM_STEPS.map((item) => (
              <div
                key={item.step}
                className="px-3 py-2.5 rounded-lg bg-[#F6F8FB] border border-[#DCE3EC]"
              >
                <span className="font-mono text-[11px] font-semibold text-[#9A7426] block">
                  STEP {item.step}
                </span>
                <span className="text-xs font-medium text-[#0F213B] mt-0.5 block leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Selector Tabs for Top Picks */}
        <div
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Top outdoor bestsellers to customise"
        >
          {spotlightProducts.map((prod) => {
            const active = prod.id === activeProduct.id;
            return (
              <button
                key={prod.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(prod.id)}
                className={`px-4 py-2.5 min-h-[42px] text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F213B] text-white border-[#0F213B]'
                    : 'bg-[#F6F8FB] text-[#344861] border-[#DCE3EC] hover:border-[#0F213B] hover:text-[#0F213B]'
                }`}
              >
                <span>{prod.name}</span>
                <span
                  className={`ml-2 font-mono tabular-nums ${
                    active ? 'text-[#DEC18C]' : 'text-[#6A7B91]'
                  }`}
                >
                  {formatINR(prod.priceInr)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Split Showcase Card (Bhuvi Dual-CTA Split + LivinStyles Customiser) */}
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#DCE3EC] bg-[#F6F8FB] overflow-hidden">
          {/* Left Stage: Large Image + Spec Matrix */}
          <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-5 bg-[#EEF2F7]/60 border-b lg:border-b-0 lg:border-r border-[#DCE3EC]">
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#DCE3EC] bg-white">
              <ProductVisual
                name={activeProduct.name}
                category={activeProduct.category}
                image={activeProduct.image}
                blueprintKind={activeProduct.blueprintKind}
                accentHex={activeFrameObj?.hex}
              />
              {savingsInr > 0 && (
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#0F213B] text-[#DEC18C] text-xs font-semibold tabular-nums">
                  Save {formatINR(savingsInr)} Today
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-white border border-[#DCE3EC]">
                <span className="inline-flex items-center gap-1 text-[#6A7B91]">
                  <Ruler className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
                  Dimensions
                </span>
                <p className="font-mono font-semibold text-[#0F213B] tabular-nums mt-1 leading-snug">
                  {activeProduct.dimensions}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#DCE3EC]">
                <span className="inline-flex items-center gap-1 text-[#6A7B91]">
                  <Truck className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
                  Delivery ETA
                </span>
                <p className="font-semibold text-[#0F213B] mt-1 leading-snug">
                  {activeProduct.leadTime}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-[#DCE3EC]">
                <span className="inline-flex items-center gap-1 text-[#6A7B91]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
                  Warranty
                </span>
                <p className="font-semibold text-[#0F213B] mt-1 leading-snug">
                  {activeProduct.warranty}
                </p>
              </div>
            </div>
          </div>

          {/* Right Stage: Interactive Customisation & High-Conversion CTAs */}
          <div className="lg:col-span-6 p-5 sm:p-8 bg-white flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6A7B91]">
                <span className="font-mono text-[#9A7426] font-semibold">
                  {activeProduct.sku} · {activeProduct.category}
                </span>
                <span>{activeProduct.seatingCapacity}</span>
              </div>

              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#0F213B]">
                {activeProduct.name}
              </h3>
              <p className="mt-1 text-sm text-[#344861]">{activeProduct.description}</p>

              {/* Price + EMI Block */}
              <div className="mt-5 p-4 rounded-xl bg-[#F6F8FB] border border-[#DCE3EC] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl sm:text-3xl font-semibold text-[#0F213B] tabular-nums">
                      {formatINR(activeProduct.priceInr)}
                    </span>
                    {activeProduct.compareAtInr && (
                      <span className="text-sm text-[#78899E] line-through tabular-nums">
                        {formatINR(activeProduct.compareAtInr)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#344861] mt-1 tabular-nums">
                    No-Cost EMI from{' '}
                    <strong className="text-[#0F213B]">{formatINR(emiMonthly)}/month</strong> ·
                    Book with 10% COD
                  </p>
                </div>

                <div className="text-right">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#9A7426]">
                    Extra 20% Coupon
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#0F213B]">
                    Use ALFRESCO20 in Bag
                  </span>
                </div>
              </div>

              {/* Frame Swatch Customiser */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-[#0F213B]">
                    1. Select Frame &amp; Weave Finish
                  </span>
                  <span className="text-[#344861]">{activeFrame}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.frameSwatches.map((swatch) => {
                    const selected = swatch.name === activeFrame;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() =>
                          setSelectedFrames((prev) => ({
                            ...prev,
                            [activeProduct.id]: swatch.name,
                          }))
                        }
                        className={`inline-flex items-center gap-2 px-3 py-2 min-h-[38px] text-xs rounded-md border transition-colors whitespace-nowrap ${
                          selected
                            ? 'border-[#0F213B] bg-[#EEF2F7] text-[#0F213B] font-semibold'
                            : 'border-[#DCE3EC] text-[#344861] hover:border-[#0F213B]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <span>{swatch.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cushion Fabric Customiser */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-[#0F213B]">
                    2. Select Sunbrella Cushion Tone
                  </span>
                  <span className="text-[#344861]">{activeFabric}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeProduct.fabricSwatches.map((swatch) => {
                    const selected = swatch.name === activeFabric;
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        onClick={() =>
                          setSelectedFabrics((prev) => ({
                            ...prev,
                            [activeProduct.id]: swatch.name,
                          }))
                        }
                        className={`inline-flex items-center gap-2 px-3 py-2 min-h-[38px] text-xs rounded-md border transition-colors whitespace-nowrap ${
                          selected
                            ? 'border-[#0F213B] bg-[#EEF2F7] text-[#0F213B] font-semibold'
                            : 'border-[#DCE3EC] text-[#344861] hover:border-[#0F213B]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <span>{swatch.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Key Feature Bullets */}
              <ul className="mt-5 space-y-1.5 text-xs text-[#344861]">
                {activeProduct.highlights.slice(0, 2).map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#9A7426] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dual + Tertiary High CTAs */}
            <div className="mt-6 pt-5 border-t border-[#DCE3EC] flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
              <button
                type="button"
                onClick={handleDirectBagAdd}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
                  justAddedId === activeProduct.id
                    ? 'bg-[#19355D] text-[#DEC18C]'
                    : 'bg-[#0F213B] text-white hover:bg-[#19355D]'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>
                  {justAddedId === activeProduct.id
                    ? 'Added Configured Set to Bag ✓'
                    : `Customise & Add to Bag · ${formatINR(activeProduct.priceInr)}`}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onAskQuestion(`${activeProduct.name} (${activeFrame} / ${activeFabric})`)
                }
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[46px] text-xs font-semibold rounded-md border border-[#0F213B] text-[#0F213B] hover:bg-[#EEF2F7] transition-colors whitespace-nowrap"
              >
                <MessageCircleQuestion className="w-4 h-4 text-[#9A7426] shrink-0" aria-hidden="true" />
                <span>Ask a Question</span>
              </button>

              <button
                type="button"
                onClick={() => onInspectProduct(activeProduct, activeFrame, activeFabric)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 min-h-[46px] text-xs font-medium rounded-md border border-[#DCE3EC] text-[#344861] hover:border-[#0F213B] hover:text-[#0F213B] transition-colors whitespace-nowrap"
              >
                <Sliders className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Full Specs</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
