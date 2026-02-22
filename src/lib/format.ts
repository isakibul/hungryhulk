export const parsePrice = (price: string | number | undefined): number => {
  const num = parseFloat(String(price ?? "").replace(/[^0-9.-]/g, ""));
  return Number.isFinite(num) && num >= 0 ? num : 0;
};

export const formatCurrency = (amount: number): string => {
  const safe = Number.isFinite(amount) ? amount : 0;
  return `$${safe.toFixed(2)}`;
};

export const isSafeImageUrl = (value: string): boolean => {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith("/")) return !trimmed.startsWith("//");
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};
