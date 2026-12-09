import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Download,
  MessageCircle,
  Package,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { CustomerRequestRecord, OrderReceipt } from '../types/store';
import { formatINR } from '../utils/formatters';
import { downloadOrderReceipt } from '../utils/invoice';

interface CustomerOrdersModalProps {
  isOpen: boolean;
  orders: OrderReceipt[];
  requests: CustomerRequestRecord[];
  onClose: () => void;
  onReorderToBag: (receipt: OrderReceipt) => void;
}

const ORDER_STAGES = [
  'Order Verified',
  'Finishing & Quality Check',
  'Export Crating',
  'In Pan-India Transit',
];

export const CustomerOrdersModal: React.FC<CustomerOrdersModalProps> = ({
  isOpen,
  orders,
  requests,
  onClose,
  onReorderToBag,
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'requests'>('orders');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const query = searchTerm.trim().toLowerCase();
  const filteredOrders = query
    ? orders.filter(
        (o) =>
          o.orderNumber.toLowerCase().includes(query) ||
          o.phone.toLowerCase().includes(query) ||
          o.customerName.toLowerCase().includes(query)
      )
    : orders;

  const filteredRequests = query
    ? requests.filter(
        (r) =>
          r.id.toLowerCase().includes(query) ||
          r.title.toLowerCase().includes(query) ||
          r.contactPhone.toLowerCase().includes(query)
      )
    : requests;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F213B]/75 backdrop-blur-[2px] p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-hub-title"
    >
      <div
        className="w-full max-w-3xl bg-white rounded-2xl border border-[#DCE3EC] shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#0F213B] text-white flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#DEC18C]">
              Customer Account &amp; Dispatch Tracker
            </p>
            <h2 id="customer-hub-title" className="font-display text-2xl font-semibold mt-0.5">
              Orders, Swatches &amp; Studio Bookings
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#DCE5F2] hover:bg-white/10 transition-colors"
            aria-label="Close order tracker"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs + Search Filter */}
        <div className="px-6 py-3.5 bg-[#F6F8FB] border-b border-[#DCE3EC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                activeTab === 'orders'
                  ? 'bg-[#0F213B] text-white border-[#0F213B]'
                  : 'bg-white text-[#344861] border-[#DCE3EC] hover:border-[#0F213B]'
              }`}
            >
              <Package className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Orders ({orders.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('requests')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                activeTab === 'requests'
                  ? 'bg-[#0F213B] text-white border-[#0F213B]'
                  : 'bg-white text-[#344861] border-[#DCE3EC] hover:border-[#0F213B]'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="tabular-nums">Requests &amp; Visits ({requests.length})</span>
            </button>
          </div>

          <div className="relative sm:w-60">
            <Search
              className="w-3.5 h-3.5 text-[#6A7B91] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search order ID or phone..."
              aria-label="Search orders or requests"
              className="w-full h-9 pl-8 pr-3 text-xs bg-white border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
            />
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'orders' ? (
            filteredOrders.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-[#DCE3EC] rounded-xl bg-[#F6F8FB] px-4">
                <ShoppingBag className="w-8 h-8 text-[#9A7426] mx-auto mb-3" aria-hidden="true" />
                <p className="font-display text-xl font-semibold text-[#0F213B]">
                  {orders.length === 0
                    ? 'No Completed Orders Yet'
                    : 'No Orders Match Your Search'}
                </p>
                <p className="text-xs text-[#344861] mt-1 max-w-md mx-auto">
                  When you complete checkout from your shopping bag, your GST invoice, order
                  tracking stages, and payment summary are saved automatically here.
                </p>
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div
                  key={order.orderNumber}
                  className="p-5 rounded-xl border border-[#DCE3EC] bg-[#F6F8FB] space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#DCE3EC]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-[#0F213B] tabular-nums">
                          {order.orderNumber}
                        </span>
                        <span className="text-xs text-[#6A7B91]">·</span>
                        <span className="text-xs text-[#344861]">{order.createdAt}</span>
                      </div>
                      <p className="text-xs text-[#344861] mt-1">
                        {order.customerName} · {order.city} ({order.pincode}) ·{' '}
                        <span className="font-mono">{order.phone}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-base font-semibold text-[#0F213B] tabular-nums">
                        {formatINR(order.totalInr)}
                      </p>
                      <p className="text-[11px] text-[#9A7426] font-medium">
                        {order.paymentMethod}
                      </p>
                    </div>
                  </div>

                  {/* Dispatch Stage Track */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                    {ORDER_STAGES.map((stage, idx) => (
                      <div
                        key={stage}
                        className={`px-2.5 py-2 rounded-md border flex items-center gap-1.5 ${
                          idx === 0
                            ? 'bg-[#0F213B] text-white border-[#0F213B] font-semibold'
                            : 'bg-white text-[#6A7B91] border-[#DCE3EC]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            idx === 0 ? 'text-[#D4AF37]' : 'text-[#C7D2E0]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="truncate">{stage}</span>
                      </div>
                    ))}
                  </div>

                  {/* Itemized Summary */}
                  <ul className="space-y-1.5 text-xs text-[#344861]">
                    {order.items.map((item) => (
                      <li key={item.cartKey} className="flex justify-between gap-2">
                        <span>
                          {item.quantity} × <strong className="text-[#0F213B]">{item.name}</strong>{' '}
                          ({item.frameFinish} · {item.fabricTone})
                        </span>
                        <span className="font-mono tabular-nums text-[#0F213B] shrink-0">
                          {formatINR(item.priceInr * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {order.depositPaidInr !== undefined && (
                    <div className="p-2.5 rounded-lg bg-white border border-[#DCE3EC] text-xs flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[#344861] tabular-nums">
                        10% Booking Deposit:{' '}
                        <strong className="text-[#0F213B]">
                          {formatINR(order.depositPaidInr)}
                        </strong>
                      </span>
                      <span className="text-[#344861] tabular-nums">
                        Balance on Delivery:{' '}
                        <strong className="text-[#0F213B]">
                          {formatINR(order.balanceDueInr ?? 0)}
                        </strong>
                      </span>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => downloadOrderReceipt(order)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-md bg-[#0F213B] text-white hover:bg-[#19355D] transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 text-[#DEC18C]" aria-hidden="true" />
                      <span>Download Receipt</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onReorderToBag(order);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-md bg-white border border-[#DCE3EC] text-[#0F213B] hover:border-[#0F213B] transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add Items to Bag Again</span>
                    </button>

                    <a
                      href={`https://wa.me/917677622997?text=${encodeURIComponent(
                        `Hello Alfresco Dispatch Desk, checking status for Order ${order.orderNumber} (${order.city} - ${order.pincode}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-medium rounded-md border border-[#DCE3EC] bg-white text-[#344861] hover:text-[#0F213B] hover:border-[#0F213B] transition-colors ml-auto"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
                      <span>WhatsApp Dispatch</span>
                    </a>
                  </div>
                </div>
              ))
            )
          ) : filteredRequests.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#DCE3EC] rounded-xl bg-[#F6F8FB] px-4">
              <ClipboardList
                className="w-8 h-8 text-[#9A7426] mx-auto mb-3"
                aria-hidden="true"
              />
              <p className="font-display text-xl font-semibold text-[#0F213B]">
                No Saved Requests or Bookings Yet
              </p>
              <p className="text-xs text-[#344861] mt-1 max-w-md mx-auto">
                Swatch box requests, Ghaziabad studio walkthrough bookings, callback tickets, and B2B
                quotes are automatically logged here.
              </p>
            </div>
          ) : (
            filteredRequests.map((req) => (
              <div
                key={req.id}
                className="p-4 rounded-xl border border-[#DCE3EC] bg-[#F6F8FB] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#9A7426]">{req.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6A7B91]">{req.createdAt}</span>
                  </div>
                  <p className="text-sm font-semibold text-[#0F213B]">{req.title}</p>
                  <p className="text-xs text-[#344861]">{req.summary}</p>
                </div>
                <div className="text-xs text-right shrink-0">
                  <p className="font-mono text-[#0F213B] font-medium">{req.contactPhone}</p>
                  <span className="text-[11px] text-[#344861]">Logged with Studio Desk</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
