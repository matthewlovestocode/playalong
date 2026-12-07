import type { Metadata } from "next";
import Tuner from "@/components/Tuner";

export const metadata: Metadata = {
  title: "Tuner",
  description:
    "A free chromatic tuner for violin, viola and cello that runs in your browser.",
};

export default function TunerPage() {
  return <Tuner />;
}
