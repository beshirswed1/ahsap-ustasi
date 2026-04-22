export interface SiteConfig {
  phone: string;
  whatsapp: string;
  address: string;
  workingHours: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  cloudinaryPublicId: string;
  createdAt: number;
  order: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface StatItem {
  id: string;
  num: number;
  suffix: string;
  label: string;
  order: number;
}

export interface CategoryItem {
  id: string;
  label: string;
  value: string;
  order: number;
}

export const ICON_OPTIONS = [
  { value: "kitchen", label: "Mutfak" },
  { value: "door", label: "Kapı" },
  { value: "furniture", label: "Mobilya" },
  { value: "bed", label: "Yatak" },
  { value: "table", label: "Masa" },
  { value: "cabinet", label: "Dolap" },
  { value: "stairs", label: "Merdiven" },
  { value: "window", label: "Pencere" },
];

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  phone: "",
  whatsapp: "",
  address: "",
  workingHours: "",
  heroTitle: "Evinize Özel",
  heroSubtitle: "Ahşap Dokunuş",
  heroDescription: "",
};
