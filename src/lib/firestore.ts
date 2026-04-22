import { db } from "./firebase";
import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  onSnapshot,
  type Unsubscribe,
} from "firebase/firestore";
import type {
  SiteConfig,
  GalleryItem,
  ServiceItem,
  StatItem,
  CategoryItem,
} from "./types";
import { DEFAULT_SITE_CONFIG } from "./types";

// ─── Site Config ───────────────────────────────────────────
const SITE_CONFIG_DOC = "main";

export async function getSiteConfig(): Promise<SiteConfig> {
  const snap = await getDoc(doc(db, "siteConfig", SITE_CONFIG_DOC));
  if (snap.exists()) return snap.data() as SiteConfig;
  return DEFAULT_SITE_CONFIG;
}

export async function updateSiteConfig(data: Partial<SiteConfig>): Promise<void> {
  await setDoc(doc(db, "siteConfig", SITE_CONFIG_DOC), data, { merge: true });
}

export function onSiteConfigChange(cb: (config: SiteConfig) => void): Unsubscribe {
  return onSnapshot(doc(db, "siteConfig", SITE_CONFIG_DOC), (snap) => {
    cb(snap.exists() ? (snap.data() as SiteConfig) : DEFAULT_SITE_CONFIG);
  });
}

// ─── Gallery ───────────────────────────────────────────────
export async function getGalleryItems(): Promise<GalleryItem[]> {
  const q = query(collection(db, "gallery"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as GalleryItem));
}

export async function addGalleryItem(
  item: Omit<GalleryItem, "id">
): Promise<string> {
  const ref = await addDoc(collection(db, "gallery"), item);
  return ref.id;
}

export async function updateGalleryItem(
  id: string,
  data: Partial<GalleryItem>
): Promise<void> {
  await updateDoc(doc(db, "gallery", id), data);
}

export async function deleteGalleryItem(id: string): Promise<void> {
  await deleteDoc(doc(db, "gallery", id));
}

export function onGalleryChange(cb: (items: GalleryItem[]) => void): Unsubscribe {
  const q = query(collection(db, "gallery"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() } as GalleryItem)));
  });
}

// ─── Services ──────────────────────────────────────────────
export async function getServices(): Promise<ServiceItem[]> {
  const q = query(collection(db, "services"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as ServiceItem));
}

export async function addService(item: Omit<ServiceItem, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "services"), item);
  return ref.id;
}

export async function updateService(
  id: string,
  data: Partial<ServiceItem>
): Promise<void> {
  await updateDoc(doc(db, "services", id), data);
}

export async function deleteService(id: string): Promise<void> {
  await deleteDoc(doc(db, "services", id));
}

export function onServicesChange(cb: (items: ServiceItem[]) => void): Unsubscribe {
  const q = query(collection(db, "services"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() } as ServiceItem)));
  });
}

// ─── Stats ─────────────────────────────────────────────────
export async function getStats(): Promise<StatItem[]> {
  const q = query(collection(db, "stats"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as StatItem));
}

export async function addStat(item: Omit<StatItem, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "stats"), item);
  return ref.id;
}

export async function updateStat(
  id: string,
  data: Partial<StatItem>
): Promise<void> {
  await updateDoc(doc(db, "stats", id), data);
}

export async function deleteStat(id: string): Promise<void> {
  await deleteDoc(doc(db, "stats", id));
}

export function onStatsChange(cb: (items: StatItem[]) => void): Unsubscribe {
  const q = query(collection(db, "stats"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() } as StatItem)));
  });
}

// ─── Categories ────────────────────────────────────────────
export async function getCategories(): Promise<CategoryItem[]> {
  const q = query(collection(db, "categories"), orderBy("order", "asc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as CategoryItem));
}

export async function addCategory(item: Omit<CategoryItem, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "categories"), item);
  return ref.id;
}

export async function updateCategory(
  id: string,
  data: Partial<CategoryItem>
): Promise<void> {
  await updateDoc(doc(db, "categories", id), data);
}

export async function deleteCategory(id: string): Promise<void> {
  await deleteDoc(doc(db, "categories", id));
}

export function onCategoriesChange(
  cb: (items: CategoryItem[]) => void
): Unsubscribe {
  const q = query(collection(db, "categories"), orderBy("order", "asc"));
  return onSnapshot(q, (snap) => {
    cb(snap.docs.map((d) => ({ id: d.id, ...d.data() } as CategoryItem)));
  });
}
