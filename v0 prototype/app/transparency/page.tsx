"use client";

import { TransparencyScreen } from "@/components/screens/TransparencyScreen";
import { PlantProvider } from "@/components/PlantContext";

export default function TransparencyPage() {
  return (
    <PlantProvider>
      <TransparencyScreen />
    </PlantProvider>
  );
}
