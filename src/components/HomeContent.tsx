"use client";

import { useScrollToLocationHashWhenReady } from "@/hooks/useScrollToLocationHashWhenReady";
import { ParallaxLayout } from "./sections/ParallaxLayout";

export function HomeContent() {
  useScrollToLocationHashWhenReady(true);

  // Restore ChatHero here when the recruiter assistant resumes.
  return <ParallaxLayout />;
}
