"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Frames extracted from the Higgsfield (Seedance 2.5) clip: ribbon on the stone -> tied bow. */
const FRAMES = 145;
const frameSrc = (i: number) =>
  `/media/frames/f${String(i + 1).padStart(3, "0")}.webp`;
/** Where the bottle sits in the source frame (fraction of width) and where we want it on screen. */
const BOTTLE_X = 0.52;

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = section.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!root || !cv || !ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const stride = small ? 2 : 1; // phones load half the frames
    const images: (HTMLImageElement | undefined)[] = new Array(FRAMES);
    let target = reduce ? 1 : 0;
    let shown = target;
    let lastDrawn = -1;
    let alive = true;

    function nearestLoaded(i: number): HTMLImageElement | undefined {
      for (let d = 0; d < FRAMES; d++) {
        const a = images[i - d];
        if (a) return a;
        const b = images[i + d];
        if (b) return b;
      }
    }

    function draw(force = false) {
      const idx = Math.round(shown * (FRAMES - 1));
      if (!force && idx === lastDrawn) return;
      const img = nearestLoaded(idx);
      if (!img || !cv || !ctx) return;
      lastDrawn = idx;
      const cw = cv.width;
      const ch = cv.height;
      // Wide screens: fit the frame to the height so the whole bottle stays in view.
      // Narrow screens: cover the screen. The canvas fades out on the left (CSS mask).
      const wide = cw / ch > img.naturalWidth / img.naturalHeight;
      // Phones: bottle in the upper half (the text sits below); the image fades out under it.
      const s = small
        ? (cw / img.naturalWidth) * 2.1
        : wide
          ? (ch / img.naturalHeight) * 1.12
          : Math.max(cw / img.naturalWidth, ch / img.naturalHeight) * 1.15;
      const iw = img.naturalWidth * s;
      const ih = img.naturalHeight * s;
      const wantX = (small ? 0.5 : 0.66) * cw;
      let x = wantX - BOTTLE_X * iw;
      if (small || !wide) x = Math.min(0, Math.max(cw - iw, x));
      const y = small ? 0.3 * ch - 0.52 * ih : (ch - ih) / 2;
      ctx.drawImage(img, x, y, iw, ih);
    }

    function resize() {
      if (!cv) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      draw(true);
    }

    // Load first and last frames immediately, then the rest in order.
    const order: number[] = [0, FRAMES - 1];
    for (let i = stride; i < FRAMES - 1; i += stride) order.push(i);
    let next = 0;
    function loadNext() {
      if (!alive || next >= order.length) return;
      const i = order[next++];
      const img = new Image();
      img.onload = () => {
        images[i] = img;
        draw(true);
        loadNext();
      };
      img.onerror = loadNext;
      img.src = frameSrc(i);
    }
    for (let k = 0; k < 6; k++) loadNext(); // 6 parallel loaders

    resize();
    window.addEventListener("resize", resize);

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
      window.removeEventListener("resize", resize);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={section}
      aria-labelledby="titre-hero"
      className="relative bg-cassis-deep text-ivoire motion-reduce:h-svh h-[320svh]"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,black_48%,transparent_64%)] md:[mask-image:linear-gradient(to_right,transparent_18%,black_52%)]"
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
            className="motion-reduce:!opacity-100 mt-6 hidden max-w-md text-lg text-ivoire/90 md:block"
          >
            Un flacon noué à la main, à votre nom, pour chaque invité de votre
            mariage ou de votre événement.
          </p>
          <a
            data-late="2"
            href="#demande"
            className="motion-reduce:!opacity-100 mt-8 inline-block w-fit bg-laiton px-7 py-3.5 text-sm font-medium tracking-wide text-encre uppercase transition-colors hover:bg-laiton-clair"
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
