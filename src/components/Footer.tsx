import React, { useState } from 'react';
import { ArrowUp, Check, Mail, MapPin, Phone, X } from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/catalog';
import { ProductCategory } from '../types/store';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onOpenOrders: () => void;
}

type PolicyKey = 'shipping' | 'warranty' | 'returns' | 'privacy' | 'company' | null;

const POLICIES: Record<Exclude<PolicyKey, null>, { title: string; body: string[] }> = {
  shipping: {
    title: 'Shipping & Delivery Policy',
    body: [
      'Orders above ₹50,000 qualify for complimentary insured transit across India, including Delhi NCR, Mumbai, Pune, Bengaluru, Hyderabad, Goa, Jaipur, and Chandigarh.',
      'Ready-to-dispatch swings, parasols, and bistro sets leave our Ghaziabad studio within 3–7 business days. Custom fabric or wicker orders ship in 10–14 business days.',
      'Dedicated logistics teams unpack and position multi-piece lounge and dining sets in metro areas.',
    ],
  },
  warranty: {
    title: 'Weatherproof Structural & Material Warranty',
    body: [
      'Cast Aluminium sets carry a 10-year zero-rust structural warranty against corrosion or weld failure.',
      'Braided Rope and Virgin HDPE Handwoven Wicker frames carry a 5-year warranty against UV peeling, cracking, and frame oxidation.',
      'Sunbrella and solution-dyed outdoor fabrics carry a 3-year colorfastness warranty under normal residential and hospitality use.',
    ],
  },
  returns: {
    title: 'Refund, Returns & 18% GST Billing Policy',
    body: [
      'Report any transit scuff or specification mismatch within 7 days of delivery for prompt component replacement, repair, or refund.',
      'Registered businesses, resorts, and interior studios receive compliant tax invoices displaying GSTIN details for full 18% input tax credit.',
    ],
  },
  privacy: {
    title: 'Privacy Statement & Data Protection',
    body: [
      'Alfresco Edition collects delivery, contact, and GSTIN details solely to coordinate outdoor furniture dispatch, studio appointments, swatch samples, and warranty registration.',
      'All digital card and UPI transactions are processed securely via encrypted Razorpay SSL payment gateways.',
    ],
  },
  company: {
    title: 'Company Policy & Craft Standards',
    body: [
      'All Alfresco Edition outdoor collections are crafted and quality-inspected in India against UV colorfastness, monsoon drainage, and corrosion standards.',
      'Trade, bulk hospitality, and custom architect dimensions follow written sign-off CAD tolerances prior to fabrication.',
    ],
  },
};

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, onOpenOrders }) => {
  const [logoFailed, setLogoFailed] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState<boolean>(() => {
    try {
      return Boolean(window.localStorage.getItem('alfresco_newsletter_v1'));
    } catch {
      return false;
    }
  });
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    try {
      window.localStorage.setItem('alfresco_newsletter_v1', email.trim());
    } catch {
      // Ignore storage error
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <footer id="showroom" className="bg-[#0F213B] text-[#DCE5F2] border-t border-white/10">
        {/* Newsletter Signup Band */}
        <div className="bg-[#142A4A] border-b border-white/10">
          <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#DEC18C]">
                Sign Up to Receive Exclusive Offers &amp; Catalog Releases
              </p>
              <p className="text-sm text-[#DCE5F2] mt-1">
                Get seasonal outdoor lookbooks, B2B trade previews, and swatch updates.
              </p>
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white/10 text-xs text-[#DEC18C]">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Subscribed. Lookbook updates will arrive shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  aria-label="Email address for lookbook updates"
                  className="flex-1 md:w-72 h-11 px-3.5 text-xs bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]"
                />
                <button
                  type="submit"
                  className="px-5 h-11 bg-[#D4AF37] text-[#0F213B] text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-[#DEC18C] transition-colors whitespace-nowrap shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Directory */}
        <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            {/* Brand & Showroom Column */}
            <div className="md:col-span-5 space-y-4">
              {!logoFailed ? (
                <img
                  src={BRAND_LOGO_URL}
                  alt="Alfresco Edition"
                  className="h-10 w-auto object-contain"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                />
              ) : (
                <span className="font-display text-2xl font-semibold text-white">
                  Alfresco Edition
                </span>
              )}

              <p className="text-sm text-[#B8C7DC] leading-relaxed max-w-md">
                Luxury outdoor living furniture handcrafted in India for private terraces,
                farmhouses, gardens, and coastal hospitality spaces.
              </p>

              <div className="pt-2 space-y-2.5 text-xs text-[#DCE5F2]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#DEC18C] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    KH No. 439/1, Flat GF-01, Plot No. 2, Ved Vihar Extn, Loni, Ghaziabad, Uttar
                    Pradesh 201102
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#DEC18C] shrink-0" aria-hidden="true" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono tabular-nums">
                    <a
                      href="tel:+917677622997"
                      className="hover:text-white underline-offset-4 hover:underline"
                    >
                      +91 7677 622 997
                    </a>
                    <span aria-hidden="true">/</span>
                    <a
                      href="tel:+919910393153"
                      className="hover:text-white underline-offset-4 hover:underline"
                    >
                      +91 9910 393 153
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#DEC18C] shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:info@alfrescoedition.com"
                    className="hover:text-white underline-offset-4 hover:underline"
                  >
                    info@alfrescoedition.com
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-2 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#DEC18C]">
                Quick Links
              </p>
              <ul className="space-y-2 text-sm text-[#B8C7DC]">
                {(
                  [
                    'Braided Rope',
                    'Handwoven Wicker',
                    'Garden Parasols',
                    'Cast Aluminium',
                  ] as ProductCategory[]
                ).map((cat) => (
                  <li key={cat}>
                    <a
                      href="#collections"
                      onClick={() => onSelectCategory(cat)}
                      className="hover:text-white transition-colors"
                    >
                      {cat}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#spaces" className="hover:text-white transition-colors">
                    Patio &amp; Balcony Sets
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="md:col-span-2 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#DEC18C]">
                Support
              </p>
              <ul className="space-y-2 text-sm text-[#B8C7DC]">
                <li>
                  <button
                    type="button"
                    onClick={onOpenOrders}
                    className="hover:text-white transition-colors text-left"
                  >
                    Track Orders &amp; Bookings
                  </button>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-white transition-colors">
                    Lookbook Gallery
                  </a>
                </li>
                <li>
                  <a href="#trade" className="hover:text-white transition-colors">
                    Bulk Order &amp; B2B
                  </a>
                </li>
                <li>
                  <a href="#delivery-studio" className="hover:text-white transition-colors">
                    Track PIN Delivery
                  </a>
                </li>
                <li>
                  <a href="#craftsmanship" className="hover:text-white transition-colors">
                    Care &amp; Maintenance
                  </a>
                </li>
              </ul>
            </div>

            {/* Policies */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#DEC18C]">
                Policies &amp; Warranty
              </p>
              <ul className="space-y-2 text-sm text-[#B8C7DC]">
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('company')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Company Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('warranty')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Warranty Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('privacy')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Privacy Statement
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('returns')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Refund &amp; GST Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('shipping')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Shipping &amp; Delivery
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Checkout Securely With + Copyright & Back-to-Top */}
          <div className="pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[#9BB0CB]">
            <p>© {new Date().getFullYear()} Alfresco Edition. Handcrafted in India.</p>

            <div className="flex flex-wrap items-center gap-4">
              <p className="font-mono text-[#B8C7DC]">
                Checkout Securely With: UPI · Visa · Mastercard · RuPay · GPay · PhonePe · Razorpay
              </p>
              <a
                href="#top"
                aria-label="Scroll back to top"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 text-[#DCE5F2] hover:bg-white/20 hover:text-white transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Top</span>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F213B]/65 p-4"
          onClick={() => setActivePolicy(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
        >
          <div
            className="w-full max-w-lg bg-white rounded-xl border border-[#DCE3EC] p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#EEF2F7]">
              <h3 id="policy-modal-title" className="font-display text-xl font-semibold text-[#0F213B]">
                {POLICIES[activePolicy].title}
              </h3>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="p-1.5 rounded-md text-[#344861] hover:bg-[#F6F8FB]"
                aria-label="Close policy information"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[#344861] leading-relaxed">
              {POLICIES[activePolicy].body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
