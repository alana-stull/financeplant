import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  TrendingUp,
  Shield,
  Settings,
  Activity,
  MapPin,
  CheckCircle2,
  Clock,
  BanIcon,
  Calendar,
} from "lucide-react";
import { useState } from "react";
import { TransparencyOverlay } from "../components/TransparencyOverlay";
import { PlantCompanion } from "../components/PlantCompanion";
import { usePlant } from "../components/PlantContext";
import { JustStartTask } from "../components/JustStartTask";
import { FocusMode, FocusIndicator } from "../components/FocusMode";
import { BottomNav } from "../components/BottomNav";
import {
  isQuietZone,
  getQuietZoneReason,
  getNextEvent,
  getCurrentEvent,
  formatEventTime,
  type CalendarEvent,
} from "../lib/calendar";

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

function getDemoNow(): Date {
  return new Date("2026-04-21T13:15:00");
}

export function Dashboard() {
  const navigate = useNavigate();
  const {
    stage,
    mood,
    showGlow,
    plantName,
    feedbackMessage,
    activeTask,
    isFocusMode,
    completeTask,
    exitFocusMode,
    skipTask,
  } = usePlant();

  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const [now] = useState<Date>(getDemoNow);

  const quietZone = isQuietZone(now);
  const quietReason = getQuietZoneReason(now);
  const nextEvent = getNextEvent(now);
  const currentEvent = getCurrentEvent(now);

  const firstName = localStorage.getItem("user_first_name") ?? "Sam";

  return (
    <div className="min-h-screen bg-slate-50 relative pb-20">
      {activeTask && !isFocusMode && <FocusIndicator taskTitle={activeTask.title} />}

      <AnimatePresence>
        {isFocusMode && activeTask && (
          <FocusMode
            taskTitle={activeTask.title}
            onComplete={completeTask}
            onExit={() => { skipTask(); exitFocusMode(); }}
          />
        )}
      </AnimatePresence>

      <div className="pb-8">
        {/* Header */}
        <div className="bg-white px-6 pt-14 pb-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl text-slate-900 mb-1">
                {firstName ? `Hey, ${firstName}` : "Hey there"}
              </h1>
              <p className="text-sm text-slate-500">{moodMessages[mood]}</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors">
              <Settings className="w-5 h-5 text-slate-600" />
            </button>
          </div>

          {/* Plant card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-6 border border-emerald-100/50 relative overflow-hidden"
          >
            <div className="flex items-center gap-6">
              <div className="flex-shrink-0">
                <PlantCompanion
                  stage={stage}
                  mood={mood}
                  size="lg"
                  showGlow={showGlow}
                  showGhost={stage !== "thriving"}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-emerald-700/70 mb-1">{plantName}</p>
                <div className="text-lg font-medium text-slate-900 mb-1">{stageLabels[stage]}</div>
                {mood === "resilient" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5 mt-2">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                    <span className="text-xs text-emerald-600">Roots grew deeper</span>
                  </motion.div>
                )}
                {mood === "resting" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5 mt-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full" />
                    <span className="text-xs text-slate-500">Taking a breather</span>
                  </motion.div>
                )}
              </div>
            </div>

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
                    : "Each small step helps your future self grow"}
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Nudge status banner */}
        <div className="px-6 pt-4">
          <NudgeBanner
            quietZone={quietZone}
            quietReason={quietReason}
            nextEvent={nextEvent}
            currentEvent={currentEvent}
            now={now}
          />
        </div>

        {/* Financial snapshot */}
        <div className="px-6 pt-4">
          <h2 className="text-sm font-medium text-slate-500 mb-3">Your finances</h2>
          <div className="bg-white rounded-2xl p-5 border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-2xl font-light text-slate-900">$2,847</p>
                <p className="text-xs text-slate-500">Available balance</p>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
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

        {/* Just Start Task */}
        <div className="px-6 py-4">
          <JustStartTask />
        </div>

        {/* Smart Triggers */}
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
            <TriggerRow
              icon={<Activity className="w-4 h-4 text-rose-500" />}
              iconBg="bg-rose-50"
              title="Biometric Signals"
              badge="Active"
              badgeStyle="bg-emerald-50 text-emerald-600"
              description="Adapts based on stress, focus, and energy levels"
              example="High energy, low stress days"
              delay={0.35}
            />
            <TriggerRow
              icon={<MapPin className="w-4 h-4 text-sky-500" />}
              iconBg="bg-sky-50"
              title="Location Awareness"
              badge="Active"
              badgeStyle="bg-emerald-50 text-emerald-600"
              description="Triggers based on approved locations"
              example="While pumping gas"
              delay={0.4}
            />
            <TriggerRow
              icon={<CheckCircle2 className="w-4 h-4 text-amber-500" />}
              iconBg="bg-amber-50"
              title="Task Completion"
              badge="Setup"
              badgeStyle="bg-slate-100 text-slate-500"
              description="Notifies after productive tasks are completed"
              example="After email is sent"
              delay={0.45}
            />
          </div>
        </div>

        {/* Demo navigation */}
        <div className="px-6 py-4">
          <button
            onClick={() => navigate("/notification")}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-medium transition-colors text-sm"
          >
            View notification demo
          </button>
        </div>
      </div>

      <BottomNav />

      <TransparencyOverlay
        isOpen={activeOverlay === "smart-triggers"}
        onClose={() => setActiveOverlay(null)}
        title="Smart Notification Triggers"
        explanation="Notifications adapt to your context, reaching you at the right moment when you're most receptive."
        details={[
          "Biometric Signals: Uses stress, focus, and energy data to time notifications when you're in a good headspace",
          "Location Awareness: Triggers during moments like pumping gas or waiting in line when you have mental bandwidth",
          "Task Completion: Waits until you've finished something productive before asking for your attention",
          "Calendar Aware: Automatically suppresses nudges 10 min before/after meetings and during events",
        ]}
      />
    </div>
  );
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function NudgeBanner({
  quietZone,
  quietReason,
  nextEvent,
  currentEvent,
  now,
}: {
  quietZone: boolean;
  quietReason: string | null;
  nextEvent: CalendarEvent | null;
  currentEvent: CalendarEvent | null;
  now: Date;
}) {
  if (quietZone) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 bg-amber-50 border border-amber-100 rounded-2xl px-4 py-3"
      >
        <BanIcon className="w-4 h-4 text-amber-500 flex-shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-medium text-amber-800">Nudges paused</p>
          <p className="text-xs text-amber-600 truncate">{quietReason}</p>
        </div>
      </motion.div>
    );
  }

  if (currentEvent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 bg-violet-50 border border-violet-100 rounded-2xl px-4 py-3"
      >
        <Calendar className="w-4 h-4 text-violet-500 flex-shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-medium text-violet-800">In a meeting</p>
          <p className="text-xs text-violet-600 truncate">
            {currentEvent.title} · ends {formatEventTime(currentEvent.end)}
          </p>
        </div>
      </motion.div>
    );
  }

  if (nextEvent) {
    const minsUntil = Math.round((nextEvent.start.getTime() - now.getTime()) / 60000);
    return (
      <motion.div
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3"
      >
        <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
        <p className="text-xs text-slate-500">
          Next: <span className="font-medium text-slate-700">{nextEvent.title}</span> in {minsUntil} min
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-2xl px-4 py-3"
    >
      <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0" />
      <p className="text-xs text-emerald-700 font-medium">Good time for a nudge</p>
    </motion.div>
  );
}

function TriggerRow({
  icon,
  iconBg,
  title,
  badge,
  badgeStyle,
  description,
  example,
  delay,
}: {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  badge: string;
  badgeStyle: string;
  description: string;
  example: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="p-4"
    >
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 ${iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-medium text-slate-900">{title}</h3>
            <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded ${badgeStyle}`}>{badge}</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
          <p className="text-[11px] text-slate-400 mt-1.5 italic">Ex. {example}</p>
        </div>
      </div>
    </motion.div>
  );
}
