import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}
import { Dashboard } from "./screens/Dashboard";
import { Onboarding } from "./screens/Onboarding";
import { LockScreenNotification } from "./screens/LockScreenNotification";
import { NotificationInteraction } from "./screens/NotificationInteraction";
import { AutomationConfirmation } from "./screens/AutomationConfirmation";
import { TransparencyScreen } from "./screens/TransparencyScreen";
import { Profile } from "./screens/Profile";
import { PlantView } from "./screens/PlantView";

function RootRedirect() {
  const onboardingDone = localStorage.getItem("onboarding_complete");
  return onboardingDone ? <Dashboard /> : <Navigate to="/onboarding" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/notification" element={<LockScreenNotification />} />
        <Route path="/interaction" element={<NotificationInteraction />} />
        <Route path="/confirmation" element={<AutomationConfirmation />} />
        <Route path="/transparency" element={<TransparencyScreen />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/plant" element={<PlantView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
