import { useRef, useState } from "react";

// Set `nested` when the slides sit inside an inner track element.
// Native scroll-snap slider with dots and mouse dragging, shared by every
// slider on the home page. Touch devices use the browser's own scrolling.
export default function useSlider(count, { nested = false } = {}) {
  const ref = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(0);

  const slides = () => [...(nested ? ref.current.firstElementChild : ref.current).children];

  const goTo = (index) => {
    const items = slides();
    ref.current.scrollTo({ left: items[index].offsetLeft - items[0].offsetLeft, behavior: "smooth" });
    setActive(index);
  };

  const onScroll = () => {
    const track = ref.current;
    const offsets = slides().map((el, _, all) => el.offsetLeft - all[0].offsetLeft);
    const atEnd = track.scrollLeft > 4 && track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const distance = offsets.map((x) => Math.abs(x - track.scrollLeft));
    setActive(atEnd ? count - 1 : distance.indexOf(Math.min(...distance)));
  };

  const stop = () => {
    ref.current?.classList.remove("is-dragging");
    drag.current = null;
  };

  const trackProps = {
    onScroll,
    onDragStart: (e) => e.preventDefault(),
    onPointerDown: (e) => {
      if (e.pointerType === "mouse" && e.button === 0) drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
    },
    onPointerMove: (e) => {
      const start = drag.current;
      if (!start) return;
      const dx = e.clientX - start.x;
      if (!start.moved && Math.abs(dx) < 5) return;
      start.moved = true;
      ref.current.classList.add("is-dragging");
      ref.current.scrollLeft = start.left - dx * 2;
    },
    onPointerUp: () => setTimeout(stop),
    onPointerLeave: stop,
    onClickCapture: (e) => {
      if (!drag.current?.moved) return;
      e.preventDefault();
      e.stopPropagation();
    },
  };

  return { ref, active, goTo, trackProps };
}
