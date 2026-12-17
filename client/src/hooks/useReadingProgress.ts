import { useEffect, useState } from 'react';

export function useReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const article = document.getElementById('tutorial');
      if (!article) return;
      const start = article.getBoundingClientRect().top + window.scrollY - 100;
      const distance = article.offsetHeight - window.innerHeight + 160;
      setProgress(distance <= 0 ? 100 : Math.min(100, Math.max(0, ((window.scrollY - start) / distance) * 100)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const observer = new ResizeObserver(update);
    const article = document.getElementById('tutorial');
    if (article) observer.observe(article);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, []);
  return progress;
}
