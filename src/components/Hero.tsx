"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Frames extracted from the Higgsfield (Seedance 2.5) clip, reversed: ribbon on the stone -> tied bow.
 * 73 frames at 12 fps. Neighbouring frames are cross-blended while scrolling, so the motion looks
 * continuous. Phones load an 800 px set (smaller download, ~100 MB decoded instead of ~270 MB).
 */
const FRAMES = 73;
const BG = "#240513";
const frameSrc = (i: number, small: boolean) =>
  `/media/${small ? "frames-m" : "frames"}/f${String(i + 1).padStart(3, "0")}.webp`;
/** Where the bottle sits in the source frame (fraction of width). */
const BOTTLE_X = 0.52;

type Frame = ImageBitmap | HTMLImageElement;
const frameW = (f: Frame) => ("naturalWidth" in f ? f.naturalWidth : f.width);
const frameH = (f: Frame) =>
  "naturalHeight" in f ? f.naturalHeight : f.height;

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = section.current;
    const cv = canvas.current;
    // alpha:false lets the browser skip blending; we paint the background colour ourselves.
    const ctx = cv?.getContext("2d", { alpha: false });
    if (!root || !cv || !ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const frames: (Frame | undefined)[] = new Array(FRAMES);
    let target = reduce ? 1 : 0;
    let shown = target;
    let lastPos = -1;
    let alive = true;

    function nearestLoaded(i: number): Frame | undefined {
      for (let d = 0; d < FRAMES; d++) {
        const a = frames[i - d];
        if (a) return a;
        const b = frames[i + d];
        if (b) return b;
      }
    }

    function place(f: Frame, w: number, h: number) {
      const fw = frameW(f);
      const fh = frameH(f);
      const wide = w / h > fw / fh;
      // Phones: bottle in the upper half (the text sits below). Wide screens: fit the frame to the
      // height and shift it right so the headline has room. Static gradient layers fade the edges.
      const s = small
        ? (w / fw) * 2.1
        : wide
          ? (h / fh) * 1.12
          : Math.max(w / fw, h / fh) * 1.15;
      const iw = fw * s;
      const ih = fh * s;
      const wantX = (small ? 0.5 : 0.66) * w;
      let x = wantX - BOTTLE_X * iw;
      if (small || !wide) x = Math.min(0, Math.max(w - iw, x));
      const y = small ? 0.3 * h - 0.52 * ih : (h - ih) / 2;
      return { x, y, iw, ih };
    }

    function draw(force = false) {
      const pos = shown * (FRAMES - 1);
      if (!force && Math.abs(pos - lastPos) < 0.02) return;
      const i0 = Math.floor(pos);
      const i1 = Math.min(i0 + 1, FRAMES - 1);
      const a = pos - i0;
      const f0 = nearestLoaded(i0);
      if (!f0 || !cv || !ctx) return;
      lastPos = pos;
      const w = cv.width;
      const h = cv.height;
      ctx.globalAlpha = 1;
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);
      const p0 = place(f0, w, h);
      ctx.drawImage(f0, p0.x, p0.y, p0.iw, p0.ih);
      const f1 = frames[i1];
      if (f1 && a > 0.01) {
        const p1 = place(f1, w, h);
        ctx.globalAlpha = a;
        ctx.drawImage(f1, p1.x, p1.y, p1.iw, p1.ih);
        ctx.globalAlpha = 1;
      }
    }

    function resize() {
      if (!cv) return;
      // Phones: cap the pixel density (the source frames are small anyway).
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2);
      const w = Math.round(cv.clientWidth * dpr);
      const h = Math.round(cv.clientHeight * dpr);
      // Setting width/height clears the canvas, so skip it when nothing really changed
      // (mobile browsers fire resize whenever the address bar slides).
      if (w === cv.width && h === cv.height) return;
      cv.width = w;
      cv.height = h;
      draw(true);
    }

    // ImageBitmaps are decoded once, off the main thread, and stay decoded (a plain <img> can be
    // evicted from the decode cache and re-decoded mid-scroll, which shows up as a hitch).
    async function load(i: number) {
      const res = await fetch(frameSrc(i, small));
      const blob = await res.blob();
      if (typeof createImageBitmap === "function")
        return createImageBitmap(blob);
      const img = new Image();
      img.src = URL.createObjectURL(blob);
      await img.decode();
      return img;
    }

    // Load first and last frames immediately, then the rest in order, 4 at a time.
    const order: number[] = [0, FRAMES - 1];
    for (let i = 1; i < FRAMES - 1; i++) order.push(i);
    let next = 0;
    function loadNext() {
      if (!alive || next >= order.length) return;
      const i = order[next++];
      load(i)
        .then((f) => {
          if (!alive) return;
          frames[i] = f;
          draw(true);
        })
        .catch(() => {})
        .finally(loadNext);
    }
    for (let k = 0; k < 4; k++) loadNext();

    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    resize();

    const tick = () => {
      shown += (target - shown) * 0.14; // light smoothing so scrubbing feels fluid
      if (Math.abs(target - shown) < 0.0005) shown = target;
      draw();
    };

    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.ticker.add(tick);
      gsap.from(q("[data-intro]"), {
        opacity: 0,
        y: 24,
        duration: 1,
        stagger: 0.15,
        delay: 0.3,
        ease: "power2.out",
      });
      gsap.set(q("[data-late]"), { opacity: 0, y: 16 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            target = self.progress;
          },
        },
      });
      tl.to(q("[data-hint]"), { opacity: 0, duration: 0.05 }, 0)
        .to(q("[data-late='1']"), { opacity: 1, y: 0, duration: 0.15 }, 0.45)
        .to(q("[data-late='2']"), { opacity: 1, y: 0, duration: 0.15 }, 0.75);
      return () => gsap.ticker.remove(tick);
    });

    return () => {
      alive = false;
      ro.disconnect();
      mm.revert();
      frames.forEach((f) => f && "close" in f && f.close());
    };
  }, []);

  return (
    <section
      ref={section}
      aria-labelledby="titre-hero"
      className="relative h-[320svh] bg-cassis-deep text-ivoire motion-reduce:h-svh"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />
        {/* Static fade layers (cheap) instead of a CSS mask on the canvas (expensive per frame). */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_48%,#240513_64%)] md:bg-[linear-gradient(to_right,#240513_18%,transparent_52%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-cassis-deep/90 via-cassis-deep/25 to-cassis-deep/40 md:bg-gradient-to-r md:from-cassis-deep/90 md:via-cassis-deep/60 md:to-transparent"
        />

        <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col justify-end px-5 pb-14 md:justify-center md:pb-0">
          <p
            data-intro
            className="hidden text-sm tracking-[0.3em] text-laiton-clair uppercase md:block"
          >
            Parfums événementiels · Belgique
          </p>
          <h1
            id="titre-hero"
            data-intro
            className="mt-5 max-w-xl font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
          >
            Des souvenirs
            <span className="block pl-3 font-script text-5xl text-laiton-clair sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">
              que l’on peut porter
            </span>
          </h1>
          <p
            data-late="1"
            className="mt-6 hidden max-w-md text-lg text-ivoire/90 motion-reduce:!opacity-100 md:block"
          >
            Un flacon noué à la main, à votre nom, pour chaque invité de votre
            mariage ou de votre événement.
          </p>
          <a
            data-late="2"
            href="#demande"
            className="mt-8 inline-block w-fit bg-laiton px-7 py-3.5 text-sm font-medium tracking-wide text-encre uppercase transition-colors hover:bg-laiton-clair motion-reduce:!opacity-100"
          >
            Demander un devis
          </a>
          <p
            data-hint
            className="absolute right-5 bottom-6 hidden text-xs tracking-[0.3em] text-ivoire/70 uppercase motion-reduce:hidden md:block"
          >
            Faites défiler
          </p>
        </div>
      </div>
    </section>
  );
}
