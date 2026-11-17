"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { BowBottle } from "./BowBottle";
import { HERO_VIDEO } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const mm = gsap.matchMedia();

    // Reduced motion: show the finished, tied bow and finished headline. No pinning.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(q("[data-reveal]"), { opacity: 1, y: 0 });
      // No animation: go straight to the finished photograph.
      gsap.set(q("[data-photo]"), { opacity: 1 });
      gsap.set(q("[data-svg]"), { opacity: 0 });
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const origin = "200px 170px";
      gsap.set(q('[data-bow="loop-l"]'), {
        scale: 0,
        rotate: -50,
        transformOrigin: origin,
      });
      gsap.set(q('[data-bow="loop-r"]'), {
        scale: 0,
        rotate: 50,
        transformOrigin: origin,
      });
      gsap.set(q('[data-bow="knot"]'), { scale: 0, transformOrigin: origin });
      gsap.set(q('[data-bow="tail-l"], [data-bow="tail-r"]'), {
        scaleY: 0,
        transformOrigin: "200px 176px",
      });
      gsap.set(q("[data-reveal]"), { opacity: 0, y: 24 });
      gsap.set(q("[data-photo]"), { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=140%",
          scrub: 0.6,
          pin: true,
        },
      });
      // Headline appears on load so the first screen is never empty; scroll drives the bow.
      gsap.to(q("[data-reveal='1']"), {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.15,
        delay: 0.2,
      });
      tl.to(
        q('[data-bow="loop-l"]'),
        { scale: 1, rotate: 0, duration: 1, ease: "back.out(1.6)" },
        0.3,
      )
        .to(
          q('[data-bow="loop-r"]'),
          { scale: 1, rotate: 0, duration: 1, ease: "back.out(1.6)" },
          0.3,
        )
        .to(
          q('[data-bow="knot"]'),
          { scale: 1, duration: 0.5, ease: "back.out(2)" },
          1.1,
        )
        .to(
          q('[data-bow="tail-l"], [data-bow="tail-r"]'),
          { scaleY: 1, duration: 0.9, ease: "power2.out" },
          1.2,
        )
        .to(q("[data-reveal='2']"), { opacity: 1, y: 0, duration: 0.6 }, 1.8)
        .to(q("[data-reveal='3']"), { opacity: 1, y: 0, duration: 0.6 }, 2.2)
        // Finale: the drawn bow dissolves into the real photograph.
        .to(q("[data-svg]"), { opacity: 0, duration: 0.9 }, 3.2)
        .to(q("[data-photo]"), { opacity: 1, duration: 1.1 }, 3.2);
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={root}
      aria-labelledby="titre-hero"
      className="relative flex min-h-svh items-center overflow-hidden bg-cassis-deep text-ivoire"
    >
      {HERO_VIDEO ? (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-60"
          src={HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#5a1233_0%,#240513_65%)]"
        />
      )}

      <div data-photo aria-hidden="true" className="absolute inset-0">
        <Image
          src="/media/hero.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cassis-deep/85 via-cassis-deep/55 to-cassis-deep/80 md:bg-gradient-to-r md:from-cassis-deep/90 md:via-cassis-deep/55 md:to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 px-5 py-24 md:grid-cols-2 md:gap-10">
        <div>
          <p
            data-reveal="1"
            className="text-sm tracking-[0.3em] text-laiton-clair uppercase"
          >
            Parfums événementiels · Belgique
          </p>
          <h1
            id="titre-hero"
            data-reveal="1"
            className="mt-5 font-display text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
          >
            Des souvenirs
            <span className="block pl-3 font-script text-5xl text-laiton-clair sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl">
              que l’on peut porter
            </span>
          </h1>
          <p data-reveal="2" className="mt-6 max-w-md text-lg text-ivoire/85">
            Un flacon noué à la main, à votre nom, pour chaque invité de votre
            mariage ou de votre événement.
          </p>
          <a
            data-reveal="3"
            href="#demande"
            className="mt-8 inline-block bg-laiton px-7 py-3.5 text-sm font-medium tracking-wide text-encre uppercase transition-colors hover:bg-laiton-clair"
          >
            Demander un devis
          </a>
        </div>

        <div
          data-svg
          className="order-first mx-auto h-[34svh] w-full max-w-sm md:order-none md:h-[62svh]"
        >
          <BowBottle />
        </div>
      </div>
    </section>
  );
}
