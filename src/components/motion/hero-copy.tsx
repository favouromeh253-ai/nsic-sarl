"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Eyebrow, GoldRule } from "@/components/layout-primitives";
import { ArrowRight, ButtonLink } from "@/components/ui/button";

/**
 * Homepage hero copy with a staged entrance (Framer Motion).
 *
 * The headline reveals word by word from behind a clipped line, then the rule,
 * lead, actions and footnote follow. Reduced motion collapses every variant to
 * an instant fade, and the text is in the DOM from the first paint, so it is
 * readable (and indexable) before the animation runs.
 */

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function buildVariants(reduced: boolean): {
  container: Variants;
  item: Variants;
  word: Variants;
} {
  const duration = reduced ? 0.01 : 0.85;
  return {
    container: {
      hidden: {},
      show: {
        transition: { staggerChildren: reduced ? 0 : 0.09, delayChildren: 0.08 },
      },
    },
    item: {
      hidden: { opacity: 0, y: reduced ? 0 : 22 },
      show: { opacity: 1, y: 0, transition: { duration, ease: EASE } },
    },
    word: {
      hidden: { y: reduced ? "0%" : "115%" },
      show: { y: "0%", transition: { duration: reduced ? 0.01 : 0.9, ease: EASE } },
    },
  };
}

export function HeroCopy({
  index,
  eyebrow,
  title,
  lead,
  footnote,
  primary,
  secondary,
}: {
  index: string;
  eyebrow: string;
  title: string;
  lead: string;
  footnote: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  const reduced = useReducedMotion() ?? false;
  const { container, item, word } = buildVariants(reduced);
  const words = title.split(" ");

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-3xl"
    >
      <motion.div variants={item} className="flex items-center gap-4">
        <span className="index-numeral text-content-inverse-muted">{index}</span>
        <Eyebrow tone="dark">{eyebrow}</Eyebrow>
      </motion.div>

      <h1 aria-label={title} className="text-display-1 mt-7 max-w-[15ch]">
        {words.map((wordText, wordIndex) => (
          <span
            key={`${wordText}-${wordIndex}`}
            aria-hidden="true"
            className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom"
          >
            <motion.span
              variants={word}
              className={`inline-block ${wordIndex < words.length - 1 ? "mr-[0.26em]" : ""}`}
            >
              {wordText}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.div variants={item}>
        <GoldRule className="mt-9" />
      </motion.div>

      <motion.p variants={item} className="text-lead mt-8 max-w-xl text-content-inverse-muted">
        {lead}
      </motion.p>

      <motion.div variants={item} className="mt-11 flex flex-wrap gap-3">
        <ButtonLink href={primary.href} variant="accent" size="lg">
          {primary.label}
          <ArrowRight />
        </ButtonLink>
        <ButtonLink href={secondary.href} variant="inverse" size="lg">
          {secondary.label}
          <ArrowRight />
        </ButtonLink>
      </motion.div>

      <motion.p
        variants={item}
        className="mt-10 flex items-center gap-3 text-[0.6875rem] tracking-[0.16em] text-content-inverse-muted/80 uppercase"
      >
        <span aria-hidden="true" className="inline-block h-px w-6 bg-accent/60" />
        {footnote}
      </motion.p>
    </motion.div>
  );
}
