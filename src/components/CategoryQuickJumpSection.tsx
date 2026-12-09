import React from 'react';
import { ArrowRight, PhoneCall, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product, ProductCategory } from '../types/store';
import { formatINR } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface CategoryQuickJumpSectionProps {
  onSelectCategory: (category: 'All Collections' | ProductCategory) => void;
  onInspectProduct: (product: Product) => void;
  onAskQuestion: (topic?: string) => void;
}

interface QuickTileSpec {
  id: string;
  label: string;
  tagline: string;
  startingInr: number;
  dispatchNote: string;
  productId: string;
  categoryFilter: ProductCategory;
  badgeText: string;
}

const QUICK_TILES: QuickTileSpec[] = [
  {
    id: 'tile-rope-sofa',
    label: 'Rope Lounge Sofas',
    tagline: 'Fast-dry 12mm olefin cord & seasoned teak',
    startingInr: 148500,
    dispatchNote: '5–8 Seaters · Save ₹30,500',
    productId: 'ae-rope-sofa-02',
    categoryFilter: 'Braided Rope',
    badgeText: 'Bestseller',
  },
  {
    id: 'tile-swings',
    label: 'Cocoon & Lawn Swings',
    tagline: 'Freestanding twin-arch & balcony swings',
    startingInr: 34500,
    dispatchNote: '240 kg Rated · 3–5 Days',
    productId: 'ae-rope-swing-01',
    categoryFilter: 'Braided Rope',
    badgeText: 'Balcony Pick',
  },
  {
    id: 'tile-daybeds',
    label: 'Poolside Canopy Daybeds',
    tagline: 'Four-poster Viro wicker resort loungers',
    startingInr: 164000,
    dispatchNote: 'Sunbrella Drapery · UV Tested',
    productId: 'ae-wicker-daybed-03',
    categoryFilter: 'Handwoven Wicker',
    badgeText: 'Resort Grade',
  },
  {
    id: 'tile-cast-dining',
    label: 'Cast Aluminium Dining',
    tagline: '10-year zero-rust veranda dining sets',
    startingInr: 118000,
    dispatchNote: '6-Seater + Grommet Hole',
    productId: 'ae-cast-dining-05',
    categoryFilter: 'Cast Aluminium',
    badgeText: 'Zero Rust',
  },
  {
    id: 'tile-parasols',
    label: 'Cantilever & Lawn Shades',
    tagline: '360° foot-pedal UPF 50+ sun umbrellas',
    startingInr: 28900,
    dispatchNote: '45 km/h Wind Rated',
    productId: 'ae-parasol-cantilever-04',
    categoryFilter: 'Garden Parasols',
    badgeText: 'UV Shield',
  },
  {
    id: 'tile-bistro',
    label: 'Balcony Bistro Sets',
    tagline: 'Compact Ø 90 cm tea tables & 2 chairs',
    startingInr: 44500,
    dispatchNote: 'Fits 4-ft Balconies',
    productId: 'ae-cast-bistro-10',
    categoryFilter: 'Cast Aluminium',
    badgeText: 'Compact Space',
  },
  {
    id: 'tile-bar',
    label: 'Rooftop Bar & Counter Sets',
    tagline: 'Slatted teak bar table + 4 high rope stools',
    startingInr: 92000,
    dispatchNote: '304 Stainless Footrest',
    productId: 'ae-rope-bar-09',
    categoryFilter: 'Braided Rope',
    badgeText: 'Entertaining',
  },
  {
    id: 'tile-wicker-dining',
    label: 'Wicker Dining & Chairs',
    tagline: 'Stackable resin rattan & accent chairs',
    startingInr: 52000,
    dispatchNote: 'Custom Cushion Tones',
    productId: 'ae-wicker-dining-11',
    categoryFilter: 'Handwoven Wicker',
    badgeText: 'All-Weather',
  },
];

export const CategoryQuickJumpSection: React.FC<CategoryQuickJumpSectionProps> = ({
  onSelectCategory,
  onInspectProduct,
  onAskQuestion,
}) => {
  return (
    <section
      id="quick-categories"
      className="w-full py-10 lg:py-14 bg-white border-b border-[#DCE3EC]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#DCE3EC]">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#9A7426]">
              1-Tap Discovery
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-semibold text-[#0F213B]">
              Shop by Outdoor Category
            </h2>
            <p className="mt-1.5 text-sm text-[#344861] max-w-2xl">
              Jump straight to the piece sized for your terrace, balcony, lawn, or poolside deck—see
              starting prices and inspect finishes in one click.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onAskQuestion('Help me pick furniture for my outdoor space')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold rounded-md border border-[#0F213B] text-[#0F213B] hover:bg-[#0F213B] hover:text-white transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Unsure What Fits? Get Free Advice</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectCategory('All Collections')}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold rounded-md bg-[#0F213B] text-white hover:bg-[#19355D] transition-colors whitespace-nowrap"
            >
              <span>Browse All {PRODUCTS.length} Sets</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#DEC18C]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 8-Tile Visual Mosaic */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {QUICK_TILES.map((tile) => {
            const product = PRODUCTS.find((p) => p.id === tile.productId) ?? PRODUCTS[0];
            return (
              <div
                key={tile.id}
                className="group bg-[#F6F8FB] border border-[#DCE3EC] rounded-xl overflow-hidden flex flex-col hover:border-[#0F213B] hover:bg-white transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onInspectProduct(product)}
                  className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B]"
                  aria-label={`Inspect ${tile.label}`}
                >
                  <div className="relative aspect-[16/10] w-full bg-[#EEF2F7] overflow-hidden border-b border-[#DCE3EC]">
                    <ProductVisual
                      name={product.name}
                      category={product.category}
                      image={product.image}
                      blueprintKind={product.blueprintKind}
                      accentHex={product.frameSwatches[0]?.hex}
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[11px] font-semibold bg-[#0F213B] text-[#DEC18C] rounded">
                      {tile.badgeText}
                    </span>
                  </div>

                  <div className="p-4 pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-[#0F213B] group-hover:text-[#9A7426] transition-colors leading-tight">
                        {tile.label}
                      </h3>
                      <ArrowRight
                        className="w-4 h-4 text-[#9A7426] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-[#344861] mt-1 line-clamp-1">{tile.tagline}</p>
                    <div className="mt-2.5 flex items-center justify-between text-xs pt-2 border-t border-[#DCE3EC]">
                      <span className="font-semibold text-[#0F213B] tabular-nums">
                        From {formatINR(tile.startingInr)}
                      </span>
                      <span className="text-[11px] text-[#6A7B91] tabular-nums">
                        {tile.dispatchNote}
                      </span>
                    </div>
                  </div>
                </button>

                {/* Crisp Dual Quick Actions */}
                <div className="px-4 pb-3.5 pt-1 mt-auto flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onInspectProduct(product)}
                    className="flex-1 py-2 min-h-[36px] text-xs font-semibold bg-[#0F213B] text-white rounded-md hover:bg-[#19355D] transition-colors whitespace-nowrap"
                  >
                    Customise Set
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(tile.categoryFilter)}
                    className="px-3 py-2 min-h-[36px] text-xs font-medium border border-[#DCE3EC] bg-white text-[#0F213B] rounded-md hover:border-[#0F213B] transition-colors whitespace-nowrap"
                  >
                    Filter Range
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Direct Savings Strip (Inspired by Wooden Street / LivinStyles) */}
        <div className="mt-6 p-4 rounded-xl bg-[#EEF2F7] border border-[#DCE3EC] flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-[#0F213B]">
            <Sparkles className="w-4 h-4 text-[#9A7426] shrink-0" aria-hidden="true" />
            <span>
              <strong className="font-semibold">Instant Checkout Advantage:</strong> Save Flat 20%
              with code <span className="font-mono font-semibold">ALFRESCO20</span> · 10% Booking
              COD · Zero-Interest 3, 6 &amp; 12-Month EMI
            </span>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('All Collections')}
            className="text-xs font-semibold text-[#0F213B] underline underline-offset-4 hover:text-[#9A7426] whitespace-nowrap shrink-0"
          >
            Jump to Full Catalog Below ↓
          </button>
        </div>
      </div>
    </section>
  );
};
