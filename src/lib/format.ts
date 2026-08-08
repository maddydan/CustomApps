export function formatCurrency(cents: number) {
  if (cents === 0) {
    return "Complimentary";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}
