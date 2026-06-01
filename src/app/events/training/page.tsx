import { Metadata } from "next"
import TrainingProgramsClient from "../../../components/TrainingProgramsClient"

export const metadata: Metadata = {
  title: "Islamic Finance Training Programs | Noor IFS",
  description: "Browse our specialized training programs covering Takaful, Islamic FinTech, and comprehensive Islamic Banking operations.",
  keywords: [
    "Islamic Finance Training", // Focus Key Phrase
    "Takaful certification programs", // SEO Key Phrase
    "Islamic FinTech courses",
    "Shariah compliance training",
    "Noor IFS programs"
  ],
  alternates: { canonical: "/events/training" },
  openGraph: {
    title: "Islamic Finance Training Programs | Noor IFS",
    type: "website",
  }
}

export default function TrainingProgramsPage() {
  return <TrainingProgramsClient />
}