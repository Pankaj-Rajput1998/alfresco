import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  Package,
  Truck,
} from 'lucide-react';
import { CustomerRequestRecord } from '../types/store';

const PHYSICAL_SWATCHES = [
  { id: 'sw-rope-charcoal', name: '12mm Marine Charcoal Rope', group: 'Braided Rope', hex: '#2B2B2B' },
  { id: 'sw-rope-taupe', name: 'Warm Taupe Olefin Cord', group: 'Braided Rope', hex: '#8D7D6B' },
  { id: 'sw-wicker-drift', name: 'Driftwood Viro Wicker', group: 'HDPE Wicker', hex: '#A18E74' },
  { id: 'sw-cast-bronze', name: 'Antique Cast Bronze', group: 'Cast Metal', hex: '#44362B' },
  { id: 'sw-fab-ivory', name: 'Sunbrella Resort Ivory', group: 'Cushion Fabric', hex: '#EFECE6' },
  { id: 'sw-fab-olive', name: 'Botanical Olive Canvas', group: 'Cushion Fabric', hex: '#525A47' },
];

const HUB_ZONES: Array<{ prefix: string; region: string; transit: string; whiteGlove: boolean }> = [
  { prefix: '11', region: 'New Delhi / NCR', transit: '1–2 Days Express Studio Van', whiteGlove: true },
  { prefix: '20', region: 'Ghaziabad / Noida / UP', transit: 'Same / Next-Day Dispatch', whiteGlove: true },
  { prefix: '12', region: 'Gurugram / Haryana', transit: '1–2 Days Express Studio Van', whiteGlove: true },
  { prefix: '40', region: 'Mumbai / Goa / Maharashtra Coast', transit: '4–6 Days Insured Freight', whiteGlove: true },
  { prefix: '41', region: 'Pune & Western Ghats', transit: '4–6 Days Insured Freight', whiteGlove: true },
  { prefix: '56', region: 'Bengaluru & Karnataka', transit: '5–7 Days Insured Freight', whiteGlove: true },
  { prefix: '50', region: 'Hyderabad & Telangana', transit: '4–6 Days Insured Freight', whiteGlove: true },
  { prefix: '30', region: 'Jaipur / Udaipur / Rajasthan', transit: '2–3 Days Dedicated Carrier', whiteGlove: true },
];

const QUICK_PINS = [
  { city: 'Delhi NCR', pin: '110001' },
  { city: 'Mumbai', pin: '400001' },
  { city: 'Bengaluru', pin: '560001' },
  { city: 'Goa', pin: '403001' },
];

const STUDIO_ADDRESS =
  'KH No. 439/1, Flat GF-01, Plot No. 2, Ved Vihar Extn, Loni, Ghaziabad, Uttar Pradesh 201102';

export type ServiceTab = 'delivery' | 'swatches' | 'studio';

interface ShowroomDeliverySectionProps {
  activeTab: ServiceTab;
  onTabChange: (tab: ServiceTab) => void;
  onRecordRequest?: (req: Omit<CustomerRequestRecord, 'createdAt'>) => void;
}

export const ShowroomDeliverySection: React.FC<ShowroomDeliverySectionProps> = ({
  activeTab,
  onTabChange: setActiveTab,
  onRecordRequest,
}) => {
  const [checkPin, setCheckPin] = useState('400001');
  const [checkedPinValue, setCheckedPinValue] = useState('400001');

  const [selectedSwatches, setSelectedSwatches] = useState<string[]>([
    'sw-rope-charcoal',
    'sw-wicker-drift',
    'sw-fab-ivory',
  ]);
  const [swatchPhone, setSwatchPhone] = useState('');
  const [swatchPin, setSwatchPin] = useState('');
  const [swatchError, setSwatchError] = useState('');
  const [swatchSubmitted, setSwatchSubmitted] = useState(false);

  const [visitDate, setVisitDate] = useState('2026-12-14');
  const [visitSlot, setVisitSlot] = useState('11:30 AM – 01:00 PM');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitError, setVisitError] = useState('');
  const [visitBooked, setVisitBooked] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const toggleSwatch = (id: string) => {
    setSwatchError('');
    setSelectedSwatches((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const deliveryEstimate = useMemo(() => {
    const clean = checkedPinValue.replace(/\D/g, '');
    if (clean.length !== 6) return null;
    const prefix = clean.slice(0, 2);
    const matched = HUB_ZONES.find((z) => z.prefix === prefix);
    if (matched) {
      return {
        pin: clean,
        region: matched.region,
        transit: matched.transit,
        whiteGlove: matched.whiteGlove,
      };
    }
    return {
      pin: clean,
      region: 'Pan-India Regional Hub',
      transit: '6–9 Days Insured Doorstep Freight',
      whiteGlove: false,
    };
  }, [checkedPinValue]);

  const handlePinInputChange = (val: string) => {
    const digits = val.replace(/\D/g, '');
    setCheckPin(digits);
    if (digits.length === 6) {
      setCheckedPinValue(digits);
    }
  };

  const handleRequestSwatches = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSwatches.length === 0) {
      setSwatchError('Please select at least 1 material swatch from the left list.');
      return;
    }
    if (swatchPhone.replace(/\D/g, '').length < 10 || swatchPin.replace(/\D/g, '').length !== 6) {
      setSwatchError('Enter a valid 10-digit mobile number and a 6-digit Indian PIN code.');
      return;
    }
    setSwatchError('');
    setSwatchSubmitted(true);
    const chosenNames = PHYSICAL_SWATCHES.filter((s) => selectedSwatches.includes(s.id))
      .map((s) => s.name)
      .join(', ');
    onRecordRequest?.({
      id: `AE-SW-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'swatch',
      title: `Free Swatch Box (${selectedSwatches.length} samples) · PIN ${swatchPin}`,
      summary: chosenNames,
      contactPhone: swatchPhone.trim(),
    });
  };

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitDate) {
      setVisitError('Please choose a preferred date for your studio walkthrough.');
      return;
    }
    if (visitPhone.replace(/\D/g, '').length < 10) {
      setVisitError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }
    setVisitError('');
    setVisitBooked(true);
    onRecordRequest?.({
      id: `AE-VIS-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'studio-visit',
      title: `Ghaziabad Studio Walkthrough · ${visitDate}`,
      summary: `Preferred slot: ${visitSlot}`,
      contactPhone: visitPhone.trim(),
    });
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_ADDRESS);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  const chosenSwatchObjects = PHYSICAL_SWATCHES.filter((s) => selectedSwatches.includes(s.id));

  return (
    <section
      id="delivery-studio"
      className="w-full py-16 lg:py-20 bg-white border-t border-[#DCE3EC]"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
              Customer Services · Step by Step
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F213B]">
              Check Delivery, Order Swatches or Visit Our Studio
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#344861] leading-relaxed">
              Choose one service tab below for instant delivery estimates, complimentary home
              material samples, or a guided studio tour.
            </p>
          </div>
        </div>

        {/* Clean 3-Tab Switcher */}
        <div
          className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3"
          role="tablist"
          aria-label="Customer assistance tools"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'delivery'}
            onClick={() => setActiveTab('delivery')}
            className={`flex items-center gap-3.5 p-4 rounded-xl border text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
              activeTab === 'delivery'
                ? 'bg-[#0F213B] text-white border-[#0F213B] shadow-sm'
                : 'bg-[#F6F8FB] text-[#0F213B] border-[#DCE3EC] hover:border-[#0F213B]'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                activeTab === 'delivery' ? 'bg-white/15 text-[#DEC18C]' : 'bg-white text-[#0F213B] border border-[#DCE3EC]'
              }`}
            >
              <Truck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug">1. Check Delivery Time</p>
              <p
                className={`text-xs mt-0.5 truncate ${
                  activeTab === 'delivery' ? 'text-[#DCE5F2]' : 'text-[#344861]'
                }`}
              >
                Verify transit &amp; setup by PIN code
              </p>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'swatches'}
            onClick={() => setActiveTab('swatches')}
            className={`flex items-center gap-3.5 p-4 rounded-xl border text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
              activeTab === 'swatches'
                ? 'bg-[#0F213B] text-white border-[#0F213B] shadow-sm'
                : 'bg-[#F6F8FB] text-[#0F213B] border-[#DCE3EC] hover:border-[#0F213B]'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                activeTab === 'swatches' ? 'bg-white/15 text-[#DEC18C]' : 'bg-white text-[#0F213B] border border-[#DCE3EC]'
              }`}
            >
              <Package className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug">2. Order Free Swatches</p>
              <p
                className={`text-xs mt-0.5 truncate ${
                  activeTab === 'swatches' ? 'text-[#DCE5F2]' : 'text-[#344861]'
                }`}
              >
                Get 3 physical fabric &amp; rope cards free
              </p>
            </div>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'studio'}
            onClick={() => setActiveTab('studio')}
            className={`flex items-center gap-3.5 p-4 rounded-xl border text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F213B] ${
              activeTab === 'studio'
                ? 'bg-[#0F213B] text-white border-[#0F213B] shadow-sm'
                : 'bg-[#F6F8FB] text-[#0F213B] border-[#DCE3EC] hover:border-[#0F213B]'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                activeTab === 'studio' ? 'bg-white/15 text-[#DEC18C]' : 'bg-white text-[#0F213B] border border-[#DCE3EC]'
              }`}
            >
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug">3. Visit Our Studio</p>
              <p
                className={`text-xs mt-0.5 truncate ${
                  activeTab === 'studio' ? 'text-[#DCE5F2]' : 'text-[#344861]'
                }`}
              >
                Ghaziabad showroom map &amp; appointment
              </p>
            </div>
          </button>
        </div>

        {/* Single Spacious 2-Column Workspace */}
        <div className="mt-6 rounded-2xl border border-[#DCE3EC] bg-[#F6F8FB] overflow-hidden">
          {activeTab === 'delivery' && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DCE3EC]">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0F213B]">
                    Pan-India Delivery &amp; White-Glove Setup Check
                  </h3>
                  <p className="mt-2 text-sm text-[#344861] leading-relaxed">
                    Enter your 6-digit delivery PIN code to view dispatch timelines from our
                    Ghaziabad workshop and confirm complimentary white-glove placement.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCheckedPinValue(checkPin);
                    }}
                    className="mt-6 flex flex-col sm:flex-row gap-3"
                  >
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={checkPin}
                      onChange={(e) => handlePinInputChange(e.target.value)}
                      placeholder="Enter 6-digit PIN (e.g. 400001)"
                      aria-label="Check delivery PIN code"
                      className="flex-1 h-12 px-4 text-sm font-mono tabular-nums bg-white border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
                    />
                    <button
                      type="submit"
                      className="px-6 h-12 bg-[#0F213B] text-white text-sm font-semibold rounded-md hover:bg-[#19355D] transition-colors whitespace-nowrap shrink-0"
                    >
                      Check PIN Code
                    </button>
                  </form>

                  <div className="mt-5">
                    <p className="text-xs font-medium text-[#6A7B91] mb-2">
                      Quick City Presets:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_PINS.map((preset) => (
                        <button
                          key={preset.pin}
                          type="button"
                          onClick={() => {
                            setCheckPin(preset.pin);
                            setCheckedPinValue(preset.pin);
                          }}
                          className={`px-3 py-1.5 min-h-[36px] text-xs rounded-md border transition-colors whitespace-nowrap ${
                            checkedPinValue === preset.pin
                              ? 'bg-[#0F213B] text-white border-[#0F213B]'
                              : 'bg-white text-[#344861] border-[#DCE3EC] hover:border-[#0F213B]'
                          }`}
                        >
                          {preset.city} ({preset.pin})
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-6 text-xs text-[#6A7B91]">
                  Free shipping automatically unlocks on all orders above ₹50,000 across India.
                </p>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 bg-[#0F213B] text-white flex flex-col justify-center">
                {deliveryEstimate ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/15 pb-3">
                      <span className="text-xs tracking-wide text-[#DEC18C] font-medium">
                        Estimated Dispatch Status
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#D4AF37] tabular-nums">
                        PIN {deliveryEstimate.pin}
                      </span>
                    </div>

                    <div>
                      <p className="font-display text-2xl font-semibold text-white">
                        {deliveryEstimate.region}
                      </p>
                      <p className="mt-1.5 text-base text-[#DCE5F2]">{deliveryEstimate.transit}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#142A4A] border border-white/15 flex items-start gap-3">
                      <CheckCircle2
                        className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="text-xs text-[#DCE5F2] leading-relaxed">
                        <p className="font-semibold text-white">
                          {deliveryEstimate.whiteGlove
                            ? 'White-Glove Unpacking & Terrace Assembly Included'
                            : 'Insured Wooden-Crate Doorstep Delivery Included'}
                        </p>
                        <p className="mt-1 text-[#B8C7DC]">
                          COD with 10% booking deposit and No-Cost EMI (3–12 months) supported for
                          this zone.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-[#DEC18C]">
                    Please enter a valid 6-digit Indian PIN code to see dispatch timing.
                  </p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'swatches' && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#DCE3EC]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold text-[#0F213B]">
                    Step 1: Pick Up to 3 Material Samples
                  </h3>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-semibold text-[#9A7426] tabular-nums">
                      {selectedSwatches.length} / 3 Selected
                    </span>
                    {selectedSwatches.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedSwatches([])}
                        className="text-xs text-[#344861] hover:text-[#0F213B] underline underline-offset-2"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
                <p className="mt-1.5 text-sm text-[#344861]">
                  Tap any outdoor rope, wicker, cast metal, or Sunbrella fabric tile below to
                  include it in your free home courier box.
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PHYSICAL_SWATCHES.map((sw) => {
                    const chosen = selectedSwatches.includes(sw.id);
                    return (
                      <button
                        key={sw.id}
                        type="button"
                        onClick={() => toggleSwatch(sw.id)}
                        aria-pressed={chosen}
                        className={`flex items-center gap-3.5 p-3.5 rounded-xl border text-left transition-colors ${
                          chosen
                            ? 'bg-[#0F213B] border-[#0F213B] text-white shadow-xs'
                            : 'bg-white border-[#DCE3EC] text-[#0F213B] hover:border-[#0F213B]'
                        }`}
                      >
                        <span
                          className="w-8 h-8 rounded-full border border-black/20 shrink-0 flex items-center justify-center"
                          style={{ backgroundColor: sw.hex }}
                          aria-hidden="true"
                        >
                          {chosen && (
                            <Check
                              className={`w-4 h-4 ${
                                sw.id === 'sw-fab-ivory' ? 'text-[#0F213B]' : 'text-white'
                              }`}
                            />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold leading-snug">{sw.name}</p>
                          <p
                            className={`text-[11px] mt-0.5 ${
                              chosen ? 'text-[#DEC18C]' : 'text-[#6A7B91]'
                            }`}
                          >
                            {sw.group}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#0F213B] text-white flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#DEC18C]">
                    Step 2: Free 48-Hour Courier Dispatch
                  </p>
                  <h4 className="mt-1 font-display text-xl font-semibold text-white">
                    Where Should We Send Your Box?
                  </h4>

                  <div className="mt-4 p-3.5 rounded-lg bg-[#142A4A] border border-white/15 text-xs">
                    <p className="text-[#B8C7DC] mb-1.5">Included in your swatch box:</p>
                    {chosenSwatchObjects.length > 0 ? (
                      <ul className="space-y-1 text-white font-medium">
                        {chosenSwatchObjects.map((s) => (
                          <li key={s.id} className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full border border-white/25 shrink-0"
                              style={{ backgroundColor: s.hex }}
                            />
                            <span>{s.name}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-[#DEC18C]">Select up to 3 samples on the left.</p>
                    )}
                  </div>
                </div>

                {swatchSubmitted ? (
                  <div className="mt-6 p-5 rounded-xl bg-[#142A4A] border border-white/20 text-xs space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-[#D4AF37] text-sm">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Swatch Box Confirmed for PIN {swatchPin}</span>
                    </div>
                    <p className="text-[#DCE5F2] leading-relaxed">
                      Our dispatch desk will share courier tracking on {swatchPhone}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSwatchSubmitted(false)}
                      className="font-semibold text-[#DEC18C] underline underline-offset-4"
                    >
                      Request another set
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRequestSwatches} className="mt-6 space-y-3" noValidate>
                    {swatchError && (
                      <p className="p-2.5 rounded bg-red-950/60 border border-red-400/40 text-xs text-red-200">
                        {swatchError}
                      </p>
                    )}
                    <div>
                      <label htmlFor="swatch-phone" className="block text-xs text-[#DCE5F2] mb-1">
                        Your Mobile / WhatsApp Number
                      </label>
                      <input
                        id="swatch-phone"
                        type="tel"
                        required
                        value={swatchPhone}
                        onChange={(e) => setSwatchPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-3.5 text-sm bg-white/10 border border-white/25 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label htmlFor="swatch-pin" className="block text-xs text-[#DCE5F2] mb-1">
                        Delivery 6-Digit PIN Code
                      </label>
                      <input
                        id="swatch-pin"
                        type="text"
                        inputMode="numeric"
                        required
                        maxLength={6}
                        value={swatchPin}
                        onChange={(e) => setSwatchPin(e.target.value.replace(/\D/g, ''))}
                        placeholder="e.g. 110001"
                        className="w-full h-11 px-3.5 text-sm font-mono tabular-nums bg-white/10 border border-white/25 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full h-11 bg-[#D4AF37] text-[#0F213B] text-sm font-semibold rounded-md hover:bg-[#DEC18C] transition-colors"
                    >
                      Send Free Swatch Box ({selectedSwatches.length})
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {activeTab === 'studio' && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#DCE3EC] flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold text-[#0F213B]">
                      Ghaziabad Experience Studio &amp; Workshop
                    </h3>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-md border border-[#DCE3EC] bg-white hover:border-[#0F213B] text-xs font-medium text-[#0F213B] transition-colors whitespace-nowrap"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0F213B]" aria-hidden="true" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#344861]" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Clean Architectural Map Schematic */}
                  <div className="mt-5 rounded-xl overflow-hidden border border-[#DCE3EC] bg-[#0F213B] p-4">
                    <svg
                      viewBox="0 0 460 140"
                      className="w-full h-36 sm:h-44"
                      aria-label="Map schematic showing Alfresco Edition studio in Ved Vihar Extn, Loni, Ghaziabad"
                    >
                      <rect width="460" height="140" fill="#0F213B" />
                      <path
                        d="M0 36 H460 M0 98 H460 M95 0 V140 M290 0 V140"
                        stroke="#162C4A"
                        strokeWidth="1"
                      />
                      <path
                        d="M22 115 Q175 64 438 42"
                        fill="none"
                        stroke="#254067"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M22 115 Q175 64 438 42"
                        fill="none"
                        stroke="#D4AF37"
                        strokeWidth="1.3"
                        strokeDasharray="5 4"
                      />
                      <circle cx="220" cy="70" r="18" fill="#D4AF37" fillOpacity="0.22" />
                      <circle cx="220" cy="70" r="7" fill="#D4AF37" />
                      <text x="242" y="66" fill="#FFFFFF" fontSize="12" fontWeight="600">
                        Alfresco Edition Experience Studio
                      </text>
                      <text x="242" y="83" fill="#DEC18C" fontSize="10">
                        Ved Vihar Extn · Loni · Delhi NCR Border
                      </text>
                      <text x="24" y="25" fill="#B8C7DC" fontSize="9.5">
                        NH-709B &amp; Eastern Peripheral Access
                      </text>
                    </svg>
                  </div>

                  <dl className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#344861]">
                    <div>
                      <dt className="font-semibold text-[#0F213B]">Full Address</dt>
                      <dd className="mt-1 leading-relaxed">{STUDIO_ADDRESS}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#0F213B]">Opening Hours &amp; Desk</dt>
                      <dd className="mt-1 leading-relaxed">
                        Monday – Saturday · 10:00 AM – 6:30 PM
                        <br />
                        Studio Helpline: +91 7677 622 997
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#0F213B] text-white flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#DEC18C]">
                    Private Walkthrough
                  </p>
                  <h4 className="mt-1 font-display text-xl font-semibold text-white">
                    Book Your Studio Visit
                  </h4>
                  <p className="mt-2 text-xs text-[#B8C7DC] leading-relaxed">
                    Sit in our rope swings, test Sunbrella cushion firmness, and review custom
                    sizes directly with our craft specialists.
                  </p>
                </div>

                {visitBooked ? (
                  <div className="mt-6 p-5 rounded-xl bg-[#142A4A] border border-white/20 text-xs space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-[#D4AF37] text-sm">
                      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Studio Visit Reserved</span>
                    </div>
                    <p className="text-white">
                      Date: <span className="font-mono">{visitDate}</span> · {visitSlot}
                    </p>
                    <p className="text-[#B8C7DC] leading-relaxed">
                      Google Maps navigation link and parking bay details sent to {visitPhone}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setVisitBooked(false)}
                      className="font-semibold text-[#DEC18C] underline underline-offset-4"
                    >
                      Change date or time
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookVisit} className="mt-6 space-y-3.5" noValidate>
                    {visitError && (
                      <p className="p-2.5 rounded bg-red-950/60 border border-red-400/40 text-xs text-red-200">
                        {visitError}
                      </p>
                    )}
                    <div>
                      <label htmlFor="visit-date" className="block text-xs text-[#DCE5F2] mb-1">
                        Preferred Date
                      </label>
                      <input
                        id="visit-date"
                        type="date"
                        required
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white/10 border border-white/25 rounded-md text-white focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label htmlFor="visit-slot" className="block text-xs text-[#DCE5F2] mb-1">
                        Preferred Time Slot
                      </label>
                      <select
                        id="visit-slot"
                        value={visitSlot}
                        onChange={(e) => setVisitSlot(e.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-[#142A4A] border border-white/25 rounded-md text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option>10:30 AM – 12:00 PM</option>
                        <option>11:30 AM – 01:00 PM</option>
                        <option>02:30 PM – 04:00 PM</option>
                        <option>04:30 PM – 06:00 PM</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="visit-phone" className="block text-xs text-[#DCE5F2] mb-1">
                        WhatsApp / Mobile Number
                      </label>
                      <input
                        id="visit-phone"
                        type="tel"
                        required
                        value={visitPhone}
                        onChange={(e) => setVisitPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-3.5 text-sm bg-white/10 border border-white/25 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full h-11 bg-[#D4AF37] text-[#0F213B] text-sm font-semibold rounded-md hover:bg-[#DEC18C] transition-colors"
                    >
                      Confirm Private Walkthrough
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
