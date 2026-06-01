"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ChevronRight } from "lucide-react"

export default function WebinarsClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textWrapperRef = useRef<HTMLDivElement>(null)
  const auraRef = useRef<HTMLDivElement>(null)

  const comingSoonText = "Coming Soon"

  useEffect(() => {
    gsap.fromTo(
      ".reveal-init",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out" }
    )

    gsap.fromTo(
      ".kinetic-letter",
      { y: -10 },
      { y: 10, duration: 2, ease: "sine.inOut", stagger: { each: 0.1, yoyo: true, repeat: -1 } }
    )

    const handleMouseMove = (e: MouseEvent) => {
      if (auraRef.current && textWrapperRef.current) {
        const wrapperRect = textWrapperRef.current.getBoundingClientRect()
        const x = e.clientX - wrapperRect.left
        const y = e.clientY - wrapperRect.top
        
        gsap.to(auraRef.current, {
          x: x, y: y, duration: 0.6, ease: "power2.out"
        })
      }

      document.querySelectorAll(".kinetic-letter").forEach((el) => {
        const rect = el.getBoundingClientRect()
        const elX = rect.left + rect.width / 2
        const elY = rect.top + rect.height / 2
        
        const distX = e.clientX - elX
        const distY = e.clientY - elY
        const dist = Math.sqrt(distX * distX + distY * distY)
        
        const interactionRadius = 150

        if (dist < interactionRadius) {
          const angle = Math.atan2(distY, distX)
          const force = (interactionRadius - dist) / interactionRadius
          
          const moveX = -Math.cos(angle) * force * 60
          const moveY = -Math.sin(angle) * force * 60
          const rotate = force * 45 * (distX > 0 ? -1 : 1)

          gsap.to(el, {
            x: moveX, y: moveY, rotationZ: rotate, scale: 1 + force * 0.4,
            color: "#f7941d", textShadow: "0px 10px 20px rgba(247,148,29,0.4)",
            duration: 0.3, overwrite: "auto"
          })
        } else {
          gsap.to(el, {
            x: 0, rotationZ: 0, scale: 1, color: "#1f2937", textShadow: "0px 0px 0px rgba(247,148,29,0)",
            duration: 0.8, ease: "elastic.out(1, 0.3)", overwrite: "auto"
          })
        }
      })
    }

    const wrapper = textWrapperRef.current
    if (wrapper) {
      wrapper.addEventListener("mousemove", handleMouseMove)
      wrapper.addEventListener("mouseleave", () => {
        document.querySelectorAll(".kinetic-letter").forEach((el) => {
          gsap.to(el, {
            x: 0, rotationZ: 0, scale: 1, color: "#1f2937", textShadow: "none", duration: 1, ease: "elastic.out(1, 0.3)"
          })
        })
      })
    }

    return () => {
      if (wrapper) wrapper.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <main className="min-h-screen bg-[#f8f9fa] pt-[72px]" ref={containerRef}>
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-[90rem] mx-auto px-6 reveal-init">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 uppercase tracking-wider max-w-4xl leading-tight">
            WEBINARS
          </h1>
        </div>
      </section>

      <div className="max-w-[90rem] mx-auto px-6 pt-6 reveal-init">
        <div className="flex items-center flex-wrap text-xs font-bold tracking-widest text-[#f7941d] uppercase gap-2">
          <Link href="/" className="hover:text-gray-900 transition-colors">Home</Link>
          <ChevronRight size={14} className="text-gray-400" />
          <span className="text-gray-900 line-clamp-1">Webinars</span>
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto px-6 py-16">
        <div ref={textWrapperRef} className="reveal-init relative w-full h-[60vh] min-h-[400px] flex items-center justify-center bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden cursor-crosshair">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#1f2937 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
          <div ref={auraRef} className="absolute w-[400px] h-[400px] bg-[#f7941d] rounded-full blur-[100px] opacity-10 pointer-events-none transform -translate-x-1/2 -translate-y-1/2" />
          <h2 className="relative z-10 flex flex-wrap justify-center text-5xl md:text-7xl lg:text-[6rem] font-black tracking-tighter select-none">
            {comingSoonText.split("").map((char, index) => (
              <span key={index} className="kinetic-letter inline-block transform-gpu text-gray-800" style={{ marginRight: char === " " ? "1.5rem" : "0" }}>
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h2>
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-400 text-xs tracking-widest uppercase font-semibold pointer-events-none opacity-50">
            Play with the text
          </div>
        </div>
      </div>
    </main>
  )
}