import { Metadata } from "next"
import IndustrialVisitsClient from "../../../../components/IndustrialVisitsClient"

export const metadata: Metadata = {
  title: "Industrial Exposure Visits | Noor IFS",
  description: "Join our exclusive Islamic Banking and Finance Exposure Visit including comprehensive training on Islamic Banking product mechanisms in UAE and Malaysia.",
  keywords: [
    "Industrial Exposure Visits", // Focus Key Phrase
    "Islamic Banking Exposure Visit", // SEO Key Phrase
    "Finance Industry Tours",
    "Noor IFS Educational Visits"
  ],
  alternates: { canonical: "/events/training/visits" }
}

export default function IndustrialVisitsPage() {
  return <IndustrialVisitsClient />
}