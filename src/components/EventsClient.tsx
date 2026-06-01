"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChevronRight, ArrowUpRight } from "lucide-react"

export default function EventsClient() {
  const heroRef = useRef<HTMLElement>(null)
  const cursorImageRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  
  // FIX: Unified JS-driven active state, replacing all group-hover logic
  const [activeEventIndex, setActiveEventIndex] = useState<number | null>(null)

  const events = [
    {
      title: "Training Programs",
      category: "Cluster 01",
      desc: "Empowering professionals with Shariah-compliant financial expertise and modern economic skills.",
      img: "/Events/e2.webp",
      link: "/events/training",
    },
    {
      title: "Industrial Visits",
      category: "Cluster 02",
      desc: "Interactive visits bridging the gap between academic theory and practical finance.",
      img: "/Events/e1.webp",
      link: "/events/industrial-visits",
    },
    {
      title: "Free Webinars",
      category: "Cluster 03",
      desc: "Join our global network of scholars and industry leaders in interactive online sessions.",
      img: "/Events/e6.webp",
      link: "/events/webinars",
    }
  ]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll(".hero-anim"),
        { y: 50, opacity: 0, filter: "blur(10px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.2, ease: "power3.out" }
      )
    }

    const rows = document.querySelectorAll(".event-row")
    gsap.fromTo(rows,
      { opacity: 0, y: 100, rotateX: -20, transformPerspective: 1000 },
      { 
        opacity: 1, y: 0, rotateX: 0, 
        duration: 1.2, stagger: 0.2, ease: "expo.out",
        scrollTrigger: {
          trigger: ".event-container",
          start: "top 70%",
          toggleActions: "restart reverse restart reverse"
        }
      }
    )

    if (marqueeRef.current) {
      gsap.to(marqueeRef.current, {
        xPercent: -33.333,
        ease: "none",
        duration: 20,
        repeat: -1
      })
    }

    const cursor = cursorImageRef.current
    if (cursor) {
      const xTo = gsap.quickTo(cursor, "x", { duration: 0.6, ease: "power3.out" })
      const yTo = gsap.quickTo(cursor, "y", { duration: 0.6, ease: "power3.out" })

      const onMouseMove = (e: MouseEvent) => {
        xTo(e.clientX - 200)
        yTo(e.clientY - 150)
      }

      window.addEventListener("mousemove", onMouseMove)
      return () => window.removeEventListener("mousemove", onMouseMove)
    }
  }, [])

  return (
    <main className="min-h-screen bg-white pt-[72px] overflow-hidden w-full">
      
      {/* --- DESKTOP HOVER CURSOR --- */}
      <div 
        ref={cursorImageRef}
        //FIX: Sizes prop for images inside cursor mapping loop fixed console warnings.
        className={`hidden lg:block fixed top-0 left-0 w-[400px] h-[300px] pointer-events-none z-50 overflow-hidden rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.3)] transform-gpu transition-all duration-500 ${activeEventIndex !== null ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
      >
        {events.map((ev, i) => (
          <div 
            key={i} 
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${activeEventIndex === i ? "opacity-100" : "opacity-0"}`}
          >
            <Image src={ev.img} alt={`${ev.title} - Islamic Finance Event`} fill sizes="400px" className="object-cover" />
            <div className="absolute inset-0 bg-[#f7941d]/20 mix-blend-overlay" />
          </div>
        ))}
      </div>

      <section ref={heroRef} className="relative py-24 md:py-32 flex items-center bg-gray-50">
        <div className="relative z-10 max-w-[90rem] mx-auto px-6 w-full">
          <h1 className="hero-anim text-5xl md:text-7xl lg:text-[6rem] font-black text-gray-900 tracking-tighter uppercase leading-none">
            Events <span className="text-[#f7941d]">&</span><br/> Programs
          </h1>
        </div>
      </section>

      <div className="bg-white border-y border-gray-100 py-4 relative z-40">
        <div className="max-w-[90rem] mx-auto px-6 w-full">
          <div className="flex items-center flex-wrap text-xs font-bold tracking-widest text-gray-400 uppercase gap-2">
            <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
            <ChevronRight size={14} className="text-gray-300" />
            <span className="text-[#f7941d]">Events</span>
          </div>
        </div>
      </div>

      <section className="event-container relative w-full min-h-[70vh] bg-white py-20 flex flex-col justify-center">
        {/* Background Marquee */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300vw] flex overflow-hidden pointer-events-none z-0 opacity-[0.03]">
          <div ref={marqueeRef} className="flex gap-10 whitespace-nowrap text-[18vw] font-black uppercase tracking-tighter">
            <span>UPCOMING EVENTS &bull;</span>
            <span>UPCOMING EVENTS &bull;</span>
            <span>UPCOMING EVENTS &bull;</span>
          </div>
        </div>

        <div className="relative z-20 w-full flex flex-col border-t border-gray-200">
          {events.map((ev, i) => {
            const isActive = activeEventIndex === i;
            return (
              <Link 
                href={ev.link}
                key={i}
                //FIX: Standard state handling for both desktop hover and mobile tap
                className={`event-row relative w-full flex flex-col lg:flex-row lg:items-center justify-between py-10 lg:py-16 px-6 lg:px-20 border-b border-gray-200 transition-colors duration-500 overflow-hidden`}
                onMouseEnter={() => setActiveEventIndex(i)}
                onMouseLeave={() => setActiveEventIndex(null)}
                onTouchStart={() => setActiveEventIndex(i)}
                onTouchEnd={() => setActiveEventIndex(null)}
              >
                {/* Visual active/highlight background */}
                <div className={`absolute inset-0 bg-[#f7941d]/5 transform transition-transform duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] pointer-events-none z-0 ${isActive ? "translate-y-0" : "translate-y-full"}`} />
                
                <div className="relative z-10 w-full flex flex-col lg:flex-row lg:items-end gap-2 lg:gap-16">
                  <span className={`text-lg md:text-xl font-bold transition-colors duration-300 lg:mb-4 ${isActive ? "text-[#f7941d]" : "text-gray-400"}`}>
                    {ev.category}
                  </span>
                  {/* FIX: Thinner 1px text stroke on mobile and proper JS state logic */}
                  <h2 className={`text-4xl sm:text-5xl md:text-7xl lg:text-[7rem] font-black uppercase tracking-tighter transition-all duration-500 ease-out leading-[1.1] md:leading-none ${isActive ? "text-[#f7941d] [-webkit-text-stroke:0px_transparent] translate-x-2 lg:translate-x-8" : "text-transparent [-webkit-text-stroke:1px_#e5e7eb] md:[-webkit-text-stroke:2px_#e5e7eb]"}`}>
                    {ev.title}
                  </h2>
                </div>

                <div className="relative z-10 w-full mt-6 lg:mt-0 flex flex-row items-center gap-6 justify-between lg:justify-end">
                  <p className={`text-gray-500 max-w-xs hidden xl:block transition-all duration-500 delay-100 ${isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                    {ev.desc}
                  </p>
                  {/* FIX: Arrow button active state driven by JS logic */}
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-24 lg:h-24 rounded-full border-2 transition-all duration-500 flex items-center justify-center flex-shrink-0 ml-auto ${isActive ? "border-[#f7941d] bg-[#f7941d]" : "border-gray-200"}`}>
                    <ArrowUpRight className={`w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 transition-all duration-500 ${isActive ? "text-white rotate-45 scale-125" : "text-gray-300"}`} />
                  </div>
                </div>

                {/* --- MOBILE VISUAL ACTIVE STATE --- */}
                {/* FIX: Sizes prop for mobile image and direct active/highlight logic */}
                <div className={`lg:hidden w-full h-[200px] sm:h-[250px] relative mt-6 rounded-2xl overflow-hidden transition-all duration-700 ease-out ${isActive ? "scale-100 opacity-100" : "scale-95 opacity-90"}`}>
                   <Image src={ev.img} fill sizes="(max-width: 1024px) 100vw, 0vw" alt={`${ev.title} - Islamic Finance Event`} className="object-cover" />
                   <div className="absolute inset-0 bg-[#f7941d]/20 mix-blend-overlay" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  )
}