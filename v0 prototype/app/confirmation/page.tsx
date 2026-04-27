"use client";

import { AutomationConfirmation } from "@/components/screens/AutomationConfirmation";
import { PlantProvider } from "@/components/PlantContext";
import { PlantFeedbackToast } from "@/components/PlantFeedbackToast";

export default function ConfirmationPage() {
  return (
    <PlantProvider>
      <AutomationConfirmation />
      <PlantFeedbackToast />
    </PlantProvider>
  );
}
