import { useEffect, useState } from 'react';

type InView = { place: (element: HTMLElement | null) => void; inView: boolean };

/** Whether a quarter of an element is on the screen, so a film plays only for a visitor who can see it. */
export const useInView = (): InView => {
  const [element, place] = useState<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!element) return;
    const observer = new IntersectionObserver((entries) => setInView(entries.at(-1)?.isIntersecting ?? false), { threshold: 0.25 });
    observer.observe(element);
    return (): void => observer.disconnect();
  }, [element]);

  return { place, inView };
};
