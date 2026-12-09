import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BadgePercent,
  CheckCircle2,
  ClipboardList,
  Download,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD_INR } from '../data/catalog';
import { CartItem, OrderReceipt } from '../types/store';
import { calculateGstBreakdown, calculateMonthlyEmi, formatINR } from '../utils/formatters';
import { downloadOrderReceipt } from '../utils/invoice';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  ordersCount: number;
  promoApplied: boolean;
  onSetPromoApplied: (applied: boolean) => void;
  needGstInvoice: boolean;
  onSetNeedGstInvoice: (enabled: boolean) => void;
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onOrderPlaced: (receipt: OrderReceipt) => void;
  onOpenOrderHistory: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  ordersCount,
  promoApplied,
  onSetPromoApplied,
  needGstInvoice,
  onSetNeedGstInvoice,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOrderPlaced,
  onOpenOrderHistory,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [promoInput, setPromoInput] = useState(promoApplied ? 'ALFRESCO20' : '');
  const [promoError, setPromoError] = useState('');
  const [gstin, setGstin] = useState('');

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / Cards / Razorpay');
  const [emiMonths, setEmiMonths] = useState<3 | 6 | 12>(12);
  const [checkoutError, setCheckoutError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('bag');
      setReceipt(null);
    }
  }, [isOpen, items.length, step]);

  useEffect(() => {
    if (promoApplied) {
      setPromoInput('ALFRESCO20');
      setPromoError('');
    }
  }, [promoApplied]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.priceInr * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.2) : 0;
  const totalAfterDiscount = Math.max(0, subtotal - discount);
  const gstBreakdown = calculateGstBreakdown(totalAfterDiscount);
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - totalAfterDiscount);
  const freeShippingProgressPct = Math.min(
    100,
    Math.round((totalAfterDiscount / FREE_SHIPPING_THRESHOLD_INR) * 100)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (cleaned === 'ALFRESCO20' || cleaned === 'TRADE20') {
      onSetPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Try code ALFRESCO20 for flat 20% off.');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      phone.replace(/\D/g, '').length < 10 ||
      !city.trim() ||
      pincode.replace(/\D/g, '').length !== 6 ||
      !address.trim()
    ) {
      setCheckoutError(
        'Please complete your name, 10-digit phone, city, 6-digit PIN code, and delivery address.'
      );
      return;
    }

    const isCodBooking = paymentMethod.includes('Cash on Delivery');
    const isEmiSelected = paymentMethod.includes('No-Cost EMI');
    const depositNow = isCodBooking ? Math.round(totalAfterDiscount * 0.1) : undefined;
    const balanceLater = isCodBooking ? totalAfterDiscount - (depositNow ?? 0) : undefined;

    const orderNum = `AE-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReceipt: OrderReceipt = {
      orderNumber: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
      address: address.trim(),
      paymentMethod,
      gstin: needGstInvoice ? gstin.trim() || 'Pending GSTIN Verification' : undefined,
      items: [...items],
      subtotalInr: subtotal,
      discountInr: discount,
      gstInr: gstBreakdown.gstAmount,
      totalInr: totalAfterDiscount,
      depositPaidInr: depositNow,
      balanceDueInr: balanceLater,
      emiPlanMonths: isEmiSelected ? emiMonths : undefined,
      status: 'Order Verified · Preparing Crate',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setReceipt(newReceipt);
    setCheckoutError('');
    onOrderPlaced(newReceipt);
    onClearCart();
    setStep('confirmed');
  };

  const resetToBag = () => {
    setStep('bag');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F213B]/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <aside
        className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#DCE3EC]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header + Step Indicator */}
        <div className="px-6 py-4 border-b border-white/15 bg-[#0F213B] text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              {step === 'checkout' && (
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="p-1.5 rounded-md text-[#DCE5F2] hover:bg-white/10 transition-colors"
                  aria-label="Back to shopping bag"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
              <h2 className="font-display text-lg font-semibold text-white">
                {step === 'bag' && `Shopping Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
                {step === 'checkout' && 'Delivery & Order Verification'}
                {step === 'confirmed' && 'Order Confirmed'}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#DCE5F2] hover:bg-white/10 transition-colors"
              aria-label="Close shopping bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {items.length > 0 && step !== 'confirmed' && (
            <div className="mt-2.5 flex items-center gap-2 text-[11px] text-[#B8C7DC]">
              <span className={step === 'bag' ? 'text-[#DEC18C] font-semibold' : ''}>
                1. Review Bag
              </span>
              <span aria-hidden="true">→</span>
              <span className={step === 'checkout' ? 'text-[#DEC18C] font-semibold' : ''}>
                2. Address &amp; Payment
              </span>
              <span aria-hidden="true">→</span>
              <span>3. Confirmation</span>
            </div>
          )}
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && receipt ? (
            <div className="py-4 space-y-5">
              <div className="p-5 rounded-xl bg-[#F6F8FB] border border-[#DCE3EC] text-[#0F213B]">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p className="text-sm font-semibold">
                    Order {receipt.orderNumber} Confirmed
                  </p>
                </div>
                <p className="text-xs mt-2 leading-relaxed text-[#344861]">
                  Thank you, {receipt.customerName}. Our Ghaziabad dispatch desk will reach out on{' '}
                  <span className="font-mono text-[#0F213B]">{receipt.phone}</span> within 24 hours to
                  schedule white-glove delivery to {receipt.city} ({receipt.pincode}).
                </p>
              </div>

              <div className="border border-[#DCE3EC] rounded-xl p-4 space-y-3 text-xs">
                <p className="font-semibold text-[#0F213B]">Order Summary · {receipt.createdAt}</p>
                {receipt.items.map((item) => (
                  <div key={item.cartKey} className="flex justify-between gap-3 text-[#344861]">
                    <span>
                      {item.quantity} × {item.name} ({item.frameFinish})
                    </span>
                    <span className="font-mono tabular-nums text-[#0F213B] shrink-0">
                      {formatINR(item.priceInr * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-3 border-t border-[#EEF2F7] space-y-1.5">
                  {receipt.discountInr > 0 && (
                    <div className="flex justify-between text-[#9A7426] font-medium">
                      <span>Savings (ALFRESCO20)</span>
                      <span className="font-mono tabular-nums">-{formatINR(receipt.discountInr)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6A7B91]">
                    <span>Included 18% GST</span>
                    <span className="font-mono tabular-nums">{formatINR(receipt.gstInr)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-[#0F213B] pt-1">
                    <span>Total Paid / Scheduled ({receipt.paymentMethod})</span>
                    <span className="font-mono tabular-nums">{formatINR(receipt.totalInr)}</span>
                  </div>
                  {receipt.depositPaidInr !== undefined && (
                    <div className="pt-2 border-t border-[#EEF2F7] space-y-1 text-[#344861]">
                      <div className="flex justify-between font-medium text-[#0F213B]">
                        <span>10% Booking Deposit Due Now</span>
                        <span className="font-mono tabular-nums">
                          {formatINR(receipt.depositPaidInr)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Balance Due on Delivery</span>
                        <span className="font-mono tabular-nums">
                          {formatINR(receipt.balanceDueInr ?? 0)}
                        </span>
                      </div>
                    </div>
                  )}
                  {receipt.emiPlanMonths && (
                    <p className="text-[11px] text-[#0F213B] font-medium pt-1 tabular-nums">
                      EMI Plan: {receipt.emiPlanMonths} ×{' '}
                      {formatINR(calculateMonthlyEmi(receipt.totalInr, receipt.emiPlanMonths))}/month
                      (0% Interest)
                    </p>
                  )}
                  {receipt.gstin && (
                    <p className="text-[11px] text-[#6A7B91] pt-1">
                      B2B Tax Invoice GSTIN: {receipt.gstin}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => downloadOrderReceipt(receipt)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 min-h-[42px] bg-[#EEF2F7] border border-[#DCE3EC] text-[#0F213B] text-xs font-semibold rounded-md hover:border-[#0F213B] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
                  <span>Download Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenOrderHistory();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 min-h-[42px] border border-[#DCE3EC] text-[#0F213B] text-xs font-semibold rounded-md hover:border-[#0F213B] transition-colors"
                >
                  <ClipboardList className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
                  <span>Track All Orders</span>
                </button>
              </div>

              <button
                type="button"
                onClick={resetToBag}
                className="w-full py-3 bg-[#0F213B] text-white text-sm font-semibold rounded-md hover:bg-[#19355D] transition-colors"
              >
                Continue Browsing Collections
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-[#EEF2F7] border border-[#DCE3EC] flex items-center justify-center text-[#344861] mb-4">
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-medium text-[#0F213B]">
                Your shopping bag is empty
              </p>
              <p className="text-sm text-[#344861] mt-1 max-w-xs">
                Explore handcrafted swings, wicker daybeds, parasols, and patio dining sets.
              </p>
              {promoApplied && (
                <p className="mt-3 text-xs font-medium text-[#9A7426]">
                  Promo ALFRESCO20 (20% Off) is ready and will apply to your first item.
                </p>
              )}
              {needGstInvoice && (
                <p className="mt-1 text-xs font-medium text-[#0F213B]">
                  18% GST Input Tax Credit billing is enabled for your order.
                </p>
              )}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 min-h-[42px] bg-[#0F213B] text-white text-xs font-semibold rounded-md hover:bg-[#19355D] transition-colors"
                >
                  Browse Collections
                </button>
                {ordersCount > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenOrderHistory();
                    }}
                    className="px-4 py-2.5 min-h-[42px] border border-[#DCE3EC] text-[#0F213B] text-xs font-semibold rounded-md hover:border-[#0F213B] transition-colors tabular-nums"
                  >
                    View Past Orders ({ordersCount})
                  </button>
                )}
              </div>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-5">
              {/* Free Shipping Visual Progress Bar */}
              <div className="p-3.5 rounded-lg bg-[#F6F8FB] border border-[#DCE3EC] text-xs text-[#344861]">
                {freeShippingRemaining === 0 ? (
                  <p className="font-medium text-[#0F213B]">
                    Free Pan-India White-Glove Delivery unlocked on this order.
                  </p>
                ) : (
                  <p className="tabular-nums">
                    Add <span className="font-semibold text-[#0F213B]">{formatINR(freeShippingRemaining)}</span>{' '}
                    more to unlock free pan-India delivery.
                  </p>
                )}
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#DCE3EC] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all bg-[#0F213B]"
                    style={{ width: `${freeShippingProgressPct}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#DCE3EC]">
                {items.map((item) => (
                  <li key={item.cartKey} className="py-4 flex gap-4">
                    <div className="w-24 h-[72px] rounded-lg overflow-hidden border border-[#DCE3EC] shrink-0 bg-[#EEF2F7]">
                      <ProductVisual
                        name={item.name}
                        category={item.category}
                        image={item.image}
                        blueprintKind={item.blueprintKind}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#0F213B] leading-snug">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartKey)}
                          className="text-[#6A7B91] hover:text-[#0F213B] p-1"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#6A7B91] mt-0.5 truncate">
                        {item.frameFinish} · {item.fabricTone}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#DCE3EC] rounded h-9">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            className="w-8 h-full inline-flex items-center justify-center text-[#0F213B] hover:bg-[#F6F8FB]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            className="w-8 h-full inline-flex items-center justify-center text-[#0F213B] hover:bg-[#F6F8FB]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#0F213B] tabular-nums">
                          {formatINR(item.priceInr * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Promo Code with One-Tap Apply */}
              <form onSubmit={handleApplyPromo} className="pt-2">
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="promo-code" className="text-xs font-medium text-[#0F213B]">
                    Promo / Trade Code
                  </label>
                  {!promoApplied && (
                    <button
                      type="button"
                      onClick={() => {
                        setPromoInput('ALFRESCO20');
                        onSetPromoApplied(true);
                        setPromoError('');
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9A7426] hover:text-[#0F213B]"
                    >
                      <BadgePercent className="w-3 h-3" aria-hidden="true" />
                      <span>Tap to apply ALFRESCO20 (20% Off)</span>
                    </button>
                  )}
                </div>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="ALFRESCO20"
                    className="flex-1 h-10 px-3 text-sm border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B] uppercase"
                  />
                  <button
                    type="submit"
                    className="px-4 h-10 text-xs font-semibold border border-[#0F213B] text-[#0F213B] rounded-md hover:bg-[#0F213B] hover:text-white transition-colors whitespace-nowrap"
                  >
                    {promoApplied ? 'Applied' : 'Apply'}
                  </button>
                </div>
                {promoError && <p className="text-xs text-red-700 mt-1">{promoError}</p>}
                {promoApplied && (
                  <p className="text-xs text-[#9A7426] font-medium mt-1">
                    Flat 20% promotional savings applied (-{formatINR(discount)}).
                  </p>
                )}
              </form>

              {/* B2B GST Tax Invoice Toggle */}
              <div className="p-3.5 rounded-lg border border-[#DCE3EC] bg-[#F6F8FB] space-y-2.5">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs font-medium text-[#0F213B]">
                  <input
                    type="checkbox"
                    checked={needGstInvoice}
                    onChange={(e) => onSetNeedGstInvoice(e.target.checked)}
                    className="w-4 h-4 accent-[#0F213B]"
                  />
                  <span>Claim 18% GST Business Input Tax Credit</span>
                </label>
                {needGstInvoice && (
                  <input
                    type="text"
                    maxLength={15}
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="Enter 15-digit GSTIN (e.g. 09AABCU9603R1ZM)"
                    className="w-full h-9 px-3 text-xs bg-white border border-[#DCE3EC] rounded-md uppercase focus:outline-none focus:border-[#0F213B]"
                  />
                )}
              </div>
            </div>
          ) : (
            /* Checkout Verification Step */
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4" noValidate>
              {checkoutError && (
                <p className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-800">
                  {checkoutError}
                </p>
              )}

              <div>
                <label className="block text-xs font-medium text-[#0F213B] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Ananya Verma"
                  className="w-full h-10 px-3 text-sm border border-[#DCE3EC] rounded-md focus:outline-none focus:border-[#0F213B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#0F213B] mb-1">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98100 XXXXX"
                    className="w-full h-10 px-3 text-sm border border-[#DCE3EC] rounded-md focus:outline-none focus:border-[#0F213B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#0F213B] mb-1">PIN Code</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="201102"
                    className="w-full h-10 px-3 text-sm font-mono tabular-nums border border-[#DCE3EC] rounded-md focus:outline-none focus:border-[#0F213B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#0F213B] mb-1">
                  Delivery City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Delhi NCR / Mumbai / Pune / Bangalore / Goa"
                  className="w-full h-10 px-3 text-sm border border-[#DCE3EC] rounded-md focus:outline-none focus:border-[#0F213B]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#0F213B] mb-1">
                  Complete Street Address
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Villa No., Sector, Landmark"
                  className="w-full p-3 text-sm border border-[#DCE3EC] rounded-md focus:outline-none focus:border-[#0F213B]"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#0F213B] mb-2">
                  Preferred Payment Method
                </span>
                <div className="space-y-2">
                  {[
                    'UPI / Cards / Razorpay',
                    'No-Cost EMI (3–12 Months)',
                    'Cash on Delivery (10% Booking Deposit)',
                  ].map((option) => (
                    <label
                      key={option}
                      className={`flex items-center gap-2.5 p-3 rounded-md border text-xs cursor-pointer transition-colors ${
                        paymentMethod === option
                          ? 'border-[#0F213B] bg-[#F6F8FB] font-medium text-[#0F213B]'
                          : 'border-[#DCE3EC] text-[#344861]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option}
                        checked={paymentMethod === option}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="accent-[#0F213B]"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>

                {paymentMethod.includes('No-Cost EMI') && (
                  <div className="mt-2.5 p-3 rounded-lg bg-[#F6F8FB] border border-[#DCE3EC] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#0F213B] font-medium tabular-nums">
                      {formatINR(calculateMonthlyEmi(totalAfterDiscount, emiMonths))}/mo ×{' '}
                      {emiMonths}m
                    </span>
                    <div className="flex items-center gap-1">
                      {([3, 6, 12] as const).map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setEmiMonths(m)}
                          className={`px-2 py-1 text-[11px] rounded font-medium tabular-nums ${
                            emiMonths === m
                              ? 'bg-[#0F213B] text-white'
                              : 'bg-white border border-[#DCE3EC] text-[#344861]'
                          }`}
                        >
                          {m}m
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {paymentMethod.includes('Cash on Delivery') && (
                  <div className="mt-2.5 p-3 rounded-lg bg-[#F6F8FB] border border-[#DCE3EC] text-xs space-y-1">
                    <div className="flex justify-between font-semibold text-[#0F213B]">
                      <span>10% Booking Deposit Payable Now</span>
                      <span className="font-mono tabular-nums">
                        {formatINR(Math.round(totalAfterDiscount * 0.1))}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#344861]">
                      <span>Remaining 90% Due at Delivery</span>
                      <span className="font-mono tabular-nums">
                        {formatINR(
                          totalAfterDiscount - Math.round(totalAfterDiscount * 0.1)
                        )}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}
        </div>

        {/* Sticky Footer Totals */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-4 border-t border-[#DCE3EC] bg-[#F6F8FB] space-y-3">
            <div className="space-y-1 text-xs text-[#344861]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#0F213B]">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#9A7426] font-medium">
                  <span>Discount (20%)</span>
                  <span className="font-mono tabular-nums">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Pan-India Delivery</span>
                <span>{freeShippingRemaining === 0 ? 'Free' : 'Calculated at Dispatch'}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#DCE3EC] text-sm font-semibold text-[#0F213B]">
                <span>Total (incl. {formatINR(gstBreakdown.gstAmount)} GST)</span>
                <span className="font-mono tabular-nums">{formatINR(totalAfterDiscount)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 bg-[#0F213B] text-white text-sm font-semibold rounded-md hover:bg-[#19355D] transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3 bg-[#0F213B] text-white text-sm font-semibold rounded-md hover:bg-[#19355D] transition-colors"
              >
                {paymentMethod.includes('Cash on Delivery')
                  ? `Book Order with 10% Deposit · ${formatINR(
                      Math.round(totalAfterDiscount * 0.1)
                    )}`
                  : `Confirm Order · ${formatINR(totalAfterDiscount)}`}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
