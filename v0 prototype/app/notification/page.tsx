"use client";

import { LockScreenNotification } from "@/components/screens/LockScreenNotification";
import { PlantProvider } from "@/components/PlantContext";

export default function NotificationPage() {
  return (
    <PlantProvider>
      <LockScreenNotification />
    </PlantProvider>
  );
}
