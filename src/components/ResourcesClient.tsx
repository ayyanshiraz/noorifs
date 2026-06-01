"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import { BookOpen, Image as ImageIcon, ChevronRight, ArrowRight } from "lucide-react"
import gsap from "gsap"

export default function ResourcesClient() {
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(
      ".reveal-init",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power4.out" }
    )

    const cards = document.querySelectorAll(".resource-card")
    cards.forEach((card) => {
      card.addEventListener("mousemove", (e: any) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = (y - centerY) / 10
        const rotateY = (centerX - x) / 10

        gsap.to(card, {
          rotateX: rotateX,
          rotateY: rotateY,
          duration: 0.5,
          ease: "power2.out",
        })
      })

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.3)",
        })
      })
    })
  }, [])

  const resourceSectors = [
    {
      title: "Knowledge Center",
      desc: "Explore our deep archives of Islamic Finance insights and scholarly research papers",
      icon: <BookOpen size={48} className="text-[#f7941d]" />,
      link: "/resources/knowledge-center",
      bg: "bg-white",
    },
    {
      title: "Picture Gallery",
      desc: "A visual journey through our global events and industrial exposure visits",
      icon: <ImageIcon size={48} className="text-[#f7941d]" />,
      link: "/resources/gallery",
      bg: "bg-gray-50",
    },
  ]

  return (
    <main className="min-h-screen bg-white pt-[120px] pb-32">
      <section className="max-w-[90rem] mx-auto px-6 mb-20">
        <div className="reveal-init border-l-4 border-[#f7941d] pl-8">
          <h1 className="text-5xl md:text-7xl font-black text-gray-800 uppercase tracking-tighter mb-4">
            RESOURCES
          </h1>
          <div className="flex items-center gap-2 text-sm font-bold tracking-widest text-gray-400 uppercase">
            <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-gray-800">Resources Hub</span>
          </div>
        </div>
      </section>

      <section className="max-w-[90rem] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10" ref={cardsRef}>
          {resourceSectors.map((sector, idx) => (
            <Link key={idx} href={sector.link} className="block group">
              <div className={`resource-card reveal-init ${sector.bg} p-12 md:p-20 rounded-[3rem] border border-gray-100 shadow-xl transition-all duration-500 hover:shadow-2xl relative overflow-hidden h-full flex flex-col justify-between`}
                   style={{ transformStyle: "preserve-3d" }}>
                
                <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                  {sector.icon}
                </div>

                <div>
                  <div className="mb-8 transform-gpu" style={{ transform: "translateZ(50px)" }}>
                    {sector.icon}
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 transform-gpu" style={{ transform: "translateZ(40px)" }}>
                    {sector.title}
                  </h2>
                  <p className="text-xl text-gray-500 font-light leading-relaxed max-w-md mb-12 transform-gpu" style={{ transform: "translateZ(30px)" }}>
                    {sector.desc}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-[#f7941d] font-bold uppercase tracking-widest transform-gpu" style={{ transform: "translateZ(60px)" }}>
                  <span>Enter Sector</span>
                  <ArrowRight size={20} className="group-hover:translate-x-3 transition-transform" />
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-[#f7941d]/0 via-[#f7941d]/0 to-[#f7941d]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}