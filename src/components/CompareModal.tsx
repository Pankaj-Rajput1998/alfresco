import React, { useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { Product } from '../types/store';
import { calculateMonthlyEmi, formatINR } from '../utils/formatters';
import { ProductVisual } from './ProductVisual';

interface CompareModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToBag: (product: Product) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  products,
  onClose,
  onRemove,
  onAddToBag,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen || products.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F213B]/70 backdrop-blur-[2px] p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div
        className="w-full max-w-5xl bg-white rounded-2xl border border-[#DCE3EC] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-white/15 bg-[#0F213B] text-white flex items-center justify-between">
          <div>
            <h2 id="compare-modal-title" className="font-display text-xl font-semibold text-white">
              Side-by-Side Specification Comparison
            </h2>
            <p className="text-xs text-[#DEC18C] mt-0.5">
              Comparing {products.length} selected outdoor sets
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#DCE5F2] hover:bg-white/10"
            aria-label="Close comparison"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-x-auto p-6">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#DCE3EC]">
                <th className="w-40 py-3 pr-4 font-medium text-[#6A7B91] align-bottom">
                  Specification
                </th>
                {products.map((product) => (
                  <th key={product.id} className="py-3 px-3 align-top min-w-[200px]">
                    <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#DCE3EC] bg-[#EEF2F7] mb-3">
                      <ProductVisual
                        name={product.name}
                        category={product.category}
                        image={product.image}
                        blueprintKind={product.blueprintKind}
                      />
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/95 border border-[#DCE3EC] text-[#0F213B] flex items-center justify-center hover:border-[#0F213B]"
                        aria-label={`Remove ${product.name} from comparison`}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-semibold text-[#0F213B]">{product.name}</p>
                    <p className="text-xs font-normal text-[#344861] mt-0.5">{product.category}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EEF2F7]">
              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-[#6A7B91]">Price (incl. GST)</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-3 font-semibold text-[#0F213B] tabular-nums">
                    {formatINR(p.priceInr)}
                    <span className="block text-[11px] font-normal text-[#6A7B91]">
                      EMI from {formatINR(calculateMonthlyEmi(p.priceInr))}/mo
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-[#6A7B91]">Dimensions</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-3 font-mono text-xs text-[#0F213B] tabular-nums">
                    {p.dimensions}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-[#6A7B91]">Seating Capacity</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-3 text-xs text-[#344861]">
                    {p.seatingCapacity}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-[#6A7B91]">Warranty</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-3 text-xs text-[#344861]">
                    {p.warranty}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-[#6A7B91]">Dispatch Lead Time</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-3 text-xs text-[#344861]">
                    {p.leadTime}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3.5 pr-4 text-xs font-medium text-[#6A7B91]">Finish Options</td>
                {products.map((p) => (
                  <td key={p.id} className="py-3.5 px-3 text-xs text-[#344861]">
                    {p.frameSwatches.map((s) => s.name).join(' · ')}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-4 pr-4" />
                {products.map((p) => (
                  <td key={p.id} className="py-4 px-3">
                    <button
                      type="button"
                      onClick={() => onAddToBag(p)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0F213B] text-white text-xs font-semibold rounded-md hover:bg-[#19355D] transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add to Bag</span>
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
