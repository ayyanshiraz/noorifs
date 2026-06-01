import { Metadata } from "next"
import IsBServiceClient from "../../../components/IsBServiceClient"

export const metadata: Metadata = {
  title: "Islamic Banking Cluster | Noor IFS",
  description: "Consultancy and advisory services to establish Shariah-compliant Islamic Banking operations that absorb financial shocks efficiently.",
  keywords: [
    "Islamic Banking Consulting", 
    "Establish Islamic Bank Operations", 
    "Shariah Compliant Bank Solutions",
    "Noor IFS Banking Services"
  ],
  alternates: { canonical: "/services/isb" }
}

export default function IsBServicePage() {
  return <IsBServiceClient />
}