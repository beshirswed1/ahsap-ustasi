"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const reasons = [
  {
    num: "01",
    title: "Yerli Ustalar",
    desc: "Tüm işler kendi atölyemizde, kendi ustalarımız tarafından yapılır. Dışarıdan taşeron kullanmıyoruz.",
  },
  {
    num: "02",
    title: "Ölçüye Özel Üretim",
    desc: "Standart ürün yok. Her siparişi müşteriye özel, mekan ölçülerine göre tasarlıyoruz.",
  },
  {
    num: "03",
    title: "Garantili İşçilik",
    desc: "İşimizin arkasındayız. Teslimattan sonra sorun çıkarsa, geri döner düzeltiriz.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="neden-biz"
      className="py-24 md:py-32 bg-dark relative overflow-hidden"
    >
      {/* Background subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs tracking-[4px] uppercase text-accent/70 font-semibold mb-3">
            Fark Yaratan
          </div>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] text-white font-bold leading-tight mb-3">
            Neden Bizi Seçmelisiniz?
          </h2>
          <p className="text-white/40 text-base leading-relaxed max-w-lg mb-12">
            Kalite, güven ve deneyim — işimizin temeli bu üç sözcük.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.num}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 hover:bg-accent/10 hover:border-accent/25 transition-all duration-500"
            >
              {/* Number */}
              <div className="font-display text-6xl font-black text-accent/15 leading-none mb-6 group-hover:text-accent/25 transition-colors duration-500">
                {r.num}
              </div>

              <h3 className="text-white font-semibold text-lg mb-3">
                {r.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed">
                {r.desc}
              </p>

              {/* Hover corner accent */}
              <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-accent/0 group-hover:border-accent/30 transition-all duration-500 rounded-tr-lg" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
