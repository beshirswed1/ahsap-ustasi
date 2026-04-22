"use client";

import { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { auth } from "@/lib/firebase";
import { HiOutlineCog, HiOutlinePhotograph, HiOutlineBriefcase, HiOutlineChartBar, HiOutlineTag, HiOutlineArrowLeft } from "react-icons/hi";
import AdminGuard from "@/components/AdminGuard";

const navItems = [
  { label: "Ayarlar", href: "/admin", icon: <HiOutlineCog /> },
  { label: "Galeri", href: "/admin/gallery", icon: <HiOutlinePhotograph /> },
  { label: "Hizmetler", href: "/admin/services", icon: <HiOutlineBriefcase /> },
  { label: "İstatistik", href: "/admin/stats", icon: <HiOutlineChartBar /> },
  { label: "Kategoriler", href: "/admin/categories", icon: <HiOutlineTag /> },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <AdminGuard>
      <div className="min-h-screen bg-[#0f0f0f] text-white flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#0f0f0f]/95 backdrop-blur-xl border-b border-white/5 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/")}
              className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            >
              <HiOutlineArrowLeft className="text-lg text-white/60" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-white">
                Ahşap<span className="text-accent">Usta</span>
              </h1>
              <p className="text-white/30 text-[10px] tracking-widest uppercase">Yönetim Paneli</p>
            </div>
          </div>
          <button
            onClick={() => auth.signOut()}
            title="Çıkış Yap"
            className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-sm font-bold hover:bg-accent/30 transition-colors cursor-pointer"
          >
            A
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 pb-24 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-4 py-6">
          {children}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#1a1a1a]/95 backdrop-blur-xl border-t border-white/5 px-2 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-lg mx-auto flex items-center justify-around py-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                className="relative flex flex-col items-center gap-0.5 py-2 px-3 min-w-[60px] cursor-pointer"
              >
                {isActive && (
                  <motion.div
                    layoutId="adminTab"
                    className="absolute -top-px left-1/2 -translate-x-1/2 w-8 h-0.5 bg-accent rounded-full"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`text-xl transition-colors ${isActive ? "text-accent" : "text-white/30"}`}>
                  {item.icon}
                </span>
                <span className={`text-[10px] transition-colors ${isActive ? "text-accent font-semibold" : "text-white/30"}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
    </AdminGuard>
  );
}
