"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Turns transform animations off for visitors who prefer reduced motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Orange reading-progress bar at the very top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-accent"
    />
  );
}

/** Fade and slide up once when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

const container = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const item: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
};

const tags = { div: motion.div, ul: motion.ul, ol: motion.ol, dl: motion.dl } as const;
const itemTags = { div: motion.div, li: motion.li, article: motion.article } as const;

/** A group whose StaggerItem children animate in one after another. */
export function Stagger({
  children,
  className,
  as = "div",
  stagger = 0.12,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof typeof tags;
  stagger?: number;
  delay?: number;
}) {
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      variants={container(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: keyof typeof itemTags;
}) {
  const Tag = itemTags[as];
  return (
    <Tag className={className} variants={item}>
      {children}
    </Tag>
  );
}

/** Endless gentle up-and-down float — for decorative shapes. */
export function Float({
  children,
  className,
  y = 14,
  duration = 6,
  delay = 0,
}: {
  children?: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={className}
      animate={{ y: [0, -y, 0], rotate: [0, 2, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/** Moves slower than the page as you scroll. */
export function Parallax({
  children,
  className,
  offset = 60,
}: {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, offset]);
  return (
    <motion.div className={className} style={{ y }}>
      {children}
    </motion.div>
  );
}

/** Headline that reveals word by word. Renders a real heading-friendly text via aria-label. */
export function SplitWords({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span aria-label={text} className={className}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 4 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ duration: 0.75, ease, delay: delay + i * 0.09 }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Image/card that wipes in from the right on page load. */
export function WipeIn({
  children,
  className,
  delay = 0.2,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 0 0 100%)", opacity: 0, scale: 1.06 }}
      animate={{ clipPath: "inset(0 0 0 0%)", opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Pops in on page load (spring), then can float via Float inside. */
export function PopIn({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.4, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 16, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Infinite scrolling strip. Pauses on hover. */
export function Marquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  const row = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-white to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-white to-transparent" />
      <motion.ul
        className="flex w-max gap-4 py-2"
        animate={paused ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 28, ease: "linear", repeat: Infinity }}
      >
        {row.map((t, i) => (
          <li
            key={`${t}-${i}`}
            className="flex items-center gap-3 whitespace-nowrap rounded-full bg-soft px-6 py-3 font-display text-base font-semibold text-navy ring-1 ring-line"
          >
            <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
            {t}
          </li>
        ))}
      </motion.ul>
    </div>
  );
}

/** Dashed line that draws itself when scrolled into view. */
export function DrawLine({ className }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`origin-left ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.4, ease, delay: 0.2 }}
    />
  );
}

/** Slides the header in, adds a shadow after scrolling, hides on fast scroll-down. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const shadow = useTransform(
    scrollY,
    [0, 80],
    ["0 0 0 rgba(16,31,88,0)", "0 8px 30px rgba(16,31,88,0.10)"],
  );
  return (
    <motion.header
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease }}
      style={{ boxShadow: shadow }}
      className="sticky top-0 z-40 border-b border-line bg-white"
    >
      {children}
    </motion.header>
  );
}

/** Nav links with a pill that glides between items on hover. */
export function NavLinks({ items }: { items: readonly { href: string; label: string }[] }) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  return (
    <ul className="flex items-center gap-1" onMouseLeave={() => setHovered(null)}>
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href} className="relative">
            <Link
              href={item.href}
              onMouseEnter={() => setHovered(item.href)}
              onFocus={() => setHovered(item.href)}
              aria-current={active ? "page" : undefined}
              className={`relative z-10 block rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                active ? "text-accent-600" : "text-foreground hover:text-navy"
              }`}
            >
              {item.label}
            </Link>
            <AnimatePresence>
              {hovered === item.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 z-0 rounded-full bg-soft"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </AnimatePresence>
            {active && (
              <motion.span
                layoutId="nav-active"
                className="absolute inset-x-3 -bottom-0.5 z-10 h-0.5 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Orange highlighter bar that sweeps in behind a phrase. */
export function Highlight({ children, delay = 0.9 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block">
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-[-0.08em] bottom-[0.06em] -z-0 h-[0.34em] origin-left rounded-sm bg-accent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease, delay }}
      />
      <span className="relative">{children}</span>
    </span>
  );
}

/** Image that settles from a slight zoom and clips open when scrolled into view. */
export function ZoomReveal({
  children,
  className,
  delay = 0,
  from = "bottom",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: "bottom" | "left" | "right";
}) {
  const clip = {
    bottom: "inset(18% 0 0 0 round 2rem)",
    left: "inset(0 18% 0 0 round 2rem)",
    right: "inset(0 0 0 18% round 2rem)",
  }[from];
  return (
    <motion.div
      className={className}
      initial={{ clipPath: clip, opacity: 0, scale: 1.08 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 2rem)", opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Card that tilts toward the pointer. */
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

/** Crossfading photo slideshow with a slow zoom (Ken Burns) on every slide. */
export function ImageCycle({
  srcs,
  alt = "",
  interval = 3800,
  sizes,
  priority = false,
  startAt = 0,
}: {
  srcs: string[];
  alt?: string;
  interval?: number;
  sizes: string;
  priority?: boolean;
  startAt?: number;
}) {
  const [i, setI] = useState(startAt % srcs.length);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % srcs.length), interval);
    return () => clearInterval(t);
  }, [srcs.length, interval]);
  return (
    <div className="absolute inset-0 overflow-hidden bg-navy-50">
      <AnimatePresence initial={false}>
        <motion.div
          key={i}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.18 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 1, transition: { duration: 1.2 } }}
          transition={{
            opacity: { duration: 1.1, ease: "easeOut" },
            scale: { duration: (interval + 1100) / 1000, ease: "linear" },
          }}
        >
          <Image src={srcs[i]} alt={alt} fill priority={priority && i === startAt} sizes={sizes} className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5">
        {srcs.map((_, n) => (
          <span
            key={n}
            aria-hidden="true"
            className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-6 bg-accent" : "w-1.5 bg-white/70"}`}
          />
        ))}
      </div>
    </div>
  );
}

/** A phrase that swaps through a list of words (slides up and out). */
export function RotatingWords({
  words,
  interval = 2600,
  className,
}: {
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  return (
    <span className={`relative inline-flex overflow-hidden align-bottom ${className ?? ""}`}>
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          aria-hidden="true"
          className="inline-block whitespace-nowrap"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Circular text badge that slowly spins. */
export function SpinBadge({ text = "LEARN • PRACTICE • IMPROVE • ", className }: { text?: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`relative ${className ?? ""}`}>
      <motion.svg
        viewBox="0 0 120 120"
        className="size-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, ease: "linear", repeat: Infinity }}
      >
        <defs>
          <path id="spin-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text fill="currentColor" fontSize="11" fontWeight="700" fontFamily="var(--font-poppins), sans-serif">
          <textPath href="#spin-circle" textLength="270" lengthAdjust="spacing">{text}</textPath>
        </text>
      </motion.svg>
      <span className="absolute inset-0 m-auto grid size-[38%] place-items-center rounded-full bg-accent text-navy">
        <svg viewBox="0 0 24 24" className="size-1/2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17L17 7M9 7h8v8" />
        </svg>
      </span>
    </div>
  );
}

/** One tile of the hero mosaic: pops in, then drifts gently. */
export function MosaicTile({
  children,
  className,
  delay = 0,
  drift = 7,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  drift?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 50, scale: 0.88 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, ease, delay }}
    >
      <motion.div
        className="size-full"
        animate={{ y: [0, -drift, 0] }}
        transition={{ duration: 6 + drift / 2, repeat: Infinity, ease: "easeInOut", delay: delay + 1 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
