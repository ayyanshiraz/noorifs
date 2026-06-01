"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import { ChevronRight, ShieldCheck, Lock, Eye, FileText, ArrowLeft } from "lucide-react"
import gsap from "gsap"

export default function PrivacyClient() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(
      ".reveal-privacy",
      { y: 30, opacity: 0, filter: "blur(8px)" },
      { 
        y: 0, 
        opacity: 1, 
        filter: "blur(0px)", 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "power2.out" 
      }
    )
  }, [])

  return (
    <main className="min-h-screen bg-[#f8f9fa] pt-[120px] pb-32 overflow-hidden" ref={containerRef}>
      
      {/* --- BACKGROUND DECOR --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[#f7941d]/5 to-transparent" />
      </div>

      <div className="max-w-[56rem] mx-auto px-6 relative z-10">
        
        {/* --- BREADCRUMBS --- */}
        <nav className="reveal-privacy flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase mb-10">
          <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900">Privacy Policy</span>
        </nav>

        {/* --- HEADER --- */}
        <header className="mb-16">
          <div className="reveal-privacy inline-flex items-center gap-2 px-4 py-1.5 bg-[#f7941d]/10 text-[#f7941d] rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            <ShieldCheck size={14} />
            Data Protection
          </div>
          <h1 className="reveal-privacy text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tighter mb-6 uppercase">
            Privacy <span className="text-[#f7941d]">Policy</span>
          </h1>
          <p className="reveal-privacy text-gray-500 text-lg font-light max-w-2xl">
            Your privacy is of paramount importance to us. This document outlines how we collect, use, and protect your personal data in accordance with global standards.
          </p>
        </header>

        {/* --- CONTENT SECTIONS --- */}
        <div className="reveal-privacy space-y-12">
          
          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#f7941d]/10 flex items-center justify-center text-[#f7941d]">
                <FileText size={24} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Introduction</h2>
            </div>
            <p className="text-gray-600 leading-[1.8] font-light text-lg">
              Noor Islamic Finance Solutions operates the website located at noorifs.com. This policy explains our practices regarding the collection and disclosure of personal information we receive from users of the site. We use your personal information only for providing and improving the site and our financial consultancy services.
            </p>
          </section>

          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#f7941d]/10 flex items-center justify-center text-[#f7941d]">
                <Eye size={24} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Information Collection</h2>
            </div>
            <p className="text-gray-600 leading-[1.8] font-light text-lg mb-6">
              While using our site, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you. This may include, but is not limited to:
            </p>
            <ul className="grid gap-4">
              {[
                "Full name and professional title",
                "Contact information including email address",
                "Demographic information such as preferences",
                "Other information relevant to client inquiries"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-600">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#f7941d] mt-2.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#f7941d]/10 flex items-center justify-center text-[#f7941d]">
                <Lock size={24} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Data Security</h2>
            </div>
            <p className="text-gray-600 leading-[1.8] font-light text-lg">
              The security of your personal information is important to us, but remember that no method of transmission over the internet, or method of electronic storage, is 100 percent secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security. We implement advanced encryption and restricted access protocols to safeguard all financial data.
            </p>
          </section>

          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight mb-6">Contact Details</h2>
            <p className="text-gray-600 leading-[1.8] font-light text-lg mb-8">
              If you have any questions about this Privacy Policy, please contact us via the following details:
            </p>
            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
              <p className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                Email: info@noorifs.com
              </p>
              <p className="text-sm font-bold text-gray-900 uppercase tracking-widest mt-2">
                Location: Lahore, Pakistan
              </p>
            </div>
          </section>

        </div>

        {/* --- FOOTER NAV --- */}
        <footer className="reveal-privacy mt-20 pt-10 border-t border-gray-200 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3 text-gray-900 font-bold uppercase text-[10px] tracking-widest">
            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-[#f7941d] group-hover:text-white transition-all">
              <ArrowLeft size={16} />
            </div>
            Return Home
          </Link>
          <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">
            Last Updated: May 2026
          </div>
        </footer>

      </div>
    </main>
  )
}