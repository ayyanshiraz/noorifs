import { Metadata } from "next"
import CookiesClient from "../../components/CookiesClient"

export const metadata: Metadata = {
  title: "Cookie Policy | Noor Islamic Finance Solutions", // SEO Title
  description: "Read the Cookie Policy for Noor Islamic Finance Solutions to understand how we use essential, analytical, and marketing cookies to improve your user experience.", // Meta Description
  keywords: [
    "Cookie Policy", // Focus Key Phrase
    "Noor IFS Cookie Policy", // SEO Key Phrase
    "Website Data Privacy",
    "User Preferences",
    "Islamic Finance Website Security"
  ], // SEO Keywords
  alternates: {
    canonical: "/cookies", // Slug
  },
  openGraph: {
    title: "Cookie Policy | Noor Islamic Finance Solutions",
    description: "Understand how Noor IFS uses cookies to enhance your browsing experience.",
    url: "https://yourwebsite.com/cookies", // Replace with your actual domain
    type: "website",
  }
}

export default function CookiesPage() {
  return <CookiesClient />
}