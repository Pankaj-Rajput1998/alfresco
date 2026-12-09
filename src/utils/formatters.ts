export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function calculateMonthlyEmi(amount: number, months = 12): number {
  return Math.round(amount / months);
}

export function calculateGstBreakdown(totalInclusiveInr: number): {
  baseAmount: number;
  gstAmount: number;
} {
  const baseAmount = Math.round(totalInclusiveInr / 1.18);
  const gstAmount = totalInclusiveInr - baseAmount;
  return { baseAmount, gstAmount };
}
