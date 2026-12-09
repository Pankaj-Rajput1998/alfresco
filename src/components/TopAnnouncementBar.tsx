import React from 'react';
import { ClipboardList, PhoneCall, Sparkles, Truck, X } from 'lucide-react';

interface TopAnnouncementBarProps {
  promoApplied: boolean;
  activityCount: number;
  onApplyPromo: () => void;
  onOrderSwatches: () => void;
  onAskQuestion: () => void;
  onOpenOrders: () => void;
  onDismiss: () => void;
}

export const TopAnnouncementBar: React.FC<TopAnnouncementBarProps> = ({
  promoApplied,
  activityCount,
  onApplyPromo,
  onOrderSwatches,
  onAskQuestion,
  onOpenOrders,
  onDismiss,
}) => {
  return (
    <div
      id="top"
      role="region"
      aria-label="Offers and customer concierge bar"
      className="w-full bg-[#091526] text-[#DCE5F2] border-b border-white/10"
    >
      <div className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 min-h-[38px] py-1.5 flex items-center justify-between gap-4 text-xs">
        {/* Left: Direct Buy-on-Call Concierge */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href="tel:+917677622997"
            className="inline-flex items-center gap-1.5 text-[#DEC18C] hover:text-white font-medium transition-colors whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Buy on Call: +91 76776 22997</span>
          </a>
          <span className="text-white/25" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={onAskQuestion}
            className="text-[#DCE5F2] hover:text-[#DEC18C] underline underline-offset-4 transition-colors whitespace-nowrap"
          >
            Book 15-Min Callback
          </button>
        </div>

        {/* Center: Seasonal Coupon & Delivery Highlight */}
        <div className="flex-1 flex items-center justify-start lg:justify-center gap-2 min-w-0">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 hidden sm:inline" aria-hidden="true" />
          <p className="truncate text-[11px] sm:text-xs text-[#DCE5F2]">
            <span className="font-semibold text-white">Flat 20% Off</span> with{' '}
            <span className="font-mono font-semibold text-[#DEC18C]">ALFRESCO20</span>
            <span className="hidden sm:inline">
              {' '}
              · 10% Booking COD · Free Delivery ₹50,000+
            </span>
          </p>
          <button
            type="button"
            onClick={onApplyPromo}
            className={`px-2 py-0.5 text-[11px] font-semibold rounded transition-colors whitespace-nowrap shrink-0 ${
              promoApplied
                ? 'bg-white/15 text-[#DEC18C]'
                : 'bg-[#D4AF37] text-[#0F213B] hover:bg-[#DEC18C]'
            }`}
          >
            {promoApplied ? 'Code Applied ✓' : 'Apply Code'}
          </button>
        </div>

        {/* Right: Quick Links + Track Orders + Dismiss */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOrderSwatches}
            className="hidden md:inline-flex items-center gap-1.5 text-[#DCE5F2] hover:text-[#DEC18C] transition-colors whitespace-nowrap"
          >
            <Truck className="w-3.5 h-3.5 text-[#DEC18C]" aria-hidden="true" />
            <span>Free Swatch Box</span>
          </button>

          <button
            type="button"
            onClick={onOpenOrders}
            className="inline-flex items-center gap-1 text-[#DEC18C] hover:text-white transition-colors whitespace-nowrap font-medium"
          >
            <ClipboardList className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">
              Track Orders{activityCount > 0 ? ` (${activityCount})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={onDismiss}
            className="w-6 h-6 inline-flex items-center justify-center rounded text-[#B8C7DC] hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Dismiss announcement bar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
