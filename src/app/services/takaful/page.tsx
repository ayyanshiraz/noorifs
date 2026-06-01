import { Metadata } from "next"
import TakafulServiceClient from "../../../components/TakafulServiceClient"

export const metadata: Metadata = {
  title: "Takaful (Islamic Insurance) Cluster | Noor IFS",
  description: "Shariah-compliant risk mitigation and mutual cooperation frameworks. Learn how Noor IFS helps organizations implement ethical Islamic Insurance.",
  keywords: [
    "Takaful Services", 
    "Islamic Insurance Consulting", 
    "Shariah Risk Mitigation",
    "Noor IFS Takaful Products"
  ],
  alternates: { canonical: "/services/takaful" }
}

export default function TakafulServicePage() {
  return <TakafulServiceClient />
}