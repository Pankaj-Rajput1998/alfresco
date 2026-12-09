import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Grid2x2,
  ImageIcon,
  MessageCircleQuestion,
  Sliders,
  X,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { Product } from '../types/store';
import { formatINR } from '../utils/formatters';

type GalleryCategory =
  | 'All Spaces'
  | 'Poolside & Villas'
  | 'Terraces & Rooftops'
  | 'Garden & Dining'
  | 'Balcony Retreats';

interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: Exclude<GalleryCategory, 'All Spaces'>;
  finishSummary: string;
  image: string;
  featuredProductId: string;
  story: string;
}

interface CloserLookGallerySectionProps {
  onInspectProduct: (product: Product) => void;
  onAskQuestion: (topicOrProduct: string) => void;
}

const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Spaces',
  'Poolside & Villas',
  'Terraces & Rooftops',
  'Garden & Dining',
  'Balcony Retreats',
];

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-goa-infinity',
    title: 'Infinity Poolside Wicker Sun Deck',
    location: 'Assagao, Goa',
    category: 'Poolside & Villas',
    finishSummary: 'Driftwood Viro Wicker · Ivory Sunbrella Linen',
    image: '/src/assets/images/gallery_goa_pool_loungers_1796794770195.jpg',
    featuredProductId: 'ae-wicker-daybed-03',
    story:
      'Coastal salt-air rated synthetic rattan frames paired with quick-dry reticulated foam cushions flanking travertine pool coping.',
  },
  {
    id: 'gal-braided-swing',
    title: 'Twin-Arch Braided Rope Veranda Swing',
    location: 'Udaipur Villa Terrace',
    category: 'Balcony Retreats',
    finishSummary: 'Matte Charcoal Aluminium · Ivory Outdoor Linen',
    image: '/src/assets/images/product_braided_rope_swing_1796718522777.jpg',
    featuredProductId: 'ae-rope-swing-01',
    story:
      'Marine-grade 12mm olefin braided cord tensioned across a freestanding rustproof twin-arch frame.',
  },
  {
    id: 'gal-alibaug-sofa',
    title: 'Teak & Braided Rope Courtyard Sofa',
    location: 'Mandwa, Alibaug',
    category: 'Poolside & Villas',
    finishSummary: 'Seasoned Burma Teak · Charcoal Rope & Oatmeal Canvas',
    image: '/src/assets/images/product_rope_sofa_set_1796718525227.jpg',
    featuredProductId: 'ae-rope-sofa-02',
    story:
      'Low architectural outdoor sofa proportioned for coastal sea breeze with cushions that dry rapidly after rain.',
  },
  {
    id: 'gal-mumbai-rooftop-bar',
    title: 'Sea-View Penthouse Twilight Bar',
    location: 'Worli, Mumbai',
    category: 'Terraces & Rooftops',
    finishSummary: 'Charcoal Olefin Rope · Seasoned Teak Counter',
    image: '/src/assets/images/gallery_mumbai_rooftop_bar_1796794770782.jpg',
    featuredProductId: 'ae-rope-bar-09',
    story:
      'Brushed 304 stainless steel footrests and weather-sealed Burma teak bar ledges styled for open-sky evening entertaining.',
  },
  {
    id: 'gal-bengaluru-balcony',
    title: 'Canopy-View Urban Balcony Swing Corner',
    location: 'Indiranagar, Bengaluru',
    category: 'Balcony Retreats',
    finishSummary: 'Matte Charcoal Frame · Oatmeal Linen Cushions',
    image: '/src/assets/images/gallery_urban_balcony_swing_1796794773322.jpg',
    featuredProductId: 'ae-rope-swing-01',
    story:
      'Compact freestanding swing arch fitted cleanly inside a tiled apartment balcony with zero ceiling drilling needed.',
  },
  {
    id: 'gal-resort-canopy-daybed',
    title: 'Four-Poster Resort Poolside Daybed',
    location: 'Candolim, Goa',
    category: 'Poolside & Villas',
    finishSummary: 'Espresso Java Weave · Resort Ivory Drapery',
    image: '/src/assets/images/product_wicker_daybed_1796718525287.jpg',
    featuredProductId: 'ae-wicker-daybed-03',
    story:
      'Hospitality-grade hydraulic reclining daybed with tie-back UPF canopy curtains designed for boutique resorts.',
  },
  {
    id: 'gal-jaipur-heritage-dining',
    title: 'Heritage Lawn Dining & Shade Pavilion',
    location: 'Civil Lines, Jaipur',
    category: 'Garden & Dining',
    finishSummary: 'Antique Bronze Cast Aluminium · Warm Stone Canopy',
    image: '/src/assets/images/gallery_jaipur_lawn_dining_1796794769790.jpg',
    featuredProductId: 'ae-cast-dining-05',
    story:
      'Rustproof sand-cast dining set shaded under a 360-degree foot-pedal cantilever umbrella along sandstone arches.',
  },
  {
    id: 'gal-lutyens-cast-dining',
    title: 'Cast Aluminium Lattice Garden Dining',
    location: 'Jor Bagh, New Delhi',
    category: 'Garden & Dining',
    finishSummary: 'Hand-Brushed Antique Bronze · Cream Piped Cushions',
    image: '/src/assets/images/product_cast_aluminium_dining_1796718525466.jpg',
    featuredProductId: 'ae-cast-dining-05',
    story:
      '100% solid sand-cast aluminium veranda dining ensemble backed by a 10-year zero-rust structural warranty.',
  },
  {
    id: 'gal-cantilever-shade',
    title: '360° Foot-Pedal Cantilever Shade Deck',
    location: 'Jodhpur Villa Lawn',
    category: 'Garden & Dining',
    finishSummary: 'Anthracite Aluminium · 320gsm UPF 50+ Warm Stone',
    image: '/src/assets/images/product_cantilever_parasol_1796718525879.jpg',
    featuredProductId: 'ae-parasol-cantilever-04',
    story:
      'Side-pole architectural canopy engineered with double wind vents for up to 45 km/h gusts.',
  },
  {
    id: 'gal-delhi-terrace-sectional',
    title: 'Architectural Courtyard L-Sectional Terrace',
    location: 'Vasant Vihar, Delhi NCR',
    category: 'Terraces & Rooftops',
    finishSummary: 'Charcoal & Teak · Travertine Coffee Table',
    image: '/src/assets/images/hero_alfresco_terrace_1796718524671.jpg',
    featuredProductId: 'ae-courtyard-sectional-06',
    story:
      'Modular eight-seater braided rope arrangement proportioned cleanly for rooftop terraces and farmhouse lawns.',
  },
  {
    id: 'gal-alibaug-veranda',
    title: 'Monsoon Veranda Teak & Rope Lounge',
    location: 'Alibaug Seafront',
    category: 'Poolside & Villas',
    finishSummary: 'Natural Teak & Charcoal Cord · Oatmeal Canvas',
    image: '/src/assets/images/hero_veranda_lounge_1796727505808.jpg',
    featuredProductId: 'ae-rope-sofa-02',
    story:
      'Covered veranda seating built for heavy monsoon seasons with zippered removable cushion covers.',
  },
  {
    id: 'gal-udaipur-twilight-courtyard',
    title: 'Evening Courtyard Lantern Terrace',
    location: 'Fateh Sagar, Udaipur',
    category: 'Terraces & Rooftops',
    finishSummary: 'Smoked Teak & Limestone Grey Outdoor Fabric',
    image: '/src/assets/images/hero_courtyard_twilight_1796727505957.jpg',
    featuredProductId: 'ae-occasional-chair-12',
    story:
      'Sculpted outdoor accent armchairs and low conversation tables framed against stone garden planters.',
  },
];

const VISIBLE_SLOT_OFFSETS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

function wrapIndex(index: number, length: number): number {
  return ((index % length) + length) % length;
}

export const CloserLookGallerySection: React.FC<CloserLookGallerySectionProps> = ({
  onInspectProduct,
  onAskQuestion,
}) => {
  const [scrollPosition, setScrollPosition] = useState(4.0);
  const [isDragging, setIsDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(1360);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Lightbox & Full Grid Modal state
  const [fullGalleryOpen, setFullGalleryOpen] = useState(false);
  const [modalCategory, setModalCategory] = useState<GalleryCategory>('All Spaces');
  const [lightboxItemIndex, setLightboxItemIndex] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{
    active: boolean;
    startX: number;
    startScroll: number;
    movedDistance: number;
    pointerId: number | null;
  }>({
    active: false,
    startX: 0,
    startScroll: 4.0,
    movedDistance: 0,
    pointerId: null,
  });

  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) {
        setStageWidth(stageRef.current.clientWidth);
      } else {
        setStageWidth(window.innerWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const totalItems = GALLERY_ITEMS.length;

  const shiftCarousel = useCallback((delta: number) => {
    setScrollPosition((prev) => Math.round(prev + delta));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startScroll: scrollPosition,
      movedDistance: 0,
      pointerId: e.pointerId,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    dragState.current.movedDistance = Math.max(dragState.current.movedDistance, Math.abs(dx));
    const pxPerCard = stageWidth < 640 ? 155 : 210;
    setScrollPosition(dragState.current.startScroll - dx / pxPerCard);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
    if (dragState.current.pointerId !== null) {
      try {
        e.currentTarget.releasePointerCapture(dragState.current.pointerId);
      } catch {
        // Ignore if capture already released
      }
    }
    setScrollPosition((prev) => Math.round(prev));
  };

  const handleCardClick = (itemIndex: number) => {
    if (dragState.current.movedDistance > 6) return;
    setModalCategory('All Spaces');
    setLightboxItemIndex(itemIndex);
  };

  const modalVisibleItems =
    modalCategory === 'All Spaces'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === modalCategory);

  const activeLightboxItem =
    lightboxItemIndex !== null ? modalVisibleItems[lightboxItemIndex] ?? null : null;

  const activeFeaturedProduct = activeLightboxItem
    ? PRODUCTS.find((p) => p.id === activeLightboxItem.featuredProductId) ?? PRODUCTS[0]
    : null;

  useEffect(() => {
    if (lightboxItemIndex === null && !fullGalleryOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxItemIndex !== null) {
          setLightboxItemIndex(null);
        } else {
          setFullGalleryOpen(false);
        }
      } else if (lightboxItemIndex !== null && e.key === 'ArrowRight') {
        setLightboxItemIndex((prev) =>
          prev === null ? null : (prev + 1) % modalVisibleItems.length
        );
      } else if (lightboxItemIndex !== null && e.key === 'ArrowLeft') {
        setLightboxItemIndex((prev) =>
          prev === null ? null : (prev - 1 + modalVisibleItems.length) % modalVisibleItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItemIndex, fullGalleryOpen, modalVisibleItems.length]);

  // Responsive card geometry tuned so 9 panels (-4..+4) form the exact concave arc inside 1440px
  const isCompactViewport = stageWidth < 768;
  const viewportScale = isCompactViewport ? 0.88 : Math.min(1, Math.max(0.72, stageWidth / 1380));
  const cardWidth = Math.round(176 * viewportScale);
  const cardHeight = Math.round(260 * viewportScale);
  const baseSpacing = Math.round(166 * viewportScale);

  const baseIdx = Math.floor(scrollPosition);
  const fractional = scrollPosition - baseIdx;

  return (
    <section
      id="gallery"
      className="w-full py-14 lg:py-20 bg-white border-t border-[#DCE3EC] overflow-hidden"
    >
      {/* Centered Header matching reference ("Gallery" / "Take a closer look" / "Drag to browse.") */}
      <div className="px-4 sm:px-8 text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#344861]">
          <Globe className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
          <span>Gallery</span>
        </div>

        <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#0F213B] tracking-tight">
          Take a closer look
        </h2>

        <p className="mt-2 text-sm text-[#344861]">
          A selection of photographs from our gallery. Drag to browse.
        </p>
      </div>

      {/* 3D Curved Perspective Drag Ribbon Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="Curated outdoor furniture installation gallery, drag horizontally or use arrow buttons to browse"
        className={`relative mt-8 lg:mt-10 w-full select-none touch-pan-y overflow-hidden ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{
          height: isCompactViewport ? '320px' : '430px',
          perspective: isCompactViewport ? '680px' : '950px',
          perspectiveOrigin: '50% 50%',
        }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {VISIBLE_SLOT_OFFSETS.map((slotOffset) => {
            const logicalSlot = baseIdx + slotOffset;
            const itemIndex = wrapIndex(logicalSlot, totalItems);
            const item = GALLERY_ITEMS[itemIndex];

            // Continuous relative position d centered at 0
            const d = slotOffset - fractional;
            const absD = Math.abs(d);

            // Concave cylindrical arc: center card recedes softly while outer cards angle inward & flare taller
            const linearX = d * baseSpacing;
            const curveCompression = Math.sign(d) * Math.pow(absD, 1.8) * 11 * viewportScale;
            const translateX = linearX - curveCompression;
            const translateZ = -80 + Math.pow(absD, 1.85) * 17.5;
            const rotateY = -d * 11;
            const opacity = absD > 4.15 ? Math.max(0, 1 - (absD - 4.15) * 1.4) : 1;
            const zIndex = Math.round(50 + absD * 10);
            const isFailed = Boolean(failedImages[item.id]);

            return (
              <div
                key={`${logicalSlot}-${item.id}`}
                onClick={() => handleCardClick(itemIndex)}
                role="button"
                tabIndex={Math.abs(d) < 0.6 ? 0 : -1}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardClick(itemIndex);
                  }
                }}
                aria-label={`${item.title} in ${item.location} — open details`}
                className="group absolute overflow-hidden rounded-[2px] bg-[#EEF2F7] shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B]"
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  transform: `translate3d(${translateX.toFixed(1)}px, 0px, ${translateZ.toFixed(
                    1
                  )}px) rotateY(${rotateY.toFixed(2)}deg)`,
                  opacity,
                  zIndex,
                  transition: isDragging
                    ? 'none'
                    : 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease',
                  willChange: 'transform',
                }}
              >
                {!isFailed ? (
                  <img
                    src={item.image}
                    alt={`${item.title} in ${item.location}`}
                    draggable={false}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover pointer-events-none transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-[#EEF2F7]">
                    <ImageIcon className="w-6 h-6 text-[#9A7426] mb-1.5" aria-hidden="true" />
                    <span className="text-xs font-semibold text-[#0F213B]">{item.title}</span>
                  </div>
                )}

                {/* Subtle bottom gradient caption on hover / center focus */}
                <div
                  className="
                    absolute inset-x-0 bottom-0 p-3
                    bg-gradient-to-t from-[#0F213B]/85 via-[#0F213B]/35 to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none
                  "
                >
                  <p className="text-[11px] text-[#DEC18C] truncate">{item.location}</p>
                  <p className="text-xs font-semibold text-white line-clamp-1">{item.title}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left / Right Subtle Stage Stepper Arrows */}
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => shiftCarousel(-1)}
          aria-label="Scroll gallery left"
          className="
            hidden sm:inline-flex items-center justify-center
            absolute left-4 top-1/2 -translate-y-1/2 z-[95]
            w-10 h-10 rounded-full bg-white/90 border border-[#DCE3EC] text-[#0F213B]
            shadow-md hover:bg-[#0F213B] hover:text-white transition-colors
          "
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => shiftCarousel(1)}
          aria-label="Scroll gallery right"
          className="
            hidden sm:inline-flex items-center justify-center
            absolute right-4 top-1/2 -translate-y-1/2 z-[95]
            w-10 h-10 rounded-full bg-white/90 border border-[#DCE3EC] text-[#0F213B]
            shadow-md hover:bg-[#0F213B] hover:text-white transition-colors
          "
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Dual High-Conversion CTAs Centered Below Ribbon (See the gallery + Contact us) */}
      <div className="mt-8 px-4 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            setModalCategory('All Spaces');
            setFullGalleryOpen(true);
          }}
          className="px-6 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold rounded-md bg-[#0F213B] text-white hover:bg-[#19355D] transition-colors whitespace-nowrap"
        >
          See the gallery
        </button>
        <button
          type="button"
          onClick={() => onAskQuestion('Lookbook Gallery Consultation & Space Advice')}
          className="px-6 py-2.5 min-h-[42px] text-xs sm:text-sm font-semibold rounded-md bg-white border border-[#DCE3EC] text-[#0F213B] hover:border-[#0F213B] hover:bg-[#F6F8FB] transition-colors whitespace-nowrap"
        >
          Contact us
        </button>
      </div>

      {/* Fullscreen Filterable Lookbook Grid Modal ("See the gallery") */}
      {fullGalleryOpen && lightboxItemIndex === null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F213B]/80 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
          onClick={() => setFullGalleryOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="full-gallery-modal-title"
        >
          <div
            className="w-full max-w-6xl bg-white rounded-2xl border border-[#DCE3EC] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#0F213B] text-white flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5">
                <Grid2x2 className="w-4 h-4 text-[#DEC18C]" aria-hidden="true" />
                <h3
                  id="full-gallery-modal-title"
                  className="font-display text-xl sm:text-2xl font-semibold"
                >
                  Installation Lookbook Gallery ({GALLERY_ITEMS.length} Photos)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFullGalleryOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#DCE5F2] hover:bg-white/10 transition-colors"
                aria-label="Close full gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Category Filter Bar */}
            <div className="px-6 py-3.5 bg-[#F6F8FB] border-b border-[#DCE3EC] flex items-center gap-2 overflow-x-auto shrink-0">
              {GALLERY_CATEGORIES.map((category) => {
                const active = modalCategory === category;
                const count =
                  category === 'All Spaces'
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((i) => i.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setModalCategory(category)}
                    className={`px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0F213B] text-white border-[#0F213B]'
                        : 'bg-white text-[#344861] border-[#DCE3EC] hover:border-[#0F213B]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`ml-1.5 font-mono tabular-nums text-[11px] ${
                        active ? 'text-[#DEC18C]' : 'text-[#6A7B91]'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Responsive Photo Grid */}
            <div className="p-6 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {modalVisibleItems.map((item, idx) => {
                const featuredProduct =
                  PRODUCTS.find((p) => p.id === item.featuredProductId) ?? PRODUCTS[0];
                return (
                  <div
                    key={item.id}
                    className="group border border-[#DCE3EC] rounded-xl overflow-hidden bg-[#F6F8FB] flex flex-col hover:border-[#0F213B] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxItemIndex(idx)}
                      className="aspect-[4/3] w-full overflow-hidden bg-[#EEF2F7] text-left"
                    >
                      <img
                        src={item.image}
                        alt={`${item.title} in ${item.location}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </button>
                    <div className="p-4 bg-white flex-1 flex flex-col justify-between gap-2.5 border-t border-[#DCE3EC]">
                      <div>
                        <p className="text-[11px] text-[#9A7426] font-medium">
                          {item.location} · {item.category}
                        </p>
                        <h4 className="font-display text-lg font-semibold text-[#0F213B] mt-0.5">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#344861] mt-1 tabular-nums">
                          Featured: {featuredProduct.name} · {formatINR(featuredProduct.priceInr)}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EEF2F7]">
                        <button
                          type="button"
                          onClick={() => {
                            setFullGalleryOpen(false);
                            onInspectProduct(featuredProduct);
                          }}
                          className="text-xs font-semibold text-[#0F213B] hover:text-[#9A7426] inline-flex items-center gap-1"
                        >
                          <span>Customise Set</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setLightboxItemIndex(idx)}
                          className="text-xs text-[#344861] hover:text-[#0F213B] underline underline-offset-4"
                        >
                          Inspect Photo
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Shoppable Single-Photo Lightbox Modal */}
      {activeLightboxItem && activeFeaturedProduct && lightboxItemIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F213B]/85 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
          onClick={() => setLightboxItemIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-photo-title"
        >
          <div
            className="w-full max-w-5xl bg-white rounded-2xl border border-[#DCE3EC] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="px-5 py-3.5 bg-[#0F213B] text-white flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2 text-xs text-[#DCE5F2]">
                <span className="font-mono text-[#DEC18C] font-semibold tabular-nums">
                  {String(lightboxItemIndex + 1).padStart(2, '0')} /{' '}
                  {String(modalVisibleItems.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeLightboxItem.location}</span>
                <span aria-hidden="true">·</span>
                <span className="hidden sm:inline text-[#B8C7DC]">
                  {activeLightboxItem.category}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItemIndex(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#DCE5F2] hover:bg-white/10 transition-colors"
                aria-label="Close installation photo viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto flex-1">
              <div className="lg:col-span-8 relative bg-[#0B182B] flex items-center justify-center min-h-[280px] sm:min-h-[420px]">
                <img
                  src={activeLightboxItem.image}
                  alt={`${activeLightboxItem.title} in ${activeLightboxItem.location}`}
                  className="w-full h-full max-h-[560px] object-cover"
                  referrerPolicy="no-referrer"
                />

                <button
                  type="button"
                  onClick={() =>
                    setLightboxItemIndex(
                      (lightboxItemIndex - 1 + modalVisibleItems.length) %
                        modalVisibleItems.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F213B]/80 border border-white/25 text-white inline-flex items-center justify-center hover:bg-[#0F213B] transition-colors"
                  aria-label="Previous installation photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxItemIndex(
                      (lightboxItemIndex + 1) % modalVisibleItems.length
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F213B]/80 border border-white/25 text-white inline-flex items-center justify-center hover:bg-[#0F213B] transition-colors"
                  aria-label="Next installation photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="lg:col-span-4 p-6 flex flex-col justify-between bg-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7426]">
                    Installation Details
                  </p>
                  <h3
                    id="lightbox-photo-title"
                    className="mt-1.5 font-display text-2xl font-semibold text-[#0F213B]"
                  >
                    {activeLightboxItem.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#344861] leading-relaxed">
                    {activeLightboxItem.story}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#DCE3EC] text-xs space-y-1.5 text-[#344861]">
                    <div>
                      <span className="text-[#6A7B91]">Finishes Used: </span>
                      <span className="font-medium text-[#0F213B]">
                        {activeLightboxItem.finishSummary}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6A7B91]">Dimensions: </span>
                      <span className="font-mono font-medium text-[#0F213B] tabular-nums">
                        {activeFeaturedProduct.dimensions}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 p-4 rounded-xl bg-[#F6F8FB] border border-[#DCE3EC]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A7426]">
                      Featured in This Setup
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-[#0F213B]">
                      {activeFeaturedProduct.name}
                    </p>
                    <p className="text-xs text-[#344861] mt-0.5">
                      {activeFeaturedProduct.subtitle}
                    </p>
                    <p className="mt-2 text-base font-semibold text-[#0F213B] tabular-nums">
                      {formatINR(activeFeaturedProduct.priceInr)}
                      <span className="ml-2 text-[11px] font-normal text-[#6A7B91]">
                        · {activeFeaturedProduct.leadTime}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxItemIndex(null);
                      setFullGalleryOpen(false);
                      onInspectProduct(activeFeaturedProduct);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-xs font-semibold rounded-md bg-[#0F213B] text-white hover:bg-[#19355D] transition-colors"
                  >
                    <Sliders className="w-3.5 h-3.5 text-[#DEC18C]" aria-hidden="true" />
                    <span>Customise &amp; Buy This Set</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setLightboxItemIndex(null);
                      setFullGalleryOpen(false);
                      onAskQuestion(
                        `${activeLightboxItem.title} (${activeLightboxItem.location}) — ${activeFeaturedProduct.name}`
                      );
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold rounded-md border border-[#0F213B] text-[#0F213B] hover:bg-[#EEF2F7] transition-colors"
                  >
                    <MessageCircleQuestion
                      className="w-3.5 h-3.5 text-[#9A7426]"
                      aria-hidden="true"
                    />
                    <span>Ask About Similar Setup</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
