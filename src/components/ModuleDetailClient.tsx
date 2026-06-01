"use client"

import React, { useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, BookText, ChevronRight } from "lucide-react"
import gsap from "gsap"

const moduleData: any = {
  "islamic-economics": {
    title: "Islamic Economics",
    desc: "The foundational philosophy and ethical framework of Shariah-compliant financial systems.",
    sections: [
      {
        head: "The Philosophy of Islamic Economics",
        content: "Understanding the core principles that separate Islamic systems from conventional ones, focusing on justice, equity, and the circulation of wealth."
      },
      {
        head: "Debt and Savings in Islam",
        content: "Scholarly insights into the treatment of personal and commercial debt, and the encouragement of ethical savings."
      }
    ]
  },
  "banking-finance": {
    title: "Banking & Finance",
    desc: "Operational mechanisms of modern Islamic Banks and financial institutions.",
    sections: [
      {
        head: "Riba and Its Prohibition",
        content: "Detailed research on why Riba (interest) is prohibited and the mathematical alternatives used in modern banking."
      },
      {
        head: "Islamic Account Structures",
        content: "Analysis of Current, Savings, and Investment accounts under Mudarabah and Wakala models."
      }
    ]
  },
  "trade-mechanisms": {
    title: "Trade Mechanisms",
    desc: "The contract structures that power global Islamic commerce.",
    sections: [
      {
        head: "Murabaha & Markup Sales",
        content: "Mechanism of cost-plus-profit transactions used for asset financing."
      },
      {
        head: "Ijarah (Islamic Leasing)",
        content: "The structure of lease-to-own and simple operating leases for vehicles and machinery."
      },
      {
        head: "Salam & Istisna",
        content: "Specialized trade contracts for agriculture and manufacturing financing."
      }
    ]
  },
  "islamic-fintech": {
    title: "Islamic FinTech",
    desc: "The digital evolution of Shariah-compliant financial services.",
    sections: [
      {
        head: "Evolution of Shariah FinTech",
        content: "Tracing the origin and growth of digital wallets, crowdfunding, and blockchain in Islamic Finance."
      },
      {
        head: "InsureTech & RegTech",
        content: "How technology is streamlining Takaful operations and ensuring automated Shariah compliance."
      }
    ]
  }
}

export default function ModuleDetailClient() {
  const { slug } = useParams()
  const data = moduleData[slug as string]

  useEffect(() => {
    gsap.fromTo(".reveal-init", 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
    )
  }, [slug])

  if (!data) return <div className="pt-32 text-center">Module not found</div>

  return (
    <main className="min-h-screen bg-gray-50 pt-[120px] pb-32">
      <div className="max-w-[70rem] mx-auto px-6">
        
        <Link href="/resources/knowledge-center" className="inline-flex items-center gap-2 text-gray-400 hover:text-[#f7941d] transition-colors font-bold uppercase text-xs tracking-widest mb-12">
          <ArrowLeft size={16} /> Back to Archive
        </Link>

        <div className="reveal-init mb-20">
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter mb-6">
            {data.title}
          </h1>
          <p className="text-2xl text-gray-500 font-light max-w-3xl leading-relaxed">
            {data.desc}
          </p>
        </div>

        <div className="space-y-8">
          {data.sections.map((section: any, idx: number) => (
            <div key={idx} className="reveal-init bg-white p-10 md:p-16 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12">
              <div className="md:w-1/3">
                <div className="flex items-center gap-3 text-[#f7941d] mb-6">
                  <BookText size={24} />
                  <span className="font-black text-lg">0{idx + 1}</span>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                  {section.head}
                </h2>
              </div>
              
              <div className="md:w-2/3 border-l border-gray-100 md:pl-12">
                <p className="text-xl text-gray-600 font-light leading-relaxed mb-8">
                  {section.content}
                </p>
                <button className="flex items-center gap-3 text-gray-900 font-bold uppercase text-xs tracking-widest hover:text-[#f7941d] transition-colors">
                  Download Research Paper <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal-init mt-20 bg-gray-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden">
           <div className="relative z-10 text-center">
              <h3 className="text-3xl font-bold mb-6">Want to deep dive into this topic?</h3>
              <p className="text-gray-400 mb-10 max-w-xl mx-auto">Our experts provide dedicated corporate training sessions for organizations looking to implement these Shariah mechanisms.</p>
              <Link href="/contact" className="inline-block bg-[#f7941d] text-white px-12 py-5 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-transform">
                Book a Training
              </Link>
           </div>
        </div>

      </div>
    </main>
  )
}