"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { MobileFrame } from "../MobileFrame";
import { PlantCompanion } from "../PlantCompanion";
import { Check, ChevronRight, Calendar, Shield, Sparkles } from "lucide-react";

type OnboardingStep = "welcome" | "name-plant" | "first-action" | "plant-grows" | "consent" | "ready";

interface OnboardingState {
  plantName: string;
  firstTask: string;
  calendarConsent: boolean;
}

export function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState<OnboardingStep>("welcome");
  const [state, setState] = useState<OnboardingState>({
    plantName: "",
    firstTask: "",
    calendarConsent: false,
  });
  const [showPlantGrow, setShowPlantGrow] = useState(false);

  const quickTasks = [
    "Check my balance",
    "Review one subscription",
    "Set a small savings goal",
  ];

  const handleNameSubmit = () => {
    if (state.plantName.trim()) {
      setStep("first-action");
    }
  };

  const handleTaskSelect = (task: string) => {
    setState((prev) => ({ ...prev, firstTask: task }));
    // Show plant growing animation
    setShowPlantGrow(true);
    setTimeout(() => {
      setStep("plant-grows");
    }, 300);
  };

  const handleComplete = () => {
    // Store onboarding state
    if (typeof window !== "undefined") {
      localStorage.setItem("onboarding_complete", "true");
      localStorage.setItem("plant_name", state.plantName);
    }
    router.push("/");
  };

  return (
    <MobileFrame>
      <div className="min-h-full bg-slate-50 flex flex-col">
        <AnimatePresence mode="wait">
          {/* Welcome Screen */}
          {step === "welcome" && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center px-8 text-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <PlantCompanion stage="seed" size="lg" />
              </motion.div>
              
              <h1 className="text-2xl font-medium text-slate-900 mb-3">
                Meet your future self
              </h1>
              <p className="text-slate-500 mb-8 leading-relaxed">
                This little plant represents who you&apos;re becoming. It grows when you take care of your finances - not perfectly, just consistently.
              </p>
              
              <button
                onClick={() => setStep("name-plant")}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-medium transition-colors flex items-center justify-center gap-2"
              >
                Get started
                <ChevronRight className="w-5 h-5" />
              </button>
              
              <p className="text-xs text-slate-400 mt-6">
                No account needed. Your data stays on your device.
              </p>
            </motion.div>
          )}

          {/* Name Your Plant */}
          {step === "name-plant" && (
            <motion.div
              key="name-plant"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col px-8 pt-16"
            >
              <div className="flex justify-center mb-8">
                <PlantCompanion stage="seed" size="md" />
              </div>
              
              <h2 className="text-xl font-medium text-slate-900 mb-2 text-center">
                Give your plant a name
              </h2>
              <p className="text-slate-500 text-sm mb-8 text-center">
                This is your future self. What would you like to call it?
              </p>
              
              <input
                type="text"
                value={state.plantName}
                onChange={(e) => setState((prev) => ({ ...prev, plantName: e.target.value }))}
                placeholder="e.g., Future Me, Sprout, Hope..."
                className="w-full px-4 py-4 bg-white border border-slate-200 rounded-2xl text-center text-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                autoFocus
              />
              
              <div className="flex gap-2 mt-4 flex-wrap justify-center">
                {["Future Me", "Sprout", "Hope", "Growth"].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setState((prev) => ({ ...prev, plantName: suggestion }))}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              
              <div className="flex-1" />
              
              <button
                onClick={handleNameSubmit}
                disabled={!state.plantName.trim()}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-medium transition-colors mb-8"
              >
                Continue
              </button>
            </motion.div>
          )}

          {/* First Action */}
          {step === "first-action" && (
            <motion.div
              key="first-action"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col px-8 pt-16"
            >
              <div className="flex justify-center mb-6">
                <PlantCompanion stage="seed" size="md" showGlow={showPlantGrow} />
              </div>
              
              <h2 className="text-xl font-medium text-slate-900 mb-2 text-center">
                One small step
              </h2>
              <p className="text-slate-500 text-sm mb-8 text-center">
                Pick something quick. {state.plantName} will grow from this first action.
              </p>
              
              <div className="space-y-3">
                {quickTasks.map((task) => (
                  <button
                    key={task}
                    onClick={() => handleTaskSelect(task)}
                    className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-left hover:border-emerald-300 hover:bg-emerald-50/50 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-slate-700 group-hover:text-slate-900">{task}</span>
                      <div className="w-8 h-8 rounded-full bg-slate-100 group-hover:bg-emerald-100 flex items-center justify-center transition-colors">
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" />
                      </div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Takes about 30 seconds</p>
                  </button>
                ))}
              </div>
              
              <p className="text-xs text-slate-400 text-center mt-6">
                Starting is the hardest part. This counts.
              </p>
            </motion.div>
          )}

          {/* Plant Grows */}
          {step === "plant-grows" && (
            <motion.div
              key="plant-grows"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col items-center justify-center px-8 text-center"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="mb-8"
              >
                <PlantCompanion stage="sprout" size="lg" showGlow />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h2 className="text-xl font-medium text-slate-900 mb-2">
                  {state.plantName} is growing
                </h2>
                <p className="text-slate-500 text-sm mb-2">
                  You just took your first step.
                </p>
                <p className="text-emerald-600 text-sm font-medium">
                  {state.firstTask}
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 p-4 bg-emerald-50 rounded-2xl"
              >
                <p className="text-sm text-emerald-700">
                  Your plant doesn&apos;t need perfection. It grows from small moments of awareness, and stays resilient when life gets busy.
                </p>
              </motion.div>
              
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                onClick={() => setStep("consent")}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-medium transition-colors mt-8"
              >
                Continue
              </motion.button>
            </motion.div>
          )}

          {/* Consent / Ladder of Trust */}
          {step === "consent" && (
            <motion.div
              key="consent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 flex flex-col px-8 pt-12"
            >
              <h2 className="text-xl font-medium text-slate-900 mb-2 text-center">
                You&apos;re in control
              </h2>
              <p className="text-slate-500 text-sm mb-8 text-center">
                We start with zero access. Add features only when you&apos;re ready.
              </p>
              
              {/* Consent ladder */}
              <div className="space-y-4">
                {/* Always on - no permissions needed */}
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-slate-900">Basic Tracking</h3>
                        <span className="text-[10px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded">Always on</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Track tasks you start, complete, or skip. Stays on your device.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Optional - Calendar */}
                <div className="p-4 bg-white border border-slate-200 rounded-2xl">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-slate-500" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-slate-900">Calendar Sync</h3>
                        <button
                          onClick={() => setState((prev) => ({ ...prev, calendarConsent: !prev.calendarConsent }))}
                          className={`w-10 h-6 rounded-full transition-colors ${
                            state.calendarConsent ? "bg-emerald-500" : "bg-slate-200"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 bg-white rounded-full shadow transition-transform mx-1 ${
                              state.calendarConsent ? "translate-x-4" : "translate-x-0"
                            }`}
                          />
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        Uses only schedule density to suggest better times. Never reads event details.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Future - more integrations */}
                <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl opacity-60">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-slate-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-slate-500">Smart Suggestions</h3>
                        <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">Later</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        Unlocks after you&apos;ve used the app for a week. Learns your patterns to suggest tasks.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1" />
              
              <div className="py-6">
                <button
                  onClick={() => setStep("ready")}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-medium transition-colors"
                >
                  Continue
                </button>
                <p className="text-xs text-slate-400 text-center mt-4">
                  You can change these anytime in settings
                </p>
              </div>
            </motion.div>
          )}

          {/* Ready Screen */}
          {step === "ready" && (
            <motion.div
              key="ready"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 flex flex-col items-center justify-center px-8 text-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="mb-8"
              >
                <PlantCompanion stage="sprout" size="lg" showGlow />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-medium text-slate-900 mb-3">
                  You&apos;re all set
                </h2>
                <p className="text-slate-500 mb-8">
                  {state.plantName} is ready to grow with you. Remember: starting counts as much as finishing.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="w-full space-y-4"
              >
                <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100">
                  <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                    <Shield className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-sm text-slate-600 text-left">No streaks to maintain</p>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100">
                  <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                  </div>
                  <p className="text-sm text-slate-600 text-left">Plant stays resilient during busy times</p>
                </div>
              </motion.div>
              
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                onClick={handleComplete}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-medium transition-colors mt-8"
              >
                Start growing
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MobileFrame>
  );
}
