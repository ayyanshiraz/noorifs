"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChevronRight, Building2 } from "lucide-react"

export default function IndustrialExposureVisitsClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftPinRef = useRef<HTMLDivElement>(null)
  const rightScrollRef = useRef<HTMLDivElement>(null)
  const tabContentRef = useRef<HTMLDivElement>(null)
  const magneticBtn1Ref = useRef<HTMLAnchorElement>(null)
  const magneticBtn2Ref = useRef<HTMLAnchorElement>(null)

  const [activeTab, setActiveTab] = useState("Overview")

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    // 1. Initial Page Load Animation
    gsap.fromTo(
      ".reveal-init",
      { y: 50, opacity: 0, filter: "blur(10px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.15, ease: "power3.out" }
    )

    // 2. Magnetic Button Logic
    const applyMagneticEffect = (ref: React.RefObject<HTMLAnchorElement | null>) => {
      if (!ref.current) return
      
      // FIX: Disable magnetic effect on touch devices to prevent mobile scrolling bugs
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
        xTo(0)
        yTo(0)
      })
    }

    applyMagneticEffect(magneticBtn1Ref)
    applyMagneticEffect(magneticBtn2Ref)

    // 3. GSAP Pinning for robust sticky behavior
    const mm = gsap.matchMedia()
    mm.add("(min-width: 1024px)", () => {
      if (leftPinRef.current && rightScrollRef.current) {
        ScrollTrigger.create({
          trigger: rightScrollRef.current,
          start: "top top+=120", 
          end: "bottom bottom", 
          pin: leftPinRef.current,
          pinSpacing: false, // Prevents GSAP from adding extra height, keeping layout intact
        })
      }
    })

    return () => mm.revert()
  }, [])

  // 4. Tab Transition Animation & Scroll Refresh
  useEffect(() => {
    if (!tabContentRef.current) return
    
    const elements = tabContentRef.current.querySelectorAll(".tab-anim")
    
    gsap.fromTo(elements,
      { y: 40, opacity: 0, filter: "blur(10px)", rotationX: -30, transformPerspective: 1000 },
      { 
        y: 0, 
        opacity: 1, 
        filter: "blur(0px)", 
        rotationX: 0, 
        duration: 0.8, 
        stagger: 0.03,
        ease: "back.out(1.2)",
        onComplete: () => {
          // Force ScrollTrigger to recalculate heights when tab content changes
          ScrollTrigger.refresh()
        }
      }
    )
  }, [activeTab])

  return (
    <main className="min-h-screen bg-[#f8f9fa] pt-[72px]" ref={containerRef}>
      
      {/* --- SUPER HEADER --- */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-[90rem] mx-auto px-6 reveal-init">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 uppercase tracking-wider max-w-4xl leading-tight">
            INDUSTRIAL EXPOSURE VISITS
          </h1>
        </div>
      </section>

      {/* --- BREADCRUMBS --- */}
      <div className="max-w-[90rem] mx-auto px-6 pt-6 reveal-init">
        <div className="flex items-center flex-wrap text-xs font-bold tracking-widest text-[#f7941d] uppercase gap-2">
          <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <ChevronRight size={14} className="text-gray-400" />
          <Link href="/events/training" className="hover:text-gray-900 transition-colors">Training Programmes</Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-gray-900 line-clamp-1">Industrial Exposure Visits</span>
        </div>
      </div>

      {/* --- CINEMATIC SPLIT SCREEN LAYOUT --- */}
      <div className="max-w-[90rem] mx-auto px-6 pt-10 pb-32 md:pb-48 flex flex-col lg:flex-row gap-12 lg:gap-20 relative items-start">
        
        {/* === LEFT SIDE: STICKY ANCHOR === */}
        {/* FIX: Added w-full to prevent horizontal layout breaks on mobile */}
        <div className="w-full lg:w-[40%] relative">
          <div ref={leftPinRef} className="flex flex-col gap-8 w-full z-10">
            {/* Meta Info */}
            <div className="reveal-init flex items-center gap-4 text-xs font-bold text-gray-900 uppercase tracking-widest border-b border-gray-200 pb-4">
              <span>By Noorifs</span>
              <span>April 10, 2021</span>
            </div>

            <h2 className="reveal-init text-4xl md:text-[2.75rem] font-bold text-gray-800 leading-[1.2] tracking-tight">
              Islamic Banking and Finance Exposure Visit with Islamic Banking Product Mechanism Training
            </h2>

            <div className="reveal-init text-gray-600 text-sm mt-[-10px] font-bold">
              <p>5-11 July, 2021</p>
            </div>

            {/* Magnetic CTA Buttons */}
            <div className="reveal-init flex flex-col sm:flex-row gap-4 mt-6">
              <Link 
                href="/registration"
                ref={magneticBtn1Ref}
                className="bg-[#f7941d] hover:bg-[#df861a] text-white px-8 py-4 rounded-full font-semibold text-xs uppercase tracking-widest text-center transition-colors inline-block"
              >
                Register for the visit
              </Link>
              <Link 
                href="#"
                ref={magneticBtn2Ref}
                className="bg-[#f7941d] hover:bg-[#df861a] text-white px-8 py-4 rounded-full font-semibold text-xs uppercase tracking-widest text-center transition-colors inline-block"
              >
                Download Brochure
              </Link>
            </div>

            {/* Directors & Partners */}
            {/* FIX: Changed to grid-cols-1 sm:grid-cols-2 so it stacks neatly on small screens */}
            <div className="reveal-init grid grid-cols-1 sm:grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="text-xl font-normal text-gray-800 mb-4">Programe Facilitator</h3>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0 relative">
                      {/* FIX: Added sizes prop */}
                      <Image src="/Events/owner.webp" alt="Khalil Ur Rahman - Islamic Finance Facilitator" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-50" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 mb-0.5">Khalil Ur Rahman</p>
                    <p className="text-xs text-gray-500">MBA, M. Phil</p>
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

        {/* === RIGHT SIDE: THE MORPHING TABS === */}
        {/* FIX: Added w-full to ensure tabs container respects mobile screen width */}
        <div ref={rightScrollRef} className="w-full lg:w-[60%] flex flex-col pb-32">
          
          {/* FIX: Scrollbar hidden across all browsers using Tailwind Arbitrary Variants */}
          <div className="reveal-init flex overflow-x-auto gap-2 mb-4 bg-white p-2 rounded-[2rem] shadow-sm border border-gray-100 w-full max-w-4xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {["Overview", "Facilitator", "Contents", "Venue", "Course Fee"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-4 md:px-6 py-3 text-center text-[15px] font-bold rounded-xl shadow-sm whitespace-nowrap transition-colors duration-300 ${
                  activeTab === tab 
                    ? "bg-gray-50 text-gray-900" 
                    : "bg-[#f7941d] text-white hover:bg-[#df861a]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Dynamic Tab Content Wrapper */}
          <div ref={tabContentRef} className="bg-[#f8f9fa] pt-6 min-h-[600px]">
            
            {/* --- OVERVIEW TAB --- */}
            {activeTab === "Overview" && (
              <div className="flex flex-col gap-8">
                <h3 className="tab-anim text-[2rem] font-bold text-gray-800 mb-2">Overview</h3>
                <div className="space-y-4 text-gray-500 leading-[1.8] font-light text-[15px]">
                  <p className="tab-anim">
                    will expand the professionals exposure to run the Islamic Finance Operations successfully along with comprehensive training on Islamic Banking product mechanism
                  </p>
                </div>

                <h3 className="tab-anim text-[2rem] font-bold text-gray-800 mt-4 mb-2">Who Should Attend</h3>
                <p className="tab-anim text-gray-500 leading-[1.8] font-light text-[15px] mb-6">
                  This course is ideal for bank employees, banks top management, and the banking and finance student who want to get familiar with the new phenomenon in order to participate the Islamic finance market.
                </p>

                {/* Course Flyer / Image */}
                <div className="tab-anim relative w-full max-w-md aspect-[16/10] overflow-hidden shadow-sm rounded-xl mb-4">
                  {/* FIX: Added sizes prop */}
                  <Image src="/Events/e1.webp" alt="Industrial Exposure Visit to Dubai and Malaysia" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
                </div>
                
                <h3 className="tab-anim text-[2rem] font-bold text-gray-800 mt-4 mb-4">Benefits of Attending</h3>
                <ul className="space-y-2">
                  {[
                    "To explore Islamic banking working mechanism",
                    "Enrich the understanding of Islamic banking products structure",
                    "Organizational sustainable financial growth",
                    "To learn Islamic banking implementation strategies for contribution in economic growth of the region/country"
                  ].map((benefit, i) => (
                    <li key={i} className="tab-anim flex items-center gap-3 text-gray-500 font-light text-[15px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                
                <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-8 pt-4 border-t border-gray-200">
                  <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Register for the visit
                  </Link>
                  <Link href="#" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Download Brochure
                  </Link>
                </div>
              </div>
            )}

            {/* --- FACILITATOR TAB --- */}
            {activeTab === "Facilitator" && (
              <div className="flex flex-col gap-6">
                <h3 className="tab-anim text-[2.5rem] font-bold text-gray-800 mb-4">Programe Facilitator</h3>
                
                <div className="tab-anim bg-white border border-gray-100 p-8 rounded-2xl shadow-sm flex flex-col md:flex-row gap-8">
                  <div className="w-32 h-32 md:w-48 md:h-48 rounded-xl bg-gray-200 overflow-hidden flex-shrink-0 relative">
                      {/* FIX: Added sizes prop */}
                      <Image src="/Events/owner.webp" alt="Khalil Ur Rahman - Industrial Exposure Visit Facilitator" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-2xl font-bold text-gray-800">Khalil Ur Rahman</h4>
                    <p className="text-gray-500 italic mb-4">Islamic Finance Expert</p>
                    <div className="space-y-4 text-gray-500 font-light text-[15px] leading-relaxed">
                      <p>
                        Rahman has occupied various positions in Islamic banks and advisory consultancy firms having hands on experience in Islamic banking, Islamic finance, Product development, etc.
                      </p>
                      <p>
                        Rahman has provided business consultations for financial institutions and conducted corporate and public training programs in countries such as UAE, Tanzania, Pakistan and many online training programs for Uzbekistan, Azerbaijan, Ethiopia, Nigeria, Gambia, Kenya, Uganda, Philippines Albania, Sweden etc in the areas of Islamic banking, Islamic finance, Takaful (Islamic insurance), Ijarah lease, Islamic finance product development, and more.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-4 pt-4 border-t border-gray-200">
                  <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Register for the visit
                  </Link>
                  <Link href="#" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Download Brochure
                  </Link>
                </div>
              </div>
            )}

            {/* --- CONTENTS TAB --- */}
            {activeTab === "Contents" && (
              <div className="flex flex-col">
                <h3 className="tab-anim text-[2.5rem] font-bold text-gray-800 mb-8">Training Contents/Agenda</h3>
                
                <div className="space-y-10">
                  {/* Session 1 */}
                  <div>
                    <h4 className="tab-anim font-bold text-gray-800 text-[16px] underline decoration-gray-400 underline-offset-4 mb-4">Session 1</h4>
                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">The Concept of Islamic Economics Warmup and Brainstorming</p>
                    <ul className="space-y-2 ml-4 mb-6">
                      {["The philosophy of Islamic Economics", "Debt in Islam", "Savings in Islam"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>

                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Islamic Banking and Finance Industry Worldwide</p>
                    <ul className="space-y-2 ml-4">
                      {["Islamic Banking and Finance industry overview", "The importance and features of Islamic Banking and Finance"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Session 2 */}
                  <div>
                    <h4 className="tab-anim font-bold text-gray-800 text-[16px] underline decoration-gray-400 underline-offset-4 mb-4">Session 2</h4>
                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Features of Islamic Finance</p>
                    <ul className="space-y-2 ml-4 mb-6">
                      {["Prohibition of Riba", "Prohibition of Gharar", "Prohibition of Maysir", "Justice and Equity Based"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>

                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Riba and Its Types</p>
                    <ul className="space-y-2 ml-4">
                      {["What is Riba and its prohibition?", "Major Types of Riba"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Session 3 */}
                  <div>
                    <h4 className="tab-anim font-bold text-gray-800 text-[16px] underline decoration-gray-400 underline-offset-4 mb-4">Session 3</h4>
                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Islamic Finance Structure</p>
                    <ul className="space-y-2 ml-4 mb-6">
                      {["Islamic Contract and prerequisites", "Types of Contracts", "Trade (Murabaha, Musawama, Salam, Istisna, Tawarruq, etc.)", "Partnership (Musharkah, Mudarbah)", "Rental (Ijarah, Diminishing Musharkah)"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>

                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Murabaha- (Markup Sale)</p>
                    <ul className="space-y-2 ml-4 mb-6">
                      {["Important Principles of Murabaha", "Structure of Murabaha Contract", "Mechanism of Murabaha Transaction", "Application of Murabaha Contract"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>

                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Salam (Trade Sale)</p>
                    <ul className="space-y-2 ml-4 mb-6">
                      {["Important principles of Salam", "Structure of a Salam contract", "Mechanism of Salam Transaction", "Applications of Salam- Agriculture Financing focused"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>

                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Istisna (Trade Sale)</p>
                    <ul className="space-y-2 ml-4">
                      {["Important principles of Istisna", "Structure of an Istisna contract", "Mechanism of an Istisna Transaction", "Applications of Istisna- Manufacturing Financing focused"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Session 4 */}
                  <div>
                    <h4 className="tab-anim font-bold text-gray-800 text-[16px] underline decoration-gray-400 underline-offset-4 mb-4">Session 4</h4>
                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Ijarah (Islamic Lease)</p>
                    <ul className="space-y-2 ml-4">
                      {["Types of Ijarah", "Important principles of an Ijarah", "Structure of an Ijarah contract", "Mechanism of an Ijarah Transaction", "Applications of Ijarah contract- Vehicle and Machinery focused"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Session 5 */}
                  <div>
                    <h4 className="tab-anim font-bold text-gray-800 text-[16px] underline decoration-gray-400 underline-offset-4 mb-4">Session 5</h4>
                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Musharakah- (Partnership)</p>
                    <ul className="space-y-2 ml-4">
                      {["Important principles of Musharakah", "Different types of Partnership at a glance", "Structure of Musharakah & Diminishing Musharakah contract", "Mechanism of a Musharakah Transaction", "Applications of Musharakah", "Diminishing Musharakah- The example of Housing Financing"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Session 6 */}
                  <div>
                    <h4 className="tab-anim font-bold text-gray-800 text-[16px] underline decoration-gray-400 underline-offset-4 mb-4">Session 6</h4>
                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Mudarabah- (Partnership for Venture Capital)</p>
                    <ul className="space-y-2 ml-4">
                      {["Important principles of Mudarabah", "Structure of Mudarabah contract", "Mechanism of a Mudarabah Transaction", "Applications of Mudarabah- Startup Financing focused"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Session 7 */}
                  <div>
                    <h4 className="tab-anim font-bold text-gray-800 text-[16px] underline decoration-gray-400 underline-offset-4 mb-4">Session 7</h4>
                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Islamic Bank Account Types</p>
                    <ul className="space-y-2 ml-4">
                      {["Current Account", "Structure of Current Account in Islamic Banking", "Calculations", "Islamic Saving Account", "Structure of Current Account in Islamic Banking", "Calculations", "Islamic Investment Account", "Structure of Current Account in Islamic Banking", "Calculations"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Session 8 */}
                  <div>
                    <h4 className="tab-anim font-bold text-gray-800 text-[16px] underline decoration-gray-400 underline-offset-4 mb-4">Session 8</h4>
                    <p className="tab-anim font-bold text-gray-600 text-[15px] underline decoration-gray-300 underline-offset-4 mb-3">Evolution of FinTech and Islamic/Shariah FinTech</p>
                    <ul className="space-y-2 ml-4">
                      {["Identifying the origin, growth and development", "Highlighting Shariah compliance among Islamic FinTech: the nuts and bolts", "Is Fintech a HYPE of a HOPE for the future", "Related developments of FinTech- InsureTech and RegTech"].map((item, i) => (
                        <li key={i} className="tab-anim flex items-start gap-3 text-gray-500 font-light text-[15px]">
                           <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />{item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons specific to Contents Tab */}
                  <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-8 pt-4 border-t border-gray-200">
                    <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                      Register for the visit
                    </Link>
                    <Link href="#" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                      Download Brochure
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* --- VENUE TAB --- */}
            {activeTab === "Venue" && (
              <div className="flex flex-col">
                <h3 className="tab-anim text-[2rem] md:text-[2.5rem] font-bold text-gray-800 mb-6">Dubai, UAE & Kuala Lumpur Malaysia</h3>
                
                <div className="tab-anim text-gray-500 text-[15px] font-light space-y-2 mb-10">
                  <p>Tel: +92 321 414 9969</p>
                  <p>eMail: info@noorifs.com</p>
                </div>

                <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-8 pt-4 border-t border-gray-200">
                  <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Register for the visit
                  </Link>
                  <Link href="#" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Download Brochure
                  </Link>
                </div>
              </div>
            )}

            {/* --- COURSE FEE TAB --- */}
            {activeTab === "Course Fee" && (
              <div className="flex flex-col">
                <h3 className="tab-anim text-[2.5rem] font-bold text-gray-800 mb-6">Course Fees</h3>
                
                <div className="tab-anim w-full grid grid-cols-2 border border-gray-200 rounded-sm overflow-hidden mb-10 max-w-3xl">
                  {/* Table Header */}
                  <div className="bg-[#a3b6bf] p-4 border-r border-gray-200">
                    <span className="text-gray-700 text-[15px]">Date</span>
                  </div>
                  <div className="bg-[#a3b6bf] p-4">
                    <span className="text-gray-700 text-[15px]">Visit Fee</span>
                  </div>
                  {/* Table Row */}
                  <div className="bg-white p-4 border-r border-t border-gray-200">
                    <span className="text-gray-500 font-light text-[15px]">5-11 July, 2021</span>
                  </div>
                  <div className="bg-white p-4 border-t border-gray-200">
                    <span className="text-gray-500 font-light text-[15px]">USD 4,500 <i className="italic">(Net)</i></span>
                  </div>
                </div>

                <div className="tab-anim flex flex-col sm:flex-row gap-4 mt-8 pt-4 border-t border-gray-200">
                  <Link href="/registration" className="bg-[#f7941d] hover:bg-[#df861a] text-white px-6 py-3 rounded-full font-semibold text-[13px] uppercase tracking-wider transition-colors inline-block text-center">
                    Register for the visit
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