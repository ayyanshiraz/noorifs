import { Metadata } from "next"
import IndustrialExposureVisitsClient from "../../../components/IndustrialExposureVisitsClient"

export const metadata: Metadata = {
  title: "Industrial Exposure Visits | Noor Islamic Finance", // SEO Title
  description: "Join our exclusive Industrial Exposure Visits to Dubai and Malaysia for hands-on experience and training in Islamic Banking operational mechanisms.", // Meta Description
  keywords: [
    "Industrial Exposure Visits", // Focus Key Phrase
    "Islamic Banking Exposure Visit", // SEO Key Phrase
    "Shariah compliance training",
    "Dubai Islamic finance tour",
    "Malaysia Islamic banking visit",
    "Noor IFS practical training"
  ], // SEO Keywords
  alternates: { 
    canonical: "/events/industrial-visits" // Slug
  },
  openGraph: {
    title: "Industrial Exposure Visits | Noor Islamic Finance",
    description: "Hands-on experience and training in Islamic Banking operational mechanisms.",
    type: "website",
  }
}

export default function IndustrialExposureVisitsPage() {
  return <IndustrialExposureVisitsClient />
}