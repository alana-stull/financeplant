import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";

export function TransparencyScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 p-6 pb-4 border-b border-slate-100">
        <button
          onClick={() => navigate("/confirmation")}
          className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <h2 className="text-lg font-medium text-slate-900">Why this suggestion</h2>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 p-6 space-y-6"
      >
        <div className="bg-slate-50 rounded-2xl p-6">
          <p className="text-base text-slate-700 leading-relaxed">
            This suggestion is based on your recent spending patterns.
          </p>
        </div>

        <div className="space-y-4">
          {[
            "Your bills for the week have been paid automatically",
            "You typically spend less during the first week of the month",
            "Moving $40 to savings keeps you on track with your goals",
          ].map((point, i) => (
            <div key={i} className="flex items-start gap-3">
              <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
              <p className="text-sm text-slate-600 leading-relaxed">{point}</p>
            </div>
          ))}
        </div>

        <div className="pt-6">
          <p className="text-sm text-slate-400 leading-relaxed">
            These suggestions learn from your habits and adjust over time. You're always in control.
          </p>
        </div>
      </motion.div>

      {/* Footer */}
      <div className="p-6 pt-0">
        <button
          onClick={() => navigate("/")}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white py-4 rounded-2xl font-medium transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
