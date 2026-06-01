import { Metadata } from "next"
import JoinUsClient from "../../components/JoinUsClient"

export const metadata: Metadata = {
  title: "Join Us | Careers & Partnerships | Noor IFS", // SEO Title
  description: "Shape the future of ethical finance. Join Noor Islamic Finance Solutions as a Global Facilitator, Corporate Partner, Academic Contributor, or explore career opportunities.", // Meta Description
  keywords: [
    "Join Noor IFS", // Focus Key Phrase
    "Islamic Finance Careers", // SEO Key Phrase
    "Shariah Scholar Opportunities",
    "Islamic FinTech Jobs",
    "Corporate Partnerships Islamic Banking",
    "Academic Contributors Finance"
  ], // SEO Keywords
  alternates: {
    canonical: "/join", // Slug
  },
  openGraph: {
    title: "Join Us | Careers & Partnerships | Noor IFS",
    description: "Shape the future of ethical finance as a Global Facilitator, Corporate Partner, or Academic Contributor.",
    url: "https://yourwebsite.com/join", // Replace with your actual domain
    type: "website",
  }
}

export default function JoinUsPage() {
  return <JoinUsClient />
}