"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import { ChevronRight, Scale, Shield, AlertTriangle, Gavel, ArrowLeft } from "lucide-react"
import gsap from "gsap"

export default function TermsClient() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(
      ".reveal-terms",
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
        <nav className="reveal-terms flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase mb-10">
          <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900">Terms of Service</span>
        </nav>

        {/* --- HEADER --- */}
        <header className="mb-16">
          <div className="reveal-terms inline-flex items-center gap-2 px-4 py-1.5 bg-[#f7941d]/10 text-[#f7941d] rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            <Scale size={14} />
            Legal Agreement
          </div>
          <h1 className="reveal-terms text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tighter mb-6 uppercase">
            Terms of <span className="text-[#f7941d]">Service</span>
          </h1>
          <p className="reveal-terms text-gray-500 text-lg font-light max-w-2xl">
            Please read these terms carefully before using our platform. These rules ensure a safe and transparent environment for all our clients and partners.
          </p>
        </header>

        {/* --- CONTENT SECTIONS --- */}
        <div className="reveal-terms space-y-12">
          
          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#f7941d]/10 flex items-center justify-center text-[#f7941d]">
                <Gavel size={24} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Agreement to Terms</h2>
            </div>
            <p className="text-gray-600 leading-[1.8] font-light text-lg">
              By accessing the website at noorifs.com, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#f7941d]/10 flex items-center justify-center text-[#f7941d]">
                <Shield size={24} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Intellectual Property</h2>
            </div>
            <p className="text-gray-600 leading-[1.8] font-light text-lg mb-6">
              The materials contained in this website are protected by applicable copyright and trademark law. Noor Islamic Finance Solutions grants you a limited license to access the content for personal and non-commercial use. You must not:
            </p>
            <ul className="grid gap-4">
              {[
                "Modify or copy any high end digital assets",
                "Use materials for any commercial purpose",
                "Attempt to decompile any software on the site",
                "Remove any copyright or proprietary notations"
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
                <AlertTriangle size={24} />
              </div>
              <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Limitations</h2>
            </div>
            <p className="text-gray-600 leading-[1.8] font-light text-lg">
              In no event shall Noor Islamic Finance Solutions or its suppliers be liable for any damages arising out of the use or inability to use the materials on the website. This includes, without limitation, damages for loss of data or profit, or due to business interruption. Because some jurisdictions do not allow limitations on implied warranties, these limitations may not apply to you.
            </p>
          </section>

          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight mb-6">Governing Law</h2>
            <p className="text-gray-600 leading-[1.8] font-light text-lg">
              These terms and conditions are governed by and construed in accordance with the laws of Pakistan. You irrevocably submit to the exclusive jurisdiction of the courts in that location for any dispute related to these terms or your use of the website.
            </p>
          </section>

        </div>

        {/* --- FOOTER NAV --- */}
        <footer className="reveal-terms mt-20 pt-10 border-t border-gray-200 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3 text-gray-900 font-bold uppercase text-[10px] tracking-widest">
            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-[#f7941d] group-hover:text-white transition-all">
              <ArrowLeft size={16} />
            </div>
            Return Home
          </Link>
          <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">
            Version 1.0.2
          </div>
        </footer>

      </div>
    </main>
  )
}