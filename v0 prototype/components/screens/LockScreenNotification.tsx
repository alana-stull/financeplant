"use client";

import { useRouter } from "next/navigation";
import { MobileFrame } from "../MobileFrame";
import { motion } from "motion/react";
import { Sparkles, Coffee } from "lucide-react";
import { DesignAnnotation } from "../DesignAnnotation";

export function LockScreenNotification() {
  const router = useRouter();

  return (
    <MobileFrame>
      {/* Lock screen background */}
      <div className="h-screen bg-gradient-to-b from-slate-900 to-slate-800 relative">
        {/* Design annotation */}
        <div className="absolute top-4 left-4 z-10">
          <DesignAnnotation
            label="Plant Hint"
            notes={[
              "Subtle plant hint in notification: 'Quick check-in = keep things growing'",
              "No pressure language—optional and calm",
              "Connects engagement to plant without making it feel like a task",
              "Maintains ambient, supportive tone",
            ]}
          />
        </div>

        {/* Time display (lock screen style) */}
        <div className="pt-20 text-center text-white">
          <div className="text-7xl font-light mb-2">2:34</div>
          <div className="text-lg opacity-70">Monday, March 2</div>
        </div>

        {/* Notification card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute top-60 left-4 right-4"
        >
          <div
            className="bg-white/95 backdrop-blur-lg rounded-3xl p-6 shadow-xl cursor-pointer"
            onClick={() => router.push("/interaction")}
          >
            {/* Context label */}
            <div className="flex items-center gap-2 mb-3">
              <Coffee className="w-4 h-4 text-emerald-600" />
              <span className="text-xs text-emerald-700 font-medium">During your downtime</span>
            </div>

            {/* App icon */}
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-slate-500 mb-1">Finance</div>
                <div className="text-sm leading-relaxed text-slate-900">
                  Your bills are covered this week. Want to move $40 into savings?
                </div>
              </div>
            </div>

            {/* Plant hint - subtle, optional, no pressure */}
            <div className="flex items-center gap-1.5 mb-4 pl-1">
              <span className="text-sm">🌱</span>
              <span className="text-xs text-slate-400">Quick check-in = keep things growing</span>
            </div>

            {/* Binary actions */}
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  router.push("/interaction");
                }}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-2xl font-medium text-sm transition-colors"
              >
                Not now
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  router.push("/interaction");
                }}
                className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-3 rounded-2xl font-medium text-sm transition-all"
              >
                Confirm
              </button>
            </div>
          </div>
        </motion.div>

        {/* Hint text at bottom */}
        <div className="absolute bottom-12 left-0 right-0 text-center">
          <div className="text-white/50 text-sm">Tap notification to interact</div>
        </div>
      </div>
    </MobileFrame>
  );
}
