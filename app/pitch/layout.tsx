import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HomeInspector — Présentation Interactive | SparkX Hackathon",
  description:
    "Présentation cinématique 3D interactive de HomeInspector pour le SparkX Hackathon — Faculté des Sciences Ben M'Sick (17.11.2026).",
};

export default function PitchLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-dvh w-screen overflow-hidden overscroll-none">
      {children}
    </div>
  );
}
