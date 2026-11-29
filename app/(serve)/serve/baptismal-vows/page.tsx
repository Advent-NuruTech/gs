import type { Metadata } from "next";

import BaptismalVowsPage from "@/components/serve/baptisimalvows";

const pageUrl = "https://serve.adventskool.co.ke/baptismal-vows";
const pageDescription = "Read the baptismal vows and consider the commitments of a life following Jesus Christ.";

export const metadata: Metadata = {
  title: "Baptismal Vows",
  description: pageDescription,
  alternates: { canonical: pageUrl },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    siteName: "SERVE* If Saved",
    title: "Baptismal Vows | SERVE* If Saved",
    description: pageDescription,
    url: pageUrl,
  },
};

export default function BaptismalVowsRoute() {
  return <BaptismalVowsPage />;
}
