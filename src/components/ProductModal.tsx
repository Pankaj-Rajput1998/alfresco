import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  MessageCircleQuestion,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { Product } from '../types/store';
import { calculateGstBreakdown, calculateMonthlyEmi, formatINR } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  initialFrame?: string;
  initialFabric?: string;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onClose: () => void;
  onAddToBag: (product: Product, frameFinish: string, fabricTone: string, quantity: number) => void;
  onOpenCart: () => void;
  onRequestBulkQuote: (productName: string) => void;
  onAskQuestion: (productLabel: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialFrame,
  initialFabric,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToBag,
  onOpenCart,
  onRequestBulkQuote,
  onAskQuestion,
}) => {
  const [frameFinish, setFrameFinish] = useState('');
  const [fabricTone, setFabricTone] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [emiMonths, setEmiMonths] = useState<3 | 6 | 12>(12);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    setFrameFinish(initialFrame || product.frameSwatches[0]?.name || '');
    setFabricTone(initialFabric || product.fabricSwatches[0]?.name || '');
    setQuantity(1);
    setAddedFeedback(false);
  }, [product, initialFrame, initialFabric]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const activeFrameSwatch =
    product.frameSwatches.find((s) => s.name === frameFinish) ?? product.frameSwatches[0];
  const lineTotal = product.priceInr * quantity;
  const gstInfo = calculateGstBreakdown(lineTotal);
  const emiAmount = calculateMonthlyEmi(lineTotal, emiMonths);

  const handleConfirmAdd = () => {
    onAddToBag(product, frameFinish, fabricTone, quantity);
    setAddedFeedback(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F213B]/70 backdrop-blur-[2px] p-3 sm:p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl border border-[#DCE3EC] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-white/15 bg-[#0F213B] text-white shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#DEC18C] font-mono">
            <span>{product.sku}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#DCE5F2]">{product.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#DCE5F2] hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            aria-label="Close product details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 overflow-y-auto flex-1">
          {/* Left Stage: Visual + Specs */}
          <div className="md:col-span-6 bg-[#F6F8FB] p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#DCE3EC]">
              <ProductVisual
                name={product.name}
                category={product.category}
                image={product.image}
                blueprintKind={product.blueprintKind}
                accentHex={activeFrameSwatch?.hex}
              />
            </div>

            <div className="space-y-3 text-xs text-[#344861]">
              <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#DCE3EC]">
                <div>
                  <span className="block text-[#6A7B91]">Dimensions</span>
                  <span className="font-mono font-medium text-[#0F213B] tabular-nums mt-0.5 block">
                    {product.dimensions}
                  </span>
                </div>
                <div>
                  <span className="block text-[#6A7B91]">Capacity</span>
                  <span className="font-medium text-[#0F213B] mt-0.5 block">
                    {product.seatingCapacity}
                  </span>
                </div>
              </div>

              <ul className="space-y-2">
                {product.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2 leading-relaxed">
                    <Check className="w-3.5 h-3.5 text-[#0F213B] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 p-5 sm:p-7 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="product-modal-title"
                  className="font-display text-2xl font-semibold text-[#0F213B] leading-tight"
                >
                  {product.name}
                </h2>
                <p className="text-sm text-[#344861] mt-1">{product.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                className={`w-10 h-10 rounded-full border inline-flex items-center justify-center transition-colors shrink-0 ${
                  isWishlisted
                    ? 'bg-[#0F213B] text-[#DEC18C] border-[#0F213B]'
                    : 'border-[#DCE3EC] text-[#344861] hover:border-[#0F213B]'
                }`}
                aria-label={isWishlisted ? 'Remove from saved items' : 'Save item'}
                aria-pressed={isWishlisted}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <p className="text-sm text-[#344861] leading-relaxed mt-3.5">{product.description}</p>

            {/* Price & Tax Breakdown */}
            <div className="mt-4 pb-4 border-b border-[#DCE3EC]">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-2xl font-semibold text-[#0F213B] tabular-nums">
                  {formatINR(lineTotal)}
                </span>
                {product.compareAtInr && (
                  <span className="text-sm text-[#78899E] line-through tabular-nums">
                    {formatINR(product.compareAtInr * quantity)}
                  </span>
                )}
                <span className="text-xs text-[#6A7B91]">Inclusive of 18% GST</span>
              </div>
              <p className="text-xs text-[#344861] mt-1 tabular-nums">
                B2B GST Input Benefit: Save {formatINR(gstInfo.gstAmount)} on GSTIN billing
              </p>
            </div>

            {/* Finish Selector */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[#0F213B]">Frame &amp; Weave Finish</span>
                <span className="text-[#344861]">{frameFinish}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.frameSwatches.map((swatch) => {
                  const active = swatch.name === frameFinish;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => {
                        setFrameFinish(swatch.name);
                        setAddedFeedback(false);
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-2 min-h-[38px] text-xs rounded-md border transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#0F213B] bg-[#EEF2F7] text-[#0F213B] font-medium'
                          : 'border-[#DCE3EC] text-[#344861] hover:border-[#0F213B]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fabric Selector */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-medium text-[#0F213B]">Outdoor Cushion Fabric</span>
                <span className="text-[#344861]">{fabricTone}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.fabricSwatches.map((swatch) => {
                  const active = swatch.name === fabricTone;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => {
                        setFabricTone(swatch.name);
                        setAddedFeedback(false);
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-2 min-h-[38px] text-xs rounded-md border transition-colors whitespace-nowrap ${
                        active
                          ? 'border-[#0F213B] bg-[#EEF2F7] text-[#0F213B] font-medium'
                          : 'border-[#DCE3EC] text-[#344861] hover:border-[#0F213B]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span>{swatch.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* EMI Tenure Estimator */}
            <div className="mt-4 p-3 rounded-lg bg-[#F6F8FB] border border-[#DCE3EC]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#0F213B] tabular-nums">
                  No-Cost EMI: {formatINR(emiAmount)}/month
                </span>
                <div className="flex items-center gap-1 bg-white border border-[#DCE3EC] rounded-md p-0.5">
                  {([3, 6, 12] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setEmiMonths(m)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors tabular-nums ${
                        emiMonths === m
                          ? 'bg-[#0F213B] text-white'
                          : 'text-[#344861] hover:text-[#0F213B]'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="mt-5 flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <div className="inline-flex items-center border border-[#DCE3EC] rounded-md h-11 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-full inline-flex items-center justify-center text-[#0F213B] hover:bg-[#F6F8FB]"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  className="w-10 h-full inline-flex items-center justify-center text-[#0F213B] hover:bg-[#F6F8FB]"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className={`flex-1 h-11 px-5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
                  addedFeedback
                    ? 'bg-[#19355D] text-[#DEC18C]'
                    : 'bg-[#0F213B] text-white hover:bg-[#19355D]'
                }`}
              >
                {addedFeedback ? 'Added to Bag ✓' : `Add to Bag · ${formatINR(lineTotal)}`}
              </button>

              {addedFeedback && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCart();
                  }}
                  className="inline-flex items-center gap-1.5 h-11 px-4 text-xs font-semibold rounded-md bg-[#EEF2F7] text-[#0F213B] border border-[#DCE3EC] hover:border-[#0F213B] transition-colors whitespace-nowrap shrink-0"
                >
                  <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Bag</span>
                </button>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6A7B91]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                {product.leadTime}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                {product.warranty}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onAskQuestion(`${product.name} (${frameFinish} / ${fabricTone})`);
                }}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-[#0F213B] bg-[#EEF2F7] border border-[#DCE3EC] rounded-md hover:border-[#0F213B] transition-colors"
              >
                <MessageCircleQuestion className="w-3.5 h-3.5 text-[#9A7426] shrink-0" aria-hidden="true" />
                <span>Ask a Question</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestBulkQuote(product.name);
                }}
                className="py-2.5 px-3 text-xs font-medium text-[#0F213B] border border-[#DCE3EC] rounded-md hover:border-[#0F213B] hover:bg-[#F6F8FB] transition-colors"
              >
                Bulk / Resort Quote →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
