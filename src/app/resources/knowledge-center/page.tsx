import { Metadata } from "next"
import KnowledgeCenterClient from "../../../components/KnowledgeCenterClient"

export const metadata: Metadata = {
  title: "Islamic Finance Knowledge Center | Noor IFS", // SEO Title
  description: "Search and read scholarly articles, research papers, and academic insights covering Islamic Economics, FinTech, and trade mechanisms.", // Meta Description
  keywords: [
    "Islamic Finance Knowledge Center", // Focus Key Phrase
    "Digital Archive Shariah Research", // SEO Key Phrase
    "Islamic economics papers",
    "Islamic banking insights",
    "Trade mechanism research"
  ], // SEO Keywords
  alternates: { canonical: "/resources/knowledge-center" }
}

export default function KnowledgeCenterPage() {
  return <KnowledgeCenterClient />
}