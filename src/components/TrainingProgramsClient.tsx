"use client"

import React, { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChevronRight, ArrowRight } from "lucide-react"

export default function TrainingProgramsClient() {
  const heroRef = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const programs = [
    {
      id: 1,
      title: "Two Days Training on Takaful (Islamic Insurance) and Takaful Product Development",
      desc: "Two Days Training on Takaful (Islamic Insurance) an...",
      img: "/Events/e3.webp",
      link: "/events/training/takaful"
    },
    {
      id: 2,
      title: "INDUSTRIAL EXPOSURE VISITS",
      desc: "Islamic Banking and Finance Exposure Visit with Isl...",
      img: "/Events/e4.webp",
      link: "/events/training/visits"
    },
    {
      id: 3,
      title: "Two Days Islamic Banking, Finance and Islamic FinTech",
      desc: "Two Days Islamic Banking, Finance and Islamic FinT...",
      img: "/Events/e5.webp",
      link: "/events/training/fintech"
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

    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.querySelectorAll(".program-card"),
        { y: 60, opacity: 0 },
        {
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.2, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "restart reverse restart reverse"
          }
        }
      )
    }
  }, [])

  return (
    <main className="min-h-screen bg-gray-50 pt-[72px]">
      <section ref={heroRef} className="relative py-24 md:py-32 flex items-center overflow-hidden bg-gray-500">
        <div className="absolute inset-0 z-0">
          <Image src="/Events/e2.webp" alt="Islamic Finance Training Programs Overview" fill className="object-cover mix-blend-overlay opacity-50" priority />
          <div className="absolute inset-0 bg-gray-700/80" />
        </div>
        <div className="relative z-10 max-w-[90rem] mx-auto px-6 w-full">
          <h1 className="hero-anim text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-widest uppercase leading-tight drop-shadow-lg">
            TRAINING PROGRAMS
          </h1>
        </div>
      </section>

      <div className="bg-white border-b border-gray-100 py-4 shadow-sm relative z-20">
        <div className="max-w-[90rem] mx-auto px-6">
          <div className="flex items-center flex-wrap text-xs font-bold tracking-widest text-gray-400 uppercase gap-2">
            <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
            <ChevronRight size={14} className="text-gray-300" />
            <Link href="/events" className="hover:text-[#f7941d] transition-colors">Events</Link>
            <ChevronRight size={14} className="text-gray-300" />
            <span className="text-[#f7941d]">Training Programs</span>
          </div>
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="max-w-[90rem] mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-16 flex flex-col items-center">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-widest mb-4">TRAINING PROGRAMS</h2>
            <div className="w-20 h-1 bg-[#f7941d] rounded-full" />
          </div>

          <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <Link 
                key={program.id} 
                href={program.link}
                className="program-card group flex flex-col bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
                  <Image src={program.img} alt={`${program.title} Certification`} fill className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out" />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 leading-snug group-hover:text-[#f7941d] transition-colors duration-300 line-clamp-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed font-light mb-8 flex-grow">
                    {program.desc}
                  </p>
                  <div className="mt-auto inline-flex items-center justify-center gap-2 bg-[#f7941d] text-white px-6 py-3 rounded-md font-medium text-sm transition-all duration-300 group-hover:bg-gray-900 group-hover:shadow-md w-max">
                    <span>Read more</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}