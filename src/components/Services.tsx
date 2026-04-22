"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { PiCookingPot } from "react-icons/pi";
import { TbDoor, TbStairs } from "react-icons/tb";
import { PiArmchair } from "react-icons/pi";
import { LuBedDouble } from "react-icons/lu";
import { MdOutlineTableRestaurant, MdOutlineWindow } from "react-icons/md";
import { BsBoxSeam } from "react-icons/bs";
import { useSiteData } from "./SiteDataProvider";
import type { ReactElement } from "react";

const iconMap: Record<string, ReactElement> = {
  kitchen: <PiCookingPot />,
  door: <TbDoor />,
  furniture: <PiArmchair />,
  bed: <LuBedDouble />,
  table: <MdOutlineTableRestaurant />,
  cabinet: <BsBoxSeam />,
  stairs: <TbStairs />,
  window: <MdOutlineWindow />,
};

export default function Services() {
  const { services } = useSiteData();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  if (services.length === 0) return null;

  return (
    <section id="hizmetler" className="py-24 md:py-32 bg-cream relative overflow-hidden">
      {/* Background decorative orb */}
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs tracking-[4px] uppercase text-accent font-semibold mb-3">
            Ne Yapıyoruz
          </div>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] text-dark font-bold leading-tight mb-3">
            Hizmetlerimiz
          </h2>
          <p className="text-muted text-base leading-relaxed max-w-lg mb-12">
            Her proje benzersizdir. Müşterimizin isteğine göre tasarlıyor, en
            kaliteli malzemeyle yapıyoruz.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-white rounded-2xl p-8 border border-oak/8 hover:shadow-2xl hover:shadow-oak/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
            >
              {/* Bottom accent bar */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-oak to-accent group-hover:w-full transition-all duration-500 rounded-full" />

              {/* Icon */}
              <motion.div
                className="text-4xl text-oak mb-5 inline-block"
                whileHover={{ y: -4, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {iconMap[s.icon] || <PiArmchair />}
              </motion.div>

              <h3 className="font-display text-xl text-dark font-bold mb-3">
                {s.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {s.description}
              </p>

              {/* Hover glow */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-accent/0 group-hover:bg-accent/5 transition-all duration-500 blur-3xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
