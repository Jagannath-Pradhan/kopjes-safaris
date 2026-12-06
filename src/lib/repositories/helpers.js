export const visible = (items) =>
  items.filter((item) => item.published !== false).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
