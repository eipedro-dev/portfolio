import { type RefObject, useEffect, useState } from "react";

/**
 * Fica `true` quando o elemento entra na viewport (vindo de baixo)
 * e volta a `false` quando sai por baixo — permite re-animar.
 */
export default function useIntersected(
  ref: RefObject<HTMLElement | null>,
  threshold = 0
) {
  const [intersected, setIntersected] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.boundingClientRect.top > 0) {
          setIntersected(true);
        } else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
          setIntersected(false);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return intersected;
}
