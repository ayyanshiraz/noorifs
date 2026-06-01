import { Metadata } from "next"
import RegistrationClient from "../../components/RegistrationClient"

export const metadata: Metadata = {
  title: "Course Registration & Checkout | Noor Islamic Finance", // SEO Title
  description: "Register securely for Noor Islamic Finance Solutions training programs, industrial visits, and Islamic FinTech courses. Fast and encrypted checkout.", // Meta Description
  keywords: [
    "Islamic Finance Course Registration", // Focus Key Phrase
    "Secure Checkout Noor IFS", // SEO Key Phrase
    "Islamic banking training registration",
    "Takaful course checkout",
    "Noor IFS enrollment",
    "Shariah compliance course sign up"
  ], // SEO Keywords
  alternates: {
    canonical: "/registration", // Slug
  },
  openGraph: {
    title: "Course Registration & Checkout | Noor Islamic Finance",
    description: "Securely register for our Islamic Finance and Shariah-compliant training programs.",
    url: "https://yourwebsite.com/registration", // Replace with your actual domain
    images: [
      {
        url: "/registration.webp", // Ensure this path is correct
        width: 1200,
        height: 630,
        alt: "Islamic Finance Course Registration and Secure Checkout", // OpenGraph Image Alt
      }
    ],
    type: "website",
  }
}

export default function RegistrationPage() {
  return <RegistrationClient />
}