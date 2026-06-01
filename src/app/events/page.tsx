import { Metadata } from "next"
import EventsClient from "../../components/EventsClient"

export const metadata: Metadata = {
  title: "Events & Programs | Noor Islamic Finance",
  description: "Discover upcoming Islamic Finance events, Shariah-compliant training programs, industrial exposure visits, and free educational webinars.",
  keywords: [
    "Islamic Finance Events", // Focus Key Phrase
    "Shariah-compliant training programs", // SEO Key Phrase
    "Islamic banking webinars",
    "Noor IFS industrial visits",
    "Finance education programs"
  ],
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Events & Programs | Noor Islamic Finance",
    description: "Discover upcoming Islamic Finance events and training programs.",
    type: "website",
  }
}

export default function EventsPage() {
  return <EventsClient />
}