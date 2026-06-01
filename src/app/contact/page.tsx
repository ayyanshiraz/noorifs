import { Metadata } from "next"
import ContactClient from "../../components/ContactClient"

export const metadata: Metadata = {
  title: "Contact Us | Noor Islamic Finance Solutions", // SEO Title
  description: "Reach out to Noor Islamic Finance Solutions for expert Shariah advisory, Islamic banking consultancy, and product development services. Contact our global operations center today.", // Meta Description
  keywords: [
    "Contact Noor IFS", // Focus Key Phrase
    "Islamic finance consultation", // SEO Key Phrase
    "Shariah advisory services contact",
    "Islamic banking support",
    "Contact Islamic finance experts"
  ], // SEO Keywords
  alternates: {
    canonical: "/contact", // Slug
  },
  openGraph: {
    title: "Contact Us | Noor Islamic Finance Solutions",
    description: "Get in touch with our global operations center in Lahore, Pakistan for expert Islamic finance and Shariah advisory services.",
    url: "https://yourwebsite.com/contact", // Replace with your actual domain
    type: "website",
  }
}

export default function ContactPage() {
  return <ContactClient />
}