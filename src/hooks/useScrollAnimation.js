import { useEffect, useRef, useState } from "react";

// Reveals an element when `threshold` of it is on screen and plays again each
// time the visitor returns to it. It is only reset once it is well outside the
// viewport, so nothing disappears while it is still being looked at.
export default function useScrollAnimation({ threshold = 0.1 } = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const show = new IntersectionObserver(([entry]) => entry.isIntersecting && setIsVisible(true), { threshold });
    const reset = new IntersectionObserver(([entry]) => !entry.isIntersecting && setIsVisible(false), { rootMargin: "120px" });
    show.observe(element);
    reset.observe(element);
    return () => {
      show.disconnect();
      reset.disconnect();
    };
  }, [threshold]);

  return [ref, isVisible];
}
