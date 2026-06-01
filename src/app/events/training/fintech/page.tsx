import { Metadata } from "next"
import FintechTrainingClient from "../../../../components/FintechTrainingClient"

export const metadata: Metadata = {
  title: "Islamic Banking, Finance & FinTech Training | Noor IFS",
  description: "Join our comprehensive two-day online training on Islamic Banking, Finance, and FinTech operational mechanisms led by industry expert Khalil Ur Rahman.",
  keywords: [
    "Islamic FinTech Training", // Focus Key Phrase
    "Online Islamic Banking Course", // SEO Key Phrase
    "Shariah compliance in FinTech",
    "Khalil Ur Rahman Islamic Finance"
  ],
  alternates: { canonical: "/events/training/fintech" },
}

export default function FintechTrainingPage() {
  return <FintechTrainingClient />
}