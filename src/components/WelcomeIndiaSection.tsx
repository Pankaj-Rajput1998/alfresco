import React, { useState } from 'react';
import { ArrowRight, Compass, ShieldCheck } from 'lucide-react';

interface WelcomeIndiaSectionProps {
  onExploreCraftsmanship: () => void;
  onExploreCollections: () => void;
}

export const WelcomeIndiaSection: React.FC<WelcomeIndiaSectionProps> = ({
  onExploreCraftsmanship,
  onExploreCollections,
}) => {
  const [swingFailed, setSwingFailed] = useState(false);
  const [sofaFailed, setSofaFailed] = useState(false);

  return (
    <section
      id="welcome-story"
      className="py-16 lg:py-20 bg-white text-[#0F213B] border-b border-[#DCE3EC]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative & Made in India Emblem */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
              Welcome to Alfresco Edition
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#0F213B]">
              Designing the Perfect Piece for Every Moment
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#0F213B]">
              India Outdoors: Where Beauty Meets Durability
            </p>
            <p className="text-sm sm:text-base text-[#344861] leading-relaxed">
              Sustainable Luxury: Outdoor Furniture, Handcrafted in India for Style &amp; Strength.
              Every braided rope weave, virgin HDPE wicker strand, and sand-cast aluminium frame is
              built in-house to elevate gardens, terraces, balconies, and coastal resorts across
              India.
            </p>

            {/* Bespoke Made in India Craft Seal Card */}
            <div className="p-5 rounded-xl bg-[#0F213B] text-white border border-[#19355D] flex items-center gap-4">
              <div className="w-16 h-16 shrink-0 flex items-center justify-center">
                <svg
                  viewBox="0 0 80 80"
                  className="w-full h-full"
                  aria-label="Proudly Crafted in India Seal"
                >
                  <circle
                    cx="40"
                    cy="40"
                    r="36"
                    fill="#142A4A"
                    stroke="#D4AF37"
                    strokeWidth="2"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="30"
                    fill="none"
                    stroke="#DEC18C"
                    strokeWidth="0.8"
                    strokeDasharray="3 3"
                  />
                  <path d="M22 30 H58" stroke="#FF9933" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M22 40 H58" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M22 50 H58" stroke="#138808" strokeWidth="3.5" strokeLinecap="round" />
                  <circle
                    cx="40"
                    cy="40"
                    r="3"
                    fill="none"
                    stroke="#0F213B"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Proudly Crafted in India</p>
                <p className="text-xs text-[#DCE5F2] mt-1 leading-relaxed">
                  Artisan weaving meets weather-rated TIG-welded aluminium at our Ghaziabad studio
                  &amp; manufacturing workshop.
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onExploreCollections}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#0F213B] text-white text-xs font-semibold rounded-md hover:bg-[#19355D] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B]"
              >
                <span>Shop Signatures</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreCraftsmanship}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] border border-[#C7D2E0] text-[#0F213B] text-xs font-medium rounded-md hover:border-[#0F213B] hover:bg-[#F6F8FB] transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B]"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
                <span>Inspect Weather Ratings</span>
              </button>
            </div>
          </div>

          {/* Right Architectural Showcase Mosaic */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative rounded-xl overflow-hidden border border-[#DCE3EC] bg-[#EEF2F7] aspect-[4/3]">
              {!swingFailed ? (
                <img
                  src="/src/assets/images/product_braided_rope_swing_1796718522777.jpg"
                  alt="Udaipur Braided Rope Swing crafted for Indian balconies and patios"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setSwingFailed(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-xs text-[#344861]">
                  Hand-Tensioned Braided Rope Swing
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091425]/90 via-[#0F213B]/55 to-transparent p-4">
                <p className="text-xs font-semibold text-[#DEC18C]">01. Signature Swings</p>
                <p className="text-xs text-white/90 mt-0.5">
                  Hand-tensioned 12mm olefin cord on arched aluminium stands
                </p>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-[#DCE3EC] bg-[#EEF2F7] aspect-[4/3]">
              {!sofaFailed ? (
                <img
                  src="/src/assets/images/product_rope_sofa_set_1796718525227.jpg"
                  alt="Alibaug Teak and Braided Rope Lounge Set on a stone patio"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setSofaFailed(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-xs text-[#344861]">
                  Teak &amp; Rope Courtyard Lounge
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091425]/90 via-[#0F213B]/55 to-transparent p-4">
                <p className="text-xs font-semibold text-[#DEC18C]">02. Architectural Lounging</p>
                <p className="text-xs text-white/90 mt-0.5">
                  Burma-grade seasoned teak paired with quick-dry Sunbrella cushions
                </p>
              </div>
            </div>

            <div className="sm:col-span-2 p-5 rounded-xl bg-[#F6F8FB] border border-[#DCE3EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Compass className="w-5 h-5 text-[#9A7426] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0F213B]">
                    Tailored Proportions for Indian Balconies, Verandas &amp; Lawns
                  </p>
                  <p className="text-xs text-[#344861] mt-1">
                    Custom cushion palettes, frame finishes, and modular layouts crafted to fit
                    your floor plan.
                  </p>
                </div>
              </div>
              <a
                href="#spaces"
                className="text-xs font-semibold text-[#0F213B] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Open Space Planner →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
