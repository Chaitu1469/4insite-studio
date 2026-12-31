import type { Metadata } from "next";
import { SanityStudioClient } from "@/components/studio/SanityStudioClient";

export const metadata: Metadata = {
  title: "CMS Studio",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  return <SanityStudioClient />;
}
