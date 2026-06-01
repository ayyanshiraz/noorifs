`use client`

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  const services = [
    `Consultancy`,
    `Shariah Advisory`,
    `Shariah Audit`,
    `Product Development`,
    `Research`,
    `Training & Education`
  ]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const section = sectionRef.current
    const textElements = textRef.current?.children
    const cardsElements = cardsRef.current?.children

    if (!section || !textElements || !cardsElements) return

    const mm = gsap.matchMedia()

    mm.add(`(min-width: 1024px)`, () => {
      gsap.fromTo(
        textElements,
        { opacity: 0, y: 50, filter: `blur(10px)` },
        {
          opacity: 1,
          y: 0,
          filter: `blur(0px)`,
          duration: 1.2,
          stagger: 0.2,
          ease: `power3.out`,
          scrollTrigger: {
            trigger: section,
            start: `top 75%`,
            toggleActions: `play reverse play reverse`
          },
        }
      )

      gsap.fromTo(
        cardsElements,
        { opacity: 0, x: 100, rotationY: 45 },
        {
          opacity: 1,
          x: 0,
          rotationY: 0,
          duration: 1,
          stagger: 0.15,
          ease: `back.out(1.7)`,
          scrollTrigger: {
            trigger: section,
            start: `top 70%`,
            toggleActions: `play reverse play reverse`
          },
        }
      )
    })

    mm.add(`(max-width: 1023px)`, () => {
      gsap.fromTo(
        textElements,
        { opacity: 0, y: 30, filter: `blur(5px)` },
        {
          opacity: 1,
          y: 0,
          filter: `blur(0px)`,
          duration: 1,
          stagger: 0.1,
          ease: `power2.out`,
          scrollTrigger: {
            trigger: section,
            start: `top 85%`,
            toggleActions: `play none none none`
          },
        }
      )

      gsap.fromTo(
        cardsElements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: `power2.out`,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: `top 90%`,
            toggleActions: `play none none none`
          },
        }
      )
    })

    return () => mm.revert()
  }, [])

  return (
    <section 
      ref={sectionRef} 
      className={`relative w-full bg-white flex items-center py-16 md:py-24 overflow-hidden border-t border-gray-100`}
    >
      <div className={`max-w-[90rem] mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 relative z-10 items-center`}>
        
        <div ref={textRef} className={`space-y-6 md:space-y-8`}>
          <h2 className={`text-4xl md:text-7xl font-black text-gray-900 uppercase tracking-tight md:tracking-widest`}>
            About Us
          </h2>
          
          <p className={`text-base md:text-xl text-gray-700 font-light leading-relaxed`}>
            Noor Islamic Finance Solutions (IFS) working with passion to promote Islamic banking and finance for sustainable growth over the globe through its specialized services.
          </p>
          
          <p className={`text-gray-500 leading-relaxed md:leading-loose text-sm md:text-base`}>
            Noor IFS provides consultancy services in all areas of Islamic finance industry including Islamic banking, Islamic microfinance, Takaful, Sukuk, and Islamic fund management.
          </p>

          <Link 
            href={`/about`} 
            className={`inline-block mt-4 md:mt-8 px-8 py-4 bg-white border-2 border-gray-200 rounded-full text-gray-900 font-bold tracking-widest md:hover:bg-[#f7941d] md:hover:text-white md:hover:border-[#f7941d] active:bg-[#f7941d] active:text-white active:scale-95 transition-all duration-500 uppercase text-xs md:text-sm cursor-pointer`}
          >
            Read More
          </Link>
        </div>

        <div ref={cardsRef} className={`grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mt-8 lg:mt-0`}>
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group relative p-6 md:p-8 rounded-2xl bg-white border border-gray-100 shadow-sm md:hover:shadow-xl md:hover:border-[#f7941d]/30 active:bg-[#f7941d] active:scale-95 transition-all duration-300 cursor-pointer overflow-hidden transform md:hover:-translate-y-2`}
            >
              {/* Overlay for desktop hover effect */}
              <div className={`absolute inset-0 bg-gradient-to-br from-[#f7941d]/10 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className={`relative z-10 flex flex-col justify-between h-full`}>
                <div className={`w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mb-4 md:mb-6 md:group-hover:bg-white active:bg-white transition-colors duration-300`}>
                  <span className={`text-gray-500 font-bold md:group-hover:text-[#f7941d] active:text-[#f7941d] transition-colors duration-300`}>{index + 1}</span>
                </div>
                {/* FIX: Changed md:group-hover:text-white to md:group-hover:text-black to prevent typography visibility loss */}
                <h3 className={`text-base md:text-lg font-bold text-gray-900 tracking-wide md:group-hover:text-black active:text-white transition-colors duration-300`}>
                  {service}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}