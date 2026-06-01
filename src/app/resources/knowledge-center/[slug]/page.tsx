import { Metadata } from "next"
import ModuleDetailClient from "../../../../components/ModuleDetailClient"

// A lightweight data map just to generate dynamic SEO tags
const getModuleMetadata = (slug: string) => {
  const modules: Record<string, { title: string, desc: string }> = {
    "islamic-economics": {
      title: "Islamic Economics Research",
      desc: "Deep dive into the foundational philosophy, debt structures, and ethical framework of Shariah-compliant financial systems."
    },
    "banking-finance": {
      title: "Banking & Finance Mechanisms",
      desc: "Explore operational mechanisms of Islamic Banks, the prohibition of Riba, and Shariah account structures."
    },
    "trade-mechanisms": {
      title: "Islamic Trade Mechanisms",
      desc: "Research covering Murabaha, Ijarah, Salam, and Istisna contracts in global Islamic commerce."
    },
    "islamic-fintech": {
      title: "Islamic FinTech Evolution",
      desc: "Insights into the digital evolution of Shariah-compliant financial services, InsureTech, and RegTech."
    }
  }
  return modules[slug]
}

// In Next.js 15+ the params must be typed as a Promise and awaited
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params
  const moduleInfo = getModuleMetadata(resolvedParams.slug)

  if (!moduleInfo) {
    return {
      title: "Module Not Found | Noor IFS"
    }
  }

  return {
    title: `${moduleInfo.title} | Noor IFS Knowledge Center`, // SEO Title
    description: moduleInfo.desc, // Meta Description
    keywords: [
      moduleInfo.title, // Focus Key Phrase
      "Shariah research paper", // SEO Key Phrase
      "Islamic finance academic insights",
      "Noor IFS scholarly articles"
    ],
    alternates: {
      canonical: `/resources/knowledge-center/${resolvedParams.slug}`,
    },
    openGraph: {
      title: `${moduleInfo.title} | Knowledge Center`,
      description: moduleInfo.desc,
      type: "article",
    }
  }
}

export default function ModuleDetailPage() {
  return <ModuleDetailClient />
}