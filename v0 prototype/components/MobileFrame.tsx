"use client";

import type { ReactNode } from "react";

interface MobileFrameProps {
  children: ReactNode;
}

export function MobileFrame({ children }: MobileFrameProps) {
  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4">
      <div className="relative w-full max-w-[390px] h-[844px] bg-white rounded-[44px] shadow-xl overflow-hidden border-[8px] border-slate-800 isolate">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-slate-800 rounded-b-2xl z-[60]" />
        
        {/* Screen content - positioned relative for overlay containment */}
        <div className="relative h-full overflow-auto" id="mobile-screen">
          {children}
        </div>
      </div>
    </div>
  );
}
