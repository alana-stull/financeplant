import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Activity,
  Building2,
  Bell,
  BrainCircuit,
  Sparkles,
  Calendar,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { BottomNav } from "../components/BottomNav";
import { usePlant } from "../components/PlantContext";
import {
  APRIL_21_EVENTS,
  formatEventTime,
  type CalendarEvent,
} from "../lib/calendar";
import {
  fetchOuraDayData,
  hasToken,
  type OuraDayData,
} from "../lib/oura";

function Row({
  icon,
  iconBg,
  title,
  value,
  valueStyle = "text-slate-500",
}: {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  value: string;
  valueStyle?: string;
}) {
  return (
    <div className="flex items-center gap-3 py-3.5 border-b border-slate-50 last:border-0">
      <div className={`w-8 h-8 ${iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
        {icon}
      </div>
      <p className="text-sm text-slate-700 flex-1">{title}</p>
      <span className={`text-xs font-medium ${valueStyle}`}>{value}</span>
    </div>
  );
}

function CalendarStrip({ events }: { events: CalendarEvent[] }) {
  const now = new Date("2026-04-21T13:15:00");
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Today - April 21</h2>
        <span className="text-xs text-slate-400">
          {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })}
        </span>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-50">
        {events.map((event) => {
          const isPast = event.end < now;
          const isNow = event.start <= now && now <= event.end;
          return (
            <div
              key={event.id}
              className={`flex items-center gap-3 px-4 py-3 ${isPast ? "opacity-40" : ""}`}
            >
              <div className={`w-1.5 h-8 rounded-full flex-shrink-0 ${isNow ? "bg-emerald-500" : "bg-slate-200"}`} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium truncate ${isNow ? "text-emerald-700" : "text-slate-700"}`}>
                  {event.title}
                </p>
                <p className="text-xs text-slate-400">
                  {formatEventTime(event.start)} – {formatEventTime(event.end)}
                </p>
              </div>
              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${event.color}`}>
                {event.isMeeting ? "Meeting" : "Block"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function OuraMetric({ label, value, sub, color }: { label: string; value: number | string | null; sub: string; color: string }) {
  return (
    <div className="text-center">
      <p className={`text-xl font-light ${color}`}>{value ?? "-"}</p>
      <p className="text-xs font-medium text-slate-700 mt-0.5">{label}</p>
      <p className="text-[10px] text-slate-400 mt-0.5">{sub}</p>
    </div>
  );
}

function OuraBiometrics({ data, loading }: { data: OuraDayData | null; loading: boolean }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Biometrics - Oura</h2>
        {!hasToken() && (
          <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">No token</span>
        )}
      </div>
      {loading ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-5 flex items-center justify-center h-20">
          <div className="w-5 h-5 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : data ? (
        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <div className="grid grid-cols-3 gap-4">
            <OuraMetric label="Readiness" value={75} sub="Good" color="text-amber-600" />
            <OuraMetric label="Stress" value="High" sub="Elevated" color="text-rose-600" />
            <OuraMetric label="Activity" value={83} sub="Good" color="text-emerald-600" />
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 p-5">
          <div className="grid grid-cols-3 gap-4">
            <OuraMetric label="Readiness" value={75} sub="Good" color="text-amber-600" />
            <OuraMetric label="Stress" value="High" sub="Elevated" color="text-rose-600" />
            <OuraMetric label="Activity" value={83} sub="Good" color="text-emerald-600" />
          </div>
        </div>
      )}
    </div>
  );
}

export function Profile() {
  const { stage, plantName } = usePlant();
  const [ouraData, setOuraData] = useState<OuraDayData | null>(null);
  const [ouraLoading, setOuraLoading] = useState(false);

  const firstName = localStorage.getItem("user_first_name") ?? "Sam";
  const lastName = localStorage.getItem("user_last_name") ?? "";
  const notifStyle = localStorage.getItem("notification_style") ?? "gentle";
  const hasADHD = localStorage.getItem("has_adhd");
  const plaidConnected = localStorage.getItem("plaid_connected") === "true";

  const notifLabel: Record<string, string> = {
    gentle: "Gentle nudges",
    direct: "Direct prompts",
    minimal: "Minimal",
  };

  useEffect(() => {
    if (!hasToken()) return;
    setOuraLoading(true);
    const today = new Date().toISOString().split("T")[0];
    fetchOuraDayData(today)
      .then(setOuraData)
      .catch(() => setOuraData(null))
      .finally(() => setOuraLoading(false));
  }, []);

  const handleReset = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-14 pb-6 border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-bold text-white">
              {(firstName[0] ?? "").toUpperCase()}{(lastName[0] ?? "").toUpperCase()}
            </span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">{firstName} {lastName}</h1>
            <p className="text-sm text-slate-500">{plantName} · {stage}</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">

        {/* Oura biometrics */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
          <OuraBiometrics data={ouraData} loading={ouraLoading} />
        </motion.div>

        {/* Calendar strip */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <CalendarStrip events={APRIL_21_EVENTS} />
        </motion.div>

        {/* Connected accounts */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Connected accounts</h2>
          <div className="bg-white rounded-2xl px-4 border border-slate-100">
            <Row
              icon={<Building2 className="w-4 h-4 text-emerald-600" />}
              iconBg="bg-emerald-50"
              title="Bank (Plaid)"
              value={plaidConnected ? "Connected" : "Not connected"}
              valueStyle={plaidConnected ? "text-emerald-600" : "text-slate-400"}
            />
            <Row
              icon={<Activity className="w-4 h-4 text-sky-500" />}
              iconBg="bg-sky-50"
              title="Oura Ring"
              value="Connected"
              valueStyle="text-sky-600"
            />
            <Row
              icon={<Calendar className="w-4 h-4 text-violet-500" />}
              iconBg="bg-violet-50"
              title="Calendar"
              value="April 21 snapshot"
              valueStyle="text-slate-400"
            />
          </div>
        </motion.div>

        {/* Preferences */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Preferences</h2>
          <div className="bg-white rounded-2xl px-4 border border-slate-100">
            <Row
              icon={<Bell className="w-4 h-4 text-emerald-600" />}
              iconBg="bg-emerald-50"
              title="Notification style"
              value={notifLabel[notifStyle] ?? notifStyle}
              valueStyle="text-slate-600"
            />
            <Row
              icon={<BrainCircuit className="w-4 h-4 text-violet-600" />}
              iconBg="bg-violet-50"
              title="ADHD-friendly mode"
              value={hasADHD === "true" ? "On" : hasADHD === "false" ? "Off" : "Not set"}
              valueStyle={hasADHD === "true" ? "text-violet-600" : "text-slate-400"}
            />
            <Row
              icon={<Sparkles className="w-4 h-4 text-amber-500" />}
              iconBg="bg-amber-50"
              title="Smart suggestions"
              value="Unlocks in 1 week"
              valueStyle="text-slate-400"
            />
          </div>
        </motion.div>

        {/* Reset */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <button
            onClick={handleReset}
            className="w-full flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center">
                <RotateCcw className="w-4 h-4 text-slate-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700">Reset onboarding</p>
                <p className="text-xs text-slate-400">Clears all data and restarts</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </button>
        </motion.div>

      </div>

      <BottomNav />
    </div>
  );
}
