"use client";

import { motion, AnimatePresence } from "motion/react";
import { usePlant } from "./PlantContext";

export function PlantFeedbackToast() {
  const { feedbackMessage } = usePlant();

  return (
    <AnimatePresence>
      {feedbackMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2.5 rounded-full shadow-lg">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
            >
              🌱
            </motion.span>
            <span className="text-sm font-medium">{feedbackMessage}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
