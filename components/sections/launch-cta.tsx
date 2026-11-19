"use client"

import { LaunchStatus } from "@/components/sections/launch"

/** Kept for older imports: shows the current launch status (no countdown). */
export function LaunchCta({ tone = "light" }: { tone?: "dark" | "light" }) {
  return (
    <div className="mt-10 flex justify-center text-center">
      <LaunchStatus tone={tone} />
    </div>
  )
}
