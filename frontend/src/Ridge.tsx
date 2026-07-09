import { useEffect, useRef } from "react";

/** Silhueta de serra desenhada no canvas do hero (leve, redesenha ao trocar tema/redimensionar). */
export function Ridge() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const draw = () => {
      const host = cv.parentElement;
      if (!host) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = host.clientWidth;
      const h = host.clientHeight;
      if (w <= 0 || h <= 0) return;
      cv.width = w * dpr;
      cv.height = h * dpr;
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);
      const attr = document.documentElement.getAttribute("data-theme");
      const dark = attr === "dark" || (!attr && window.matchMedia("(prefers-color-scheme:dark)").matches);
      const layers = [
        { y: h * 0.62, amp: h * 0.1, col: dark ? "rgba(143,199,156,0.06)" : "rgba(63,122,80,0.06)", pts: 5, seed: 0.2 },
        { y: h * 0.74, amp: h * 0.14, col: dark ? "rgba(143,199,156,0.10)" : "rgba(47,81,56,0.09)", pts: 4, seed: 1.1 },
      ];
      for (const L of layers) {
        ctx.beginPath();
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 6) {
          const t = x / w;
          const y = L.y - Math.sin(t * Math.PI * L.pts + L.seed) * L.amp - Math.sin(t * Math.PI * L.pts * 2.3 + L.seed * 2) * L.amp * 0.35;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = L.col;
        ctx.fill();
      }
      const px = w * 0.8;
      ctx.beginPath();
      ctx.moveTo(px - 26, h);
      ctx.lineTo(px - 9, h * 0.52);
      ctx.lineTo(px - 3, h * 0.3);
      ctx.lineTo(px + 2, h * 0.44);
      ctx.lineTo(px + 10, h * 0.55);
      ctx.lineTo(px + 30, h);
      ctx.closePath();
      ctx.fillStyle = dark ? "rgba(143,199,156,0.13)" : "rgba(47,81,56,0.11)";
      ctx.fill();
    };
    draw();
    let rt: number;
    const onResize = () => {
      window.clearTimeout(rt);
      rt = window.setTimeout(draw, 150);
    };
    window.addEventListener("resize", onResize);
    const mo = new MutationObserver(draw);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      window.removeEventListener("resize", onResize);
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
