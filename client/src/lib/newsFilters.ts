export type NewsFilterItem = { title: string; excerpt: string; content: string; category: string };

export function filterNews<T extends NewsFilterItem>(items: T[], query: string, category: string) {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) => {
    const matchesText = !normalized || `${item.title} ${item.excerpt} ${item.content}`.toLowerCase().includes(normalized);
    const matchesCategory = category === "todas" || item.category === category;
    return matchesText && matchesCategory;
  });
}
