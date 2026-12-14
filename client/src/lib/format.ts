// Display helpers.

export const naira = (amount: number) =>
  `₦${(amount || 0).toLocaleString("en-US")}`;

// Badge initials
export const initials = (name: string) =>
  (name || "")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// Date -> "04 Aug 2026" (empty string for invalid/missing dates).
export const formatDate = (value: string | Date) => {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// "3 Seats Left" / "1 Seat Left" style helper.
export const pluralize = (
  count: number,
  singular: string,
  plural = `${singular}s`
) => `${count} ${count === 1 ? singular : plural}`;
