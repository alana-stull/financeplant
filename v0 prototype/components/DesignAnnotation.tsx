"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Info, X } from "lucide-react";

interface DesignAnnotationProps {
  label: string;
  notes: string[];
  position?: "top" | "bottom";
}

export function DesignAnnotation({
  label,
  notes,
  position = "top",
}: DesignAnnotationProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
      >
        <Info className="w-3 h-3" />
        {label}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: position === "top" ? -10 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: position === "top" ? -10 : 10 }}
            className={`absolute ${
              position === "top" ? "bottom-full mb-2" : "top-full mt-2"
            } right-0 w-64 bg-slate-900 text-white rounded-xl p-4 shadow-xl z-30`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-blue-300">{label}</span>
              <button
                onClick={() => setIsOpen(false)}
                className="w-5 h-5 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
            <ul className="space-y-2">
              {notes.map((note, index) => (
                <li
                  key={index}
                  className="text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                >
                  <span className="text-blue-400 mt-0.5">•</span>
                  {note}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
