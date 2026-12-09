import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { CustomerRequestRecord } from '../types/store';

interface BuyingJourneySectionProps {
  onBrowseCollections: () => void;
  onOrderSwatches: () => void;
  onCheckPin: () => void;
  onClaimPromo: () => void;
  onRecordRequest?: (req: Omit<CustomerRequestRecord, 'createdAt'>) => void;
}

const BUYING_STEPS = [
  {
    number: '01',
    title: 'Pick & Customise Online',
    detail:
      'Choose rope, wicker, cast aluminium, or cantilever shade sets, then match frame finishes and Sunbrella cushions.',
    ctaLabel: 'Browse All 12 Sets',
    actionKey: 'browse' as const,
  },
  {
    number: '02',
    title: 'Free Swatches or 10% Booking COD',
    detail:
      'Order 3 physical rope & fabric swatches free to your home, or lock in your set with just 10% COD / 0% EMI.',
    ctaLabel: 'Order 3 Free Swatches',
    actionKey: 'swatches' as const,
  },
  {
    number: '03',
    title: 'Pan-India Dispatch in 3–7 Days',
    detail:
      'Ships in moisture-sealed export crates across 120+ pin codes with live tracking and transit-damage protection.',
    ctaLabel: 'Check Delivery PIN',
    actionKey: 'pin' as const,
  },
  {
    number: '04',
    title: 'Easy Setup & Up to 10-Yr Warranty',
    detail:
      'Welded rustproof frames unpack in under 15 minutes with zero special tools and multi-season outdoor coverage.',
    ctaLabel: 'Apply ALFRESCO20 (20% Off)',
    actionKey: 'promo' as const,
  },
];

const REASSURANCE_CARDS = [
  {
    code: '01',
    icon: Truck,
    title: 'Free Insured Pan-India Delivery',
    copy: 'Complimentary curbside & terrace dispatch on orders ₹50,000+ across metro hubs and 120+ resort/villa pin codes.',
  },
  {
    code: '02',
    icon: PackageCheck,
    title: 'Zero-Hassle Installation',
    copy: 'Daybeds, dining frames, and swings arrive 85%–100% pre-welded with hex hardware, brass grommets, and video setup guides.',
  },
  {
    code: '03',
    icon: ShieldCheck,
    title: '5 to 10-Year Weather Warranty',
    copy: 'Certified 4,000+ UV hour fade resistance, rustproof 6063 aluminium cores, and fast-dry reticulated monsoon cushions.',
  },
];

const CITIES_SERVED = [
  'Delhi NCR',
  'Mumbai & Alibaug',
  'Bengaluru',
  'Goa',
  'Hyderabad',
  'Pune & Lonavala',
  'Chennai',
  'Jaipur & Udaipur',
  'Chandigarh',
  'Ahmedabad & Surat',
  'Kochi',
  'Kolkata',
];

const BUYER_CHECKLIST = [
  {
    question: 'How do I measure my balcony, terrace, or doorway before ordering?',
    answer:
      'Leave at least 65 cm of walking clearance around dining tables or sofa sets. Check elevator cabin diagonal clearance (typically 200 cm) if moving a single-piece sofa—our modular L-sectionals split into compact bays so they pass easily through 30-inch residential doors.',
  },
  {
    question: 'Which material lasts longest in heavy coastal humidity or direct rain?',
    answer:
      'Cast Aluminium offers a 10-year zero-rust guarantee with minimal upkeep; Virgin HDPE Viro Wicker resists cracking under strong UV; 12mm Braided Olefin Rope drains completely within 25 minutes after a downpour.',
  },
  {
    question: 'Do outdoor cushions stay wet after monsoon showers?',
    answer:
      'All Sunbrella & Agora cushions use quick-dry reticulated foam cores wrapped in water-repellent solution-dyed acrylic covers that unzip cleanly for gentle cold machine washing.',
  },
  {
    question: 'How do 10% Booking COD, No-Cost EMI & B2B GST Invoices work?',
    answer:
      'Reserve custom or ready sets by paying just 10% upfront (balance payable before/at delivery), split across 3, 6, or 12 months at 0% interest, or enter your 15-digit GSTIN in the Bag to receive a tax invoice for 18% GST Input Credit.',
  },
];

const FURNITURE_INTERESTS = [
  'Balcony Bistro / Swing',
  '4–8 Seater Rope Sofa Set',
  'Cast Aluminium Dining Set',
  'Poolside Daybed / Lounger',
  'Cantilever Garden Umbrella',
  'Custom Hospitality / Bulk Order',
];

export const BuyingJourneySection: React.FC<BuyingJourneySectionProps> = ({
  onBrowseCollections,
  onOrderSwatches,
  onCheckPin,
  onClaimPromo,
  onRecordRequest,
}) => {
  const [openChecklistIdx, setOpenChecklistIdx] = useState<number>(0);
  const [lookingFor, setLookingFor] = useState(FURNITURE_INTERESTS[0]);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadCity, setLeadCity] = useState('');
  const [leadSubmittedRef, setLeadSubmittedRef] = useState<string | null>(null);

  const handleStepAction = (actionKey: (typeof BUYING_STEPS)[number]['actionKey']) => {
    if (actionKey === 'browse') onBrowseCollections();
    if (actionKey === 'swatches') onOrderSwatches();
    if (actionKey === 'pin') onCheckPin();
    if (actionKey === 'promo') onClaimPromo();
  };

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) return;
    const refId = `AE-INQ-${Math.floor(10000 + Math.random() * 89999)}`;
    setLeadSubmittedRef(refId);
    onRecordRequest?.({
      id: refId,
      type: 'space-inquiry',
      title: `Space Inquiry · ${lookingFor}`,
      summary: `${leadName.trim()}${leadCity.trim() ? ` (${leadCity.trim()})` : ''}`,
      contactPhone: leadPhone.trim(),
    });
  };

  const whatsappBriefUrl = `https://wa.me/917677622997?text=${encodeURIComponent(
    `Hello Alfresco Edition Studio, I am looking for: ${lookingFor}. City: ${
      leadCity || 'India'
    }. Name: ${leadName || 'Customer'}. Please share sizing & best pricing.`
  )}`;

  return (
    <section
      id="buying-guide"
      className="w-full py-12 lg:py-16 bg-[#F6F8FB] border-t border-[#DCE3EC]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 space-y-12">
        {/* Part A: From Discovery to Delivery (Erba-inspired 4-Step Actionable Flow) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#DCE3EC]">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#9A7426]">
                From Discovery To Patio Setup
              </p>
              <h2 className="mt-1.5 font-display text-3xl sm:text-4xl font-semibold text-[#0F213B]">
                Ordering Made Effortless in 4 Clear Steps
              </h2>
            </div>
            <p className="text-sm text-[#344861] max-w-md">
              From choosing your finishes to pan-India delivery and 10-year warranty support—every
              milestone is simple and transparent.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUYING_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white border border-[#DCE3EC] rounded-xl p-5 flex flex-col justify-between hover:border-[#0F213B] transition-colors"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#9A7426]">
                    STEP {step.number}
                  </span>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[#0F213B]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#344861] leading-relaxed">{step.detail}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleStepAction(step.actionKey)}
                  className="mt-5 inline-flex items-center justify-between w-full px-3.5 py-2.5 min-h-[40px] text-xs font-semibold rounded-md bg-[#EEF2F7] text-[#0F213B] hover:bg-[#0F213B] hover:text-white transition-colors"
                >
                  <span>{step.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: All You Need to Know + Cities We Deliver To (LivinStyles-inspired) */}
        <div className="bg-white border border-[#DCE3EC] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-[#DCE3EC]">
            {REASSURANCE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.code} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#0F213B] text-[#DEC18C] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-semibold text-[#9A7426]">
                      {card.code}
                    </span>
                    <h3 className="text-sm font-semibold text-[#0F213B]">{card.title}</h3>
                    <p className="text-xs text-[#344861] mt-1 leading-relaxed">{card.copy}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#9A7426] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#0F213B]">
                  Cities &amp; Resorts We Regularly Deliver To
                </p>
                <p className="text-xs text-[#344861] mt-1 leading-relaxed">
                  {CITIES_SERVED.join(' · ')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckPin}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-semibold rounded-md border border-[#0F213B] text-[#0F213B] hover:bg-[#0F213B] hover:text-white transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
            >
              <span>Check Your Exact PIN Code</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Part C: Tell Us What You're Looking For + Key Buyer Takeaways (LivinStyles + Bhuvi + Wooden Street) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Direct Tell Us What You're Looking For Inquiry Card */}
          <div className="lg:col-span-5 bg-[#0F213B] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#DEC18C]">
                Direct Concierge Help
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold">
                Tell Us What You&apos;re Looking For
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#DCE5F2] leading-relaxed">
                Don&apos;t want to browse 12 specs alone? Share your space type and phone
                number—get exact furniture recommendations, stock availability, and custom pricing in
                15 minutes.
              </p>
            </div>

            {leadSubmittedRef ? (
              <div className="mt-6 p-5 rounded-xl bg-white/10 border border-white/20 space-y-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Brief Received ({leadSubmittedRef})
                    </p>
                    <p className="text-xs text-[#DCE5F2] mt-1 leading-relaxed">
                      Our outdoor planner has logged your request for{' '}
                      <strong className="text-[#DEC18C]">{lookingFor}</strong> and will message{' '}
                      <span className="font-mono">{leadPhone}</span> shortly.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={whatsappBriefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[38px] text-xs font-semibold rounded-md bg-[#D4AF37] text-[#0F213B] hover:bg-[#DEC18C] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setLeadSubmittedRef(null)}
                    className="px-3 py-2 min-h-[38px] text-xs text-[#DCE5F2] hover:text-white underline underline-offset-4"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="mt-6 space-y-3">
                <div>
                  <label htmlFor="looking-type" className="block text-xs text-[#DEC18C] mb-1">
                    Furniture Type Needed
                  </label>
                  <select
                    id="looking-type"
                    value={lookingFor}
                    onChange={(e) => setLookingFor(e.target.value)}
                    className="w-full h-10 px-3 text-xs bg-white text-[#0F213B] rounded-md border border-white/20 focus:outline-none"
                  >
                    {FURNITURE_INTERESTS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="lead-name" className="block text-xs text-[#DCE5F2] mb-1">
                      Your Name *
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Full name"
                      className="w-full h-10 px-3 text-xs bg-white text-[#0F213B] rounded-md focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="lead-phone" className="block text-xs text-[#DCE5F2] mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-10 px-3 text-xs bg-white text-[#0F213B] rounded-md focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="lead-city" className="block text-xs text-[#DCE5F2] mb-1">
                    City &amp; Space Note (Optional)
                  </label>
                  <input
                    id="lead-city"
                    type="text"
                    value={leadCity}
                    onChange={(e) => setLeadCity(e.target.value)}
                    placeholder="e.g. Gurugram balcony 10x6 ft"
                    className="w-full h-10 px-3 text-xs bg-white text-[#0F213B] rounded-md focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 min-h-[44px] text-xs font-semibold rounded-md bg-[#D4AF37] text-[#0F213B] hover:bg-[#DEC18C] transition-colors whitespace-nowrap"
                  >
                    Get Price &amp; Callback in 15 Mins →
                  </button>
                  <a
                    href={whatsappBriefUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] text-xs font-semibold rounded-md border border-white/25 text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#DEC18C]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: Outdoor Buying Guide & Key Takeaways Accordion */}
          <div className="lg:col-span-7 bg-white border border-[#DCE3EC] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7426]">
                Smart Buyer&apos;s Guide · Key Takeaways
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-[#0F213B]">
                4 Things to Check Before Ordering Outdoor Furniture
              </h3>
              <p className="mt-1.5 text-sm text-[#344861]">
                Quick clarity on balcony clearance, monsoon durability, cushion cleaning, and
                flexible payment plans.
              </p>

              <div className="mt-5 divide-y divide-[#DCE3EC] border-t border-b border-[#DCE3EC]">
                {BUYER_CHECKLIST.map((item, idx) => {
                  const isOpen = openChecklistIdx === idx;
                  return (
                    <div key={item.question} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenChecklistIdx(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#0F213B] hover:text-[#9A7426] transition-colors"
                      >
                        <span className="flex items-center gap-2.5">
                          <Check className="w-4 h-4 text-[#9A7426] shrink-0" aria-hidden="true" />
                          <span>{item.question}</span>
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#6A7B91] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#0F213B]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 pl-6.5 text-xs sm:text-sm text-[#344861] leading-relaxed">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs text-[#6A7B91]">
                Still comparing fabrics or space dimensions? Request a complimentary swatch box.
              </span>
              <button
                type="button"
                onClick={onOrderSwatches}
                className="text-xs font-semibold text-[#0F213B] hover:text-[#9A7426] underline underline-offset-4 whitespace-nowrap"
              >
                Order 3 Free Swatches Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
