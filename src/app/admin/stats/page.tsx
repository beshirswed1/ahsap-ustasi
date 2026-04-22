"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiX, HiOutlineSave, HiOutlineCheck } from "react-icons/hi";
import { useSiteData } from "@/components/SiteDataProvider";
import { addStat, updateStat, deleteStat } from "@/lib/firestore";
import type { StatItem } from "@/lib/types";
import InfoTooltip from "@/components/InfoTooltip";

interface FormState {
  num: number;
  suffix: string;
  label: string;
}

const emptyForm: FormState = { num: 0, suffix: "+", label: "" };

export default function AdminStats() {
  const { stats } = useSiteData();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const openAdd = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };

  const openEdit = (item: StatItem) => {
    setEditing(item.id);
    setForm({ num: item.num, suffix: item.suffix, label: item.label });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.label) return;
    setSaving(true);
    if (editing) {
      await updateStat(editing, form);
    } else {
      await addStat({ ...form, order: stats.length });
    }
    setSaving(false);
    setShowForm(false);
    setEditing(null);
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    await deleteStat(id);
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
            İstatistik Yönetimi
            <InfoTooltip text="Ziyaretçilere güven vermek için ana sayfada gösterilen istatistiksel verileri (Örn: Tamamlanan Proje 500+) buradan düzenleyebilirsiniz." />
          </h2>
          <p className="text-white/40 text-sm">{stats.length} istatistik</p>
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

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-5 text-center relative group"
          >
            <div className="font-display text-3xl font-black text-accent mb-1">
              {item.suffix === "%" ? "%" : ""}{item.num}{item.suffix !== "%" ? item.suffix : ""}
            </div>
            <div className="text-white/30 text-xs uppercase tracking-widest">{item.label}</div>
            {/* Actions */}
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => openEdit(item)}
                className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-accent cursor-pointer"
              >
                <HiOutlinePencil className="text-xs" />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                disabled={deleting === item.id}
                className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-white/40 hover:text-red-400 cursor-pointer"
              >
                {deleting === item.id ? (
                  <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <HiOutlineTrash className="text-xs" />
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {stats.length === 0 && (
        <div className="text-center py-20">
          <p className="text-white/20 text-lg mb-2">Henüz istatistik yok</p>
          <p className="text-white/10 text-sm">&quot;Ekle&quot; butonuna tıklayın</p>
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
                  {editing ? "İstatistiği Düzenle" : "Yeni İstatistik Ekle"}
                </h3>
                <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 cursor-pointer">
                  <HiX />
                </button>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                      Sayı
                      <InfoTooltip text="Gösterilecek sayısal değer (sadece rakam)." />
                    </label>
                    <input
                      type="number"
                      value={form.num}
                      onChange={(e) => setForm((p) => ({ ...p, num: Number(e.target.value) }))}
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/40 text-sm"
                    />
                  </div>
                  <div>
                    <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                      Son Ek
                      <InfoTooltip text="Sayının sonuna veya başına gelecek sembol ya da harf (Örn: +, % veya K)." />
                    </label>
                    <select
                      value={form.suffix}
                      onChange={(e) => setForm((p) => ({ ...p, suffix: e.target.value }))}
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/40 text-sm appearance-none"
                    >
                      <option value="+" className="bg-[#1a1a1a]">+</option>
                      <option value="%" className="bg-[#1a1a1a]">%</option>
                      <option value="" className="bg-[#1a1a1a]">Yok</option>
                      <option value="K" className="bg-[#1a1a1a]">K</option>
                      <option value="M" className="bg-[#1a1a1a]">M</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                    Etiket
                    <InfoTooltip text="Sayının ne anlama geldiğini belirten açıklayıcı metin (Örn: Mutlu Müşteri, Yıllık Deneyim)." />
                  </label>
                  <input
                    type="text"
                    value={form.label}
                    onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
                    placeholder="Örn: Tamamlanan Proje"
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
