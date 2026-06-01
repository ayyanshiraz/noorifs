import { Metadata } from "next"
import PrivacyClient from "../../components/PrivacyClient"

export const metadata: Metadata = {
  title: "Privacy Policy | Noor Islamic Finance Solutions", // SEO Title
  description: "Read the Privacy Policy of Noor Islamic Finance Solutions to understand how we collect, use, and protect your personal data in accordance with global standards.", // Meta Description
  keywords: [
    "Privacy Policy", // Focus Key Phrase
    "Data Protection Policy", // SEO Key Phrase
    "Noor IFS privacy",
    "Islamic Finance website security",
    "Financial data protection"
  ], // SEO Keywords
  alternates: {
    canonical: "/privacy", // Slug
  },
  openGraph: {
    title: "Privacy Policy | Noor Islamic Finance Solutions",
    description: "Learn how Noor IFS protects your personal data and ensures secure interactions on our platform.",
    url: "https://yourwebsite.com/privacy", // Replace with your actual domain
    type: "website",
  }
}

export default function PrivacyPage() {
  return <PrivacyClient />
}