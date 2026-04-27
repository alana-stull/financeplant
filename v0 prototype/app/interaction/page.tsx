"use client";

import { NotificationInteraction } from "@/components/screens/NotificationInteraction";
import { PlantProvider } from "@/components/PlantContext";
import { PlantFeedbackToast } from "@/components/PlantFeedbackToast";

export default function InteractionPage() {
  return (
    <PlantProvider>
      <NotificationInteraction />
      <PlantFeedbackToast />
    </PlantProvider>
  );
}
