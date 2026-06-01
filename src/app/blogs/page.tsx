import { Metadata } from "next"
import BlogsClient from "../../components/BlogsClient"

export const metadata: Metadata = {
  title: "Industry Insights & Blogs | Noor Islamic Finance Solutions",
  description: "Stay updated with the latest news, regulatory updates, and strategic insights in the global Islamic banking and Shariah-compliant finance industry.",
  keywords: [
    "Islamic Finance News",
    "Shariah Compliance Updates",
    "Islamic Banking Trends",
    "Noor IFS Insights",
    "Takaful Market News",
    "Sukuk Updates"
  ],
  alternates: {
    canonical: "/blogs",
  },
  openGraph: {
    title: "Industry Insights & Blogs | Noor IFS",
    description: "Read our latest articles on Islamic banking growth, Shariah governance, and ethical financial strategies.",
    type: "website",
  }
}

export default function BlogsPage() {
  return <BlogsClient />
}