import type { Metadata } from "next";
import OpenFile from "@/components/OpenFile";

export const metadata: Metadata = { title: "Open a file" };

export default function OpenPage() {
  return <OpenFile />;
}
