export function categoryTone(category: string) {
  const tones: Record<string, string> = {
    Fundamentals: 'orange', JavaScript: 'yellow', React: 'blue',
    'Node.js': 'green', Express: 'purple', MongoDB: 'green', TypeScript: 'blue',
  };
  return tones[category] ?? 'purple';
}

export function CategoryBadge({ category }: { category: string }) {
  return <span className={`category-badge tone-${categoryTone(category)}`}>{category}</span>;
}
