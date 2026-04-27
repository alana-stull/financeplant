"use client";

import { useRouter } from "next/navigation";
import { MobileFrame } from "../MobileFrame";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useState, useEffect } from "react";
import { TransparencyOverlay } from "../TransparencyOverlay";
import { DesignAnnotation } from "../DesignAnnotation";
import { PlantCompanion } from "../PlantCompanion";
import { usePlant } from "../PlantContext";

export function AutomationConfirmation() {
  const router = useRouter();
  const [showTransparency, setShowTransparency] = useState(false);
  const [showPlantReward, setShowPlantReward] = useState(false);
  const { stage, nurturePlant } = usePlant();

  // Trigger plant growth on mount (automation was confirmed)
  useEffect(() => {
    const timer = setTimeout(() => {
      nurturePlant("automation");
      setShowPlantReward(true);
    }, 600); // After success animation

    return () => clearTimeout(timer);
  }, [nurturePlant]);

  return (
    <MobileFrame>
      {/* Scrollable content */}
      <div className="min-h-full bg-white flex flex-col items-center justify-center px-6 relative">
        {/* Design annotation */}
        <div className="absolute top-4 left-4 z-10">
          <DesignAnnotation
            label="Plant Reward"
            notes={[
              "Plant glow appears after confirmation—small reward moment",
              "No extra steps required, feedback is passive",
              "Message is supportive: 'Growing together'",
              "Disappears after ~2 seconds, no user action needed",
            ]}
          />
        </div>

        {/* Success icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mb-6"
        >
          <Check className="w-10 h-10 text-white" strokeWidth={3} />
        </motion.div>

        {/* Main message */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-4"
        >
          <h1 className="text-3xl mb-3 text-slate-900">
            Done. We'll take care of it.
          </h1>
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
            <Check className="w-4 h-4" />
            <span>Payment confirmed</span>
          </div>
        </motion.div>

        {/* Plant reward moment - subtle, passive feedback */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: showPlantReward ? 1 : 0, scale: showPlantReward ? 1 : 0.9 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="my-6 flex flex-col items-center"
        >
          <PlantCompanion stage={stage} size="md" showGlow={showPlantReward} />
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: showPlantReward ? 1 : 0, y: showPlantReward ? 0 : 5 }}
            transition={{ delay: 0.3 }}
            className="text-sm text-emerald-600 mt-3"
          >
            Growing together
          </motion.p>
        </motion.div>

        {/* Secondary actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-4 w-full mt-4"
        >
          <button
            onClick={() => setShowTransparency(true)}
            className="text-sm text-slate-500 hover:text-slate-700 transition-colors underline decoration-dotted block mx-auto"
          >
            Why this action?
          </button>

          <button
            onClick={() => router.push("/")}
            className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 py-4 rounded-2xl font-medium transition-colors"
          >
            Back to home
          </button>
        </motion.div>
      </div>

      {/* Transparency overlay - outside scrollable area */}
      <TransparencyOverlay
        isOpen={showTransparency}
        onClose={() => setShowTransparency(false)}
        title="Why this action?"
        explanation="This payment was scheduled automatically based on your recent spending patterns."
        details={[
          "Your bills for the week have been paid automatically",
          "You typically spend less during the first week of the month",
          "Moving $40 to savings keeps you on track with your goals",
        ]}
      />
    </MobileFrame>
  );
}
