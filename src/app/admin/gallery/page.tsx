"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlinePlus, HiOutlinePencil, HiOutlineTrash, HiX, HiOutlineSave, HiOutlineCheck } from "react-icons/hi";
import { CldUploadWidget, CldImage } from "next-cloudinary";
import { useSiteData } from "@/components/SiteDataProvider";
import { addGalleryItem, updateGalleryItem, deleteGalleryItem } from "@/lib/firestore";
import type { GalleryItem } from "@/lib/types";
import InfoTooltip from "@/components/InfoTooltip";

interface FormState {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  cloudinaryPublicId: string;
}

const emptyForm: FormState = {
  title: "",
  description: "",
  category: "",
  imageUrl: "",
  cloudinaryPublicId: "",
};

export default function AdminGallery() {
  const { gallery, categories } = useSiteData();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEdit = (item: GalleryItem) => {
    setEditing(item.id);
    setForm({
      title: item.title,
      description: item.description,
      category: item.category,
      imageUrl: item.imageUrl,
      cloudinaryPublicId: item.cloudinaryPublicId,
    });
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.title) return;
    setSaving(true);
    if (editing) {
      await updateGalleryItem(editing, form);
    } else {
      await addGalleryItem({
        ...form,
        createdAt: Date.now(),
        order: gallery.length,
      });
    }
    setSaving(false);
    setShowForm(false);
    setForm(emptyForm);
    setEditing(null);
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    await deleteGalleryItem(id);
    setDeleting(null);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleUpload = (result: any) => {
    if (result?.info?.public_id) {
      setForm((p) => ({
        ...p,
        cloudinaryPublicId: result.info.public_id,
        imageUrl: result.info.secure_url,
      }));
    }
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
            Galeri Yönetimi
            <InfoTooltip text="Bu sayfadan sitenizin galeri bölümüne projelerinizi ekleyebilir, mevcut projeleri düzenleyebilir veya silebilirsiniz." />
          </h2>
          <p className="text-white/40 text-sm">{gallery.length} fotoğraf</p>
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

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {gallery.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group relative bg-white/[0.03] border border-white/[0.06] rounded-xl overflow-hidden aspect-[4/3]"
          >
            {item.cloudinaryPublicId ? (
              <CldImage
                src={item.cloudinaryPublicId}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            ) : item.imageUrl ? (
              <img src={item.imageUrl} alt={item.title} className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-white/[0.03]">
                <span className="text-3xl">📷</span>
              </div>
            )}

            {/* Hover Actions */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
              <button
                onClick={() => openEdit(item)}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent/60 transition-colors cursor-pointer"
              >
                <HiOutlinePencil />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                disabled={deleting === item.id}
                className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-500/60 transition-colors cursor-pointer"
              >
                {deleting === item.id ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <HiOutlineTrash />
                )}
              </button>
            </div>

            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
              <p className="text-white text-xs font-medium truncate">{item.title}</p>
              {item.category && (
                <p className="text-white/50 text-[10px]">{item.category}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {gallery.length === 0 && (
        <div className="text-center py-20">
          <p className="text-white/20 text-lg mb-2">Henüz fotoğraf yok</p>
          <p className="text-white/10 text-sm">Yeni fotoğraf eklemek için &quot;Ekle&quot; butonuna tıklayın</p>
        </div>
      )}

      {/* Add/Edit Modal */}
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
              className="bg-[#1a1a1a] w-full md:max-w-lg md:rounded-2xl rounded-t-2xl border border-white/[0.06] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
                <h3 className="text-lg font-display font-bold text-white">
                  {editing ? "Fotoğrafı Düzenle" : "Yeni Fotoğraf Ekle"}
                </h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white cursor-pointer"
                >
                  <HiX />
                </button>
              </div>

              <div className="p-5 space-y-4">
                {/* Image Upload */}
                <div>
                  <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                    Fotoğraf
                    <InfoTooltip text="Eklemek istediğiniz projenin görseli. Yüksek çözünürlüklü ve yatay fotoğraflar tercih ediniz." />
                  </label>
                  {form.cloudinaryPublicId ? (
                    <div className="relative aspect-video rounded-xl overflow-hidden bg-white/[0.03] mb-2">
                      <CldImage
                        src={form.cloudinaryPublicId}
                        alt="Uploaded"
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={() => setForm((p) => ({ ...p, cloudinaryPublicId: "", imageUrl: "" }))}
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white cursor-pointer"
                      >
                        <HiX className="text-sm" />
                      </button>
                    </div>
                  ) : (
                    <CldUploadWidget
                      uploadPreset="ahsap_unsigned"
                      onSuccess={handleUpload}
                      options={{
                        maxFiles: 1,
                        resourceType: "image",
                        folder: "ahsap-usta",
                      }}
                    >
                      {({ open }) => (
                        <button
                          onClick={() => open()}
                          className="w-full aspect-video rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-2 text-white/30 hover:border-accent/30 hover:text-accent/50 transition-colors cursor-pointer"
                        >
                          <HiOutlinePlus className="text-3xl" />
                          <span className="text-sm">Fotoğraf Yükle</span>
                        </button>
                      )}
                    </CldUploadWidget>
                  )}
                </div>

                {/* Title */}
                <div>
                  <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                    Başlık
                    <InfoTooltip text="Projenin veya fotoğrafın adı (Örn: Modern Mutfak Dolabı)." />
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Proje adı"
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/40 text-sm"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                    Açıklama
                    <InfoTooltip text="Proje hakkında detaylı bilgi, kullanılan malzemeler veya süreç hakkında kısa not." />
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Proje hakkında kısa açıklama..."
                    rows={3}
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/40 text-sm resize-none"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
                    Kategori
                    <InfoTooltip text="Fotoğrafın ait olduğu kategori. Galeride filtreleme yapmak için kullanılır. Eksikse 'Kategori Yönetimi'nden ekleyebilirsiniz." />
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent/40 text-sm appearance-none"
                  >
                    <option value="" className="bg-[#1a1a1a]">Kategori seçin</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.value} className="bg-[#1a1a1a]">
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Save */}
                <motion.button
                  onClick={handleSave}
                  disabled={saving || !form.title}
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
