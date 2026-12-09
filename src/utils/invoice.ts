import { OrderReceipt } from '../types/store';
import { formatINR } from './formatters';

export function downloadOrderReceipt(receipt: OrderReceipt): void {
  const lines: string[] = [
    '============================================================',
    '               ALFRESCO EDITION — TAX & ORDER RECEIPT       ',
    '     Luxury Outdoor Living · Handcrafted in India           ',
    '============================================================',
    `Order Number   : ${receipt.orderNumber}`,
    `Order Date     : ${receipt.createdAt}`,
    `Order Status   : ${receipt.status ?? 'Confirmed · Preparing Export Crate'}`,
    '',
    'CUSTOMER & DELIVERY DETAILS',
    '------------------------------------------------------------',
    `Name           : ${receipt.customerName}`,
    `Phone          : ${receipt.phone}`,
    `Address        : ${receipt.address}`,
    `City & PIN     : ${receipt.city} - ${receipt.pincode}`,
    `Payment Method : ${receipt.paymentMethod}`,
    ...(receipt.gstin ? [`B2B GSTIN      : ${receipt.gstin}`] : []),
    '',
    'ITEMIZED FURNITURE SPECIFICATION',
    '------------------------------------------------------------',
    ...receipt.items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.category})\n   Finish: ${item.frameFinish} | Cushion: ${item.fabricTone}\n   Qty: ${item.quantity} × ${formatINR(item.priceInr)} = ${formatINR(
          item.priceInr * item.quantity
        )}`
    ),
    '',
    'BILLING SUMMARY (INR)',
    '------------------------------------------------------------',
    `Subtotal                 : ${formatINR(receipt.subtotalInr)}`,
    ...(receipt.discountInr > 0
      ? [`Seasonal Promo (20% Off) : -${formatINR(receipt.discountInr)}`]
      : []),
    `Included 18% GST         : ${formatINR(receipt.gstInr)}`,
    `Order Total              : ${formatINR(receipt.totalInr)}`,
    ...(receipt.depositPaidInr !== undefined
      ? [
          `10% Booking Deposit Due  : ${formatINR(receipt.depositPaidInr)}`,
          `Balance Due Before/At Del: ${formatINR(receipt.balanceDueInr ?? 0)}`,
        ]
      : []),
    ...(receipt.emiPlanMonths
      ? [
          `No-Cost EMI Schedule     : ${receipt.emiPlanMonths} months @ ${formatINR(
            Math.round(receipt.totalInr / receipt.emiPlanMonths)
          )}/mo`,
        ]
      : []),
    '',
    'STUDIO & DISPATCH SUPPORT',
    '------------------------------------------------------------',
    'KH No. 439/1, Flat GF-01, Plot No. 2, Ved Vihar Extn,',
    'Loni, Ghaziabad, Uttar Pradesh 201102',
    'Helpline / WhatsApp: +91 76776 22997 | info@alfrescoedition.com',
    '============================================================',
  ];

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${receipt.orderNumber}-Alfresco-Receipt.txt`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
