"use client";

import { useRouter } from "next/navigation";
import { MobileFrame } from "../MobileFrame";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, X, Coffee } from "lucide-react";
import { useState } from "react";
import { DesignAnnotation } from "../DesignAnnotation";
import { usePlant } from "../PlantContext";

export function NotificationInteraction() {
  const router = useRouter();
  const { nurturePlant } = usePlant();
  const [showQuickFeedback, setShowQuickFeedback] = useState(false);

  const handleConfirm = () => {
    // Quick plant feedback before navigation
    nurturePlant("check-in");
    setShowQuickFeedback(true);
    
    // Navigate after brief feedback (~1.5s)
    setTimeout(() => {
      router.push("/confirmation");
    }, 1500);
  };

  const handleDismiss = () => {
    router.push("/");
  };

  return (
    <MobileFrame>
      <div className="min-h-screen bg-white flex flex-col relative">
        {/* Design annotation */}
        <div className="absolute top-4 left-4 z-10">
          <DesignAnnotation
            label="Quick Feedback"
            notes={[
              "After confirming, shows brief plant appreciation message",
              "Feedback appears for <2 seconds, no extra steps",
              "'Your plant appreciated that' - supportive, not demanding",
              "Dismissing has no negative feedback—non-punishing",
            ]}
          />
        </div>

        {/* Quick plant feedback overlay - <2 seconds, no extra steps */}
        <AnimatePresence>
          {showQuickFeedback && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-white/95 backdrop-blur-sm z-40 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="text-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.6 }}
                  className="text-4xl mb-3"
                >
                  🌱
                </motion.div>
                <p className="text-lg text-emerald-700 font-medium">
                  Your plant appreciated that
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex items-center gap-2">
              <Coffee className="w-4 h-4 text-emerald-600" />
              <span className="text-xs text-emerald-700 font-medium">During your downtime</span>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col justify-center px-6 pb-12"
        >
          {/* Main message */}
          <div className="mb-12">
            <h1 className="text-2xl mb-3 text-slate-900">
              Your bills are covered this week.
            </h1>
            <p className="text-lg text-slate-600">
              Want to move $40 into savings?
            </p>
          </div>

          {/* Binary choice buttons - LARGER for easier interaction */}
          <div className="space-y-3">
            <motion.button
              onClick={handleConfirm}
              whileTap={{ scale: 0.98 }}
              disabled={showQuickFeedback}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-6 rounded-2xl font-medium text-lg transition-all shadow-lg shadow-emerald-500/20 relative disabled:opacity-70"
            >
              <div className="flex items-center justify-center gap-2">
                <span>Confirm</span>
                <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Recommended</span>
              </div>
            </motion.button>

            <motion.button
              onClick={handleDismiss}
              whileTap={{ scale: 0.98 }}
              disabled={showQuickFeedback}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-6 rounded-2xl font-medium text-lg transition-colors disabled:opacity-70"
            >
              Not now
            </motion.button>
          </div>

          {/* Subtle context */}
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-400">
              Based on your recent activity
            </p>
          </div>
        </motion.div>
      </div>
    </MobileFrame>
  );
}
