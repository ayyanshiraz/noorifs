import { Metadata } from "next"
import IMFCServiceClient from "../../../components/IMFCServiceClient"

export const metadata: Metadata = {
  title: "Islamic Microfinance Cluster | Noor IFS",
  description: "Innovative Islamic Microfinance product development and consulting to eradicate poverty and enhance financial inclusion globally.",
  keywords: [
    "Islamic Microfinance Services", 
    "Shariah Compliant Microfinance", 
    "Financial Inclusion Consulting",
    "Poverty Eradication Islamic Finance"
  ],
  alternates: { canonical: "/services/imfc" }
}

export default function IMFCServicePage() {
  return <IMFCServiceClient />
}