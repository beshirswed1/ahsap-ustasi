"use client";

import { useState, useRef, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { HiOutlineSearch, HiX, HiChevronLeft, HiChevronRight } from "react-icons/hi";
import { CldImage } from "next-cloudinary";
import { useSiteData } from "./SiteDataProvider";
import type { GalleryItem } from "@/lib/types";

/* ── Lightbox Modal ── */
function Lightbox({
  item,
  items,
  onClose,
  onNavigate,
}: {
  item: GalleryItem;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (id: string) => void;
}) {
  const currentIndex = items.findIndex((i) => i.id === item.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < items.length - 1;

  const goPrev = () => hasPrev && onNavigate(items[currentIndex - 1].id);
  const goNext = () => hasNext && onNavigate(items[currentIndex + 1].id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Close button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        onClick={onClose}
        className="absolute top-4 right-4 md:top-6 md:right-6 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
      >
        <HiX className="text-xl" />
      </motion.button>

      {/* Navigation arrows */}
      {hasPrev && (
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={(e) => { e.stopPropagation(); goPrev(); }}
          className="absolute left-2 md:left-6 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <HiChevronLeft className="text-2xl" />
        </motion.button>
      )}
      {hasNext && (
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={(e) => { e.stopPropagation(); goNext(); }}
          className="absolute right-2 md:right-6 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          <HiChevronRight className="text-2xl" />
        </motion.button>
      )}

      {/* Content */}
      <motion.div
        key={item.id}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full bg-dark/80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
      >
        <div className="grid md:grid-cols-[1fr_320px]">
          {/* Image */}
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[500px] bg-black/40">
            {item.cloudinaryPublicId ? (
              <CldImage
                src={item.cloudinaryPublicId}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            ) : item.imageUrl ? (
              <img src={item.imageUrl} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-100 to-orange-50">
                <span className="text-6xl">📷</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="p-6 md:p-8 flex flex-col justify-between">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block bg-accent/20 text-accent px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
              >
                {item.category}
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="font-display text-2xl md:text-3xl text-white font-bold mb-4"
              >
                {item.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-white/50 text-sm leading-relaxed"
              >
                {item.description || "Bu proje hakkında detaylı bilgi için bizimle iletişime geçin."}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 pt-4 border-t border-white/10"
            >
              <div className="flex items-center justify-between text-white/30 text-xs">
                <span>{currentIndex + 1} / {items.length}</span>
                <span>
                  {item.createdAt
                    ? new Date(item.createdAt).toLocaleDateString("tr-TR", { year: "numeric", month: "long" })
                    : ""}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const { gallery, categories } = useSiteData();
  const [active, setActive] = useState("all");
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const allFilters = [{ label: "Tümü", value: "all" }, ...categories];

  const filtered =
    active === "all"
      ? gallery
      : gallery.filter((item) => item.category === active);

  const lightboxItem = lightboxId ? gallery.find((i) => i.id === lightboxId) : null;

  const handleNavigate = useCallback((id: string) => setLightboxId(id), []);

  if (gallery.length === 0) return null;

  return (
    <>
      <section id="galeri" className="py-24 md:py-32 bg-light relative overflow-hidden">
        <div ref={ref} className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <div className="text-xs tracking-[4px] uppercase text-accent font-semibold mb-3">
                Çalışmalarımız
              </div>
              <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] text-dark font-bold leading-tight">
                Projelerimiz
              </h2>
            </motion.div>

            {/* Filter Tabs */}
            {categories.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="flex gap-2 flex-wrap"
              >
                {allFilters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setActive(f.value)}
                    className={`relative px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border cursor-pointer ${
                      active === f.value
                        ? "bg-oak text-white border-oak shadow-lg shadow-oak/20"
                        : "bg-white text-text border-sand hover:border-oak/30 hover:text-oak"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setLightboxId(item.id)}
                  className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[4/3]"
                  whileHover={{ y: -4 }}
                >
                  {/* Image or Placeholder */}
                  {item.cloudinaryPublicId ? (
                    <CldImage
                      src={item.cloudinaryPublicId}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, 33vw"
                    />
                  ) : item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-orange-50 flex items-center justify-center">
                      <span className="text-4xl text-oak/30">📷</span>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/60 transition-all duration-500 flex flex-col items-center justify-center">
                    <motion.div
                      initial={false}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center gap-3 translate-y-4 group-hover:translate-y-0"
                    >
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <HiOutlineSearch className="text-white text-xl" />
                      </div>
                      <span className="text-white font-semibold text-sm text-center px-2">
                        {item.title}
                      </span>
                      {item.category && (
                        <span className="text-white/60 text-xs bg-white/10 px-3 py-0.5 rounded-full">
                          {item.category}
                        </span>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <Lightbox
            item={lightboxItem}
            items={filtered}
            onClose={() => setLightboxId(null)}
            onNavigate={handleNavigate}
          />
        )}
      </AnimatePresence>
    </>
  );
}
