"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();

  return (
    <footer className="bg-dark py-8 relative overflow-hidden">
      {/* Subtle top border glow */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <motion.a
          href="#"
          className="font-display text-xl font-black text-oak select-none"
          whileHover={{ scale: 1.05 }}
        >
          Ahşap<span className="text-accent">Usta</span>
        </motion.a>

        <p className="text-white/30 text-sm text-center">
          © {new Date().getFullYear()} AhşapUsta Marangozluk — Tüm hakları saklıdır.
        </p>

        <div className="flex items-center gap-4">
          <a
            href="#hizmetler"
            className="text-white/30 text-sm hover:text-accent transition-colors duration-300"
          >
            Hizmetler
          </a>
          <a
            href="#galeri"
            className="text-white/30 text-sm hover:text-accent transition-colors duration-300"
          >
            Galeri
          </a>
          <a
            href="#iletisim"
            className="text-white/30 text-sm hover:text-accent transition-colors duration-300"
          >
            İletişim
          </a>
          {/* Hidden admin button - tiny dot that nobody notices */}
          <button
            onDoubleClick={() => router.push("/admin")}
            className="w-2 h-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors cursor-default ml-2"
            aria-label="Admin"
            title=""
          />
        </div>
      </div>
    </footer>
  );
}
