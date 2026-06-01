"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import { ChevronRight, Cookie, Info, Settings, MousePointer2, ArrowLeft } from "lucide-react"
import gsap from "gsap"

export default function CookiesClient() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(
      ".reveal-cookies",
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

  const cookieTypes = [
    {
      title: "Essential Cookies",
      description: "These are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services.",
      icon: <Settings size={24} />
    },
    {
      title: "Analytical Cookies",
      description: "These allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us know which pages are the most and least popular.",
      icon: <Info size={24} />
    },
    {
      title: "Marketing Cookies",
      description: "These may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites.",
      icon: <MousePointer2 size={24} />
    }
  ]

  return (
    <main className="min-h-screen bg-[#f8f9fa] pt-[120px] pb-32 overflow-hidden" ref={containerRef}>
      
      {/* --- BACKGROUND DECOR --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[#f7941d]/5 to-transparent" />
      </div>

      <div className="max-w-[56rem] mx-auto px-6 relative z-10">
        
        {/* --- BREADCRUMBS --- */}
        <nav className="reveal-cookies flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase mb-10">
          <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <span className="text-gray-900">Cookie Policy</span>
        </nav>

        {/* --- HEADER --- */}
        <header className="mb-16">
          <div className="reveal-cookies inline-flex items-center gap-2 px-4 py-1.5 bg-[#f7941d]/10 text-[#f7941d] rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            <Cookie size={14} />
            User Preferences
          </div>
          <h1 className="reveal-cookies text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tighter mb-6 uppercase">
            Cookie <span className="text-[#f7941d]">Policy</span>
          </h1>
          <p className="reveal-cookies text-gray-500 text-lg font-light max-w-2xl">
            This policy explains how Noor Islamic Finance Solutions uses cookies and similar technologies to recognize you when you visit our website.
          </p>
        </header>

        {/* --- CONTENT SECTIONS --- */}
        <div className="reveal-cookies space-y-12">
          
          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight mb-6">What are cookies</h2>
            <p className="text-gray-600 leading-[1.8] font-light text-lg">
              Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
            </p>
          </section>

          <div className="grid gap-8">
            {cookieTypes.map((type, idx) => (
              <section key={idx} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8">
                <div className="w-14 h-14 rounded-2xl bg-[#f7941d]/10 flex items-center justify-center text-[#f7941d] flex-shrink-0">
                  {type.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black text-gray-900 uppercase tracking-tight mb-4">{type.title}</h3>
                  <p className="text-gray-600 leading-[1.8] font-light text-lg">
                    {type.description}
                  </p>
                </div>
              </section>
            ))}
          </div>

          <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
            <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight mb-6">How to control cookies</h2>
            <p className="text-gray-600 leading-[1.8] font-light text-lg mb-6">
              You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.
            </p>
            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 inline-block">
              <p className="text-sm font-bold text-gray-900 uppercase tracking-widest">
                Most browsers allow control via settings.
              </p>
            </div>
          </section>

        </div>

        {/* --- FOOTER NAV --- */}
        <footer className="reveal-cookies mt-20 pt-10 border-t border-gray-200 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-3 text-gray-900 font-bold uppercase text-[10px] tracking-widest">
            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-[#f7941d] group-hover:text-white transition-all">
              <ArrowLeft size={16} />
            </div>
            Return Home
          </Link>
          <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">
            Noorifs 2026
          </div>
        </footer>

      </div>
    </main>
  )
}