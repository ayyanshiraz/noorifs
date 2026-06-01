import { Metadata } from "next"
import SukukServiceClient from "../../../components/SukukServiceClient"

export const metadata: Metadata = {
  title: "Sukuk & Islamic Bonds Cluster | Noor IFS",
  description: "Drive sustainable infrastructure growth with Noor IFS Sukuk advisory. We open Shariah-compliant avenues for investors and the Islamic finance industry.",
  keywords: [
    "Sukuk Structuring", 
    "Islamic Bonds Advisory", 
    "Shariah Compliant Infrastructure Growth",
    "Islamic Capital Markets"
  ],
  alternates: { canonical: "/services/sukuk" }
}

export default function SukukServicePage() {
  return <SukukServiceClient />
}