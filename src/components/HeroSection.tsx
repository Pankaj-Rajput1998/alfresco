import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgePercent,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Palette,
  Pause,
  Play,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { ProductCategory } from '../types/store';

interface HeroSectionProps {
  onExploreCollections: (category?: ProductCategory) => void;
  onOpenTradeQuote: () => void;
  onOpenOffers: () => void;
  onOpenDelivery: () => void;
  onOpenBuyingGuide: () => void;
  onOpenCraftsmanship: () => void;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  ctaLabel: string;
  spotlightCaption: string;
  targetCategory?: ProductCategory;
  image: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-courtyard-twilight',
    eyebrow: 'Alfresco Edition · Luxury Outdoor Living Crafted in India',
    headline: 'Architectural Calm for Sunlit Courtyards & Gardens',
    subcopy:
      'Hand-tensioned braided rope sectionals, travertine stone tables, and quick-dry Sunbrella upholstery engineered for Indian summers and monsoons.',
    ctaLabel: 'Explore All Collections',
    spotlightCaption: 'Jaipur Courtyard L-Sectional · Twilight Edition',
    image: '/src/assets/images/hero_courtyard_twilight_1796727505957.jpg',
    alt: 'Luxury outdoor courtyard terrace at golden hour with charcoal braided rope sectional sofa and travertine coffee table beside a reflection pool',
  },
  {
    id: 'slide-veranda-lounge',
    eyebrow: 'Handwoven Virgin HDPE Wicker · Resort Edition',
    headline: 'Poolside Canopy Daybeds & Open-Air Veranda Living',
    subcopy:
      'Handwoven synthetic rattan paired with UV-rated outdoor drapery and sand-cast bronze dining silhouettes built to thrive in coastal humidity.',
    ctaLabel: 'Shop Handwoven Wicker',
    spotlightCaption: 'Goa Resort Canopy Daybed · Marine Drapery',
    targetCategory: 'Handwoven Wicker',
    image: '/src/assets/images/hero_veranda_lounge_1796727505808.jpg',
    alt: 'Modern resort garden pavilion in morning light featuring a handwoven resin wicker canopy daybed with ivory linen drapery and bronze dining set',
  },
  {
    id: 'slide-rope-swing',
    eyebrow: 'Signature Braided Rope · Monsoon & UV Tested',
    headline: 'Rope & Style: Where Comfort Meets Contemporary Form',
    subcopy:
      'Marine-grade 12mm olefin cord over TIG-welded aluminium frames—proportioned cleanly for high-rise balconies, verandas, and pool decks.',
    ctaLabel: 'Shop Braided Rope',
    spotlightCaption: 'Udaipur Braided Rope Swing · Twin-Arch Frame',
    targetCategory: 'Braided Rope',
    image: '/src/assets/images/product_braided_rope_swing_1796718522777.jpg',
    alt: 'Udaipur Braided Rope Swing suspended from a twin-arch aluminium stand on a garden terrace',
  },
  {
    id: 'slide-cast-dining',
    eyebrow: 'Solid Sand-Cast Aluminium · 10-Year Zero-Rust Guarantee',
    headline: 'Heirloom Cast Aluminium & 360° Garden Parasols',
    subcopy:
      'Weatherproof lattice dining sets and UPF 50+ cantilevered umbrellas designed for effortless outdoor entertaining across all seasons.',
    ctaLabel: 'Shop Cast Aluminium',
    spotlightCaption: 'Lutyens Cast Aluminium 6-Seater · Antique Bronze',
    targetCategory: 'Cast Aluminium',
    image: '/src/assets/images/product_cast_aluminium_dining_1796718525466.jpg',
    alt: 'Lutyens Cast Aluminium 6-seater outdoor dining set arranged on a courtyard lawn',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCollections,
  onOpenTradeQuote,
  onOpenOffers,
  onOpenDelivery,
  onOpenBuyingGuide,
  onOpenCraftsmanship,
}) => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(interval);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[activeSlideIdx] ?? HERO_SLIDES[0];

  const handlePrev = () => {
    setActiveSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const trustItems = [
    { icon: CreditCard, label: 'EMI on Credit Card', detail: '3–12 month plans', onClick: onOpenOffers },
    { icon: Truck, label: 'Free Shipping', detail: 'Pan-India above ₹50,000', onClick: onOpenDelivery },
    { icon: RefreshCcw, label: '7-Day Transit Cover', detail: 'Easy return or repair', onClick: onOpenBuyingGuide },
    { icon: ShieldCheck, label: 'Secure Payment', detail: 'UPI, Cards & Razorpay', onClick: onOpenOffers },
    { icon: Palette, label: 'Customizable', detail: 'Custom weaves & fabrics', onClick: onOpenDelivery },
    { icon: Sparkles, label: 'Latest Editions', detail: 'Architectural outdoor sets', onClick: () => onExploreCollections() },
    { icon: Award, label: '100% Guarantee', detail: 'Up to 10-year warranty', onClick: onOpenCraftsmanship },
    { icon: BadgePercent, label: 'Best Direct Price', detail: 'Studio & B2B rates', onClick: onOpenTradeQuote },
  ];

  return (
    <section id="top" className="w-full bg-[#F6F8FB]">
      {/* Full-Width Editorial Hero Banner Carousel */}
      <div
        className="relative w-full overflow-hidden bg-[#0F213B] min-h-[560px] sm:min-h-[610px] lg:min-h-[660px] flex items-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') handlePrev();
          if (e.key === 'ArrowRight') handleNext();
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured outdoor furniture collections"
      >
        {/* Crossfading Slide Images */}
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeSlideIdx;
          const imgBroken = Boolean(failedImages[slide.id]);
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
              }`}
              aria-hidden={!isCurrent}
            >
              {!imgBroken ? (
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className={`w-full h-full object-cover transition-transform duration-1000 ease-out ${
                    isCurrent ? 'scale-100' : 'scale-[1.03]'
                  }`}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({ ...prev, [slide.id]: true }))}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#0F213B] via-[#19355D] to-[#274B7D]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-[#091425]/92 via-[#0F213B]/68 to-[#0F213B]/15" />
            </div>
          );
        })}

        {/* Slide Foreground Content */}
        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16 pt-14 pb-28 sm:py-20 sm:pb-28 flex items-end justify-between gap-8">
          <div className="max-w-2xl text-white">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#DEC18C] mb-3">
              {activeSlide.eyebrow}
            </p>
            <h1 className="font-display text-[clamp(2.5rem,4.9vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-white mb-5">
              {activeSlide.headline}
            </h1>
            <p className="text-sm sm:text-base text-[#DCE5F2] leading-relaxed max-w-xl mb-8">
              {activeSlide.subcopy}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onExploreCollections(activeSlide.targetCategory)}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[#D4AF37] text-[#0F213B] text-sm font-semibold rounded-md hover:bg-[#DEC18C] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{activeSlide.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenTradeQuote}
                className="inline-flex items-center px-5 py-3 min-h-[44px] border border-white/35 bg-[#0F213B]/50 text-white text-sm font-medium rounded-md hover:border-[#DEC18C] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Architect &amp; Resort Quotes
              </button>
            </div>
          </div>

          {/* Subtle Architectural Slide Frame Index on Desktop */}
          <div className="hidden lg:flex flex-col items-end text-right shrink-0 pb-2">
            <span className="font-mono text-xs text-[#DEC18C] tabular-nums">
              0{activeSlideIdx + 1} / 0{HERO_SLIDES.length}
            </span>
            <p className="mt-1 text-xs font-medium text-[#DCE5F2] max-w-[220px]">
              {activeSlide.spotlightCaption}
            </p>
          </div>
        </div>

        {/* Bottom Slider Controls & Indicator Bars */}
        <div className="absolute inset-x-0 bottom-0 z-20 w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-4 sm:py-5 bg-gradient-to-t from-[#091425]/92 via-[#091425]/55 to-transparent flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 sm:gap-4 flex-1 overflow-x-auto">
            {HERO_SLIDES.map((slide, idx) => {
              const active = idx === activeSlideIdx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlideIdx(idx)}
                  aria-label={`Show slide ${idx + 1}: ${slide.headline}`}
                  aria-current={active ? 'true' : undefined}
                  className="group flex flex-col items-start gap-1.5 min-w-[48px] sm:min-w-[118px] py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                >
                  <span
                    className={`block h-1 w-full rounded-full transition-colors ${
                      active ? 'bg-[#D4AF37]' : 'bg-white/30 group-hover:bg-white/60'
                    }`}
                  />
                  <span
                    className={`hidden sm:block text-[11px] font-medium truncate max-w-[140px] ${
                      active ? 'text-[#DEC18C]' : 'text-white/75 group-hover:text-white'
                    }`}
                  >
                    0{idx + 1}. {slide.targetCategory ?? 'Featured'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              className="w-10 h-10 rounded-full border border-white/25 bg-[#0F213B]/70 text-white hover:border-[#DEC18C] hover:bg-white/10 transition-colors inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/25 bg-[#0F213B]/70 text-white hover:bg-[#D4AF37] hover:text-[#0F213B] hover:border-[#D4AF37] transition-colors inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              aria-label="Previous hero slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-white/25 bg-[#0F213B]/70 text-white hover:bg-[#D4AF37] hover:text-[#0F213B] hover:border-[#D4AF37] transition-colors inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              aria-label="Next hero slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width 8-Item Value & Trust Strip */}
      <div className="w-full bg-[#EEF2F7] border-y border-[#DCE3EC] text-[#0F213B]">
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
            {trustItems.map((item) => {
              const Icon = item.icon;
              if (item.onClick) {
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.onClick}
                    className="flex items-start gap-2.5 text-left rounded-md p-1.5 -m-1.5 hover:bg-white/70 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B]"
                  >
                    <Icon
                      className="w-4 h-4 text-[#0F213B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0F213B] leading-snug">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#344861] mt-0.5 leading-tight">
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              }
              return (
                <div key={item.label} className="flex items-start gap-2.5 p-1.5 -m-1.5">
                  <Icon
                    className="w-4 h-4 text-[#0F213B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#0F213B] leading-snug">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-[#344861] mt-0.5 leading-tight">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
