import { Metadata } from "next"
import WebinarsClient from "../../../components/WebinarsClient"

export const metadata: Metadata = {
  title: "Free Islamic Finance Webinars | Noor IFS",
  description: "Join our global network of scholars and industry leaders in upcoming free interactive online webinars focused on Islamic Banking and Shariah compliance.",
  keywords: [
    "Islamic Finance Webinars", // Focus Key Phrase
    "Free Shariah Compliance Training Online", // SEO Key Phrase
    "Noor IFS interactive sessions",
    "Islamic economics online seminars"
  ],
  alternates: { canonical: "/events/webinar" },
}

export default function WebinarsPage() {
  return <WebinarsClient />
}