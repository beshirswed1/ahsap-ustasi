"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useSiteData } from "./SiteDataProvider";

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <div ref={ref} className="relative">
      <div className="font-display text-4xl md:text-5xl font-black text-accent relative">
        <span className="relative z-10">
          {suffix === "%" ? "%" : ""}
          {count}
          {suffix !== "%" ? suffix : ""}
        </span>
        {/* Glow effect behind number */}
        <motion.div
          className="absolute inset-0 bg-accent/20 rounded-full blur-xl -z-0"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

export default function Stats() {
  const { stats } = useSiteData();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  if (stats.length === 0) return null;

  return (
    <div
      ref={ref}
      className="relative bg-dark py-10 md:py-14 overflow-hidden"
    >
      {/* Subtle grain */}
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22n%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.7%22%20numOctaves%3D%224%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20filter%3D%22url(%23n)%22%2F%3E%3C%2Fsvg%3E')]" />

      {/* Animated accent lines */}
      <motion.div
        className="absolute top-0 left-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent w-full"
        animate={{ opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent w-full"
        animate={{ opacity: [0.7, 0.3, 0.7] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 flex justify-center gap-10 md:gap-20 flex-wrap">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
            className="text-center min-w-[120px]"
          >
            <AnimatedCounter target={stat.num} suffix={stat.suffix} />
            <div className="text-xs text-white/40 tracking-widest uppercase mt-2 font-medium">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
