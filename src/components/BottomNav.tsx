import { useNavigate, useLocation } from "react-router-dom";
import { Home, Leaf, User } from "lucide-react";

const tabs = [
  { path: "/", icon: Home, label: "Home" },
  { path: "/plant", icon: Leaf, label: "Plant" },
  { path: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 flex z-30">
      {tabs.map(({ path, icon: Icon, label }) => {
        const active = pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className="flex-1 flex flex-col items-center justify-center py-3 gap-1 transition-colors"
          >
            <Icon
              className={`w-5 h-5 transition-colors ${active ? "text-emerald-600" : "text-slate-400"}`}
              strokeWidth={active ? 2.5 : 1.8}
            />
            <span className={`text-[10px] font-medium transition-colors ${active ? "text-emerald-600" : "text-slate-400"}`}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
