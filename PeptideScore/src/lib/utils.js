// utils.js
export function getRatingInfo(rating) {
  if (rating >= 7) return { grade: "A", label: "GREAT", color: "#0e8a4a" };
  if (rating >= 6) return { grade: "B", label: "GOOD", color: "#72c72c" };
  if (rating >= 5) return { grade: "C", label: "OKAY", color: "#ffb700" };
  if (rating >= 4) return { grade: "D", label: "POOR", color: "#f57316" };
  return { grade: "E", label: "BAD", color: "#f0311f" };
}

export function scrollToTopSmooth() {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
}

export const RATING_ORDER = ["A", "B", "C", "D", "E"];
export const RATING_COLORS = {
  A: "#0e8a4a",
  B: "#72c72c",
  C: "#ffb700",
  D: "#f57316",
  E: "#f0311f",
  X: "#9A9A9A",
};

export function getRatingRangeGradient(from, to) {
  if (from === to || !from || !to) {
    return RATING_COLORS[from] || RATING_COLORS[to] || RATING_COLORS.X;
  }

  const fromIndex = RATING_ORDER.indexOf(from);
  const toIndex = RATING_ORDER.indexOf(to);

  if (fromIndex === -1 || toIndex === -1) {
    return RATING_COLORS[from] || RATING_COLORS.A;
  }

  const startIndex = Math.min(fromIndex, toIndex);
  const endIndex = Math.max(fromIndex, toIndex);
  const range = RATING_ORDER.slice(startIndex, endIndex + 1);

  const gradientStops = range
    .map((rating, index) => {
      const percentage = (index / (range.length - 1)) * 100;
      return `${RATING_COLORS[rating]} ${percentage}%`;
    })
    .join(", ");

  return `linear-gradient(to right, ${gradientStops})`;
}
