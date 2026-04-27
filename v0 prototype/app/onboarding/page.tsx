"use client";

import { Onboarding } from "@/components/screens/Onboarding";
import { PlantProvider } from "@/components/PlantContext";

export default function OnboardingPage() {
  return (
    <PlantProvider>
      <Onboarding />
    </PlantProvider>
  );
}
