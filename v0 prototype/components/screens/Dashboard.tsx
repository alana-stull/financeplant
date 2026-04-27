"use client";

import { useRouter } from "next/navigation";
import { MobileFrame } from "../MobileFrame";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, Shield, Settings, Info, Activity, MapPin, CheckCircle2 } from "lucide-react";
import { useState, useEffect } from "react";
import { TransparencyOverlay } from "../TransparencyOverlay";
import { DesignAnnotation } from "../DesignAnnotation";
import { PlantCompanion } from "../PlantCompanion";
import { usePlant } from "../PlantContext";
import { JustStartTask } from "../JustStartTask";
import { FocusMode, FocusIndicator } from "../FocusMode";

export function Dashboard() {
  const router = useRouter();
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const { stage, mood, showGlow, plantName, feedbackMessage, activeTask, isFocusMode, completeTask, exitFocusMode, skipTask } = usePlant();
  const [showOnboardingHint, setShowOnboardingHint] = useState(false);

  // Check if user has completed onboarding
  useEffect(() => {
    if (typeof window !== "undefined") {
      const onboardingComplete = localStorage.getItem("onboarding_complete");
      if (!onboardingComplete) {
        setShowOnboardingHint(true);
      }
    }
  }, []);

  const stageLabels = {
    seed: "Just planted",
    sprout: "Sprouting nicely",
    growing: "Growing strong",
    thriving: "Flourishing",
  };

  const moodMessages = {
    normal: "Your plant is doing well",
    resilient: "Grew stronger through the break",
    resting: "Waiting patiently for you",
  };

  return (
    <MobileFrame>
      {/* Focus indicator when task is active */}
      {activeTask && !isFocusMode && (
        <FocusIndicator taskTitle={activeTask.title} />
      )}

      {/* Full focus mode overlay */}
      <AnimatePresence>
        {isFocusMode && activeTask && (
          <FocusMode
            taskTitle={activeTask.title}
            onComplete={completeTask}
            onExit={() => {
              skipTask();
              exitFocusMode();
            }}
          />
        )}
      </AnimatePresence>

      {/* Scrollable content */}
      <div className="min-h-full bg-slate-50 pb-6">
        {/* Design annotation */}
        <div className="absolute top-4 right-4 z-10">
          <DesignAnnotation
            label="Future Self System"
            position="bottom"
            notes={[
              "Plant represents user's future self, not a game reward",
              "Ghost projection shows growth potential without pressure",
              "Resilience states: plant grows stronger roots during breaks",
              "Starting tasks counts as growth, not just completing",
            ]}
          />
        </div>

        {/* Header */}
        <div className="bg-white px-6 pt-12 pb-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl text-slate-900 mb-1">
                Hey there
              </h1>
              <p className="text-sm text-slate-500">{moodMessages[mood]}</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
              <Settings className="w-5 h-5 text-slate-600" />
            </button>
          </div>

          {/* Plant companion with future-self framing */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-6 border border-emerald-100/50 relative overflow-hidden"
          >
            <div className="flex items-center gap-6">
              {/* Plant with ghost projection */}
              <div className="flex-shrink-0">
                <PlantCompanion 
                  stage={stage} 
                  mood={mood}
                  size="lg" 
                  showGlow={showGlow}
                  showGhost={stage !== "thriving"}
                />
              </div>
              
              {/* Plant status - future-self framing */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-emerald-700/70 mb-1">{plantName}</p>
                <div className="text-lg font-medium text-slate-900 mb-1">{stageLabels[stage]}</div>
                
                {mood === "resilient" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-1.5 mt-2"
                  >
                    <div className="w-2 h-2 bg-emerald-600 rounded-full"></div>
                    <span className="text-xs text-emerald-600">Roots grew deeper</span>
                  </motion.div>
                )}
                
                {mood === "resting" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-1.5 mt-2"
                  >
                    <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                    <span className="text-xs text-slate-500">Taking a breather</span>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Feedback message */}
            <AnimatePresence>
              {feedbackMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 pt-4 border-t border-emerald-100"
                >
                  <p className="text-sm text-emerald-600 text-center">{feedbackMessage}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Subtle future-self messaging */}
            {!feedbackMessage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 pt-4 border-t border-emerald-100"
              >
                <p className="text-xs text-emerald-600/70 text-center">
                  {stage === "thriving" 
                    ? "You've built something beautiful"
                    : "Each small step helps your future self grow"
                  }
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Just Start Task System */}
        <div className="px-6 py-4">
          <JustStartTask />
        </div>

        {/* Financial snapshot - simplified */}
        <div className="px-6 py-4">
          <h2 className="text-sm font-medium text-slate-500 mb-3">Your finances</h2>
          <div className="bg-white rounded-2xl p-5 border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-2xl font-light text-slate-900">$2,847</p>
                <p className="text-xs text-slate-500">Available balance</p>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-xs text-emerald-600">All good</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl">
                <TrendingUp className="w-4 h-4 text-emerald-600 mb-1" />
                <p className="text-sm font-medium text-slate-900">$40</p>
                <p className="text-xs text-slate-500">Saved this week</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <Shield className="w-4 h-4 text-blue-600 mb-1" />
                <p className="text-sm font-medium text-slate-900">Covered</p>
                <p className="text-xs text-slate-500">Bills this week</p>
              </div>
            </div>
          </div>
        </div>

        {/* Smart Notification Triggers */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-slate-500">Smart Triggers</h2>
            <button
              onClick={() => setActiveOverlay("smart-triggers")}
              className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
            >
              Learn more
            </button>
          </div>
          
          <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-50">
            {/* Biometric Signals */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-rose-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Activity className="w-4 h-4 text-rose-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-slate-900">Biometric Signals</h3>
                    <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-medium rounded">Active</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Adapts based on stress, focus, and energy levels
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1.5 italic">
                    Ex. High energy, low stress days
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Location Awareness */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-sky-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-sky-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-slate-900">Location Awareness</h3>
                    <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 text-[10px] font-medium rounded">Active</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Triggers based on approved locations
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1.5 italic">
                    Ex. While pumping gas
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Task Completion */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="p-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-amber-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-slate-900">Task Completion</h3>
                    <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-medium rounded">Setup</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Notifies after productive tasks are completed
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1.5 italic">
                    Ex. After email is sent
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Onboarding hint */}
        {showOnboardingHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-6 py-4"
          >
            <button
              onClick={() => router.push("/onboarding")}
              className="w-full p-4 bg-emerald-50 border border-emerald-100 rounded-2xl text-left"
            >
              <p className="text-sm font-medium text-emerald-800 mb-1">New here?</p>
              <p className="text-xs text-emerald-600">Take a moment to set up your plant companion</p>
            </button>
          </motion.div>
        )}

        {/* Demo navigation */}
        <div className="px-6 py-6">
          <button
            onClick={() => router.push("/notification")}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-medium transition-colors text-sm"
          >
            View notification demo
          </button>
        </div>
      </div>

      {/* Transparency overlays */}
      <TransparencyOverlay
        isOpen={activeOverlay === "smart-triggers"}
        onClose={() => setActiveOverlay(null)}
        title="Smart Notification Triggers"
        explanation="Notifications adapt to your context, reaching you at the right moment when you're most receptive."
        details={[
          "Biometric Signals: Uses stress, focus, and energy data to time notifications when you're in a good headspace",
          "Location Awareness: Triggers during moments like pumping gas or waiting in line when you have mental bandwidth",
          "Task Completion: Waits until you've finished something productive before asking for your attention",
        ]}
      />
    </MobileFrame>
  );
}
