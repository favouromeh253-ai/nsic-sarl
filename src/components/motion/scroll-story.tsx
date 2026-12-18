"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll storytelling wrapper (GSAP + ScrollTrigger).
 *
 * Server-rendered markup stays intact: this client boundary only selects the
 * elements that opt in through `data-story` and animates them. Opt-ins:
 *
 * - `rise`   : fade/slide up once, when the element enters the viewport
 * - `rows`   : stagger the direct children of the element
 * - `line`   : draw a horizontal rule from left to right
 * - `parallax`: scrub a slow vertical drift while the wrapper is on screen
 *
 * Everything is skipped when the visitor prefers reduced motion, and since the
 * initial states are only ever set by JavaScript, the page is fully visible
 * without it.
 */
export function ScrollStory({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-story='rise']", element).forEach((node) => {
        gsap.from(node, {
          y: 44,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-story='rows']", element).forEach((node) => {
        const rows = Array.from(node.children);
        if (rows.length === 0) return;
        gsap.from(rows, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-story='line']", element).forEach((node) => {
        gsap.from(node, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 1.3,
          ease: "power3.inOut",
          scrollTrigger: { trigger: node, start: "top 92%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-story='parallax']", element).forEach((node) => {
        gsap.fromTo(
          node,
          { yPercent: 6 },
          {
            yPercent: -6,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          },
        );
      });
    }, element);

    return () => context.revert();
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
