import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

/** Razor-thin editorial scroll progress line pinned below the sticky header */
export function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="origin-left h-[2.5px] w-full bg-gradient-to-r from-[#A57EB1] via-primary to-secondary"
    />
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  scaleFrom?: number;
}

/** Silky editorial reveal triggered on viewport entry (compositor-only transform + opacity) */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  yOffset = 28,
  scaleFrom = 0.98,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.01, y: yOffset, scale: scaleFrom }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

interface ScrollZoomFrameProps {
  children: ReactNode;
  className?: string;
}

/** Luxury lookbook frame that gently settles from subtle zoom & depth as you scroll through */
export function ScrollZoomFrame({ children, className = '' }: ScrollZoomFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.35,
  });

  const scale = useTransform(smooth, [0, 0.5, 1], [1.08, 1.0, 1.04]);
  const y = useTransform(smooth, [0, 1], [-18, 18]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        style={shouldReduceMotion ? undefined : { scale, y }}
        className="w-full h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxColumnProps {
  children: ReactNode;
  className?: string;
  shift?: number;
}

/** Gentle opposing vertical parallax for desktop multi-column editorial grids */
export function ParallaxColumn({
  children,
  className = '',
  shift = 24,
}: ParallaxColumnProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.35,
  });

  const y = useTransform(smooth, [0, 1], [shift, -shift]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={shouldReduceMotion ? undefined : { y }}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollCredentialsRibbonProps {
  items: string[];
}

/** Kinetic scroll-coupled horizontal credentials strip driven directly by page scroll */
export function ScrollCredentialsRibbon({ items }: ScrollCredentialsRibbonProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    mass: 0.3,
  });

  const xTop = useTransform(smooth, [0, 1], ['2%', '-16%']);
  const xBottom = useTransform(smooth, [0, 1], ['-14%', '4%']);

  const repeated = [...items, ...items];

  return (
    <section
      ref={containerRef}
      aria-label="Manasi Chipra artistry credentials"
      className="border-t border-line bg-surface-2/70 py-7 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        <motion.div
          style={shouldReduceMotion ? undefined : { x: xTop }}
          className="flex items-center gap-6 whitespace-nowrap will-change-transform"
        >
          {repeated.map((label, idx) => (
            <span key={`top-${idx}`} className="inline-flex items-center gap-6">
              <span className="font-headline text-headline-sm text-ink/90 tracking-tight">
                {label}
              </span>
              <span className="text-[#A57EB1] font-headline text-title-lg" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </motion.div>

        <motion.div
          style={shouldReduceMotion ? undefined : { x: xBottom }}
          className="flex items-center gap-6 whitespace-nowrap will-change-transform"
        >
          {[...repeated].reverse().map((label, idx) => (
            <span key={`bottom-${idx}`} className="inline-flex items-center gap-6">
              <span className="font-label text-label-lg text-ink-2">
                {label}
              </span>
              <span className="text-primary/60 font-label text-label-md" aria-hidden="true">
                ·
              </span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

interface ScrollScaleBannerProps {
  children: ReactNode;
  className?: string;
}

/** Cinematic closing invitation banner that smoothly expands into full scale on scroll */
export function ScrollScaleBanner({ children, className = '' }: ScrollScaleBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const scale = useTransform(smooth, [0, 1], [0.94, 1]);
  const opacity = useTransform(smooth, [0, 0.5], [0.65, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={shouldReduceMotion ? undefined : { scale, opacity }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
