import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { useDarkMode } from "../context/DarkModeContext";
import { prefersReducedMotion } from "../styles/motion";

/*
  Hosts any Hairline figure from public/hairline. The engine (kernel.js) loads
  once, unchanged, as a classic script. Each figure is fetched and run in its
  own function scope, so several figures can live in one app. This component
  is only the stage: palette, read-out and an optional first lap.
*/

const Stage = styled.div`
  width: 100%;
  aspect-ratio: 5 / 4;

  /* Hairline's palette, mapped onto the app's tokens */
  --hl-plate: ${(p) => p.$plate || "var(--color-background-body)"};
  --hl-hi: var(--color-accent);
  --hl-edge: var(--color-grey-400);
  --hl-mid: var(--color-grey-300);
  --hl-lo: var(--color-grey-200);
  --hairline-stroke: 1;
`;

let kernel = null;
function loadKernel() {
  if (window.HL) return Promise.resolve(window.HL);
  if (kernel) return kernel;
  kernel = new Promise((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "/hairline/kernel.js";
    el.onload = () => resolve(window.HL);
    el.onerror = reject;
    document.head.appendChild(el);
  });
  return kernel;
}

const figures = new Map();
function loadFigure(name) {
  if (!figures.has(name)) {
    figures.set(
      name,
      Promise.all([loadKernel(), fetch(`/hairline/${name}.js`).then((r) => r.text())]).then(
        ([HL, code]) => {
          let spec = null;
          // eslint-disable-next-line no-new-func
          new Function("HL", "hairline", code)(HL, (s) => (spec = s));
          return spec;
        }
      )
    );
  }
  return figures.get(name);
}

function HairlineFigure({ name, playOnce = false, plate, onRead, className }) {
  const ref = useRef(null);
  const { isDarkMode } = useDarkMode();
  const [, force] = useState(0);
  const readRef = useRef(onRead);
  readRef.current = onRead;

  useEffect(() => {
    let handle = null;
    let lap = null;
    let cancelled = false;
    const node = ref.current;
    loadFigure(name)
      .then((figure) => {
        if (cancelled || !node || !figure) return;
        const HL = window.HL;
        const stage = node;
        HL.inject(document);
        stage.setAttribute("data-hairline", figure.name);
        stage.setAttribute("role", "img");
        stage.setAttribute("aria-label", figure.means);
        const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
        let text = "rest";
        const read = {
          get textContent() {
            return text;
          },
          set textContent(v) {
            text = v == null ? "" : String(v);
            readRef.current?.(text);
          },
        };
        handle = figure.mount({ stage, svg, read }, figure.range[1]);
        if (playOnce && figure.tour && !prefersReducedMotion()) {
          // one lap of the figure's own tour, then it rests until a hand arrives
          const stops = figure.tour;
          lap = HL.tour(stage, stops, (i) => {
            if (i === stops.length - 1) lap?.stop();
          });
        }
        force((n) => n + 1);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
      lap?.stop();
      handle?.destroy();
      node?.replaceChildren();
    };
  }, [name, playOnce]);

  return (
    <Stage
      ref={ref}
      className={className}
      $plate={plate}
      data-hairline-theme={isDarkMode ? "dark" : "light"}
    />
  );
}

export default HairlineFigure;
