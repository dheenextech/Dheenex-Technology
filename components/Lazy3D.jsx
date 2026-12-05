"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/**
 * When a 3D scene may start: after the visitor's first scroll, mouse move, touch or key press. Until then the page
 * shows the light static picture, so the first load stays fast (Lighthouse/PageSpeed never interact, so they measure
 * the page without the heavy three.js work). Shared by every scene on the page.
 */
let interacted = null;
function firstInteraction() {
  if (!interacted) {
    interacted = new Promise((resolve) => {
      const events = ["pointermove", "pointerdown", "wheel", "scroll", "touchstart", "keydown"];
      const done = () => {
        events.forEach((e) => window.removeEventListener(e, done, true));
        resolve();
      };
      events.forEach((e) => window.addEventListener(e, done, { capture: true, passive: true, once: true }));
    });
  }
  return interacted;
}

/** True when the device can draw 3D smoothly: real graphics hardware, not a software renderer, not a very weak device. */
let capable = null;
function canRender3D() {
  if (capable !== null) return capable;
  capable = false;
  try {
    const nav = window.navigator;
    if (nav.connection?.saveData) return capable;
    if ((nav.hardwareConcurrency || 8) <= 2 || (nav.deviceMemory || 8) <= 2) return capable;
    const gl = document.createElement("canvas").getContext("webgl");
    if (!gl) return capable;
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    capable = !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
  } catch {
    capable = false;
  }
  return capable;
}

/** True on tablets/computers with real graphics hardware when the visitor doesn't prefer reduced motion. */
function eligible() {
  return (
    window.matchMedia("(min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    typeof IntersectionObserver !== "undefined" &&
    canRender3D()
  );
}
const noSubscribe = () => () => {};

/**
 * Loads a heavy react-three-fiber scene only when it is useful:
 * - screen at least 768px wide (tablets and computers) with real graphics hardware,
 * - the visitor does not prefer reduced motion,
 * - the visitor has started using the page (first scroll, mouse move, touch or key press),
 * - the block is near the viewport.
 * Otherwise it shows `fallback` (a light static picture, or nothing). The scene gets `active`: false while it is
 * off screen, so it stops drawing frames. The wrapper keeps its size, so nothing jumps while the scene loads.
 */
export default function Lazy3D({ scene: Scene, fallback = null, className = "" }) {
  const ref = useRef(null);
  // false on the server and during hydration, then the real answer on the client
  const allowed = useSyncExternalStore(noSubscribe, eligible, () => false);
  const [started, setStarted] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!allowed || !el) return;
    let cancelled = false;
    let near = false;
    let ready = false;
    const start = () => !cancelled && near && ready && setStarted(true);
    const io = new IntersectionObserver(
      (entries) => {
        near = entries.some((e) => e.isIntersecting);
        setVisible(near);
        start();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    firstInteraction().then(() => {
      ready = true;
      start();
    });
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [allowed]);

  return (
    <div ref={ref} className={className}>
      {allowed && started ? <Scene active={visible} /> : fallback}
    </div>
  );
}

/** Static laptop with the purple DheeneX screen (phone fallback for the hero scene). */
export function LaptopStatic() {
  return (
    <div className="flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="w-[78%] max-w-[320px]">
        <div className="rounded-t-xl border-[6px] border-b-[10px] border-[#2d2d2d] bg-black shadow-2xl shadow-indigo-900/30">
          <div className="aspect-[3/2] rounded-sm bg-gradient-to-br from-[#4f46e5] to-[#9333ea] p-4 text-white">
            <p className="text-xl font-bold leading-none tracking-wide">DHEENEX</p>
            <p className="mt-1 text-xs opacity-90">Technology</p>
            <div className="mt-4 space-y-2">
              <div className="h-2 w-4/5 rounded bg-white/20" />
              <div className="h-2 w-3/5 rounded bg-white/20" />
              <div className="h-2 w-2/3 rounded bg-white/20" />
            </div>
          </div>
        </div>
        <div className="mx-[-8%] h-3 rounded-b-2xl bg-gradient-to-b from-[#3a3a3a] to-[#1f1f1f] shadow-lg" />
        <div className="mx-auto mt-3 h-3 w-3/4 rounded-full bg-gray-900/10 blur-md" />
      </div>
    </div>
  );
}
