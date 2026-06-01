"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search, BookOpen, GraduationCap, Globe, Cpu, ChevronRight, ArrowRight } from "lucide-react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function KnowledgeCenterClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    gsap.fromTo(
      ".reveal-init",
      { y: 60, opacity: 0, filter: "blur(15px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.5, stagger: 0.2, ease: "expo.out" }
    )
  }, [])

  const categories = [
    {
      title: "Islamic Economics",
      slug: "islamic-economics",
      icon: <Globe size={32} />,
      topics: ["Philosophy of Islamic Economics", "Debt in Islam", "Savings in Islam", "Economic Justice"],
      color: "from-orange-500/20 to-transparent"
    },
    {
      title: "Banking & Finance",
      slug: "banking-finance",
      icon: <GraduationCap size={32} />,
      topics: ["Riba and its Types", "Islamic Contract Structure", "Current vs Investment Accounts", "Banking Operations"],
      color: "from-[#f7941d]/20 to-transparent"
    },
    {
      title: "Trade Mechanisms",
      slug: "trade-mechanisms",
      icon: <BookOpen size={32} />,
      topics: ["Murabaha Markup Sales", "Salam Agriculture Finance", "Istisna Manufacturing", "Ijarah Leasing"],
      color: "from-gray-500/20 to-transparent"
    },
    {
      title: "Islamic FinTech",
      slug: "islamic-fintech",
      icon: <Cpu size={32} />,
      topics: ["FinTech Evolution", "Shariah Compliance in Tech", "InsureTech & RegTech", "Future Prospects"],
      color: "from-blue-500/20 to-transparent"
    }
  ]

  const filteredCategories = categories.filter(cat => 
    cat.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    cat.topics.some(topic => topic.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <main className="min-h-screen bg-white pt-24 md:pt-[120px] pb-32 overflow-hidden w-full" ref={containerRef}>
      
      <section className="max-w-[90rem] mx-auto px-6 mb-16 md:mb-24 relative">
        <div className="reveal-init relative z-10 w-full">
          <div className="flex items-center gap-3 text-[#f7941d] font-bold tracking-[0.3em] uppercase text-xs mb-6">
            <span className="w-12 h-[2px] bg-[#f7941d]" />
            The Digital Archive
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-gray-900 uppercase tracking-tighter leading-[0.95] mb-8 break-words">
            Knowledge <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-[#f7941d] to-gray-900">Center</span>
          </h1>
          
          <div className="flex items-center gap-2 text-sm font-bold tracking-widest text-gray-400 uppercase mb-12 flex-wrap">
            <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/resources" className="hover:text-[#f7941d] transition-colors">Resources</Link>
            <ChevronRight size={14} />
            <span className="text-gray-900">Knowledge Center</span>
          </div>

          <div className="max-w-2xl relative group w-full">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#f7941d] transition-colors" size={20} />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across global shariah research..."
              className="w-full bg-gray-50 border border-gray-100 py-4 sm:py-6 pl-14 sm:pl-16 pr-6 sm:pr-8 rounded-full text-base sm:text-lg text-gray-900 placeholder-gray-400 outline-none focus:ring-4 focus:ring-[#f7941d]/10 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="absolute -top-20 -right-20 w-[600px] h-[600px] border-[1px] border-gray-100 rounded-full opacity-50 pointer-events-none hidden sm:block" />
      </section>

      <section className="max-w-[90rem] mx-auto px-6 knowledge-grid w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((cat, idx) => (
              <div 
                key={cat.slug} 
                className="knowledge-card group relative bg-white border border-gray-100 p-6 sm:p-10 rounded-[2rem] sm:rounded-[2.5rem] hover:shadow-2xl transition-all duration-700 overflow-hidden w-full"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                
                <div className="relative z-10 h-full flex flex-col w-full">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-[#f7941d] group-hover:text-white transition-all duration-500 mb-8">
                    {cat.icon}
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 group-hover:translate-x-2 transition-transform duration-500">
                    {cat.title}
                  </h3>

                  <ul className="space-y-4 mb-10 flex-grow w-full">
                    {cat.topics.map((topic, tIdx) => (
                      <li key={tIdx} className="flex items-center gap-3 text-gray-500 font-medium group-hover:text-gray-700 transition-colors text-sm sm:text-base">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#f7941d] opacity-0 group-hover:opacity-100 transition-all flex-shrink-0" />
                        {topic}
                      </li>
                    ))}
                  </ul>

                  <Link 
                    href={`/resources/knowledge-center/${cat.slug}`}
                    className="inline-flex items-center gap-2 text-[#f7941d] font-bold uppercase tracking-widest text-sm hover:translate-x-2 transition-transform duration-300 w-fit"
                  >
                    <span>Access Module</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <span className="absolute bottom-[-10px] sm:bottom-[-20px] right-2 sm:right-4 text-7xl sm:text-[10rem] font-black text-gray-100 group-hover:text-[#f7941d]/5 transition-colors pointer-events-none select-none">
                  0{idx + 1}
                </span>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <p className="text-xl sm:text-2xl text-gray-400 font-light italic">No modules found matching your search...</p>
            </div>
          )}
        </div>
      </section>

      <section className="max-w-[90rem] mx-auto px-6 mt-24 md:mt-32 w-full">
        <div className="bg-gray-900 rounded-[2rem] sm:rounded-[3rem] p-8 md:p-24 text-white relative overflow-hidden w-full">
           <div className="relative z-10 max-w-3xl w-full">
             <h2 className="text-3xl md:text-6xl font-bold mb-6 sm:mb-8 leading-tight">
               Curated by the <br /> <span className="text-[#f7941d]">Worlds Leading Experts</span>
             </h2>
             <p className="text-base sm:text-xl text-gray-400 font-light leading-relaxed mb-8 sm:mb-12">
               Every document and research paper in our center is audited for Shariah compliance and academic rigor by our panel of global Islamic Finance facilitators.
             </p>
             {/* CHANGED FROM BUTTON TO NEXT.JS LINK COMPONENT */}
             <Link 
               href="/contact" 
               className="w-full sm:w-auto bg-white text-gray-900 px-8 sm:px-12 py-4 sm:py-5 rounded-full font-bold uppercase tracking-widest hover:bg-[#f7941d] hover:text-white transition-all text-xs sm:text-sm inline-block text-center"
             >
               Request Research Access
             </Link>
           </div>
           
           <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#f7941d] rounded-full blur-[150px] opacity-20 pointer-events-none" />
        </div>
      </section>

    </main>
  )
}