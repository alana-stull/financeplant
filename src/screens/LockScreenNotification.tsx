import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Sparkles, Coffee } from "lucide-react";

export function LockScreenNotification() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 relative">
      {/* Time display */}
      <div className="pt-20 text-center text-white">
        <div className="text-7xl font-light mb-2">2:34</div>
        <div className="text-lg opacity-70">Monday, April 21</div>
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
          onClick={() => navigate("/interaction")}
        >
          {/* Context label */}
          <div className="flex items-center gap-2 mb-3">
            <Coffee className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-emerald-700 font-medium">During your downtime</span>
          </div>

          {/* App header */}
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

          {/* Plant hint */}
          <div className="flex items-center gap-1.5 mb-4 pl-1">
            <span className="text-sm">🌱</span>
            <span className="text-xs text-slate-400">Quick check-in = keep things growing</span>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); navigate("/interaction"); }}
              className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3 rounded-2xl font-medium text-sm transition-colors"
            >
              Not now
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); navigate("/interaction"); }}
              className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-3 rounded-2xl font-medium text-sm transition-all"
            >
              Confirm
            </button>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-12 left-0 right-0 text-center">
        <div className="text-white/50 text-sm">Tap notification to interact</div>
      </div>
    </div>
  );
}
