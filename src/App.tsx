import React, { useEffect, useMemo, useState } from 'react';
import { Check, GitCompareArrows, Heart, Search, SlidersHorizontal, X } from 'lucide-react';
import { BuyingJourneySection } from './components/BuyingJourneySection';
import { CartDrawer } from './components/CartDrawer';
import { CategoryQuickJumpSection } from './components/CategoryQuickJumpSection';
import { CloserLookGallerySection } from './components/CloserLookGallerySection';
import { CompareModal } from './components/CompareModal';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { CustomerOrdersModal } from './components/CustomerOrdersModal';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OffersAndEleganceSection } from './components/OffersAndEleganceSection';
import { OutdoorSpacesSection } from './components/OutdoorSpacesSection';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { QuickQuestionModal } from './components/QuickQuestionModal';
import {
  ServiceTab,
  ShowroomDeliverySection,
} from './components/ShowroomDeliverySection';
import { TopAnnouncementBar } from './components/TopAnnouncementBar';
import { TopPicksCustomiseSection } from './components/TopPicksCustomiseSection';
import { TradeAndReviewsSection } from './components/TradeAndReviewsSection';
import { WelcomeIndiaSection } from './components/WelcomeIndiaSection';
import { CATEGORIES, CATEGORY_SECTIONS, PRODUCTS } from './data/catalog';
import {
  CartItem,
  CustomerRequestRecord,
  OrderReceipt,
  Product,
  ProductCategory,
} from './types/store';

const CART_STORAGE_KEY = 'alfresco_cart_v1';
const WISHLIST_STORAGE_KEY = 'alfresco_wishlist_v1';
const ORDERS_STORAGE_KEY = 'alfresco_orders_v1';
const REQUESTS_STORAGE_KEY = 'alfresco_requests_v1';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All Collections' | ProductCategory>(
    'All Collections'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [serviceTab, setServiceTab] = useState<ServiceTab>('delivery');

  const [cartOpen, setCartOpen] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);
  const [needGstInvoice, setNeedGstInvoice] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [topBarVisible, setTopBarVisible] = useState(true);
  const [ordersModalOpen, setOrdersModalOpen] = useState(false);

  const [quickViewState, setQuickViewState] = useState<{
    product: Product;
    frame?: string;
    fabric?: string;
  } | null>(null);
  const [quickQuestionState, setQuickQuestionState] = useState<{
    isOpen: boolean;
    topic?: string;
    product?: string;
  }>({ isOpen: false });
  const [tradePreselect, setTradePreselect] = useState<string | undefined>(undefined);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderReceipt[]>(() => {
    try {
      const saved = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderReceipt[]) : [];
    } catch {
      return [];
    }
  });

  const [customerRequests, setCustomerRequests] = useState<CustomerRequestRecord[]>(() => {
    try {
      const saved = window.localStorage.getItem(REQUESTS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CustomerRequestRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(customerRequests));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [customerRequests]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const totalBagCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const comparedProducts = useMemo(
    () =>
      compareIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
    [compareIds]
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All Collections': PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  const isGroupedCategoryView =
    selectedCategory === 'All Collections' &&
    !searchQuery.trim() &&
    !showSavedOnly &&
    sortBy === 'featured';

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let list = PRODUCTS.filter((item) => {
      if (selectedCategory !== 'All Collections' && item.category !== selectedCategory) {
        return false;
      }
      if (showSavedOnly && !wishlistIds.includes(item.id)) {
        return false;
      }
      if (query) {
        const haystack =
          `${item.name} ${item.category} ${item.subtitle} ${item.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.priceInr - b.priceInr);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.priceInr - a.priceInr);
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy, showSavedOnly, wishlistIds]);

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handleToggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        setToastMessage('Compare up to 3 outdoor sets at once—replaced oldest selection.');
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
  };

  const handleAddToBag = (
    product: Product,
    frameFinish: string,
    fabricTone: string,
    quantity = 1
  ) => {
    const cartKey = `${product.id}__${frameFinish}__${fabricTone}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: product.name,
          category: product.category,
          priceInr: product.priceInr,
          image: product.image,
          blueprintKind: product.blueprintKind,
          frameFinish,
          fabricTone,
          quantity,
        },
      ];
    });
    setToastMessage(`Added ${product.name} to your bag.`);
  };

  const handleAddBundleToBag = (products: Product[]) => {
    products.forEach((product) => {
      const frame = product.frameSwatches[0]?.name ?? 'Standard Finish';
      const fabric = product.fabricSwatches[0]?.name ?? 'Outdoor Linen';
      handleAddToBag(product, frame, fabric, 1);
    });
    setToastMessage(`Added ${products.length}-piece space pairing to your bag.`);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const scrollToElement = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplyPromoAndOpenCart = () => {
    setPromoApplied(true);
    setCartOpen(true);
    setToastMessage('Promo ALFRESCO20 (Flat 20% Off) activated in your bag.');
  };

  const handleEnableGstAndOpenCart = () => {
    setNeedGstInvoice(true);
    setCartOpen(true);
    setToastMessage('18% GST Input Tax Credit billing enabled in your bag.');
  };

  const resetAllFilters = () => {
    setSelectedCategory('All Collections');
    setSearchQuery('');
    setShowSavedOnly(false);
    setSortBy('featured');
  };

  const handleRecordRequest = (req: Omit<CustomerRequestRecord, 'createdAt'>) => {
    const newEntry: CustomerRequestRecord = {
      ...req,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setCustomerRequests((prev) => [newEntry, ...prev]);
    setToastMessage(`Saved confirmation ${req.id} to Track Orders & Bookings.`);
  };

  const handleReorderFromReceipt = (receipt: OrderReceipt) => {
    setCartItems((prev) => {
      const merged = [...prev];
      receipt.items.forEach((recItem) => {
        const idx = merged.findIndex((i) => i.cartKey === recItem.cartKey);
        if (idx >= 0) {
          merged[idx] = {
            ...merged[idx],
            quantity: merged[idx].quantity + recItem.quantity,
          };
        } else {
          merged.push({ ...recItem });
        }
      });
      return merged;
    });
    setCartOpen(true);
    setToastMessage(`Loaded items from ${receipt.orderNumber} into your bag.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-[#0F213B]">
      {topBarVisible && (
        <TopAnnouncementBar
          promoApplied={promoApplied}
          activityCount={orders.length + customerRequests.length}
          onApplyPromo={handleApplyPromoAndOpenCart}
          onOrderSwatches={() => {
            setServiceTab('swatches');
            scrollToElement('delivery-studio');
          }}
          onAskQuestion={() =>
            setQuickQuestionState({ isOpen: true, topic: 'Custom Dimensions & Layout' })
          }
          onOpenOrders={() => setOrdersModalOpen(true)}
          onDismiss={() => setTopBarVisible(false)}
        />
      )}

      <Navbar
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setShowSavedOnly(false);
          scrollToElement('collections');
        }}
        onSelectProduct={(product) => setQuickViewState({ product })}
        onOpenServiceTab={(tab) => {
          setServiceTab(tab);
          scrollToElement('delivery-studio');
        }}
        onAskQuestion={() =>
          setQuickQuestionState({ isOpen: true, topic: 'Custom Dimensions & Layout' })
        }
      />

      <main className="flex-1">
        {/* Hero Showcase + 8-Item Value & Trust Strip */}
        <HeroSection
          onExploreCollections={(cat) => {
            if (cat) {
              setSelectedCategory(cat);
              setShowSavedOnly(false);
            }
            scrollToElement('collections');
          }}
          onOpenTradeQuote={() => scrollToElement('trade')}
          onOpenOffers={() => scrollToElement('offers')}
          onOpenDelivery={() => {
            setServiceTab('delivery');
            scrollToElement('delivery-studio');
          }}
          onOpenBuyingGuide={() => scrollToElement('buying-guide')}
          onOpenCraftsmanship={() => scrollToElement('craftsmanship')}
        />

        {/* Crisp White "Welcome to Alfresco Edition" & "Proudly Crafted in India" */}
        <WelcomeIndiaSection
          onExploreCollections={() => scrollToElement('collections')}
          onExploreCraftsmanship={() => scrollToElement('craftsmanship')}
        />

        {/* 1-Tap Category & Furniture-Type Quick Discovery Grid */}
        <CategoryQuickJumpSection
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setShowSavedOnly(false);
            scrollToElement('collections');
          }}
          onInspectProduct={(product) => setQuickViewState({ product })}
          onAskQuestion={(topic) => setQuickQuestionState({ isOpen: true, topic })}
        />

        {/* Top Picks & Live Customisation Studio */}
        <TopPicksCustomiseSection
          onAddToBag={handleAddToBag}
          onInspectProduct={(product, frame, fabric) =>
            setQuickViewState({ product, frame, fabric })
          }
          onAskQuestion={(productLabel) =>
            setQuickQuestionState({ isOpen: true, product: productLabel })
          }
        />

        {/* Outdoor Furniture Collections on Full-Width Canvas */}
        <section id="collections" className="w-full py-12 lg:py-16 bg-[#F6F8FB]">
          <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
                  Curated Catalog
                </p>
                <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0F213B]">
                  Outdoor Furniture Collections
                </h2>
              </div>
              <p className="text-sm text-[#344861] max-w-md">
                Click any piece to customize frame finishes, Sunbrella outdoor fabrics, and EMI
                options, or compare up to 3 sets side by side.
              </p>
            </div>

            {/* Interactive Catalog Toolbar: Category Tabs with Counts, Search, Compare, Saved, Sort */}
            <div className="mt-8 flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-6 border-b border-[#DCE3EC]">
              <div
                className="flex items-center gap-1.5 overflow-x-auto pb-1 xl:pb-0"
                role="group"
                aria-label="Filter by furniture collection"
              >
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setShowSavedOnly(false);
                      }}
                      className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
                        active
                          ? 'bg-[#0F213B] text-white border-[#0F213B]'
                          : 'bg-white text-[#344861] border-[#DCE3EC] hover:border-[#0F213B] hover:text-[#0F213B]'
                      }`}
                    >
                      <span>{cat}</span>
                      <span
                        className={`ml-1.5 tabular-nums text-[11px] ${
                          active ? 'text-[#DEC18C]' : 'text-[#6A7B91]'
                        }`}
                      >
                        ({categoryCounts[cat] ?? 0})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
                <div className="relative flex-1 sm:w-52">
                  <Search
                    className="w-4 h-4 text-[#6A7B91] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search swings, daybeds..."
                    aria-label="Search outdoor furniture"
                    className="w-full h-10 pl-9 pr-8 text-xs bg-white border border-[#DCE3EC] rounded-md text-[#0F213B] placeholder:text-[#78899E] focus:outline-none focus:border-[#0F213B]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6A7B91] hover:text-[#0F213B]"
                      aria-label="Clear search"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {compareIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCompareOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 h-10 text-xs font-semibold rounded-md bg-[#0F213B] text-white hover:bg-[#19355D] transition-colors whitespace-nowrap shrink-0"
                  >
                    <GitCompareArrows className="w-3.5 h-3.5 text-[#DEC18C]" aria-hidden="true" />
                    <span className="tabular-nums">Compare ({compareIds.length})</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowSavedOnly((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 h-10 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    showSavedOnly
                      ? 'bg-[#0F213B] text-white border-[#0F213B]'
                      : 'bg-white text-[#0F213B] border-[#DCE3EC] hover:border-[#0F213B]'
                  }`}
                  aria-pressed={showSavedOnly}
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      showSavedOnly ? 'fill-current text-[#DEC18C]' : ''
                    }`}
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">Saved ({wishlistIds.length})</span>
                </button>

                <div className="relative flex items-center">
                  <SlidersHorizontal
                    className="w-3.5 h-3.5 text-[#6A7B91] absolute left-3 pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort products"
                    className="h-10 pl-8 pr-6 text-xs bg-white border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
                  >
                    <option value="featured">Featured First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filter Summary Row when filtered */}
            {!isGroupedCategoryView && filteredProducts.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#344861]">
                <span className="tabular-nums">
                  Showing {filteredProducts.length} of {PRODUCTS.length} outdoor pieces
                  {selectedCategory !== 'All Collections' ? ` in ${selectedCategory}` : ''}
                </span>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="font-semibold text-[#0F213B] hover:underline underline-offset-4"
                >
                  Reset view to all collections
                </button>
              </div>
            )}

            {/* Grouped Sections OR Filtered Flat Grid */}
            {filteredProducts.length === 0 ? (
              <div className="my-12 p-10 text-center bg-white border border-[#DCE3EC] rounded-xl">
                <p className="font-display text-xl font-medium text-[#0F213B]">
                  No outdoor pieces match your current filter
                </p>
                <p className="text-sm text-[#344861] mt-1.5">
                  Reset your category, saved toggle, or search terms to view the full collection.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 px-5 py-2.5 bg-[#0F213B] text-white text-xs font-semibold rounded-md hover:bg-[#19355D] transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : isGroupedCategoryView ? (
              <div className="mt-10 space-y-16">
                {CATEGORY_SECTIONS.map((section) => {
                  const categoryProducts = PRODUCTS.filter(
                    (p) => p.category === section.category
                  );
                  return (
                    <div key={section.category} className="space-y-6">
                      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#DCE3EC]">
                        <div className="max-w-2xl">
                          <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
                            {section.category}
                          </p>
                          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#0F213B]">
                            {section.pdfTitle}
                          </h3>
                          <p className="mt-1.5 text-sm text-[#344861]">{section.subtitle}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedCategory(section.category)}
                          className="text-xs font-semibold text-[#0F213B] hover:text-[#9A7426] underline underline-offset-4 whitespace-nowrap shrink-0 self-start sm:self-end"
                        >
                          Focus {section.category} ({categoryProducts.length}) →
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {categoryProducts.map((product) => (
                          <ProductCard
                            key={product.id}
                            product={product}
                            isWishlisted={wishlistIds.includes(product.id)}
                            isCompared={compareIds.includes(product.id)}
                            onToggleWishlist={handleToggleWishlist}
                            onToggleCompare={handleToggleCompare}
                            onQuickView={(prod, frame, fabric) =>
                              setQuickViewState({ product: prod, frame, fabric })
                            }
                            onQuickAdd={(prod, frame, fabric) =>
                              handleAddToBag(prod, frame, fabric, 1)
                            }
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlistIds.includes(product.id)}
                    isCompared={compareIds.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onToggleCompare={handleToggleCompare}
                    onQuickView={(prod, frame, fabric) =>
                      setQuickViewState({ product: prod, frame, fabric })
                    }
                    onQuickAdd={(prod, frame, fabric) =>
                      handleAddToBag(prod, frame, fabric, 1)
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Offers (#0F213B) + "Timeless Organic Elegance" (#EEF2F7) */}
        <OffersAndEleganceSection
          onApplyPromoAndOpenCart={handleApplyPromoAndOpenCart}
          onEnableGstAndOpenCart={handleEnableGstAndOpenCart}
          onExploreCollections={() => scrollToElement('collections')}
          onCheckShippingPin={() => {
            setServiceTab('delivery');
            scrollToElement('delivery-studio');
          }}
        />

        <OutdoorSpacesSection
          onQuickView={(prod) => setQuickViewState({ product: prod })}
          onAddBundleToBag={handleAddBundleToBag}
        />

        <CloserLookGallerySection
          onInspectProduct={(product) => setQuickViewState({ product })}
          onAskQuestion={(topicOrProduct) =>
            setQuickQuestionState({ isOpen: true, product: topicOrProduct })
          }
        />

        <CraftsmanshipSection />

        <BuyingJourneySection
          onBrowseCollections={() => scrollToElement('collections')}
          onOrderSwatches={() => {
            setServiceTab('swatches');
            scrollToElement('delivery-studio');
          }}
          onCheckPin={() => {
            setServiceTab('delivery');
            scrollToElement('delivery-studio');
          }}
          onClaimPromo={handleApplyPromoAndOpenCart}
          onRecordRequest={handleRecordRequest}
        />

        <ShowroomDeliverySection
          activeTab={serviceTab}
          onTabChange={setServiceTab}
          onRecordRequest={handleRecordRequest}
        />

        <TradeAndReviewsSection
          preselectedProduct={tradePreselect}
          onRecordRequest={handleRecordRequest}
        />
      </main>

      <Footer
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          setShowSavedOnly(false);
          scrollToElement('collections');
        }}
        onOpenOrders={() => setOrdersModalOpen(true)}
      />

      {/* Persistent Bottom Compare Tray when sets are queued */}
      {comparedProducts.length > 0 && !compareOpen && (
        <div
          className="fixed bottom-4 left-4 z-40 max-w-md bg-white border border-[#C7D2E0] shadow-xl rounded-xl p-3 flex items-center gap-3"
          role="region"
          aria-label="Selected sets for comparison"
        >
          <div className="flex items-center gap-2 min-w-0">
            <GitCompareArrows className="w-4 h-4 text-[#0F213B] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0F213B] tabular-nums">
                {comparedProducts.length} / 3 Selected to Compare
              </p>
              <p className="text-[11px] text-[#344861] truncate max-w-[200px]">
                {comparedProducts.map((p) => p.name).join(', ')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 ml-auto">
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="px-2.5 py-1.5 text-xs text-[#344861] hover:text-[#0F213B] rounded"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="px-3 py-1.5 min-h-[34px] text-xs font-semibold bg-[#0F213B] text-white rounded-md hover:bg-[#19355D] transition-colors whitespace-nowrap"
            >
              Compare Now
            </button>
          </div>
        </div>
      )}

      {/* Quick Bag Notification Toast */}
      {toastMessage && (
        <div
          className="fixed bottom-4 right-4 z-40 max-w-sm bg-[#0F213B] text-white px-4 py-3 rounded-lg shadow-xl border border-white/15 flex items-center gap-3 text-xs"
          role="status"
          aria-live="polite"
        >
          <Check className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="font-semibold text-[#DEC18C] hover:underline whitespace-nowrap shrink-0"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Interactive Modals & Drawers */}
      <ProductModal
        product={quickViewState?.product ?? null}
        initialFrame={quickViewState?.frame}
        initialFabric={quickViewState?.fabric}
        isWishlisted={
          quickViewState ? wishlistIds.includes(quickViewState.product.id) : false
        }
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setQuickViewState(null)}
        onAddToBag={handleAddToBag}
        onOpenCart={() => setCartOpen(true)}
        onRequestBulkQuote={(productName) => {
          setTradePreselect(productName);
          scrollToElement('trade');
        }}
        onAskQuestion={(productLabel) =>
          setQuickQuestionState({ isOpen: true, product: productLabel })
        }
      />

      <QuickQuestionModal
        isOpen={quickQuestionState.isOpen}
        initialTopic={quickQuestionState.topic}
        initialProduct={quickQuestionState.product}
        onClose={() => setQuickQuestionState({ isOpen: false })}
        onRecordRequest={handleRecordRequest}
      />

      <CompareModal
        isOpen={compareOpen}
        products={comparedProducts}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onAddToBag={(prod) =>
          handleAddToBag(
            prod,
            prod.frameSwatches[0]?.name ?? 'Standard',
            prod.fabricSwatches[0]?.name ?? 'Standard',
            1
          )
        }
      />

      <CartDrawer
        isOpen={cartOpen}
        items={cartItems}
        ordersCount={orders.length}
        promoApplied={promoApplied}
        onSetPromoApplied={setPromoApplied}
        needGstInvoice={needGstInvoice}
        onSetNeedGstInvoice={setNeedGstInvoice}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        onOrderPlaced={(newReceipt) => {
          setOrders((prev) => [newReceipt, ...prev]);
          setToastMessage(`Order ${newReceipt.orderNumber} saved cleanly.`);
        }}
        onOpenOrderHistory={() => setOrdersModalOpen(true)}
      />

      <CustomerOrdersModal
        isOpen={ordersModalOpen}
        orders={orders}
        requests={customerRequests}
        onClose={() => setOrdersModalOpen(false)}
        onReorderToBag={handleReorderFromReceipt}
      />
    </div>
  );
}
