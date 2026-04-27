"use client";

import { motion } from "motion/react";
import { PlantCompanion } from "./PlantCompanion";
import { usePlant } from "./PlantContext";
import { X, Check } from "lucide-react";

interface FocusModeProps {
  taskTitle: string;
  onComplete: () => void;
  onExit: () => void;
}

export function FocusMode({ taskTitle, onComplete, onExit }: FocusModeProps) {
  const { stage, mood, plantName } = usePlant();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-slate-900/95 z-50 flex flex-col items-center justify-center p-6"
    >
      {/* Plant anchor - stays visible during focus */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <PlantCompanion stage={stage} mood={mood} size="lg" />
        <p className="text-emerald-400 text-xs text-center mt-2">{plantName} is with you</p>
      </motion.div>

      {/* Current task */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-8"
      >
        <p className="text-slate-400 text-sm mb-2">Currently working on</p>
        <h2 className="text-white text-xl font-medium">{taskTitle}</h2>
      </motion.div>

      {/* Subtle breathing animation - not a timer, just presence */}
      <motion.div
        className="w-24 h-24 rounded-full border-2 border-emerald-500/30 flex items-center justify-center mb-8"
        animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          className="w-16 h-16 rounded-full bg-emerald-500/20"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </motion.div>

      {/* Supportive message */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-slate-400 text-sm text-center mb-8 max-w-xs"
      >
        Take your time. There&apos;s no countdown. Just you and your task.
      </motion.p>

      {/* Actions */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center gap-4"
      >
        <button
          onClick={onExit}
          className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-2"
        >
          <X className="w-4 h-4" />
          <span>Step away</span>
        </button>
        <button
          onClick={onComplete}
          className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors flex items-center gap-2"
        >
          <Check className="w-4 h-4" />
          <span>Done</span>
        </button>
      </motion.div>

      {/* Gentle reminder */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-slate-500 text-xs text-center mt-6"
      >
        Stepping away is okay. You already started - that counts.
      </motion.p>
    </motion.div>
  );
}

// Minimal focus indicator for when task is active but not in full focus mode
export function FocusIndicator({ taskTitle }: { taskTitle: string }) {
  const { stage } = usePlant();

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-4 left-4 right-4 z-40 bg-emerald-900/90 backdrop-blur-sm rounded-2xl p-3 flex items-center gap-3"
    >
      <div className="w-8 h-8">
        <PlantCompanion stage={stage} size="sm" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-emerald-300">In progress</p>
        <p className="text-sm text-white truncate">{taskTitle}</p>
      </div>
      <motion.div
        className="w-2 h-2 rounded-full bg-emerald-400"
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </motion.div>
  );
}
