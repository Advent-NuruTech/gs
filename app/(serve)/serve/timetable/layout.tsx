import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bible Study Timetable",
  description: "Explore the SERVE* If Saved learning path: 40 Bible studies from Scripture foundations to Christian service.",
  alternates: { canonical: "https://serve.adventskool.co.ke/timetable" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "SERVE* If Saved",
    title: "Bible Study Timetable | SERVE* If Saved",
    description: "Explore the SERVE* If Saved learning path of 40 Bible studies.",
    url: "https://serve.adventskool.co.ke/timetable",
  },
};

export default function ServeTimetableLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
