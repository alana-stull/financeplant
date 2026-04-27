"use client";

import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

interface TransparencyOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  explanation: string;
  details: string[];
}

export function TransparencyOverlay({
  isOpen,
  onClose,
  title,
  explanation,
  details,
}: TransparencyOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop - absolute within phone frame */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/30 z-40"
          />

          {/* Bottom sheet - absolute within phone frame */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 max-h-[70vh] overflow-auto"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 pb-4">
              <h3 className="text-lg font-medium text-slate-900">{title}</h3>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 pb-8 space-y-4">
              <div className="bg-slate-50 rounded-xl p-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {explanation}
                </p>
              </div>

              <div className="space-y-3">
                {details.map((detail, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0" />
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-slate-400 pt-2">
                You're always in control. Adjust settings anytime.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
