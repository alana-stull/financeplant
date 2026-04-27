"use client";

import { Dashboard } from "@/components/screens/Dashboard";
import { PlantProvider } from "@/components/PlantContext";
import { PlantFeedbackToast } from "@/components/PlantFeedbackToast";

export default function Home() {
  return (
    <PlantProvider>
      <Dashboard />
      <PlantFeedbackToast />
    </PlantProvider>
  );
}
