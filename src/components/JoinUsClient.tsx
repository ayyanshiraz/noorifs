"use client"

import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Globe, Users, Briefcase, Feather, ChevronRight, ArrowUpRight } from "lucide-react"
import gsap from "gsap"

export default function JoinUsClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const joinPathways = [
    {
      id: 1,
      title: "Global Facilitator",
      subtitle: "Expert Panel",
      desc: "Join our roster of international Shariah scholars and Islamic Finance experts. Lead corporate training and webinars across Dubai, Kuala Lumpur, and beyond.",
      icon: <Globe size={48} strokeWidth={1.5} />,
      color: "bg-gray-900",
      textColor: "text-white",
      accent: "text-[#f7941d]",
      link: "/contact"
    },
    {
      id: 2,
      title: "Corporate Partner",
      subtitle: "B2B Ecosystem",
      desc: "Collaborate with Noor Islamic Finance Solutions on Takaful, Sukuk structuring, and Shariah advisory to drive sustainable global economic growth.",
      icon: <Users size={48} strokeWidth={1.5} />,
      color: "bg-gray-100",
      textColor: "text-gray-900",
      accent: "text-[#f7941d]",
      link: "/contact"
    },
    {
      id: 3,
      title: "Career Opportunities",
      subtitle: "Join The Team",
      desc: "Build your career in the rapidly expanding Islamic FinTech and Banking sectors. We are actively seeking visionary talent to shape the future of ethical finance.",
      icon: <Briefcase size={48} strokeWidth={1.5} />,
      color: "bg-[#f7941d]",
      textColor: "text-white",
      accent: "text-gray-900",
      link: "/contact"
    },
    {
      id: 4,
      title: "Academic Contributor",
      subtitle: "Research & Publish",
      desc: "Publish your scholarly articles and research papers in our Knowledge Center. Help us educate the next generation of Islamic Finance professionals.",
      icon: <Feather size={48} strokeWidth={1.5} />,
      color: "bg-white",
      textColor: "text-gray-900",
      accent: "text-[#f7941d]",
      link: "/contact"
    }
  ]

  useEffect(() => {
    gsap.fromTo(
      ".reveal-init",
      { y: 100, opacity: 0, rotateX: 15 },
      { y: 0, opacity: 1, rotateX: 0, duration: 1.5, stagger: 0.15, ease: "expo.out" }
    )

    const isTouch = window.matchMedia("(pointer: coarse)").matches

    if (!isTouch) {
      const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return
        const { clientX, clientY } = e
        const centerX = window.innerWidth / 2
        const centerY = window.innerHeight / 2
        
        const moveX = (clientX - centerX) * -0.02
        const moveY = (clientY - centerY) * -0.02

        gsap.to(".parallax-layer", {
          x: moveX,
          y: moveY,
          duration: 1.5,
          ease: "power2.out"
        })
      }

      window.addEventListener("mousemove", handleMouseMove)
      return () => window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <main className="relative min-h-screen bg-[#f8f9fa] pt-24 md:pt-[120px] pb-32 w-full overflow-hidden" ref={containerRef}>
      
      {/* SAFELY CLIPPED FLOATING BACKGROUND SYNAPSE */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="parallax-layer relative w-full h-full opacity-30">
          <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full border-[1px] border-gray-300" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[1000px] h-[1000px] rounded-full border-[1px] border-[#f7941d]/20" />
        </div>
      </div>

      <div className="max-w-[90rem] mx-auto px-6 h-full flex flex-col relative z-10 w-full">
        
        {/* HEADER */}
        <section className="mb-12 w-full">
          <div className="reveal-init flex items-center gap-3 text-[#f7941d] font-bold tracking-[0.3em] uppercase text-xs mb-6">
            <span className="w-12 h-[2px] bg-[#f7941d]" />
            The Future of Finance
          </div>
          <h1 className="reveal-init text-4xl sm:text-6xl md:text-8xl font-black text-gray-900 uppercase tracking-tighter leading-[0.95] mb-8 break-words">
            Shape The <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-[#f7941d] to-gray-800">Ecosystem</span>
          </h1>
          
          <div className="reveal-init flex items-center gap-2 text-sm font-bold tracking-widest text-gray-400 uppercase flex-wrap">
            <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-gray-900">Join Us</span>
          </div>
        </section>

        {/* KINETIC FLEX COLUMNS */}
        <section className="reveal-init w-full md:min-h-[60vh] flex flex-col md:flex-row gap-4 mt-8 h-auto">
          {joinPathways.map((path, idx) => {
            const isHovered = hoveredIndex === idx
            const isAnyHovered = hoveredIndex !== null
            const isCompressed = isAnyHovered && !isHovered
            
            return (
              <div
                key={path.id}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                onTouchStart={() => setHoveredIndex(idx)}
                className={`
                  relative overflow-hidden rounded-[2rem] border border-gray-200 shadow-lg cursor-pointer
                  transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] min-w-0 w-full
                  ${path.color} ${path.textColor}
                  ${isHovered 
                    ? "md:flex-[3] h-[320px] md:h-auto" 
                    : isCompressed 
                      ? "md:flex-[0.5] h-[150px] md:h-auto grayscale-[30%] opacity-70 md:opacity-60 md:grayscale-[50%]" 
                      : "md:flex-1 h-[190px] md:h-auto"}
                  flex flex-col justify-end p-6 md:p-8
                `}
              >
                {/* Large Background Icon */}
                <div className={`absolute top-6 right-6 sm:top-8 sm:right-8 opacity-10 transform transition-transform duration-700 ${isHovered ? "scale-125 md:scale-150 rotate-12" : "scale-100"}`}>
                  {path.icon}
                </div>

                <div className="relative z-10 flex flex-col h-full justify-between min-w-0 w-full">
                  
                  {/* Top Section */}
                  <div className={`flex items-start justify-between transition-opacity duration-500 delay-100 w-full ${isCompressed ? "opacity-0" : "opacity-100"}`}>
                    <span className={`font-bold tracking-[0.2em] text-xs uppercase ${path.accent}`}>0{path.id}</span>
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-current flex items-center justify-center transform transition-transform duration-500 flex-shrink-0 ${isHovered ? "rotate-45" : "rotate-0"}`}>
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                  {/* Bottom Content */}
                  <div className={`min-w-0 transition-opacity duration-500 w-full ${isCompressed ? "opacity-0" : "opacity-100"}`}>
                    {/* FIX: Changed whitespace rules to allow standard heading text wrap values safely */}
                    <h3 className={`font-bold text-xs tracking-widest uppercase mb-1 sm:mb-2 ${path.accent} whitespace-normal`}>
                      {path.subtitle}
                    </h3>
                    <h2 className="text-xl sm:text-2xl md:text-4xl font-black uppercase tracking-tighter leading-[1.1] mb-2 md:mb-4 whitespace-normal break-words">
                      {path.title}
                    </h2>
                    
                    {/* Expanding Description */}
                    <div className={`overflow-hidden transition-all duration-700 ease-in-out ${isHovered ? "max-h-[300px] opacity-100 mt-2 md:mt-4" : "max-h-0 opacity-0"}`}>
                      <p className="text-xs sm:text-sm md:text-base font-light leading-relaxed max-w-sm mb-4 md:mb-6 whitespace-normal">
                        {path.desc}
                      </p>
                      <Link 
                        href={path.link}
                        className="inline-flex items-center gap-2 font-bold uppercase text-[10px] sm:text-xs tracking-widest px-5 py-2.5 sm:px-6 sm:py-3 rounded-full border border-current hover:bg-white hover:text-gray-900 transition-colors whitespace-nowrap"
                      >
                        Initiate Contact
                      </Link>
                    </div>
                  </div>

                </div>
              </div>
            )
          })}
        </section>

      </div>
    </main>
  )
}