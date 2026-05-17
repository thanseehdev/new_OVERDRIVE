import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function WhatsAppChat() {
  return (
    <motion.a
      href="https://wa.me/919745507607"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-8 right-6 md:right-12 z-50 w-14 h-14 bg-background border border-white/10 text-white rounded-full flex items-center justify-center shadow-2xl hover:border-accent-500 hover:text-accent-500 transition-all duration-300 group overflow-hidden"
    >
      <div className="absolute inset-0 bg-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <MessageCircle size={24} className="relative z-10 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
      
      <div className="absolute right-full mr-4 bg-surface border border-white/10 text-white px-4 py-2 text-[10px] uppercase tracking-widest font-medium shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none transform translate-x-2 group-hover:translate-x-0">
        Chat with us
      </div>
    </motion.a>
  );
}
