import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programme Lineup",
  description: "Explore the SERVE* If Saved programme lineup of presentations, interviews and practical Christian conversions.",
  alternates: { canonical: "https://serve.adventskool.co.ke/timetable" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "SERVE* If Saved",
    title: "Programme Lineup | SERVE* If Saved",
    description: "Upcoming presentations and interview conversations from SERVE* If Saved.",
    url: "https://serve.adventskool.co.ke/timetable",
  },
};

export default function ServeTimetableLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
