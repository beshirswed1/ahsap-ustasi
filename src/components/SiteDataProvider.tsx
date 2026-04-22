"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type {
  SiteConfig,
  GalleryItem,
  ServiceItem,
  StatItem,
  CategoryItem,
} from "@/lib/types";
import { DEFAULT_SITE_CONFIG } from "@/lib/types";
import {
  onSiteConfigChange,
  onGalleryChange,
  onServicesChange,
  onStatsChange,
  onCategoriesChange,
} from "@/lib/firestore";

interface SiteData {
  config: SiteConfig;
  gallery: GalleryItem[];
  services: ServiceItem[];
  stats: StatItem[];
  categories: CategoryItem[];
  loading: boolean;
}

const SiteDataContext = createContext<SiteData>({
  config: DEFAULT_SITE_CONFIG,
  gallery: [],
  services: [],
  stats: [],
  categories: [],
  loading: true,
});

export function useSiteData() {
  return useContext(SiteDataContext);
}

export default function SiteDataProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [stats, setStats] = useState<StatItem[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let loaded = 0;
    const total = 5;
    const check = () => {
      loaded++;
      if (loaded >= total) setLoading(false);
    };

    const unsub1 = onSiteConfigChange((c) => { setConfig(c); check(); });
    const unsub2 = onGalleryChange((g) => { setGallery(g); check(); });
    const unsub3 = onServicesChange((s) => { setServices(s); check(); });
    const unsub4 = onStatsChange((s) => { setStats(s); check(); });
    const unsub5 = onCategoriesChange((c) => { setCategories(c); check(); });

    return () => {
      unsub1();
      unsub2();
      unsub3();
      unsub4();
      unsub5();
    };
  }, []);

  return (
    <SiteDataContext.Provider value={{ config, gallery, services, stats, categories, loading }}>
      {children}
    </SiteDataContext.Provider>
  );
}
