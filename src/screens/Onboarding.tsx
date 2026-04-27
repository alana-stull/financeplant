import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { PlantCompanion } from "../components/PlantCompanion";
import {
  Check,
  ChevronRight,
  Calendar,
  Shield,
  Sparkles,
  Activity,
  Building2,
  Bell,
  BrainCircuit,
  ArrowLeft,
} from "lucide-react";
import { usePlant } from "../components/PlantContext";

type OnboardingStep =
  | "intro"
  | "name"
  | "notifications"
  | "plaid"
  | "buffer"
  | "welcome"
  | "name-plant"
  | "first-action"
  | "plant-grows"
  | "consent"
  | "ready";

// intro and buffer are full-bleed screens - excluded from progress bar count
const STEP_ORDER: OnboardingStep[] = [
  "name",
  "notifications",
  "plaid",
  "welcome",
  "name-plant",
  "first-action",
  "plant-grows",
  "consent",
  "ready",
];

interface OnboardingState {
  firstName: string;
  lastName: string;
  hasADHD: boolean | null;
  notificationStyle: "gentle" | "direct" | "minimal" | null;
  plaidSyncing: boolean;
  plaidConnected: boolean;
  plaidBank: string | null;
  plantName: string;
  firstTask: string;
  calendarConsent: boolean;
  ouraSyncing: boolean;
  ouraSynced: boolean;
}

const BANKS = [
  { id: "chase", name: "Chase", logo: "🏦" },
  { id: "bofa", name: "Bank of America", logo: "🏛️" },
  { id: "wells", name: "Wells Fargo", logo: "🐎" },
  { id: "citi", name: "Citi", logo: "🌐" },
  { id: "ally", name: "Ally Bank", logo: "💜" },
  { id: "usbank", name: "US Bank", logo: "🔴" },
];

const QUICK_TASKS = [
  "Check my balance",
  "Review one subscription",
  "Set a small savings goal",
];

// ─── Standalone progress bar (used by non-StepShell screens) ──────────────
function ProgressBar({ step }: { step: OnboardingStep }) {
  const idx = STEP_ORDER.indexOf(step);
  return (
    <div className="flex gap-1 px-6 pt-14 pb-2">
      {STEP_ORDER.map((_, i) => (
        <motion.div
          key={i}
          className="flex-1 h-0.5 rounded-full"
          animate={{ backgroundColor: i <= idx ? "#10b981" : "#e2e8f0" }}
          transition={{ duration: 0.3 }}
        />
      ))}
    </div>
  );
}

// ─── Step back mapping ─────────────────────────────────────────────────────
function getPrevStep(step: OnboardingStep): OnboardingStep {
  const map: Partial<Record<OnboardingStep, OnboardingStep>> = {
    name: "intro",
    notifications: "name",
    plaid: "notifications",
    buffer: "plaid",
    welcome: "buffer",
    "name-plant": "welcome",
    "first-action": "name-plant",
    "plant-grows": "first-action",
    consent: "plant-grows",
  };
  return map[step] ?? "intro";
}

// ─── Shared layout shell ───────────────────────────────────────────────────
function StepShell({
  step,
  children,
  onContinue,
  continueLabel = "Continue",
  continueDisabled = false,
  onBack,
}: {
  step: OnboardingStep;
  children: React.ReactNode;
  onContinue?: () => void;
  continueLabel?: string;
  continueDisabled?: boolean;
  onBack?: () => void;
}) {
  const idx = STEP_ORDER.indexOf(step);
  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header: back button + progress bar */}
      <div className="flex items-center gap-3 px-6 pt-14 pb-2">
        <button
          onClick={onBack}
          className={`flex-shrink-0 p-1 -ml-1 rounded-xl transition-opacity active:opacity-50 ${onBack ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          aria-hidden={!onBack}
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <div className="flex flex-1 gap-1">
          {STEP_ORDER.map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 h-0.5 rounded-full"
              animate={{ backgroundColor: i <= idx ? "#10b981" : "#e2e8f0" }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>
      <div className="flex-1 px-6 pt-8 pb-32 overflow-y-auto">{children}</div>
      {onContinue && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-5">
          <button
            onClick={onContinue}
            disabled={continueDisabled}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-medium transition-colors text-base"
          >
            {continueLabel}
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Text input ────────────────────────────────────────────────────────────
function Field({
  label,
  value,
  onChange,
  placeholder,
  autoFocus,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-600 mb-2">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className="w-full px-4 py-3.5 border border-slate-200 rounded-xl text-base text-slate-900 placeholder:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
      />
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────
export function Onboarding() {
  const navigate = useNavigate();
  const { setPlantName: savePlantName } = usePlant();
  const [step, setStep] = useState<OnboardingStep>("intro");
  const [state, setState] = useState<OnboardingState>({
    firstName: "",
    lastName: "",
    hasADHD: null,
    notificationStyle: null,
    plaidSyncing: false,
    plaidConnected: false,
    plaidBank: null,
    plantName: "",
    firstTask: "",
    calendarConsent: false,
    ouraSyncing: false,
    ouraSynced: false,
  });
  const [showPlantGrow, setShowPlantGrow] = useState(false);

  const next = (to: OnboardingStep) => setStep(to);
  const set = (patch: Partial<OnboardingState>) =>
    setState((prev) => ({ ...prev, ...patch }));

  // Keep html background green only on full-bleed buffer/intro steps
  useEffect(() => {
    const isGreenStep = step === "intro" || step === "buffer";
    document.documentElement.style.backgroundColor = isGreenStep ? "#065f46" : "#ffffff";
    return () => { document.documentElement.style.backgroundColor = ""; };
  }, [step]);

  // Plaid simulation
  const handleSelectBank = (bank: string) => {
    set({ plaidBank: bank, plaidSyncing: true });
    setTimeout(() => set({ plaidSyncing: false, plaidConnected: true }), 2200);
  };

  // Oura sync simulation when consent step appears
  useEffect(() => {
    if (step !== "consent") return;
    const t1 = setTimeout(() => set({ ouraSyncing: true }), 800);
    const t2 = setTimeout(() => set({ ouraSyncing: false, ouraSynced: true }), 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [step]);

  const handleTaskSelect = (task: string) => {
    set({ firstTask: task });
    setShowPlantGrow(true);
    setTimeout(() => next("plant-grows"), 300);
  };

  const handleComplete = () => {
    localStorage.setItem("onboarding_complete", "true");
    localStorage.setItem("user_first_name", state.firstName);
    localStorage.setItem("user_last_name", state.lastName);
    localStorage.setItem("notification_style", state.notificationStyle ?? "gentle");
    localStorage.setItem("has_adhd", String(state.hasADHD));
    localStorage.setItem("plaid_connected", String(state.plaidConnected));
    savePlantName(state.plantName);
    navigate("/");
  };

  return (
    <AnimatePresence mode="wait">

      {/* ── 0. Intro ───────────────────────────────────────────────────── */}
      {step === "intro" && (
        <motion.div
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-emerald-800 flex flex-col overflow-hidden"
        >
          {/* Top wordmark — sits just below the status bar */}
          <div className="px-8" style={{ paddingTop: "calc(env(safe-area-inset-top) + 1rem)" }}>
            <p className="text-emerald-300 text-sm font-medium tracking-widest uppercase">Sprout</p>
          </div>

          {/* Main content */}
          <div className="flex-1 flex flex-col justify-end px-8" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 2rem)" }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h1 className="text-4xl font-bold text-white leading-tight mb-4">
                Finance that works around your life.
              </h1>
              <p className="text-emerald-200 text-base leading-relaxed mb-12">
                Smart nudges timed to your energy, schedule, and mood - not a notification you'll ignore.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="space-y-3"
            >
              <button
                onClick={() => next("name")}
                className="w-full bg-white text-emerald-700 py-4 rounded-2xl font-semibold text-base transition-all active:scale-95"
              >
                Create account
              </button>
              <button className="w-full text-emerald-200 py-3 text-sm font-medium">
                I already have an account
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* ── 1. Name ────────────────────────────────────────────────────── */}
      {step === "name" && (
        <motion.div key="name" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
          <StepShell
            step="name"
            onContinue={() => next("notifications")}
            continueDisabled={!state.firstName.trim()}
            onBack={() => next("intro")}
          >
            <h1 className="text-3xl font-bold text-slate-900 mb-2">What's your name?</h1>
            <p className="text-sm text-slate-500 mb-8">We'll personalise your experience.</p>
            <div className="space-y-4">
              <Field
                label="First name"
                value={state.firstName}
                onChange={(v) => set({ firstName: v })}
                autoFocus
              />
              <Field
                label="Last name"
                value={state.lastName}
                onChange={(v) => set({ lastName: v })}
              />
            </div>
          </StepShell>
        </motion.div>
      )}

      {/* ── 2. Notifications / ADHD ─────────────────────────────────────── */}
      {step === "notifications" && (
        <motion.div key="notifications" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
          <StepShell
            step="notifications"
            onContinue={() => next("plaid")}
            continueDisabled={!state.notificationStyle}
            onBack={() => next(getPrevStep("notifications"))}
          >
            <h1 className="text-3xl font-bold text-slate-900 mb-2">How should we reach you?</h1>
            <p className="text-sm text-slate-500 mb-8">
              We'll time nudges to your energy - never during meetings or low-focus moments.
            </p>

            <div className="space-y-3 mb-8">
              {(
                [
                  {
                    id: "gentle",
                    icon: <Bell className="w-5 h-5 text-emerald-600" />,
                    bg: "bg-emerald-50",
                    title: "Gentle nudges",
                    desc: "Soft reminders at natural breaks. Low frequency.",
                  },
                  {
                    id: "direct",
                    icon: <BrainCircuit className="w-5 h-5 text-violet-600" />,
                    bg: "bg-violet-50",
                    title: "Direct prompts",
                    desc: "Clear, actionable asks. Good if you like structure.",
                  },
                  {
                    id: "minimal",
                    icon: <Sparkles className="w-5 h-5 text-sky-600" />,
                    bg: "bg-sky-50",
                    title: "Minimal",
                    desc: "Only the most important moments. Stay out of my way.",
                  },
                ] as const
              ).map((opt) => {
                const selected = state.notificationStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => set({ notificationStyle: opt.id })}
                    className={`w-full p-4 rounded-2xl border text-left transition-all ${
                      selected
                        ? "border-emerald-400 bg-emerald-50/60"
                        : "border-slate-200 bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 ${opt.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                        {opt.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900">{opt.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                      </div>
                      {selected && <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* ADHD disclosure - optional, non-stigmatising */}
            <div className="border border-slate-100 rounded-2xl p-4 bg-slate-50">
              <p className="text-sm font-medium text-slate-700 mb-3">
                Do you have ADHD or find it hard to stay on track?
              </p>
              <div className="flex gap-2">
                {(["Yes", "No", "Prefer not to say"] as const).map((opt) => {
                  const val = opt === "Yes" ? true : opt === "No" ? false : null;
                  const selected = state.hasADHD === val;
                  return (
                    <button
                      key={opt}
                      onClick={() => set({ hasADHD: val })}
                      className={`flex-1 py-2 rounded-xl text-xs font-medium transition-colors ${
                        selected
                          ? "bg-emerald-600 text-white"
                          : "bg-white border border-slate-200 text-slate-600"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
                This helps us default to lower-friction nudges and shorter task steps. Optional.
              </p>
            </div>
          </StepShell>
        </motion.div>
      )}

      {/* ── 3. Plaid ───────────────────────────────────────────────────── */}
      {step === "plaid" && (
        <motion.div key="plaid" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
          <StepShell
            step="plaid"
            onContinue={() => next("buffer")}
            continueLabel={state.plaidConnected ? "Continue" : "Skip for now"}
            onBack={() => next(getPrevStep("plaid"))}
          >
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Connect your bank</h1>
            <p className="text-sm text-slate-500 mb-8">
              See your real balance and get smarter nudges. Powered by Plaid - read-only, never stored.
            </p>

            {!state.plaidBank ? (
              <div className="space-y-3">
                {BANKS.map((bank) => (
                  <button
                    key={bank.id}
                    onClick={() => handleSelectBank(bank.name)}
                    className="w-full flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-2xl hover:border-emerald-300 hover:bg-emerald-50/30 transition-all group"
                  >
                    <span className="text-2xl">{bank.logo}</span>
                    <span className="text-sm font-medium text-slate-800 group-hover:text-slate-900 flex-1 text-left">
                      {bank.name}
                    </span>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                  </button>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-5 rounded-2xl border transition-colors duration-500 ${
                  state.plaidConnected
                    ? "bg-emerald-50 border-emerald-100"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-500 ${state.plaidConnected ? "bg-emerald-100" : "bg-slate-100"}`}>
                    <Building2 className={`w-6 h-6 transition-colors duration-500 ${state.plaidConnected ? "text-emerald-600" : "text-slate-400"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900">{state.plaidBank}</p>
                    {state.plaidSyncing && (
                      <div className="flex items-center gap-2 mt-1">
                        <motion.div
                          className="w-3 h-3 border-2 border-emerald-500 border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                        />
                        <span className="text-xs text-emerald-600">Connecting securely…</span>
                      </div>
                    )}
                    {state.plaidConnected && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-1.5 mt-1"
                      >
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                        <span className="text-xs text-emerald-600 font-medium">Connected · read-only</span>
                      </motion.div>
                    )}
                  </div>
                  {state.plaidConnected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0"
                    >
                      <Check className="w-4 h-4 text-white" />
                    </motion.div>
                  )}
                </div>

                {state.plaidConnected && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-4 pt-4 border-t border-emerald-100"
                  >
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Checking ····4821</span>
                      <span className="font-medium text-slate-900">$2,847.00</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Savings ····9204</span>
                      <span className="font-medium text-slate-900">$1,240.00</span>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}

            <p className="text-xs text-slate-400 text-center mt-6 leading-relaxed">
              We never store credentials. Plaid encrypts all data in transit.
            </p>
          </StepShell>
        </motion.div>
      )}

      {/* ── 3.5 Buffer ─────────────────────────────────────────────────── */}
      {step === "buffer" && (
        <motion.div
          key="buffer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-emerald-800 flex flex-col px-10 text-center overflow-hidden"
          style={{ paddingTop: "env(safe-area-inset-top)" }}
          onClick={() => next("welcome")}
        >
          {/* Back button - stops propagation so it doesn't trigger next() */}
          <button
            onClick={(e) => { e.stopPropagation(); next(getPrevStep("buffer")); }}
            className="self-start p-2 -ml-2 mt-4 rounded-xl active:opacity-50 transition-opacity"
          >
            <ArrowLeft className="w-5 h-5 text-emerald-300" />
          </button>

          <div className="flex-1 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 180, damping: 20 }}
          >
            <p className="text-emerald-300 text-lg mb-3 font-medium">Okay, enough about you.</p>
            <h1 className="text-4xl font-bold text-white leading-tight mb-6">
              Let's meet<br />Sprout. 🌱
            </h1>
            <p className="text-emerald-200 text-sm">Tap anywhere to continue</p>
          </motion.div>
          </div>
        </motion.div>
      )}

      {/* ── 4. Welcome / Meet plant ────────────────────────────────────── */}
      {step === "welcome" && (
        <motion.div key="welcome" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
          <StepShell step="welcome" onContinue={() => next("name-plant")} onBack={() => next(getPrevStep("welcome"))}>
            <div className="flex flex-col items-center text-center pt-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <PlantCompanion stage="seed" size="lg" />
              </motion.div>
              <h1 className="text-3xl font-bold text-slate-900 mb-3">
                Meet your future self
              </h1>
              <p className="text-slate-500 leading-relaxed">
                This little plant represents who you're becoming. It grows when you take care of your
                finances - not perfectly, just consistently.
              </p>
              <p className="text-xs text-slate-400 mt-8">Your data stays on your device.</p>
            </div>
          </StepShell>
        </motion.div>
      )}

      {/* ── 5. Name plant ──────────────────────────────────────────────── */}
      {step === "name-plant" && (
        <motion.div key="name-plant" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
          <StepShell
            step="name-plant"
            onContinue={() => next("first-action")}
            continueDisabled={!state.plantName.trim()}
            onBack={() => next(getPrevStep("name-plant"))}
          >
            <div className="flex justify-center mb-8">
              <PlantCompanion stage="seed" size="md" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Name your plant</h1>
            <p className="text-sm text-slate-500 mb-8">
              This is your future self, {state.firstName}. What would you like to call it?
            </p>
            <Field
              label="Plant name"
              value={state.plantName}
              onChange={(v) => set({ plantName: v })}
              placeholder="e.g., Future Me, Sprout, Hope…"
              autoFocus
            />
            <div className="flex gap-2 mt-4 flex-wrap">
              {["Future Me", "Sprout", "Hope", "Growth"].map((s) => (
                <button
                  key={s}
                  onClick={() => set({ plantName: s })}
                  className="px-3 py-1.5 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </StepShell>
        </motion.div>
      )}

      {/* ── 6. First action ────────────────────────────────────────────── */}
      {step === "first-action" && (
        <motion.div key="first-action" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
          <StepShell step="first-action" onBack={() => next(getPrevStep("first-action"))}>
            <div className="flex justify-center mb-6">
              <PlantCompanion stage="seed" size="md" showGlow={showPlantGrow} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">One small step</h1>
            <p className="text-sm text-slate-500 mb-8">
              Pick something quick. {state.plantName} will grow from this first action.
            </p>
            <div className="space-y-3">
              {QUICK_TASKS.map((task) => (
                <button
                  key={task}
                  onClick={() => handleTaskSelect(task)}
                  className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-left hover:border-emerald-300 hover:bg-emerald-50/50 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700 group-hover:text-slate-900 text-sm font-medium">{task}</span>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-500 transition-colors" />
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Takes about 30 seconds</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-400 text-center mt-6">Starting is the hardest part. This counts.</p>
          </StepShell>
        </motion.div>
      )}

      {/* ── 7. Plant grows ─────────────────────────────────────────────── */}
      {step === "plant-grows" && (
        <motion.div key="plant-grows" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="min-h-screen bg-white flex flex-col px-8 text-center">
            <div className="flex items-center gap-3 pt-14 pb-2 self-stretch">
              <button
                onClick={() => next(getPrevStep("plant-grows"))}
                className="p-1 -ml-1 rounded-xl active:opacity-50 transition-opacity"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              <div className="flex flex-1 gap-1">
                {STEP_ORDER.map((_, i) => {
                  const idx = STEP_ORDER.indexOf("plant-grows");
                  return (
                    <motion.div
                      key={i}
                      className="flex-1 h-0.5 rounded-full"
                      animate={{ backgroundColor: i <= idx ? "#10b981" : "#e2e8f0" }}
                      transition={{ duration: 0.3 }}
                    />
                  );
                })}
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="mb-8"
            >
              <PlantCompanion stage="sprout" size="lg" showGlow />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">{state.plantName} is growing</h2>
              <p className="text-slate-500 text-sm mb-2">You just took your first step.</p>
              <p className="text-emerald-600 text-sm font-medium">{state.firstTask}</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 p-4 bg-emerald-50 rounded-2xl max-w-xs"
            >
              <p className="text-sm text-emerald-700">
                Your plant doesn't need perfection. It grows from small moments of awareness, and stays
                resilient when life gets busy.
              </p>
            </motion.div>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              onClick={() => next("consent")}
              className="w-full max-w-xs bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-medium transition-colors mt-8"
            >
              Continue
            </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* ── 8. Consent ─────────────────────────────────────────────────── */}
      {step === "consent" && (
        <motion.div key="consent" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }}>
          <StepShell step="consent" onContinue={() => next("ready")} onBack={() => next(getPrevStep("consent"))}>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">You're in control</h1>
            <p className="text-sm text-slate-500 mb-8">
              We start with zero access. Add features only when you're ready.
            </p>

            <div className="space-y-3">
              {/* Basic tracking - always on */}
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
                    <p className="text-xs text-slate-500 mt-1">Track tasks you start, complete, or skip. Stays on your device.</p>
                  </div>
                </div>
              </div>

              {/* Calendar sync */}
              <div className="p-4 bg-white border border-slate-200 rounded-2xl">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-4 h-4 text-slate-500" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-medium text-slate-900">Calendar Sync</h3>
                      <button
                        onClick={() => set({ calendarConsent: !state.calendarConsent })}
                        className={`w-10 h-6 rounded-full transition-colors flex-shrink-0 ${state.calendarConsent ? "bg-emerald-500" : "bg-slate-200"}`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform mx-1 ${state.calendarConsent ? "translate-x-4" : "translate-x-0"}`} />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Uses only schedule density to suggest better times. Never reads event details.
                    </p>
                  </div>
                </div>
              </div>

              {/* Oura Ring - already connected */}
              <motion.div
                className={`p-4 border rounded-2xl transition-colors duration-500 ${
                  state.ouraSynced ? "bg-sky-50 border-sky-100" : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-500 ${state.ouraSynced ? "bg-sky-100" : "bg-slate-100"}`}>
                    <Activity className={`w-4 h-4 transition-colors duration-500 ${state.ouraSynced ? "text-sky-500" : "text-slate-400"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-medium text-slate-900">Oura Ring</h3>
                      {state.ouraSyncing && (
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-1.5 text-[10px] text-sky-500">
                          <motion.span className="inline-block w-3 h-3 border-2 border-sky-400 border-t-transparent rounded-full" animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }} />
                          Syncing…
                        </motion.span>
                      )}
                      {state.ouraSynced && (
                        <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 bg-sky-100 text-sky-600 rounded font-medium">
                          <Check className="w-2.5 h-2.5" />
                          Connected
                        </motion.span>
                      )}
                      {!state.ouraSyncing && !state.ouraSynced && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-400 rounded">Detected</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Reads readiness, sleep, and HRV to time nudges when your energy is high.
                    </p>
                    {state.ouraSynced && (
                      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-[11px] text-sky-500 mt-1.5">
                        Last sync: just now
                      </motion.p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Smart suggestions - future */}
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
                      Unlocks after a week. Learns your patterns to suggest tasks at the right moment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-400 text-center mt-6">You can change these anytime in settings</p>
          </StepShell>
        </motion.div>
      )}

      {/* ── 9. Ready ───────────────────────────────────────────────────── */}
      {step === "ready" && (
        <motion.div key="ready" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 text-center">
            <ProgressBar step="ready" />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="mb-8"
            >
              <PlantCompanion stage="sprout" size="lg" showGlow />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <h2 className="text-3xl font-bold text-slate-900 mb-3">You're all set, {state.firstName}</h2>
              <p className="text-slate-500 mb-8 leading-relaxed">
                {state.plantName} is ready to grow with you. Remember: starting counts as much as finishing.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="w-full space-y-3 max-w-sm">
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
              className="w-full max-w-sm bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-2xl font-medium transition-colors mt-8"
            >
              Start growing
            </motion.button>
          </div>
        </motion.div>
      )}

    </AnimatePresence>
  );
}
