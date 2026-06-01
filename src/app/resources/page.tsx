import { Metadata } from "next"
import ResourcesClient from "../../components/ResourcesClient"

export const metadata: Metadata = {
  title: "Islamic Finance Resources Hub | Noor IFS", // SEO Title
  description: "Access Noor Islamic Finance Solutions' extensive Knowledge Center for research papers and our Visual Archive of global events.", // Meta Description
  keywords: [
    "Islamic Finance Resources", // Focus Key Phrase
    "Islamic banking insights", // SEO Key Phrase
    "Noor IFS knowledge hub",
    "Shariah compliance research"
  ], // SEO Keywords
  alternates: { canonical: "/resources" }
}

export default function ResourcesPage() {
  return <ResourcesClient />
}