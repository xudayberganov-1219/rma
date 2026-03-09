import { useState, useEffect, useRef, ReactNode } from "react";
import { motion, useInView } from "framer-motion";

const AnimatedCounter = ({ end, label, icon }: { end: number; label: string; icon: ReactNode }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2500;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, isInView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center group"
    >
      <span className="text-4xl mb-3 block group-hover:scale-110 transition-transform duration-300">{icon}</span>
      <span className="text-4xl md:text-6xl font-bold font-serif text-gradient-gold tabular-nums">
        {count.toLocaleString()}
      </span>
      <p className="text-[11px] text-primary-foreground/50 mt-2 uppercase tracking-[0.15em] font-medium">{label}</p>
    </motion.div>
  );
};

export default AnimatedCounter;
