"use client";
import { useState, useRef, useEffect } from "react";
import { HiOutlineInformationCircle } from "react-icons/hi";
import { AnimatePresence, motion } from "framer-motion";

export default function InfoTooltip({ text }: { text: string }) {
  const [show, setShow] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShow(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative inline-flex items-center ml-2"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setShow(!show);
      }}
    >
      <HiOutlineInformationCircle className="text-white/50 hover:text-accent transition-colors cursor-pointer text-[1.1em]" />
      
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 max-w-[80vw] p-3 bg-[#2a2a2a] border border-white/10 rounded-xl shadow-2xl z-[100] text-xs text-white/90 text-center leading-relaxed font-normal normal-case tracking-normal cursor-default"
            onClick={(e) => e.stopPropagation()}
            style={{ 
              position: "absolute",
              /* Using fixed or absolute might cause clipping if within hidden overflow, but this is standard. */
            }}
          >
            {/* Top pointing arrow */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-[1px] border-4 border-transparent border-b-[#2a2a2a]" />
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
