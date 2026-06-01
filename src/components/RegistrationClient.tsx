"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { 
  ChevronRight, CreditCard, ChevronDown, Lock, 
  User, Mail, Phone, Globe, Building2, Briefcase, 
  CheckCircle, ShieldCheck, HelpCircle 
} from "lucide-react"

export default function RegistrationClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const formWrapperRef = useRef<HTMLDivElement>(null)
  const highlighterRef = useRef<HTMLDivElement>(null)
  const inputRefs = useRef<(HTMLDivElement | null)[]>([])

  const [focusedIndex, setFocusedIndex] = useState<number | null>(null)
  const [selectedProgram, setSelectedProgram] = useState<string>("")

  const programDetails: Record<string, { label: string, fee: number, details: string[] }> = {
    fintech: { 
      label: "Islamic Banking, Finance & FinTech", 
      fee: 150, 
      details: ["2-Day Intensive Training", "Digital Certificate", "Course Materials", "Q&A with Scholars"] 
    },
    takaful: { 
      label: "Takaful & Product Development", 
      fee: 150, 
      details: ["Specialized Shariah Module", "Industry Case Studies", "Verified Certification", "Networking Access"] 
    },
    visits: { 
      label: "Industrial Exposure Visits", 
      fee: 4500, 
      details: ["Dubai & Malaysia Visits", "Flight Guidance", "Corporate Networking", "On-site Learning"] 
    },
  }

  const currentProgram = selectedProgram ? programDetails[selectedProgram] : null

  // FIX: Using explicit structural grid spans instead of manual width percentage mixins
  const allFields = [
    { id: "firstName", label: "First Name", type: "text", icon: <User size={18}/>, gridSpan: "col-span-1" },
    { id: "lastName", label: "Last Name", type: "text", icon: <User size={18}/>, gridSpan: "col-span-1" },
    { id: "email", label: "Email Address", type: "email", icon: <Mail size={18}/>, gridSpan: "col-span-1", sub: "We will send your access links here." },
    { id: "phone", label: "Phone Number", type: "tel", icon: <Phone size={18}/>, gridSpan: "col-span-1" },
    { id: "country", label: "Country", type: "text", icon: <Globe size={18}/>, gridSpan: "col-span-1" },
    { id: "company", label: "Company Name", type: "text", icon: <Building2 size={18}/>, gridSpan: "col-span-1" },
    { id: "jobTitle", label: "Job Title", type: "text", icon: <Briefcase size={18}/>, gridSpan: "col-span-1 md:col-span-2" },
  ]

  useEffect(() => {
    gsap.fromTo(".reveal-init", 
      { y: 30, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out" }
    )
  }, [])

  useEffect(() => {
    if (focusedIndex !== null && inputRefs.current[focusedIndex] && formWrapperRef.current && highlighterRef.current) {
      
      // FIX: Disable tracking trail calculations on touch surfaces to avoid scrolling collision gaps
      if (window.matchMedia("(pointer: coarse)").matches) return

      const target = inputRefs.current[focusedIndex]
      const formWrapper = formWrapperRef.current
      const targetRect = target?.getBoundingClientRect()
      const wrapperRect = formWrapper.getBoundingClientRect()

      if (targetRect && wrapperRect) {
        gsap.to(highlighterRef.current, {
          x: targetRect.left - wrapperRect.left,
          y: targetRect.top - wrapperRect.top,
          width: targetRect.width,
          height: targetRect.height,
          opacity: 1,
          duration: 0.6,
          ease: "elastic.out(1, 0.6)"
        })
      }
    } else {
      gsap.to(highlighterRef.current, { opacity: 0, duration: 0.3 })
    }
  }, [focusedIndex])

  return (
    <main className="min-h-screen bg-[#fcfcfc] pt-[72px] w-full overflow-x-hidden" ref={containerRef}>
      
      {/* --- HERO SECTION --- */}
      <section className="bg-gray-900 py-12 md:py-20 relative overflow-hidden w-full">
        <div className="absolute inset-0 z-0 opacity-30">
          <Image 
            src="/registration.webp" 
            alt="Islamic Finance Course Registration and Secure Checkout" 
            fill 
            sizes="100vw"
            className="object-cover" 
            priority 
          />
        </div>
        <div className="max-w-[90rem] mx-auto px-6 relative z-10 w-full">
          <h1 className="reveal-init text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
            Secure Checkout
          </h1>
        </div>
      </section>

      {/* --- BREADCRUMBS --- */}
      <div className="max-w-[90rem] mx-auto px-6 pt-8 reveal-init w-full">
        <div className="flex items-center text-[11px] font-bold tracking-[0.2em] text-[#f7941d] uppercase gap-2 flex-wrap">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <ChevronRight size={14} className="text-gray-300" />
          <span className="text-gray-400">Registration</span>
        </div>
      </div>

      <section className="py-12 md:py-16 px-4 sm:px-6 w-full">
        <div className="max-w-[90rem] mx-auto flex flex-col lg:flex-row gap-12 w-full">
          
          {/* === LEFT SIDE: THE FORM === */}
          <div className="w-full lg:w-[60%] flex flex-col gap-8 md:gap-12 relative" ref={formWrapperRef}>
            
            <div 
              ref={highlighterRef}
              className="absolute top-0 left-0 bg-[#f7941d]/10 border border-[#f7941d]/30 rounded-3xl pointer-events-none opacity-0 z-0 shadow-[0_0_20px_rgba(247,148,29,0.15)] hidden md:block"
            />

            {/* 1. PROGRAM SELECTION */}
            <div className="reveal-init bg-white p-5 sm:p-8 rounded-3xl border border-gray-100 shadow-sm relative z-10 w-full">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs flex-shrink-0">1</span>
                Programme Selection
              </h3>
              <div className="relative overflow-hidden rounded-2xl bg-gray-50 border border-gray-200 transition-all focus-within:border-[#f7941d] focus-within:bg-white w-full">
                <select
                  value={selectedProgram}
                  onChange={(e) => setSelectedProgram(e.target.value)}
                  className="w-full px-4 sm:px-6 py-5 bg-transparent outline-none text-gray-900 font-bold appearance-none cursor-pointer text-sm sm:text-base"
                >
                  <option value="" disabled>Select your training programme...</option>
                  <option value="fintech">Islamic Banking, Finance & FinTech — $150</option>
                  <option value="takaful">Takaful & Product Development — $150</option>
                  <option value="visits">Industrial Exposure Visits — $4,500</option>
                </select>
                <ChevronDown className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>

            {/* 2. ATTENDEE INFO */}
            <div className="reveal-init bg-white p-5 sm:p-8 rounded-3xl border border-gray-100 shadow-sm relative z-10 w-full">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs flex-shrink-0">2</span>
                Attendee Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 w-full">
                {allFields.map((field, idx) => (
                  <div key={field.id} className={`${field.gridSpan} w-full`} ref={(el) => { inputRefs.current[idx] = el; }}>
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">{field.label}</label>
                    <div className="relative flex items-center group w-full">
                      <div className="absolute left-5 text-gray-400 group-focus-within:text-[#f7941d] transition-colors">{field.icon}</div>
                      <input 
                        type={field.type} 
                        placeholder={field.label}
                        onFocus={() => setFocusedIndex(idx)}
                        onBlur={() => setFocusedIndex(null)}
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none transition-all focus:bg-white focus:border-[#f7941d] focus:ring-4 focus:ring-[#f7941d]/5 text-gray-900 font-medium text-sm sm:text-base"
                      />
                    </div>
                    {field.sub && <p className="text-[11px] text-gray-400 mt-2 ml-1 leading-normal">{field.sub}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* 3. SECURE PAYMENT */}
            <div className="reveal-init bg-white p-5 sm:p-8 rounded-3xl border border-gray-100 shadow-sm relative z-10 w-full">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs flex-shrink-0">3</span>
                Secure Payment
              </h3>
              
              <div className="p-4 sm:p-6 bg-gray-50 rounded-2xl border border-gray-200 w-full">
                <div className="flex items-center gap-4 mb-6">
                  <CreditCard size={20} className="text-gray-400"/>
                  <span className="text-sm font-bold text-gray-700">Credit or Debit Card</span>
                </div>
                
                <div className="space-y-4 w-full">
                  <input 
                    type="text" 
                    placeholder="Card number" 
                    className="w-full h-12 border border-gray-200 rounded-xl bg-white px-4 text-gray-900 text-sm outline-none focus:border-[#f7941d] focus:bg-white transition-all" 
                  />
                  {/* FIX: Explicit CSS grid row avoids item stretching overflows inside compact layouts */}
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <input 
                      type="text" 
                      placeholder="MM / YY" 
                      className="w-full h-12 border border-gray-200 rounded-xl bg-white px-4 text-gray-900 text-sm outline-none focus:border-[#f7941d] focus:bg-white transition-all" 
                    />
                    <input 
                      type="text" 
                      placeholder="CVC" 
                      className="w-full h-12 border border-gray-200 rounded-xl bg-white px-4 text-gray-900 text-sm outline-none focus:border-[#f7941d] focus:bg-white transition-all" 
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-gray-400">
                <ShieldCheck size={16} className="text-green-500 flex-shrink-0"/>
                <span className="text-[11px] font-bold uppercase tracking-wider leading-none">Encrypted 256-bit SSL Connection</span>
              </div>
            </div>
          </div>

          {/* === RIGHT SIDE: ORDER SUMMARY === */}
          <div className="w-full lg:w-[40%]">
            <div className="lg:sticky lg:top-[100px] bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xl w-full">
              <div className="p-6 sm:p-8 bg-gray-900 text-white">
                <h4 className="text-xs font-bold text-[#f7941d] uppercase tracking-[0.2em] mb-2">Order Summary</h4>
                <p className="text-lg sm:text-xl font-bold leading-tight">
                  {currentProgram ? currentProgram.label : "Please select a programme"}
                </p>
              </div>

              <div className="p-6 sm:p-8 w-full">
                {currentProgram ? (
                  <>
                    <ul className="space-y-4 mb-8 w-full">
                      {currentProgram.details.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                          <CheckCircle size={18} className="text-[#f7941d] mt-0.5 flex-shrink-0"/>
                          <span className="leading-tight">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="border-t border-gray-100 pt-6 space-y-3 w-full">
                      <div className="flex justify-between text-gray-500 text-sm">
                        <span>Subtotal</span>
                        <span>${currentProgram.fee.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-xl font-black text-gray-900 pt-3 border-t border-gray-100">
                        <span>Total Due</span>
                        <span>${currentProgram.fee.toLocaleString()}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="py-12 text-center text-gray-400 w-full">
                    <HelpCircle size={48} className="mx-auto mb-4 opacity-20"/>
                    <p className="text-sm">Details will appear here after selection</p>
                  </div>
                )}

                <button 
                  disabled={!selectedProgram}
                  className="w-full mt-8 bg-[#f7941d] hover:bg-black text-white font-black py-4 sm:py-5 rounded-2xl transition-all duration-500 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed text-xs sm:text-sm tracking-wider"
                >
                  <Lock size={18}/>
                  <span>COMPLETE REGISTRATION</span>
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <p className="text-[10px] text-center text-gray-400 mt-6 font-medium leading-relaxed uppercase tracking-tighter">
                  By completing this purchase you agree to the <br/> NOOR Islamic Finance Solutions Terms of Service.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  )
}