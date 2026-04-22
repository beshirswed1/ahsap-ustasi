"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiX, HiOutlineSave, HiOutlineCheck } from "react-icons/hi";
import { useSiteData } from "@/components/SiteDataProvider";
import { addCategory, updateCategory, deleteCategory } from "@/lib/firestore";
import type { CategoryItem } from "@/lib/types";
import InfoTooltip from "@/components/InfoTooltip";

interface FormState {
  label: string;
  value: string;
}

const emptyForm: FormState = { label: "", value: "" };

export default function AdminCategories() {
  const { categories } = useSiteData();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };

  const openEdit = (item: CategoryItem) => {
    setEditing(item.id);
    setForm({ label: item.label, value: item.value });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.label) return;
    setSaving(true);
    const slug = form.value || form.label.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-ğüşöçıİĞÜŞÖÇ]/gi, "");
    if (editing) {
      await updateCategory(editing, { label: form.label, value: slug });
    } else {
      await addCategory({ label: form.label, value: slug, order: categories.length });
    }
    setSaving(false);
    setShowForm(false);
    setEditing(null);
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    await deleteCategory(id);
    setDeleting(null);
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h2 className="text-2xl font-display font-bold text-white mb-1 flex items-center gap-2">
            Kategori Yönetimi
            <InfoTooltip text="Galerideki projeleri filtrelemek için kullanılacak kategorileri (Örn: Mutfak, Banyo, Kapı) buradan ekleyip silebilirsiniz." />
          </h2>
          <p className="text-white/40 text-sm">{categories.length} kategori</p>
        </div>
        <motion.button
          onClick={openAdd}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-accent text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 cursor-pointer"
        >
          <HiOutlinePlus className="text-lg" />
          Ekle
        </motion.button>
      </motion.div>

      {/* Categories List */}
      <div className="space-y-3">
        {categories.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-4 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-oak/20 flex items-center justify-center text-oak text-lg font-display font-bold flex-shrink-0">
              {item.label.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-semibold text-sm">{item.label}</h4>
              <p className="text-white/20 text-xs font-mono">{item.value}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => openEdit(item)}
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-accent hover:bg-accent/10 transition-colors cursor-pointer"
              >
                <HiOutlinePencil className="text-sm" />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                disabled={deleting === item.id}
                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
              >
                {deleting === item.id ? (
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <HiOutlineTrash className="text-sm" />
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {categories.length === 0 && (
        <div className="text-center py-20">
          <p className="text-white/20 text-lg mb-2">Henüz kategori yok</p>
          <p className="text-white/10 text-sm">Galeri fotoğraflarını kategorilere ayırmak için kategori ekleyin</p>
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-end md:items-center justify-center p-0 md:p-4"
            onClick={() => setShowForm(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1a1a1a] w-full md:max-w-lg md:rounded-2xl rounded-t-2xl border border-white/[0.06] overflow-hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
                <h3 className="text-lg font-display font-bold text-white">
                  {editing ? "Kategoriyi Düzenle" : "Yeni Kategori Ekle"}
                </h3>
                <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 cursor-pointer">
                  <HiX />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                    Kategori Adı
                    <InfoTooltip text="Sitede galeri sekmesinde ziyaretçilerin göreceği kategori ismi." />
                  </label>
                  <input
                    type="text"
                    value={form.label}
                    onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
                    placeholder="Örn: Mutfak"
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/40 text-sm"
                  />
                </div>

                <div>
                  <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                    Slug (opsiyonel)
                    <InfoTooltip text="İnternet adresi bağlantısı için kısa URL adı (boş bırakırsanız kategori adından otomatik üretilir)." />
                  </label>
                  <input
                    type="text"
                    value={form.value}
                    onChange={(e) => setForm((p) => ({ ...p, value: e.target.value }))}
                    placeholder="Otomatik oluşturulur"
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/40 text-sm"
                  />
                </div>

                <motion.button
                  onClick={handleSave}
                  disabled={saving || !form.label}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-accent text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer mt-2"
                >
                  {saving ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      {editing ? <HiOutlineCheck className="text-lg" /> : <HiOutlineSave className="text-lg" />}
                      {editing ? "Güncelle" : "Kaydet"}
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
