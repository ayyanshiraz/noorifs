import { Metadata } from "next"
import ServicesClient from "../../components/ServicesClient"

export const metadata: Metadata = {
  title: "Islamic Finance Services | Noor IFS Clusters", // SEO Title
  description: "Explore Noor Islamic Finance Solutions' specialized service clusters including Policy Development, Shariah Advisory, Islamic Banking, Takaful, Sukuk, and Microfinance.", // Meta Description
  keywords: [
    "Islamic Finance Services", // Focus Key Phrase
    "Shariah Advisory Solutions", // SEO Key Phrase
    "Islamic Banking Consulting",
    "Takaful and Sukuk structuring",
    "Noor IFS Service Clusters"
  ], // SEO Keywords
  alternates: { canonical: "/services" }
}

export default function ServicesPage() {
  return <ServicesClient />
}