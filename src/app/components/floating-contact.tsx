import { motion } from "motion/react";
import { Mail, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/app/components/ui/button";

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  const contactOptions = [
    {
      icon: Mail,
      label: "Email",
      action: () => window.location.href = 'mailto:contact@usamarasheed.com',
      color: "from-[#00d4ff] to-[#00d4ff]/70"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      action: () => window.open('https://wa.me/1234567890', '_blank'),
      color: "from-[#25d366] to-[#25d366]/70"
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Contact Options */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="mb-4 space-y-3"
        >
          {contactOptions.map((option, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={option.action}
              className="flex items-center gap-3 backdrop-blur-xl bg-[#0f172a]/90 border border-white/20 rounded-full px-4 py-3 hover:scale-105 transition-transform group"
            >
              <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${option.color} flex items-center justify-center`}>
                <option.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-medium pr-2">{option.label}</span>
            </motion.button>
          ))}
        </motion.div>
      )}

      {/* Main Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#a855f7] flex items-center justify-center shadow-lg hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Mail className="w-6 h-6 text-white" />
        )}
      </motion.button>

      {/* Pulse Animation */}
      {!isOpen && (
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00d4ff] to-[#a855f7]"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  );
}
