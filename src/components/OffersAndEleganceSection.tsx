import React from 'react';
import { ArrowRight, BadgePercent, CreditCard, ReceiptIndianRupee, Truck } from 'lucide-react';

interface OffersAndEleganceSectionProps {
  onApplyPromoAndOpenCart: () => void;
  onEnableGstAndOpenCart: () => void;
  onExploreCollections: () => void;
  onCheckShippingPin: () => void;
}

export const OffersAndEleganceSection: React.FC<OffersAndEleganceSectionProps> = ({
  onApplyPromoAndOpenCart,
  onEnableGstAndOpenCart,
  onExploreCollections,
  onCheckShippingPin,
}) => {
  const offerCards = [
    {
      id: 'flat-20',
      icon: BadgePercent,
      eyebrow: 'Limited Season Offer',
      title: 'Flat 20% Off',
      detail: 'Apply promo code ALFRESCO20 in your shopping bag for instant 20% savings.',
      cta: 'Activate Code & View Bag',
      onClick: onApplyPromoAndOpenCart,
    },
    {
      id: 'gst-discount',
      icon: ReceiptIndianRupee,
      eyebrow: 'Business & Hospitality',
      title: 'Get 18% GST Discount',
      detail: 'Enable full GSTIN tax invoice billing to claim 18% Input Tax Credit.',
      cta: 'Enable GST Invoice',
      onClick: onEnableGstAndOpenCart,
    },
    {
      id: 'emi-options',
      icon: CreditCard,
      eyebrow: 'Flexible Payments',
      title: 'No-Cost & Low-Cost EMI',
      detail: 'Spread patio and dining investments easily across 3, 6, or 12 monthly plans.',
      cta: 'Explore EMI Eligible Sets',
      onClick: onExploreCollections,
    },
    {
      id: 'free-shipping',
      icon: Truck,
      eyebrow: 'Insured Pan-India Logistics',
      title: 'Enjoy Free Shipping',
      detail: 'Complimentary white-glove delivery on orders above ₹50,000 across major hubs.',
      cta: 'Check Your PIN Code',
      onClick: onCheckShippingPin,
    },
  ];

  return (
    <>
      {/* Full-Width Deep Navy Promotional Offers Band */}
      <section id="offers" className="py-16 lg:py-20 bg-[#0F213B] text-white">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#DEC18C]">
                Grab Your Favorites
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-white">
                Relax in Style: Outdoor Comfort at Unbeatable Savings!
              </h2>
            </div>
            <p className="text-sm text-[#DCE5F2] max-w-md">
              Select any benefit below to activate seasonal savings, B2B tax invoicing, or delivery
              checks directly.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {offerCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={card.onClick}
                  className="group text-left p-6 rounded-xl bg-[#142A4A] border border-white/15 hover:border-[#DEC18C] hover:bg-[#19355D] transition-all flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#0F213B] border border-white/15 flex items-center justify-center text-[#D4AF37]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-xs font-semibold tracking-wide text-[#DEC18C]">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#DCE5F2] leading-relaxed">{card.detail}</p>
                  </div>

                  <span className="mt-5 pt-3 border-t border-white/10 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] group-hover:text-white">
                    <span>{card.cta}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* "Timeless Organic Elegance" Full-Width Architectural Craft Band */}
      <section
        id="organic-elegance"
        className="py-16 lg:py-20 bg-[#EEF2F7] text-[#0F213B] border-t border-[#DCE3EC]"
      >
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
              Architectural Outdoor Craft
            </p>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F213B]">
              Timeless Organic Elegance
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#344861] leading-relaxed">
              Elevate your garden, terrace, and open courtyard into a calm extension of your
              architecture. Our weather-resistant braided rope, handwoven HDPE wicker, and cast
              aluminium silhouettes pair warm organic curves with quiet structural strength—season
              after season.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onExploreCollections}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[#0F213B] text-white text-sm font-semibold rounded-md hover:bg-[#19355D] transition-colors"
              >
                <span>Shop All Outdoor Collections</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#craftsmanship"
                className="inline-flex items-center px-5 py-3 min-h-[44px] border border-[#C7D2E0] text-[#0F213B] text-sm font-medium rounded-md hover:border-[#0F213B] hover:bg-white transition-colors"
              >
                Explore Weather Materials
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
