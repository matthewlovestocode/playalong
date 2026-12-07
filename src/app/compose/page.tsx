import type { Metadata } from "next";
import Composer from "@/components/Composer";

export const metadata: Metadata = { title: "Compose" };

export default function ComposePage() {
  return <Composer />;
}
