import { useEffect, useState } from "react";

/* Shared easing tokens — strong curves, never the built-in CSS `ease`. */
export const EASE_OUT = [0.23, 1, 0.32, 1];
export const EASE_IN_OUT = [0.77, 0, 0.175, 1];

/* Standard entrance: fade + rise. transform/opacity only. */
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

/* Stagger container: children reveal 70ms apart. */
export const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

/* Gate hover motion behind a real mouse — touch fires sticky false hovers. */
export function useHoverable() {
  const [hoverable, setHoverable] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onChange = (e) => setHoverable(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return hoverable;
}

/* Press feedback: quick scale-down, 100–160ms tier. */
export const press = { scale: 0.97, transition: { duration: 0.1, ease: EASE_OUT } };

/* Hover lift for cards and links. */
export const lift = (distance = 4) => ({
  y: -distance,
  transition: { duration: 0.2, ease: EASE_OUT },
});
