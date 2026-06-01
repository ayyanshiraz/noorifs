import { Metadata } from "next"
import IFPDServiceClient from "../../../components/IFPDServiceClient"

export const metadata: Metadata = {
  title: "Islamic Finance Policy Development | Noor IFS", // SEO Title
  description: "Consultancy and advisory services for governments and regulators for the development and implementation of Islamic finance policy and Shariah Governance.", // Meta Description
  keywords: [
    "Islamic Finance Policy Development", // Focus Key Phrase
    "Shariah Governance Structure", // SEO Key Phrase
    "Islamic Finance Regulators Advisory",
    "Islamic Finance Consulting Services"
  ], // SEO Keywords
  alternates: { canonical: "/services/ifpd" }
}

export default function IFPDServicePage() {
  return <IFPDServiceClient />
}