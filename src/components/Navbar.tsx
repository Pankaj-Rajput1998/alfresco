import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Images,
  Menu,
  Package,
  PhoneCall,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { BRAND_LOGO_URL, CATEGORY_SECTIONS, PRODUCTS } from '../data/catalog';
import { Product, ProductCategory } from '../types/store';
import { formatINR } from '../utils/formatters';
import { ServiceTab } from './ShowroomDeliverySection';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: 'All Collections' | ProductCategory) => void;
  onSelectProduct: (product: Product) => void;
  onOpenServiceTab: (tab: ServiceTab) => void;
  onAskQuestion: () => void;
}

const STATIC_NAV_LINKS = [
  { label: 'Space Planner', href: '#spaces' },
  { label: 'Offers', href: '#offers' },
  { label: 'Trade & B2B', href: '#trade' },
  { label: 'Delivery & Studio', href: '#delivery-studio' },
];

const FEATURED_MENU_IDS = [
  'ae-rope-swing-01',
  'ae-wicker-daybed-03',
  'ae-cast-dining-05',
];

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onSelectCategory,
  onSelectProduct,
  onOpenServiceTab,
  onAskQuestion,
}) => {
  const [logoFailed, setLogoFailed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileCollectionsExpanded, setMobileCollectionsExpanded] = useState(true);
  const headerRef = useRef<HTMLElement>(null);
  const hoverCloseTimer = useRef<number | null>(null);

  const featuredProducts = FEATURED_MENU_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
    (p): p is Product => Boolean(p)
  );

  const categoryCounts = PRODUCTS.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  useEffect(() => {
    if (!megaMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaMenuOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [megaMenuOpen]);

  const openMegaWithCancel = () => {
    if (hoverCloseTimer.current) {
      window.clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setMegaMenuOpen(true);
  };

  const scheduleMegaClose = () => {
    if (hoverCloseTimer.current) {
      window.clearTimeout(hoverCloseTimer.current);
    }
    hoverCloseTimer.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 140);
  };

  const handleCategoryClick = (cat: 'All Collections' | ProductCategory) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    onSelectCategory(cat);
  };

  const handleSpotlightClick = (product: Product) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    onSelectProduct(product);
  };

  const handleServiceAction = (tab: ServiceTab) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    onOpenServiceTab(tab);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#0F213B]/95 backdrop-blur-md text-white border-b border-white/10"
      onMouseLeave={scheduleMegaClose}
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Identity */}
        <a
          href="#top"
          onClick={() => setMegaMenuOpen(false)}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
          aria-label="Alfresco Edition Home"
        >
          {!logoFailed ? (
            <img
              src={BRAND_LOGO_URL}
              alt="Alfresco Edition"
              className="h-9 w-auto object-contain"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
            />
          ) : (
            <span className="font-display text-2xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
              Alfresco Edition
            </span>
          )}
        </a>

        {/* Zone 2: Primary Navigation Links + Mega Menu Trigger */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#DCE5F2]"
          aria-label="Main Navigation"
        >
          <div onMouseEnter={openMegaWithCancel}>
            <button
              type="button"
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              aria-expanded={megaMenuOpen}
              aria-controls="collections-mega-menu"
              className={`inline-flex items-center gap-1 py-1.5 underline-offset-8 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded ${
                megaMenuOpen
                  ? 'text-[#DEC18C] underline'
                  : 'hover:text-[#DEC18C] hover:underline'
              }`}
            >
              <span>Collections</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  megaMenuOpen ? 'rotate-180 text-[#DEC18C]' : 'text-[#B8C7DC]'
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {STATIC_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMegaMenuOpen(false)}
              onMouseEnter={() => setMegaMenuOpen(false)}
              className="hover:text-[#DEC18C] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0 py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Quick Callback Action + Primary Bag Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMegaMenuOpen(false);
              onAskQuestion();
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold border border-white/25 text-white rounded-md hover:border-[#DEC18C] hover:text-[#DEC18C] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#DEC18C] shrink-0" aria-hidden="true" />
            <span>Ask Expert</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMegaMenuOpen(false);
              onOpenCart();
            }}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-semibold bg-[#D4AF37] text-[#0F213B] rounded-md hover:bg-[#DEC18C] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={`Open shopping bag with ${cartCount} items`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Bag ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:bg-white/10 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Full-Width Mega Menu Panel */}
      {megaMenuOpen && (
        <div
          id="collections-mega-menu"
          onMouseEnter={openMegaWithCancel}
          onMouseLeave={scheduleMegaClose}
          className="hidden md:block absolute left-0 right-0 top-full bg-white text-[#0F213B] border-b border-[#DCE3EC] shadow-2xl"
        >
          <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-7">
            <div className="grid grid-cols-12 gap-8">
              {/* Column 1: Furniture Categories */}
              <div className="col-span-4 pr-6 border-r border-[#EEF2F7]">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
                    Outdoor Collections
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick('All Collections')}
                    className="text-xs font-semibold text-[#0F213B] hover:text-[#9A7426] inline-flex items-center gap-1"
                  >
                    <span>View All ({PRODUCTS.length})</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>

                <ul className="space-y-1">
                  {CATEGORY_SECTIONS.map((sec) => (
                    <li key={sec.category}>
                      <button
                        type="button"
                        onClick={() => handleCategoryClick(sec.category)}
                        className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#F6F8FB] transition-colors group flex items-start justify-between gap-3"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#0F213B] group-hover:text-[#9A7426] transition-colors">
                            {sec.category}
                          </p>
                          <p className="text-xs text-[#344861] line-clamp-1 mt-0.5">
                            {sec.pdfTitle}
                          </p>
                        </div>
                        <span className="text-xs font-mono tabular-nums text-[#344861] shrink-0 pt-0.5">
                          ({categoryCounts[sec.category] ?? 0})
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 2: Shop by Space & Customer Services */}
              <div className="col-span-3 pr-6 border-r border-[#EEF2F7]">
                <p className="text-xs font-semibold tracking-wider text-[#9A7426] mb-3">
                  Plan &amp; Customer Services
                </p>
                <ul className="space-y-1.5 text-sm">
                  <li>
                    <a
                      href="#spaces"
                      onClick={() => setMegaMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#0F213B] hover:bg-[#F6F8FB] hover:text-[#9A7426] font-medium transition-colors"
                    >
                      <Compass className="w-4 h-4 text-[#9A7426] shrink-0" aria-hidden="true" />
                      <span>Balcony &amp; Terrace Planner</span>
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleServiceAction('swatches')}
                      className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#0F213B] hover:bg-[#F6F8FB] hover:text-[#9A7426] font-medium transition-colors"
                    >
                      <Package className="w-4 h-4 text-[#9A7426] shrink-0" aria-hidden="true" />
                      <span>Order 3 Free Swatches</span>
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleServiceAction('delivery')}
                      className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#0F213B] hover:bg-[#F6F8FB] hover:text-[#9A7426] font-medium transition-colors"
                    >
                      <Truck className="w-4 h-4 text-[#9A7426] shrink-0" aria-hidden="true" />
                      <span>Check Delivery PIN Code</span>
                    </button>
                  </li>
                  <li>
                    <a
                      href="#gallery"
                      onClick={() => setMegaMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#0F213B] hover:bg-[#F6F8FB] hover:text-[#9A7426] font-medium transition-colors"
                    >
                      <Images className="w-4 h-4 text-[#9A7426] shrink-0" aria-hidden="true" />
                      <span>Installation Lookbook Gallery</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href="#craftsmanship"
                      onClick={() => setMegaMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[#0F213B] hover:bg-[#F6F8FB] hover:text-[#9A7426] font-medium transition-colors"
                    >
                      <Sparkles className="w-4 h-4 text-[#9A7426] shrink-0" aria-hidden="true" />
                      <span>Weather &amp; UV Ratings</span>
                    </a>
                  </li>
                </ul>

                <div className="mt-5 p-3.5 rounded-lg bg-[#0F213B] text-white">
                  <p className="text-xs font-semibold text-[#DEC18C]">Seasonal Advantage</p>
                  <p className="text-xs text-[#DCE5F2] mt-1 leading-relaxed">
                    Use <span className="font-mono font-semibold text-white">ALFRESCO20</span> for
                    Flat 20% Off + 18% GST Input Credit on B2B orders.
                  </p>
                </div>
              </div>

              {/* Column 3: Signature Product Spotlights */}
              <div className="col-span-5">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
                    Signature Spotlights
                  </p>
                  <span className="text-xs text-[#344861]">Click to customize finishes</span>
                </div>

                <div className="grid grid-cols-3 gap-3.5">
                  {featuredProducts.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSpotlightClick(item)}
                      className="group text-left rounded-xl border border-[#DCE3EC] bg-[#F6F8FB] overflow-hidden hover:border-[#0F213B] hover:bg-white transition-all flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full bg-[#EEF2F7] overflow-hidden">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>
                      <div className="p-2.5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-[11px] text-[#344861] truncate">{item.category}</p>
                          <p className="text-xs font-semibold text-[#0F213B] group-hover:text-[#9A7426] line-clamp-2 mt-0.5 leading-snug">
                            {item.name}
                          </p>
                        </div>
                        <p className="text-xs font-semibold text-[#0F213B] tabular-nums mt-2">
                          {formatINR(item.priceInr)}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer with Collections Accordion */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-white/10 bg-[#0B182B] px-4 py-3 flex flex-col gap-1 max-h-[82vh] overflow-y-auto"
          aria-label="Mobile Navigation"
        >
          <button
            type="button"
            onClick={() => setMobileCollectionsExpanded((prev) => !prev)}
            className="w-full flex items-center justify-between px-3 py-3 text-sm font-medium text-[#DCE5F2] hover:bg-white/10 rounded-md transition-colors"
            aria-expanded={mobileCollectionsExpanded}
          >
            <span>Collections</span>
            <ChevronDown
              className={`w-4 h-4 text-[#DEC18C] transition-transform ${
                mobileCollectionsExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileCollectionsExpanded && (
            <div className="pl-3 pb-2 space-y-1 border-b border-white/10 mb-1">
              <button
                type="button"
                onClick={() => handleCategoryClick('All Collections')}
                className="w-full text-left px-3 py-2 text-xs font-semibold text-[#DEC18C] hover:bg-white/10 rounded-md"
              >
                All Collections ({PRODUCTS.length})
              </button>
              {CATEGORY_SECTIONS.map((sec) => (
                <button
                  key={sec.category}
                  type="button"
                  onClick={() => handleCategoryClick(sec.category)}
                  className="w-full text-left px-3 py-2 text-xs text-[#DCE5F2] hover:text-white hover:bg-white/10 rounded-md flex items-center justify-between"
                >
                  <span>{sec.category}</span>
                  <span className="text-[#B8C7DC] font-mono tabular-nums">
                    ({categoryCounts[sec.category] ?? 0})
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleServiceAction('swatches')}
                className="w-full text-left px-3 py-2 text-xs text-[#B8C7DC] hover:text-white hover:bg-white/10 rounded-md"
              >
                Order 3 Free Swatches →
              </button>
            </div>
          )}

          {STATIC_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-3 text-sm font-medium text-[#DCE5F2] hover:text-white hover:bg-white/10 rounded-md transition-colors"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onAskQuestion();
            }}
            className="mt-1 inline-flex items-center justify-center gap-2 px-3 py-3 text-sm font-semibold rounded-md bg-white/10 text-[#DEC18C] hover:bg-white/15 transition-colors"
          >
            <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ask Expert / Book Callback</span>
          </button>
        </nav>
      )}
    </header>
  );
};
