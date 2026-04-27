import { motion } from "motion/react";
import { PlantCompanion, type PlantStage } from "../components/PlantCompanion";
import { usePlant } from "../components/PlantContext";
import { BottomNav } from "../components/BottomNav";

const STAGES: { stage: PlantStage; label: string; desc: string; points: string }[] = [
  { stage: "seed", label: "Seed", desc: "Just getting started", points: "0 pts" },
  { stage: "sprout", label: "Sprout", desc: "First actions taken", points: "1 pt" },
  { stage: "growing", label: "Growing", desc: "Building momentum", points: "5 pts" },
  { stage: "thriving", label: "Thriving", desc: "Consistent and flourishing", points: "10 pts" },
];

const stageOrder: PlantStage[] = ["seed", "sprout", "growing", "thriving"];

export function PlantView() {
  const { stage, mood, plantName, tasks } = usePlant();

  const currentIdx = stageOrder.indexOf(stage);
  const growthPoints = parseFloat(localStorage.getItem("growth_points") ?? "0");
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const startedTasks = tasks.filter((t) => t.status === "started" || t.status === "completed").length;

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-1">{plantName}</h1>
        <p className="text-sm text-slate-500">Your growth journey</p>
      </div>

      {/* Hero plant */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 px-6 py-10 flex flex-col items-center border-b border-emerald-100/60">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
        >
          <PlantCompanion stage={stage} mood={mood} size="lg" showGlow showGhost={stage !== "thriving"} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-4"
        >
          <p className="text-lg font-semibold text-slate-900 capitalize">{stage}</p>
          <p className="text-sm text-emerald-600 mt-0.5">
            {mood === "resilient" && "Roots grew deeper through the break"}
            {mood === "resting" && "Taking a breather. Still healthy."}
            {mood === "normal" && "Doing well"}
          </p>
        </motion.div>
      </div>

      {/* Stats row */}
      <div className="px-6 py-5">
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Growth pts", value: growthPoints.toFixed(1) },
            { label: "Tasks done", value: String(completedTasks) },
            { label: "Tasks started", value: String(startedTasks) },
          ].map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-4 text-center border border-slate-100"
            >
              <p className="text-xl font-light text-slate-900">{s.value}</p>
              <p className="text-[11px] text-slate-500 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Growth timeline */}
      <div className="px-6 pb-6">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-4">Growth stages</h2>
        <div className="space-y-3">
          {STAGES.map(({ stage: s, label, desc, points }, i) => {
            const isReached = i <= currentIdx;
            const isCurrent = s === stage;
            return (
              <motion.div
                key={s}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                className={`flex items-center gap-4 p-4 rounded-2xl border transition-colors ${
                  isCurrent
                    ? "bg-emerald-50 border-emerald-200"
                    : isReached
                    ? "bg-white border-slate-100"
                    : "bg-white border-slate-100 opacity-40"
                }`}
              >
                {/* Stage plant icon */}
                <div className="w-14 h-14 flex-shrink-0">
                  <PlantCompanion stage={s} size="sm" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-semibold ${isCurrent ? "text-emerald-700" : "text-slate-700"}`}>
                      {label}
                    </p>
                    {isCurrent && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded font-medium">
                        Current
                      </span>
                    )}
                    {isReached && !isCurrent && (
                      <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded">
                        Reached
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{desc}</p>
                </div>

                <p className="text-xs text-slate-400 flex-shrink-0">{points}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Next milestone */}
      {stage !== "thriving" && (
        <div className="px-6 pb-4">
          <div className="bg-white border border-emerald-100 rounded-2xl p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Next milestone</p>
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-slate-700">
                {STAGES[currentIdx + 1]?.label}
              </p>
              <p className="text-xs text-slate-500">
                {growthPoints.toFixed(1)} / {STAGES[currentIdx + 1]?.points}
              </p>
            </div>
            {/* Progress bar */}
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-emerald-500 rounded-full"
                initial={{ width: 0 }}
                animate={{
                  width: `${Math.min(
                    (growthPoints /
                      parseFloat(STAGES[currentIdx + 1]?.points ?? "1")) *
                      100,
                    100
                  )}%`,
                }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
              />
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
