import type { Metadata } from "next";
import { Suspense } from "react";
import Mixer, { Waiting } from "@/components/Mixer";

export const metadata: Metadata = {
  title: "Match",
  description: "Put a shirt with trousers and see why they go together, or why they don’t.",
};

export default function Match() {
  return (
    <Suspense fallback={<Waiting />}>
      <Mixer />
    </Suspense>
  );
}
