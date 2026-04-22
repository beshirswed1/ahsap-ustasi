"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineClock } from "react-icons/hi";
import { BsWhatsapp } from "react-icons/bs";
import { useSiteData } from "./SiteDataProvider";

export default function Contact() {
  const { config } = useSiteData();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const hasContact = config.phone || config.whatsapp || config.address;
  if (!hasContact) return null;

  const contactInfo = [
    config.address ? {
      icon: <HiOutlineLocationMarker className="text-2xl text-oak" />,
      label: "Adres",
      value: config.address,
      href: undefined,
    } : null,
    config.phone ? {
      icon: <HiOutlinePhone className="text-2xl text-oak" />,
      label: "Telefon",
      value: config.phone,
      href: `tel:${config.phone.replace(/\s/g, "")}`,
    } : null,
    config.workingHours ? {
      icon: <HiOutlineClock className="text-2xl text-oak" />,
      label: "Çalışma Saatleri",
      value: config.workingHours,
      href: undefined,
    } : null,
  ].filter(Boolean) as { icon: React.ReactElement; label: string; value: string; href?: string }[];

  return (
    <section id="iletisim" className="py-24 md:py-32 bg-cream relative overflow-hidden">
      {/* Decorative blur */}
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-xs tracking-[4px] uppercase text-accent font-semibold mb-3">
            Bize Ulaşın
          </div>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,3rem)] text-dark font-bold leading-tight mb-3">
            İletişim
          </h2>
          <p className="text-muted text-base leading-relaxed max-w-lg mb-12">
            Fiyat almak, ölçü vermek veya bilgi için bizi arayın ya da mesaj atın.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Contact Info Cards */}
          <div className="flex flex-col gap-4">
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.12, duration: 0.6, ease: "easeOut" }}
                className="flex items-start gap-4 bg-white p-5 rounded-xl border border-oak/8 hover:shadow-lg hover:shadow-oak/5 transition-all duration-300 group"
              >
                <div className="flex-shrink-0 bg-cream p-3 rounded-xl group-hover:bg-accent/10 transition-colors duration-300">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-accent font-semibold mb-1">
                    {item.label}
                  </h4>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-dark font-semibold hover:text-accent transition-colors text-sm"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-dark font-medium whitespace-pre-line text-sm">
                      {item.value}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="bg-white rounded-2xl p-8 md:p-10 border border-oak/8 text-center shadow-xl shadow-oak/5"
          >
            <h3 className="font-display text-2xl md:text-3xl text-dark font-bold mb-4">
              Fiyat Almak İster Misiniz?
            </h3>
            <p className="text-muted leading-relaxed mb-8 max-w-sm mx-auto text-sm">
              Projenizi anlatın, size en kısa sürede geri dönelim. Ücretsiz keşif ve fiyat teklifi veriyoruz.
            </p>

            {config.whatsapp && (
              <motion.a
                href={`https://wa.me/${config.whatsapp.replace(/\D/g, "")}?text=Merhaba,%20fiyat%20almak%20istiyorum.`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 bg-whatsapp text-white px-8 py-4 rounded-full font-bold text-base shadow-lg shadow-whatsapp/30 hover:shadow-xl hover:shadow-whatsapp/40 transition-all duration-300"
              >
                <BsWhatsapp className="text-xl" />
                WhatsApp&#39;tan Mesaj At
              </motion.a>
            )}

            {config.phone && config.whatsapp && (
              <div className="text-muted/50 text-sm my-5">veya</div>
            )}

            {config.phone && (
              <motion.a
                href={`tel:${config.phone.replace(/\s/g, "")}`}
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 text-oak font-bold text-xl hover:text-accent transition-colors"
              >
                📞 {config.phone}
              </motion.a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
