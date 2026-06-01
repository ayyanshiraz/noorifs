import { Metadata } from "next"
import AboutClient from "../../components/AboutClient"

// ALL YOUR SEO SETTINGS FOR THE ABOUT PAGE
export const metadata: Metadata = {
  title: "About Us | Noor Islamic Finance Solutions", // SEO Title
  description: "Learn about Noor Islamic Finance Solutions (IFS). We provide expert Shariah advisory, Islamic banking consultancy, product development, and training for sustainable business growth.", // Meta Description
  keywords: [
    "Islamic Finance Solutions", // Focus Key Phrase
    "Shariah Advisory",          // SEO Key Phrase
    "Islamic banking consultancy",
    "Product Development in Islamic Finance",
    "Takaful and Sukuk consulting",
    "Noor IFS management",
    "Ethical financial growth"
  ], // SEO Keywords
  alternates: {
    canonical: "/about", // Slug / Canonical URL
  },
  openGraph: {
    title: "About Us | Noor Islamic Finance Solutions",
    description: "Guiding you towards ethical financial growth with deep-rooted Shariah-compliant expertise and visionary strategies.",
    url: "https://yourwebsite.com/about", // Replace with your actual domain
    images: [
      {
        url: "/about/a1.webp",
        width: 1200,
        height: 630,
        alt: "About Noor Islamic Finance Solutions - Shariah Advisory", // Img Alt Text for OpenGraph
      }
    ],
    type: "website",
  }
}

export default function AboutPage() {
  return <AboutClient />
}