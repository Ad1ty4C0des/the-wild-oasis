import { css, keyframes } from "styled-components";

/*
  Motion for the front desk: short, calm, and only to show that something
  changed. transform and opacity only; the global reduced-motion rule in
  GlobalStyles lands every one of these at once.
*/

export const fadeRise = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: none; }
`;

export const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

export const popIn = keyframes`
  from { opacity: 0; transform: translateY(-4px) scale(0.98); }
  to   { opacity: 1; transform: none; }
`;

export const rowIn = keyframes`
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: none; }
`;

/* Children enter one after another, `step` ms apart, capped at `max` children */
export function stagger({ step = 40, max = 8, anim = fadeRise, dur = 320 } = {}) {
  let rules = "";
  for (let i = 1; i <= max; i++) {
    rules += `&:nth-child(${i}) { animation-delay: ${(i - 1) * step}ms; }`;
  }
  return css`
    animation: ${anim} ${dur}ms var(--ease) both;
    ${rules}
    &:nth-child(n + ${max + 1}) { animation-delay: ${max * step}ms; }
  `;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
