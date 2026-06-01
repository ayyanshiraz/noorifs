"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Check, X } from "lucide-react"
import gsap from "gsap"

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const consent = localStorage.getItem("noor-cookie-consent")
    if (!consent) {
      setIsVisible(true)
    }
  }, [])

  // FIX: Separate effect guarantees DOM element is fully mounted before running GSAP
  useEffect(() => {
    if (isVisible && barRef.current) {
      gsap.fromTo(
        barRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power3.out" }
      )
    }
  }, [isVisible])

  const acceptCookies = () => {
    if (!barRef.current) return
    
    gsap.to(barRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.5,
      ease: "power3.in",
      onComplete: () => {
        setIsVisible(false)
        localStorage.setItem("noor-cookie-consent", "true")
      }
    })
  }

  if (!isVisible) return null

  return (
    <div 
      ref={barRef} 
      className="cookie-bar fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-[9998] w-[calc(100%-2rem)] max-w-4xl opacity-0"
    >
      {/* FIX: Changed rounded-full to rounded-2xl on mobile layouts so the banner expands naturally without squeezing text */}
      <div className="bg-[#1a1a1a] text-white py-5 px-5 sm:px-8 rounded-2xl sm:rounded-full shadow-2xl border border-white/5 flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-between w-full">
        
        {/* --- INFORMATION TEXT --- */}
        <p className="text-xs text-gray-400 font-light leading-relaxed text-center sm:text-left flex-grow max-w-2xl">
          We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies as outlined in our policy.
        </p>

        {/* --- ACTIONS HUB --- */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 flex-shrink-0 w-full sm:w-auto">
          <Link 
            href="/cookies" 
            className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 hover:text-white transition-colors"
          >
            Learn More
          </Link>
          
          <div className="flex items-center gap-4 justify-center w-full sm:w-auto">
            {/* ACCEPT BUTTON */}
            <button 
              onClick={acceptCookies}
              className="bg-[#f7941d] text-white px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#f7941d]/10 flex-shrink-0"
            >
              Accept <Check size={14} />
            </button>

            {/* CLOSE CROSS SIGN */}
            <button 
              onClick={() => setIsVisible(false)}
              className="text-gray-500 hover:text-white transition-colors p-1 flex items-center justify-center flex-shrink-0"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}