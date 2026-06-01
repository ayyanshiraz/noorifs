"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChevronRight, Building2 } from "lucide-react"

export default function TakafulTrainingClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftPinRef = useRef<HTMLDivElement>(null)
  const rightScrollRef = useRef<HTMLDivElement>(null)
  const tabContentRef = useRef<HTMLDivElement>(null)
  const magneticBtn1Ref = useRef<HTMLAnchorElement>(null)
  const magneticBtn2Ref = useRef<HTMLAnchorElement>(null)

  const [activeTab, setActiveTab] = useState("Overview")

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    gsap.fromTo(
      ".reveal-init",
      { y: 50, opacity: 0, filter: "blur(10px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.15, ease: "power3.out" }
    )

    const applyMagneticEffect = (ref: React.RefObject<HTMLAnchorElement | null>) => {
      if (!ref.current) return
      if (window.matchMedia("(pointer: coarse)").matches) return

      const el = ref.current
      
      const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "elastic.out(1, 0.3)" })
      const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "elastic.out(1, 0.3)" })

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect()
        const relX = e.clientX - rect.left
        const relY = e.clientY - rect.top
        xTo((relX - rect.width / 2) * 0.3)
        yTo((relY - rect.height / 2) * 0.3)
      })

      el.addEventListener("mouseleave", () => {
        xTo(0); yTo(0)
      })
    }

    applyMagneticEffect(magneticBtn1Ref)
    applyMagneticEffect(magneticBtn2Ref)

    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px)", () => {
      if (leftPinRef.current && rightScrollRef.current) {
        ScrollTrigger.create({
          trigger: rightScrollRef.current,
          start: "top top+=120", 
          end: "bottom bottom", 
          pin: leftPinRef.current,
          pinSpacing: false,
        })
      }
    })

    return () => mm.revert()
  }, [])

  useEffect(() => {
    if (!tabContentRef.current) return
    const elements = tabContentRef.current.querySelectorAll(".tab-anim")
    
    gsap.fromTo(elements,
      { y: 40, opacity: 0, filter: "blur(10px)", rotationX: -30, transformPerspective: 1000 },
      { 
        y: 0, opacity: 1, filter: "blur(0px)", rotationX: 0, 
        duration: 0.8, stagger: 0.03, ease: "back.out(1.2)",
        onComplete: () => {
          ScrollTrigger.refresh()
        }
      }
    )
  }, [activeTab])

  return (
    <main className="min-h-screen bg-[#f8f9fa] pt-[72px]" ref={containerRef}>
      
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-[90rem] mx-auto px-6 reveal-init">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 uppercase tracking-wider max-w-4xl leading-tight">
            TWO DAYS TRAINING ON TAKAFUL (ISLAMIC INSURANCE) AND TAKAFUL PRODUCT DEVELOPMENT
          </h1>
        </div>
      </section>

      <div className="max-w-[90rem] mx-auto px-6 pt-6 reveal-init">
        <div className="flex items-center flex-wrap text-xs font-bold tracking-widest text-[#f7941d] uppercase gap-2">
          <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <ChevronRight size={14} className="text-gray-400" />
          <Link href="/events/training" className="hover:text-gray-900 transition-colors">Training Programmes</Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-gray-900 line-clamp-1">Two Days Training on Takaful</span>
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto px-6 pt-10 pb-32 md:pb-48 flex flex-col lg:flex-row gap-12 lg:gap-20 relative items-start">
        
        <div className="w-full lg:w-[40%] relative">
          <div ref={leftPinRef} className="flex flex-col gap-8 w-full z-10">
            <div className="reveal-init flex items-center gap-4 text-xs font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-4">
              <span>By Noorifs</span>
              <span>August 6, 2021</span>
            </div>

            <h2 className="reveal-init text-4xl md:text-[2.75rem] font-bold text-gray-800 leading-[1.2] tracking-tight">
              Two Days Training on Takaful (Islamic Insurance) and Takaful Product Development
              <span className="block mt-2 text-gray-800 text-3xl font-normal">(Online Training)</span>
            </h2>

            <div className="reveal-init text-gray-600 text-sm mt-[-10px]">
              <p>27-28 August, 2021</p>
              <p>Online Training</p>
            </div>

            <div className="reveal-init flex flex-col sm:flex-row gap-4 mt-6">
              <Link href="/registration" ref={magneticBtn1Ref} className="bg-[#f7941d] hover:bg-[#df861a] text-white px-8 py-4 rounded-full font-semibold text-xs uppercase tracking-widest text-center transition-colors inline-block">
                Register for the course
              </Link>
              <Link href="#" ref={magneticBtn2Ref} className="bg-[#f7941d] hover:bg-[#df861a] text-white px-8 py-4 rounded-full font-semibold text-xs uppercase tracking-widest text-center transition-colors inline-block">
                Download Brochure
              </Link>
            </div>

            <div className="reveal-init grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="text-xl font-normal text-gray-800 mb-4">Course Director</h3>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 relative">
                      <Image src="/Events/owner.webp" alt="Course Director" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-50" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Presented by:</p>
                    <p className="text-sm text-gray-500">Noor Islamic Finance Solutions</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-normal text-gray-800 mb-4">Education Partners</h3>
                <div className="flex items-center">
                  <div className="text-[#f7941d] font-black text-xl leading-none flex items-center gap-2">
                    <Building2 size={28} /> NOOR
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref={rightScrollRef} className="w-full lg:w-[60%] flex flex-col pb-32">
          
          {/* Scrollbar hidden across all browsers using Tailwind Arbitrary Variants */}
          <div className="reveal-init flex overflow-x-auto gap-2 mb-4 bg-white p-2 rounded-[2rem] shadow-sm border border-gray-100 w-full max-w-3xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {["Overview", "Contents", "Venue", "Course Fee"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 md:px-8 py-3 text-center text-[15px] font-bold rounded-xl shadow-sm whitespace-nowrap transition-colors duration-300 ${
                  activeTab === tab ? "bg-gray-50 text-gray-900" : "bg-[#f7941d] text-white hover:bg-[#df861a]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div ref={tabContentRef} className="bg-[#f8f9fa] pt-6 min-h-[600px]">
            
            {activeTab === "Overview" && (
              <div className="flex flex-col gap-6">
                <h3 className="tab-anim text-[2rem] font-bold text-gray-800 mb-2">Overview</h3>
                <div className="space-y-4 text-gray-500 leading-[1.8] font-light text-[15px]">
                  <p className="tab-anim">This training presents Takaful, Takaful Business Models and Takaful Product Development and other related topics with the latest trends in the field of Takaful (Islamic Insurance) industry. Islamic Financial industry is growing exponentially around the globe due to its distinguishing features of sustainability. Islamic finance emerging phenomenon not only fuel the sustainable economic growth rather it helps to eradicate the poverty from the society and enables people to uplift their lives. Due to its emergence, the industry needs right skilled human resources to make it more visible.</p>
                  <p className="tab-anim">Keeping in view importance of Islamic finance industry, we have Two Days interactive training program that will provide great learning to understand the origin, evolution and contemporary practices of Takaful with its business models. The course will focus on the Takaful and its working mechanism, product development, Takaful marketing etc. to enrich the relevant skills which will enable you to penetrate in the emerging and growing market.</p>
                </div>

                <h4 className="tab-anim text-2xl font-bold text-gray-800 mt-4">Who Should Attend</h4>
                <p className="tab-anim text-gray-500 leading-[1.8] font-light text-[15px]">This course is ideal for Insurance employees, Insurance companies top management, and the banking and finance student who want to get familiar with the new phenomenon in order to participate the Islamic finance (specifically Takaful) market.</p>

                <h4 className="tab-anim text-2xl font-bold text-gray-800 mt-4">Benefits of Attending</h4>
                <ul className="tab-anim list-disc pl-5 space-y-2 text-gray-500 font-light text-[15px]">
                  <li>To explore Takaful working mechanism</li>
                  <li>Enrich the understanding of Takaful products structure</li>
                  <li>Organizational sustainable financial growth</li>
                  <li>To learn about the business models working</li>
                </ul>

                <div className="tab-anim relative w-full max-w-md aspect-[16/10] overflow-hidden shadow-sm mt-6">
                  <Image src="/Events/e3.webp" alt="Takaful Islamic Insurance Training" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
                </div>

                <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-8 pt-4 border-t border-gray-200">
                  <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Register for the course
                  </Link>
                  <Link href="#" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Download Brochure
                  </Link>
                </div>
              </div>
            )}
            
            {activeTab === "Contents" && (
              <div className="flex flex-col gap-6">
                <h3 className="tab-anim text-[2rem] font-bold text-gray-800 mb-2">Tentative Contents/Agenda</h3>
                <p className="tab-anim text-gray-500 italic text-[15px]">Two Days Specialized Online Training on Takaful (Islamic Insurance) and Takaful Product Development on 27-28 Aug, 2021</p>
                
                {[
                  { title: "Introduction & Past – Present – Future", items: ["Definition & Fundamental Principles", "Difference in Concept & Difference in Contract", "Early practices", "Takaful practice through the ages", "Evolution during the seventies", "Formation of first Takaful companies", "Future Prospects of Takaful Business"] },
                  { title: "Features of Islamic Finance", items: ["Prohibition of Riba (Interest)", "Prohibition of Gharar (uncertainty)", "Prohibition of Maysir (Gambling)", "Unlawful Goods and Services", "Sources of Law and Islamic Commercial Law", "Judicial Opinion and Fatwas"] },
                  { title: "Takaful Business Models", items: ["The Mudaraba Model", "Structure of Mudarabah Takaful Model", "Mechanism of Mudarabah Takaful Model", "The Wakala Model", "Structure of Wakala Takaful Model", "Mechanism of Wakala Takaful Model", "Hybrid Model", "Structure of Mudarabah Takaful Model", "Mechanism of Mudarabah Takaful Model"] },
                  { title: "Takaful Products", items: ["General Takaful", "Structure of General Takaful (Wakala Model)", "Mechanism of General Takaful", "General Takaful Products", "Family Takaful", "Structure of Family Takaful", "Mechanism of Family Takaful Model", "Family Takaful Products"] },
                  { title: "Takaful Documents", items: ["Proposal form", "Participants Membership Documents", "Claims procedures", "Surplus sharing mechanism"] },
                  { title: "Re-Takaful", items: ["Background", "Current Key players", "Constraints and Issues", "Recent development"] },
                  { title: "Banca Takaful", items: ["Concept of one stop shop & Financial Super Market", "Types of Banca Takaful products", "Need to tailor certain products", "Integration issues", "Regulatory issues & need for disclosure", "Banca Takaful marketing"] },
                  { title: "Takaful Differences", items: ["Major Differences between Takaful and Insurance"] },
                  { title: "Takaful Worldwide", items: ["Statistics", "Global Takaful growth", "Future prospects", "Conclusion"] },
                  { title: "Takaful Marketing", items: ["Creating Awareness", "Offer vs Sales", "Market Conduct", "Follow ups", "Client serving & client retention"] }
                ].map((section, idx) => (
                  <div key={idx} className="tab-anim space-y-2">
                    <h4 className="font-bold text-gray-800 underline underline-offset-4 decoration-gray-300">{section.title}</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-500 font-light text-[15px]">
                      {section.items.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                ))}

                <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-8 pt-4 border-t border-gray-200">
                  <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Register for the course
                  </Link>
                  <Link href="#" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Download Brochure
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "Venue" && (
              <div className="flex flex-col gap-6">
                <h3 className="tab-anim text-[2rem] font-bold text-gray-800 mb-2">Venue</h3>
                <h4 className="tab-anim text-[1.75rem] font-normal text-gray-800">Online Training</h4>
                <p className="tab-anim text-gray-500 text-[15px] font-bold mt-2">Online Training</p>
                <div className="tab-anim text-gray-500 text-[15px] space-y-2 mt-4">
                  <p>Tel: +92 321 414 9969</p>
                  <p>EMail: info@noorifs.com</p>
                </div>
                
                <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-8 pt-4 border-t border-gray-200">
                  <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Register for the course
                  </Link>
                  <Link href="#" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Download Brochure
                  </Link>
                </div>
              </div>
            )}

            {activeTab === "Course Fee" && (
              <div className="flex flex-col gap-6">
                <h3 className="tab-anim text-[2rem] font-bold text-gray-800 mb-6">Course Fees</h3>
                
                <div className="tab-anim grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
                  <div className="border border-gray-100 rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-[#a3b8c2] text-white font-semibold py-3 px-4">Date</div>
                    <div className="bg-white text-gray-600 py-4 px-4 font-light">27—28 August, 2021</div>
                  </div>
                  <div className="border border-gray-100 rounded-lg overflow-hidden shadow-sm">
                    <div className="bg-[#a3b8c2] text-white font-semibold py-3 px-4">Discounted Fee</div>
                    <div className="bg-white text-gray-600 py-4 px-4 font-light">USD 150 (Net)</div>
                  </div>
                </div>

                <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-8 pt-4 border-t border-gray-200">
                  <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Register for the course
                  </Link>
                  <Link href="#" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Download Brochure
                  </Link>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </div>
    </main>
  )
}