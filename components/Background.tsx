"use client";
import { useEffect, useRef } from "react";

export default function Background() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const GAP = 34;
    const colors = ["25,194,127", "242,194,48", "216,66,59"];
    const ripples: { x: number; y: number; r: number; a: number }[] = [];
    const pointer = { x: -999, y: -999 };
    let w = 0;
    let h = 0;
    let raf = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      canvas!.style.width = w + "px";
      canvas!.style.height = h + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }

    function draw() {
      ctx!.clearRect(0, 0, w, h);
      const dark = document.documentElement.classList.contains("dark");
      const base = dark ? "234,240,247" : "15,26,42";
      const cols = Math.ceil(w / GAP) + 1;
      const rows = Math.ceil(h / GAP) + 1;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * GAP;
          const y = j * GAP;
          let boost = 0;
          const pd = Math.hypot(x - pointer.x, y - pointer.y);
          if (pd < 110) boost = Math.max(boost, 1 - pd / 110);
          for (const rp of ripples) {
            const d = Math.abs(Math.hypot(x - rp.x, y - rp.y) - rp.r);
            if (d < 28) boost = Math.max(boost, (1 - d / 28) * rp.a);
          }
          if (boost > 0.02) {
            ctx!.fillStyle = "rgba(" + colors[(i + j) % 3] + "," + (0.25 + boost * 0.75) + ")";
            ctx!.beginPath();
            ctx!.arc(x, y, 1.2 + boost * 2.6, 0, Math.PI * 2);
            ctx!.fill();
          } else {
            ctx!.fillStyle = "rgba(" + base + "," + (dark ? 0.13 : 0.18) + ")";
            ctx!.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }
      for (const rp of ripples) {
        ctx!.strokeStyle = "rgba(25,194,127," + rp.a * 0.6 + ")";
        ctx!.lineWidth = 1.5;
        ctx!.beginPath();
        ctx!.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx!.stroke();
      }
    }

    function tick() {
      for (let k = ripples.length - 1; k >= 0; k--) {
        ripples[k].r += 4;
        ripples[k].a -= 0.012;
        if (ripples[k].a <= 0) ripples.splice(k, 1);
      }
      draw();
      raf = requestAnimationFrame(tick);
    }

    function onMove(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }
    function onDown(e: PointerEvent) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (ripples.length < 6) ripples.push({ x: e.clientX, y: e.clientY, r: 0, a: 1 });
    }
    function onUp(e: PointerEvent) {
      if (e.pointerType !== "mouse") {
        pointer.x = -999;
        pointer.y = -999;
      }
    }

    resize();
    window.addEventListener("resize", resize);
    if (!reduce) {
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      raf = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" />;
}