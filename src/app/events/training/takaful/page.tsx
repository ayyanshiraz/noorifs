import { Metadata } from "next"
import TakafulTrainingClient from "../../../../components/TakafulTrainingClient"

export const metadata: Metadata = {
  title: "Takaful Training & Product Development | Noor IFS",
  description: "Participate in our two-day online training program focused on Takaful (Islamic Insurance) business models, operational mechanisms, and product development.",
  keywords: [
    "Takaful Training", // Focus Key Phrase
    "Islamic Insurance Product Development", // SEO Key Phrase
    "Shariah compliant insurance models",
    "Takaful business models",
    "General and Family Takaful"
  ],
  alternates: { canonical: "/events/training/takaful" }
}

export default function TakafulTrainingPage() {
  return <TakafulTrainingClient />
}