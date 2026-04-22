"use client";

import { motion, Variants } from "framer-motion";
import { BsTelephone, BsWhatsapp } from "react-icons/bs";
import { HiArrowRight } from "react-icons/hi2";
import { useSiteData } from "./SiteDataProvider";
import { useEffect, useRef } from "react";

/* ── Particle canvas for floating wood dust effect ── */
function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; r: number; a: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.4 - 0.1,
        r: Math.random() * 2 + 1,
        a: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(196, 135, 58, ${p.a})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />;
}

const textVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.15, duration: 0.8, ease: "easeOut" },
  }),
};

export default function Hero() {
  const { config } = useSiteData();

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-cream"
    >
      {/* Particle field */}
      <ParticleField />

      {/* Diagonal dark section */}
      <div
        className="absolute right-0 top-0 w-[55%] h-full hidden lg:block"
        style={{
          background: "linear-gradient(135deg, #8B5E3C 0%, #1A1208 100%)",
          clipPath: "polygon(12% 0%, 100% 0%, 100% 100%, 0% 100%)",
        }}
      />

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 left-[10%] w-20 h-20 rounded-full bg-accent/10 blur-2xl"
        animate={{ y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 left-[20%] w-32 h-32 rounded-full bg-oak/5 blur-3xl"
        animate={{ y: [0, 20, 0], scale: [1, 0.8, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-[15%] w-24 h-24 rounded-full bg-accent/8 blur-2xl"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center pt-28 pb-16 lg:pt-32">
        {/* Text */}
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="inline-flex items-center gap-2 bg-accent/15 text-accent px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6 border border-accent/20"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Kaliteli Ahşap İşçiliği
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-black leading-[1.05] text-dark mb-6"
          >
            {config.heroTitle || "Evinize Özel"}
            <br />
            <span className="text-oak relative">
              {config.heroSubtitle || "Ahşap Dokunuş"}
              <motion.span
                className="absolute -bottom-2 left-0 h-1 bg-accent/40 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
              />
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="text-muted text-lg leading-relaxed max-w-md mb-8"
          >
            {config.heroDescription || (
              <>
                Mutfak dolabından kapıya, mobilyadan özel tasarıma kadar her işi
                titizlikle yapıyoruz.
              </>
            )}
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={textVariants}
            className="flex flex-wrap gap-4"
          >
            {config.whatsapp ? (
              <motion.a
                href={`https://wa.me/${config.whatsapp.replace(/\D/g, "")}?text=Merhaba,%20bilgi%20almak%20istiyorum.`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 bg-whatsapp text-white px-7 py-3.5 rounded-full font-semibold text-sm shadow-lg shadow-whatsapp/25 hover:shadow-xl hover:shadow-whatsapp/30 transition-all duration-300"
              >
                <BsWhatsapp className="text-base" />
                WhatsApp
              </motion.a>
            ) : null}
            {config.phone ? (
              <motion.a
                href={`tel:${config.phone.replace(/\s/g, "")}`}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 bg-oak text-white px-7 py-3.5 rounded-full font-semibold text-sm shadow-lg shadow-oak/25 hover:bg-accent hover:shadow-accent/30 transition-all duration-300"
              >
                <BsTelephone className="text-base" />
                Hemen Arayın
              </motion.a>
            ) : null}
            <motion.a
              href="#galeri"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 border-2 border-oak text-oak px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-oak hover:text-white transition-all duration-300"
            >
              Çalışmalarımız
              <HiArrowRight className="text-base" />
            </motion.a>
          </motion.div>
        </div>

        {/* Hero visual - animated wood workshop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex justify-center items-center"
        >
          <div className="relative">
            {/* Glow */}
            <div className="absolute -inset-6 bg-accent/10 rounded-3xl blur-3xl animate-pulse-glow" />
            <div className="relative w-[380px] h-[480px] rounded-2xl border-2 border-white/20 bg-white/5 backdrop-blur-sm flex flex-col items-center justify-center gap-6 text-white/50 p-8 overflow-hidden">
              {/* Animated tools */}
              <div className="flex gap-4">
                {["🪚", "🔨", "🪵"].map((emoji, i) => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -8, 0], rotate: [0, i % 2 === 0 ? 5 : -5, 0] }}
                    transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                    className="text-5xl"
                  >
                    {emoji}
                  </motion.div>
                ))}
              </div>
              <div className="text-center">
                <p className="text-white/70 text-lg font-display font-bold mb-2">Ahşap Usta</p>
                <p className="text-white/40 text-sm leading-relaxed">
                  Marangozluk Atölyesi
                </p>
              </div>
              {/* Decorative corner accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-accent/40 rounded-tl-lg" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-accent/40 rounded-tr-lg" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-accent/40 rounded-bl-lg" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-accent/40 rounded-br-lg" />
              {/* Animated line */}
              <motion.div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-oak via-accent to-oak"
                animate={{ width: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted/60 tracking-widest uppercase">Keşfet</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-oak/30 flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-oak/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
