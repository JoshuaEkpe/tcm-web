// 329000 -> "₦329,000". Prices are kept as whole naira here; the real API sends kobo.
export function formatPrice(naira) {
  return '₦' + naira.toLocaleString('en-NG')
}
