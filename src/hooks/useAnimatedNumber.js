import { useEffect, useRef, useState } from "react";

const ease = (t) => 1 - Math.pow(1 - t, 3);

/* Tweens from the last shown value (0 on first mount) to `target` over `duration` ms */
export function useAnimatedNumber(target, duration = 600) {
  // starts at 0, so figures count up the first time they appear
  const [value, setValue] = useState(0);
  const from = useRef(null);
  const shown = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || from.current === target) {
      from.current = target;
      shown.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const a = shown.current;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const v = a + (target - a) * ease(t);
      shown.current = v;
      setValue(v);
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}
