import type { Metadata } from "next";

import FundamentalPrinciplesPage from "@/components/serve/fundamental-principles-page";

const pageUrl = "https://serve.adventskool.co.ke/fundamental-principles";
const pageDescription = "Read the historic 1872 and 1889 declarations of Seventh-day Adventist fundamental principles.";

export const metadata: Metadata = {
  title: "Fundamental Principles",
  description: pageDescription,
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "SERVE* If Saved",
    title: "Fundamental Principles | SERVE* If Saved",
    description: pageDescription,
    url: pageUrl,
  },
};

export default function FundamentalPrinciplesRoute() {
  return <FundamentalPrinciplesPage />;
}
