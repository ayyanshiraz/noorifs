import { Metadata } from "next"
import GalleryClient from "../../../components/GalleryClient"

export const metadata: Metadata = {
  title: "Visual Archive & Picture Gallery | Noor IFS", // SEO Title
  description: "Browse the Noor Islamic Finance Solutions visual archive containing images from our global training sessions, industrial visits, and FinTech workshops.", // Meta Description
  keywords: [
    "Islamic Finance Picture Gallery", // Focus Key Phrase
    "Noor IFS Visual Archive", // SEO Key Phrase
    "Takaful training images",
    "Islamic banking events gallery"
  ], // SEO Keywords
  alternates: { canonical: "/resources/gallery" }
}

export default function GalleryPage() {
  return <GalleryClient />
}