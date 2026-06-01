import { Metadata } from "next"
import HomeClient from "../components/HomeClient"

// ALL YOUR SEO SETTINGS GO HERE
export const metadata: Metadata = {
  title: "Noor Islamic Finance | Shariah-Compliant Growth", // SEO Title
  description: "Experience transparent, risk-sharing investments and ethical wealth management visualized through sacred mathematics.", // Meta Description
  keywords: [
    "Islamic Finance",          // Focus Key Phrase
    "Shariah-Compliant Growth", // SEO Key Phrase
    "Ethical Wealth Management",
    "Islamic Banking",
    "Sukuk",
    "Takaful",
    "Shariah Advisory"
  ], // SEO Keywords
  alternates: {
    canonical: "/", // Slug
  },
  openGraph: {
    title: "Noor Islamic Finance Solution",
    description: "Align your financial future with universal values of justice and absolute transparency.",
    url: "https://yourwebsite.com", // Replace with your actual domain
    images: [
      {
        url: "/1.webp",
        width: 1200,
        height: 630,
        alt: "Shariah-Compliant Growth and Ethical Investment Visualization", // Image Alt Text for SEO/Social Sharing
      }
    ],
    type: "website",
  }
}

export default function IslamicFinanceHome() {
  // Renders your interactive code perfectly while keeping SEO on the server
  return <HomeClient />
}