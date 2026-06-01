import { Metadata } from "next"
import SAAServiceClient from "../../../components/SAAServiceClient"

export const metadata: Metadata = {
  title: "Shariah Advisory and Audit | Noor IFS",
  description: "Ensure smooth operations and Shariah compliance within your financial institution through Noor IFS Advisory and Audit (SAA) services.",
  keywords: [
    "Shariah Advisory Services", 
    "Islamic Finance Audit", 
    "Shariah Compliance Checking",
    "Islamic Financial Institution Auditing"
  ],
  alternates: { canonical: "/services/saa" }
}

export default function SAAServicePage() {
  return <SAAServiceClient />
}