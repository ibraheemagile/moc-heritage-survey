"use client";

import { useEffect, useState } from "react";
import { usePlatformStore } from "@/store/usePlatformStore";

export function HydrationGate({
  children,
  fallback,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const hydrated = usePlatformStore((s) => s.hydrated);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || !hydrated) {
    return (
      fallback ?? (
        <>
          <div className="pt-8 pb-6 px-4 md:px-8 border-b border-ink-200 bg-white">
            <div className="max-w-[1400px] mx-auto space-y-3">
              <div className="skeleton h-3 w-24" />
              <div className="skeleton h-9 w-80" />
              <div className="skeleton h-4 w-96" />
            </div>
          </div>
          <div className="max-w-[1400px] mx-auto px-4 md:px-8 py-6 space-y-6">
            <div className="grid md:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-ink-200 rounded-md bg-white shadow-card p-5 space-y-3"
                >
                  <div className="skeleton h-3 w-20" />
                  <div className="skeleton h-9 w-16" />
                  <div className="skeleton h-3 w-24" />
                </div>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton h-64 rounded-md" />
              ))}
            </div>
          </div>
        </>
      )
    );
  }
  return <>{children}</>;
}
