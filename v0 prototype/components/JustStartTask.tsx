"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Clock, ChevronRight, X } from "lucide-react";
import { usePlant } from "./PlantContext";

interface QuickTask {
  id: string;
  title: string;
  microSteps: string[];
  duration: string; // e.g., "5 min"
  category: "finance" | "awareness" | "planning";
}

const suggestedTasks: QuickTask[] = [
  {
    id: "check-balance",
    title: "Quick balance check",
    microSteps: ["Open your banking app", "Note your current balance", "Come back here"],
    duration: "2 min",
    category: "finance",
  },
  {
    id: "review-subscription",
    title: "Review one subscription",
    microSteps: ["Pick one recurring charge", "Decide: keep, cancel, or think about", "Done!"],
    duration: "3 min",
    category: "finance",
  },
  {
    id: "set-intention",
    title: "Set a spending intention",
    microSteps: ["Think of one thing you want to avoid buying today", "That's it - awareness counts"],
    duration: "1 min",
    category: "awareness",
  },
  {
    id: "small-save",
    title: "Move a small amount to savings",
    microSteps: ["Open your savings", "Move any amount (even $1)", "Celebrate the win"],
    duration: "2 min",
    category: "finance",
  },
];

export function JustStartTask() {
  const [selectedTask, setSelectedTask] = useState<QuickTask | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const { startTask, completeTask, activeTask, enterFocusMode } = usePlant();

  const handleSelectTask = (task: QuickTask) => {
    setSelectedTask(task);
    setCurrentStep(0);
    startTask({ title: task.title });
    enterFocusMode();
  };

  const handleNextStep = () => {
    if (selectedTask && currentStep < selectedTask.microSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Task complete
      completeTask();
      setSelectedTask(null);
      setCurrentStep(0);
    }
  };

  const handleCancel = () => {
    setSelectedTask(null);
    setCurrentStep(0);
  };

  return (
    <div className="space-y-3">
      <AnimatePresence mode="wait">
        {!selectedTask ? (
          <motion.div
            key="task-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-slate-700">Just start something small</h3>
              <span className="text-xs text-slate-400">No pressure</span>
            </div>
            
            {suggestedTasks.slice(0, 3).map((task) => (
              <motion.button
                key={task.id}
                onClick={() => handleSelectTask(task)}
                className="w-full p-4 bg-white border border-slate-100 rounded-2xl text-left hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                      <Play className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{task.title}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span className="text-xs text-slate-400">{task.duration}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                </div>
              </motion.button>
            ))}
            
            <p className="text-xs text-slate-400 text-center pt-2">
              Starting counts. Your plant grows from the attempt.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="task-progress"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white border border-emerald-100 rounded-2xl p-5"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-900">{selectedTask.title}</h3>
              <button
                onClick={handleCancel}
                className="w-6 h-6 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
              >
                <X className="w-3.5 h-3.5 text-slate-500" />
              </button>
            </div>

            {/* Progress dots */}
            <div className="flex items-center gap-2 mb-4">
              {selectedTask.microSteps.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    index <= currentStep ? "bg-emerald-500" : "bg-slate-200"
                  }`}
                />
              ))}
            </div>

            {/* Current step */}
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-4"
            >
              <p className="text-xs text-slate-400 mb-1">
                Step {currentStep + 1} of {selectedTask.microSteps.length}
              </p>
              <p className="text-base text-slate-800">
                {selectedTask.microSteps[currentStep]}
              </p>
            </motion.div>

            {/* Action button */}
            <button
              onClick={handleNextStep}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium transition-colors"
            >
              {currentStep < selectedTask.microSteps.length - 1 ? "Done, next step" : "Complete!"}
            </button>

            <p className="text-xs text-slate-400 text-center mt-3">
              Take your time. No rush.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Mini task prompt for quiet interventions
export function QuietTaskPrompt({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4"
    >
      <p className="text-sm text-emerald-800 mb-3">
        Got 2 minutes? Your future self would appreciate a quick check-in.
      </p>
      <button
        onClick={onStart}
        className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm rounded-xl font-medium transition-colors"
      >
        Sure, let&apos;s do it
      </button>
      <button className="w-full py-2 text-sm text-slate-500 hover:text-slate-700 transition-colors mt-1">
        Not right now
      </button>
    </motion.div>
  );
}
