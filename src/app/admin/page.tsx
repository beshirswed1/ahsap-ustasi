"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { HiOutlineSave, HiOutlineCheck } from "react-icons/hi";
import { useSiteData } from "@/components/SiteDataProvider";
import { updateSiteConfig } from "@/lib/firestore";
import type { SiteConfig } from "@/lib/types";
import InfoTooltip from "@/components/InfoTooltip";

export default function AdminSettings() {
  const { config } = useSiteData();
  const [form, setForm] = useState<SiteConfig>(config);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(config);
  }, [config]);

  const handleChange = (key: keyof SiteConfig, value: string) => {
    setForm((p) => ({ ...p, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    await updateSiteConfig(form);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const fields: { key: keyof SiteConfig; label: string; placeholder: string; multiline?: boolean; info: string }[] = [
    { key: "phone", label: "Telefon Numarası", placeholder: "+90 500 123 45 67", info: "Sitede gösterilecek olan birincil iletişim ve arama numarasıdır." },
    { key: "whatsapp", label: "WhatsApp Numarası", placeholder: "+905001234567", info: "Sitedeki WhatsApp butonuna tıklandığında mesaj gönderilecek numara (Lütfen boşluk bırakmadan yazın)." },
    { key: "address", label: "Adres", placeholder: "Mahalle, Sokak No:1, Şehir", multiline: true, info: "Sitenin alt bilgi kısmında (footer) ziyaretçilere gösterilecek adres metni." },
    { key: "workingHours", label: "Çalışma Saatleri", placeholder: "Pazartesi – Cumartesi\n08:00 – 18:00", multiline: true, info: "İşletmenizin müşterilere hizmet verdiği gün ve saat aralığı." },
    { key: "heroTitle", label: "Ana Sayfa Başlık", placeholder: "Evinize Özel", info: "Ana sayfaya girildiğinde ekranda ilk görünen ana tanıtım başlığı." },
    { key: "heroSubtitle", label: "Ana Sayfa Alt Başlık", placeholder: "Ahşap Dokunuş", info: "Ana başlığın hemen altında vurgulanarak gösterilen alt metin." },
    { key: "heroDescription", label: "Ana Sayfa Açıklama", placeholder: "İşletmenizin kısa açıklaması...", multiline: true, info: "Ana sayfada karşılama bölümünde (Hero) yer alan marka veya işletme hikayesi/açıklaması." },
  ];

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-2xl font-display font-bold text-white mb-1 flex items-center gap-2">
          Site Ayarları
          <InfoTooltip text="Bu sayfadan sitenizin iletişim bilgilerini (telefon, WhatsApp, adres) ve ana sayfada görünen karşılama yazılarını hızlıca güncelleyebilirsiniz." />
        </h2>
        <p className="text-white/40 text-sm">İletişim bilgileri ve ana sayfa içeriğini düzenleyin.</p>
      </motion.div>

      <div className="space-y-5">
        {fields.map((field, i) => (
          <motion.div
            key={field.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5"
          >
            <label className="flex items-center text-xs uppercase tracking-widest text-accent/70 font-semibold mb-2">
              {field.label}
              <InfoTooltip text={field.info} />
            </label>
            {field.multiline ? (
              <textarea
                value={form[field.key]}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                rows={3}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/40 transition-colors text-sm resize-none"
              />
            ) : (
              <input
                type="text"
                value={form[field.key]}
                onChange={(e) => handleChange(field.key, e.target.value)}
                placeholder={field.placeholder}
                className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent/40 transition-colors text-sm"
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Save Button */}
      <motion.button
        onClick={handleSave}
        disabled={saving}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="mt-8 w-full bg-accent text-white py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 hover:bg-accent-light transition-colors disabled:opacity-50 cursor-pointer"
      >
        {saved ? (
          <>
            <HiOutlineCheck className="text-xl" />
            Kaydedildi!
          </>
        ) : saving ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <HiOutlineSave className="text-xl" />
            Kaydet
          </>
        )}
      </motion.button>
    </div>
  );
}
