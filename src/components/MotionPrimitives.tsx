import {motion, useScroll, useTransform} from 'framer-motion';
import {useEffect, useRef, useState, type ReactNode} from 'react';

const SETTLE_EASE = [0.16, 1, 0.3, 1] as const;

export function RevealSection({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.14}}
      transition={{duration: 0.55, delay, ease: SETTLE_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerHeadline({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(' ');
  return (
    <h1 className={className}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} className="inline-block overflow-hidden align-top mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{y: '105%', opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{
              duration: 0.55,
              delay: index * 0.055,
              ease: SETTLE_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function ParallaxMedia({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{y}} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

export function CountUpStat({value, suffix = ''}: {value: number; suffix?: string}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 900;
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      {threshold: 0.2}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
