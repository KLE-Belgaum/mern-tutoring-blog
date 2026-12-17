import { useEffect, useState } from 'react';
import { List } from 'lucide-react';
import type { BlogMetadata } from '../types/blog';

export function TableOfContents({ items }: { items: BlogMetadata['toc'] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');
  useEffect(() => {
    const update = () => {
      let current = items[0]?.id ?? '';
      for (const item of items) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= 160) current = item.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [items]);
  return <nav className="table-of-contents" aria-label="Table of contents"><h2><List size={16} /> On this page</h2>{items.map((item) => <a key={item.id} className={active === item.id ? 'active' : ''} href={`#${item.id}`} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>)}</nav>;
}
