import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

interface MaterialGuide {
  id: string;
  title: string;
  headline: string;
  summary: string;
  specs: Array<{ label: string; value: string }>;
  careTip: string;
}

const MATERIAL_GUIDES: MaterialGuide[] = [
  {
    id: 'rope',
    title: 'Braided Rope',
    headline: 'Marine-Grade Olefin & Polyester Cordage',
    summary:
      'Hand-woven over TIG-welded aluminium frames, our taut braided rope weaves resist coastal salt air, monsoon showers, and intense summer UV exposure without sagging.',
    specs: [
      { label: 'UV Resistance', value: '4,000+ Hours (Colorfast Grade 7/8)' },
      { label: 'Drainage Time', value: '25–35 Minutes Quick-Dry Core' },
      { label: 'Frame Chassis', value: 'Powder-Coated 6063 Aluminium' },
    ],
    careTip:
      'Brush off dry dust with a soft bristle brush and rinse seasonally with mild soap and lukewarm water.',
  },
  {
    id: 'wicker',
    title: 'Handwoven Wicker',
    headline: 'All-Weather Virgin HDPE Synthetic Rattan',
    summary:
      'Unlike natural cane that splinters outdoors, our virgin HDPE resin wicker is extruded with UV stabilizers all the way through—preventing peeling, fading, or fungal growth.',
    specs: [
      { label: 'Temperature Range', value: '-10°C to +55°C Indian Climate Rated' },
      { label: 'Weave Tensile', value: 'Reinforced Solid & Flat Strands' },
      { label: 'Warranty', value: '5-Year Weave & Structural Coverage' },
    ],
    careTip:
      'Hose gently after dust storms; cushioned Sunbrella covers unzip for cool machine washing.',
  },
  {
    id: 'parasols',
    title: 'Garden Parasols',
    headline: '320gsm Solution-Dyed Acrylic Canopies',
    summary:
      'Engineered with double wind-vents, smooth 360° foot-pedal rotation, and weighted stone bases so your outdoor dining area stays shaded cleanly from noon sun to late afternoon.',
    specs: [
      { label: 'Sun Protection', value: 'UPF 50+ (Blocks 98% UV Rays)' },
      { label: 'Wind Rating', value: 'Vented Dual-Canopy up to 45 km/h' },
      { label: 'Hardware', value: 'Marine Stainless & Anodized Mast' },
    ],
    careTip:
      'Always close and secure the strap tie during high squalls or overnight monsoon winds.',
  },
  {
    id: 'cast',
    title: 'Cast Aluminium',
    headline: 'Solid Sand-Cast Heritage Metalwork',
    summary:
      'Cast from molten solid aluminium rather than hollow steel or iron, giving classic lattice veranda silhouettes a rust-free, heirloom-weight finish that lasts outdoors indefinitely.',
    specs: [
      { label: 'Corrosion Rating', value: '100% Zero-Rust Guarantee' },
      { label: 'Coating', value: 'Multi-Stage Oven-Cured Powder Coat' },
      { label: 'Warranty', value: '10-Year Structural Metal Guarantee' },
    ],
    careTip:
      'Zero oiling required—simply wipe tabletop crevices with a damp microfiber cloth.',
  },
];

const WHY_ALFRESCO_PILLARS = [
  'Made-in-India quality craft engineered specifically for tropical UV, coastal humidity & heavy monsoons',
  'Customizable frame tones, Sunbrella fabrics, and dimension adjustments for residences & resorts',
  'Dedicated express logistics covering Delhi NCR, Mumbai, Pune, Bengaluru, Goa & pan-India pin codes',
  'Direct-atelier pricing with B2B 18% GST tax invoicing & 3–12 month EMI plans',
];

const FAQS = [
  {
    q: 'Can Alfresco Edition furniture stay outdoors during peak Indian monsoons?',
    a: 'Yes. Frames use rust-free powder-coated or sand-cast aluminium, weaves are UV-stabilized virgin HDPE and marine olefin rope, and cushions feature water-repellent quick-dry cores.',
  },
  {
    q: 'Do you offer fabric and frame finish customization for residences and resorts?',
    a: 'Every made-to-order set can be customized across frame finishes (Charcoal, Antique Bronze, Natural Teak, Ivory) and outdoor fabric tones. Physical fabric swatch cards can be dispatched free upon inquiry.',
  },
  {
    q: 'Which cities do you deliver to, and how long does dispatch take?',
    a: 'Ready-to-ship swings, bistro sets, and parasols dispatch within 3–7 days across Delhi NCR, Mumbai, Pune, Bengaluru, Hyderabad, Goa, and pan-India pin codes. Custom resort orders ship in 10–14 days.',
  },
];

export const CraftsmanshipSection: React.FC = () => {
  const [activeGuideId, setActiveGuideId] = useState(MATERIAL_GUIDES[0].id);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeGuide =
    MATERIAL_GUIDES.find((g) => g.id === activeGuideId) ?? MATERIAL_GUIDES[0];

  return (
    <section
      id="craftsmanship"
      className="w-full py-16 lg:py-20 bg-[#F6F8FB] border-y border-[#DCE3EC]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Material Engineering Selector */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
              Materials &amp; Engineering
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F213B]">
              Engineered for Coastal Salt, Heat &amp; Monsoon Rain
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#344861] leading-relaxed max-w-2xl">
              Compare the four structural material systems behind our outdoor catalog. Every
              frame, cord, and cushion is selected for long-term Indian outdoor durability.
            </p>

            {/* Interactive Material Tabs */}
            <div
              className="mt-6 flex flex-wrap gap-1.5 p-1.5 bg-[#EEF2F7] border border-[#DCE3EC] rounded-lg w-fit"
              role="tablist"
              aria-label="Material engineering specifications"
            >
              {MATERIAL_GUIDES.map((guide) => {
                const selected = guide.id === activeGuide.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveGuideId(guide.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
                      selected
                        ? 'bg-[#0F213B] text-white shadow-sm'
                        : 'text-[#344861] hover:text-[#0F213B]'
                    }`}
                  >
                    {guide.title}
                  </button>
                );
              })}
            </div>

            {/* Active Material Specification Panel */}
            <div className="mt-6 p-6 sm:p-7 rounded-xl bg-white border border-[#DCE3EC]">
              <h3 className="font-display text-xl font-semibold text-[#0F213B]">
                {activeGuide.headline}
              </h3>
              <p className="mt-2.5 text-sm text-[#344861] leading-relaxed">
                {activeGuide.summary}
              </p>

              <dl className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5 border-t border-[#EEF2F7]">
                {activeGuide.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-[11px] uppercase tracking-wider text-[#6A7B91]">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-semibold text-[#0F213B] mt-1">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-5 pt-4 border-t border-[#EEF2F7] text-xs text-[#344861]">
                <span className="font-semibold text-[#0F213B]">Care Guidance:</span>{' '}
                {activeGuide.careTip}
              </p>
            </div>
          </div>

          {/* Right: "Why Choose Alfresco Edition?" + Customer Buyer Guide FAQ */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-6 rounded-xl bg-[#0F213B] text-white border border-[#19355D]">
              <p className="text-xs font-semibold tracking-wider text-[#DEC18C]">
                The Alfresco Standard
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-white">
                Why Choose Alfresco Edition?
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#DCE5F2]">
                {WHY_ALFRESCO_PILLARS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                    <Check
                      className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 pt-3 border-t border-white/15 text-[11px] font-mono text-[#DEC18C]">
                Delivering across Delhi NCR · Mumbai · Pune · Bengaluru · Goa
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
                Buyer Guide
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#0F213B]">
                Common Questions
              </h3>
              <div className="mt-4 divide-y divide-[#DCE3EC] border-y border-[#DCE3EC]">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.q} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full flex items-start justify-between gap-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] rounded"
                        aria-expanded={isOpen}
                      >
                        <span className="text-sm font-semibold text-[#0F213B] leading-snug">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#6A7B91] shrink-0 mt-0.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 text-sm text-[#344861] leading-relaxed">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
