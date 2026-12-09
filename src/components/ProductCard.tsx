import React, { useState } from 'react';
import { Check, GitCompareArrows, Heart, Plus } from 'lucide-react';
import { Product } from '../types/store';
import { calculateMonthlyEmi, formatINR } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  isCompared: boolean;
  onToggleWishlist: (productId: string) => void;
  onToggleCompare: (productId: string) => void;
  onQuickView: (product: Product, selectedFrame: string, selectedFabric: string) => void;
  onQuickAdd: (product: Product, frameFinish: string, fabricTone: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  isCompared,
  onToggleWishlist,
  onToggleCompare,
  onQuickView,
  onQuickAdd,
}) => {
  const [selectedFrameIndex, setSelectedFrameIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const selectedFrame = product.frameSwatches[selectedFrameIndex] ?? product.frameSwatches[0];
  const defaultFabric = product.fabricSwatches[0];

  const savingsPct =
    product.compareAtInr && product.compareAtInr > product.priceInr
      ? Math.round(((product.compareAtInr - product.priceInr) / product.compareAtInr) * 100)
      : 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickAdd(product, selectedFrame.name, defaultFabric.name);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-white border border-[#DCE3EC] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#B5C3D6]">
      {/* 4:3 Image / Visual Stage */}
      <div
        onClick={() => onQuickView(product, selectedFrame.name, defaultFabric.name)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#EEF2F7]"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onQuickView(product, selectedFrame.name, defaultFabric.name);
          }
        }}
        aria-label={`Inspect ${product.name}`}
      >
        <ProductVisual
          name={product.name}
          category={product.category}
          image={product.image}
          blueprintKind={product.blueprintKind}
          accentHex={selectedFrame.hex}
        />

        {/* Wishlist Action */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
            isWishlisted
              ? 'bg-[#0F213B] text-[#DEC18C] border-[#0F213B]'
              : 'bg-white/95 text-[#0F213B] border-[#DCE3EC] hover:border-[#0F213B]'
          }`}
          aria-label={isWishlisted ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          aria-pressed={isWishlisted}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      {/* Product Metadata & Controls */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#344861] min-w-0 truncate">
            <span className="truncate">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{product.leadTime}</span>
          </div>
          <button
            type="button"
            onClick={() => onToggleCompare(product.id)}
            aria-pressed={isCompared}
            className={`inline-flex items-center gap-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] rounded px-1.5 py-1 ${
              isCompared
                ? 'text-[#0F213B] underline underline-offset-4 font-semibold'
                : 'text-[#6A7B91] hover:text-[#0F213B]'
            }`}
          >
            <GitCompareArrows className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isCompared ? 'Comparing' : 'Compare'}</span>
          </button>
        </div>

        <h3 className="mt-1.5 text-base font-semibold text-[#0F213B] leading-snug">
          <button
            type="button"
            onClick={() => onQuickView(product, selectedFrame.name, defaultFabric.name)}
            className="text-left hover:text-[#1E4477] transition-colors focus:outline-none focus-visible:underline"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-1 text-xs text-[#344861] line-clamp-1">{product.subtitle}</p>
        <p className="mt-1 font-mono text-[11px] text-[#6A7B91] tabular-nums">
          {product.dimensions} · {product.seatingCapacity}
        </p>

        {/* Frame Swatch Preview Selector */}
        <div className="mt-3 flex items-center gap-1">
          <span className="text-[11px] text-[#6A7B91] mr-1 shrink-0">Finish:</span>
          <div className="flex items-center gap-1 shrink-0">
            {product.frameSwatches.map((swatch, idx) => (
              <button
                key={swatch.id}
                type="button"
                onClick={() => setSelectedFrameIndex(idx)}
                title={swatch.name}
                aria-label={`Select ${swatch.name} finish`}
                aria-pressed={idx === selectedFrameIndex}
                className="w-7 h-7 rounded-full inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B]"
              >
                <span
                  className={`w-5 h-5 rounded-full border transition-transform ${
                    idx === selectedFrameIndex
                      ? 'ring-2 ring-[#0F213B] ring-offset-1 border-transparent scale-105'
                      : 'border-black/25 hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              </button>
            ))}
          </div>
          <span className="text-[11px] text-[#344861] truncate ml-1">{selectedFrame.name}</span>
        </div>

        {/* Price Baseline & Action Row */}
        <div className="mt-auto pt-4 border-t border-[#EEF2F7] flex items-end justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-base font-semibold text-[#0F213B] tabular-nums">
                {formatINR(product.priceInr)}
              </span>
              {product.compareAtInr && (
                <span className="text-xs text-[#78899E] line-through tabular-nums">
                  {formatINR(product.compareAtInr)}
                </span>
              )}
              {savingsPct > 0 && (
                <span className="text-[11px] font-semibold text-[#9A7426] tabular-nums">
                  {savingsPct}% off
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#6A7B91] tabular-nums mt-0.5">
              EMI from {formatINR(calculateMonthlyEmi(product.priceInr))}/mo
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onQuickView(product, selectedFrame.name, defaultFabric.name)}
              className="px-3 py-2 min-h-[40px] text-xs font-medium text-[#0F213B] border border-[#DCE3EC] rounded-md hover:border-[#0F213B] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B]"
            >
              Details
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
                justAdded
                  ? 'bg-[#19355D] text-[#DEC18C]'
                  : 'bg-[#0F213B] text-white hover:bg-[#19355D]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
