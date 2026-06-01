import { Metadata } from "next"
import TermsClient from "../../components/TermsClient"

export const metadata: Metadata = {
  title: "Terms of Service | Noor Islamic Finance Solutions", // SEO Title
  description: "Read the Terms of Service for Noor Islamic Finance Solutions. Review our legal agreements, intellectual property guidelines, and platform limitations.", // Meta Description
  keywords: [
    "Terms of Service", // Focus Key Phrase
    "Noor IFS Legal Agreement", // SEO Key Phrase
    "Noor IFS Terms",
    "Intellectual Property",
    "Islamic Finance Platform Rules"
  ], // SEO Keywords
  alternates: {
    canonical: "/terms", // Slug
  },
  openGraph: {
    title: "Terms of Service | Noor Islamic Finance Solutions",
    description: "Review the legal agreements and terms of use for the Noor IFS platform.",
    url: "https://yourwebsite.com/terms", // Replace with your actual domain
    type: "website",
  }
}

export default function TermsPage() {
  return <TermsClient />
}