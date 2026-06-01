"use client"

import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Maximize2, X } from "lucide-react"
import gsap from "gsap"

export default function GalleryClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedImg, setSelectedImg] = useState<string | null>(null)

  const galleryItems = [
    { src: "/gallery/g1.webp", title: "Takaful Training Session", category: "Events" },
    { src: "/gallery/g2.webp", title: "Industrial Visit Dubai", category: "Visits" },
    { src: "/gallery/g3.webp", title: "FinTech Workshop", category: "Research" },
    { src: "/gallery/g4.webp", title: "Corporate Registration", category: "Archive" },
    { src: "/gallery/g5.webp", title: "Islamic Banking Series", category: "Events" },
    { src: "/gallery/g6.webp", title: "Kuala Lumpur Delegation", category: "Visits" },
    { src: "/gallery/g7.webp", title: "Digital Shariah Lab", category: "Tech" },
    { src: "/gallery/g8.webp", title: "Global Finance Summit", category: "Archive" },
  ]

  useEffect(() => {
    const cards = document.querySelectorAll(".gallery-card")
    
    // FIX: Check for standard touch support profile limits
    const isTouch = window.matchMedia("(pointer: coarse)").matches

    cards.forEach((card, i) => {
      gsap.fromTo(card, 
        { 
          opacity: 0, 
          scale: isTouch ? 0.8 : 0, 
          // FIX: Limit wild translation coordinates on small screens to stop layout breaks
          x: isTouch ? 0 : (Math.random() - 0.5) * 1000, 
          y: isTouch ? 40 : (Math.random() - 0.5) * 1000,
          rotation: isTouch ? 0 : Math.random() * 360 
        },
        { 
          opacity: 1, 
          scale: 1, 
          x: 0, 
          y: 0, 
          rotation: 0, 
          duration: isTouch ? 1 : 2, 
          delay: i * 0.05, 
          ease: "expo.out" 
        }
      )
    })

    // FIX: Disable the tracking mouse updates entirely on touch points
    if (!isTouch) {
      const handleMouseMove = (e: MouseEvent) => {
        if (!containerRef.current) return
        const { clientX, clientY } = e
        
        cards.forEach((card: any) => {
          const rect = card.getBoundingClientRect()
          const cardCenterX = rect.left + rect.width / 2
          const cardCenterY = rect.top + rect.height / 2
          
          const deltaX = (clientX - cardCenterX) * 0.05
          const deltaY = (clientY - cardCenterY) * 0.05

          gsap.to(card, {
            x: deltaX,
            y: deltaY,
            duration: 0.8,
            ease: "power2.out"
          })
        })
      }

      window.addEventListener("mousemove", handleMouseMove)
      return () => window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <main className="min-h-screen bg-white pt-24 md:pt-[120px] pb-32 overflow-hidden w-full" ref={containerRef}>
      
      <section className="max-w-[90rem] mx-auto px-6 mb-16 md:mb-20">
        <div className="relative w-full">
          <div className="flex items-center gap-3 text-[#f7941d] font-bold tracking-[0.3em] uppercase text-xs mb-6">
            <span className="w-12 h-[2px] bg-[#f7941d]" />
            Visual Archive
          </div>
          {/* FIX: Add word breaking constraints for compact display frames */}
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-gray-900 uppercase tracking-tighter leading-[0.95] mb-10 break-words">
            Picture <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-[#f7941d] to-gray-800">Gallery</span>
          </h1>
          
          <div className="flex items-center gap-2 text-sm font-bold tracking-widest text-gray-400 uppercase flex-wrap">
            <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
            <ChevronRight size={14} />
            <Link href="/resources" className="hover:text-[#f7941d] transition-colors">Resources</Link>
            <ChevronRight size={14} />
            <span className="text-gray-900">Picture Gallery</span>
          </div>
        </div>
      </section>

      <section className="max-w-[90rem] mx-auto px-6 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-[2000px] w-full">
          {galleryItems.map((item, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedImg(item.src)}
              className="gallery-card group relative aspect-[4/5] bg-gray-100 rounded-[2rem] overflow-hidden cursor-pointer transition-shadow duration-500 hover:shadow-[0_20px_50px_rgba(247,148,29,0.2)] w-full"
            >
              {/* FIX: Appended structured responsive size properties to avoid browser console warnings */}
              <Image 
                src={item.src} 
                alt={`${item.title} - Noor Islamic Finance Visual Archive`} 
                fill 
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* FIX: Change default opacity setting on touch viewports so users can read the category copy labels */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 sm:p-8 w-full">
                <p className="text-[#f7941d] font-bold text-xs uppercase tracking-[0.2em] mb-2">{item.category}</p>
                <h3 className="text-white text-lg sm:text-xl font-bold mb-4">{item.title}</h3>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 shadow-md">
                  <Maximize2 size={18} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedImg && (
        <div 
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-white/95 backdrop-blur-2xl"
          onClick={() => setSelectedImg(null)}
        >
          <button className="absolute top-6 right-6 sm:top-10 sm:right-10 w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-[#f7941d] transition-colors shadow-lg z-50">
            <X size={24} />
          </button>
          
          <div 
            className="relative w-full max-w-6xl aspect-square sm:aspect-video rounded-[2rem] sm:rounded-[3rem] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* FIX: Added structured layout fill constraint rules */}
            <Image src={selectedImg} alt="Islamic Finance Event Full View" fill sizes="(max-width: 1280px) 100vw, 1152px" className="object-cover" />
            <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 text-white z-10">
              <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tighter">Visual Insight</h2>
              <p className="text-[#f7941d] font-bold text-sm sm:text-base">Digital Archive Module</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>
        </div>
      )}

      <div className="mt-24 md:mt-32 text-center w-full">
        <div className="inline-flex items-center gap-4 text-gray-300 font-bold uppercase tracking-[0.5em] text-[10px]">
          <span className="w-12 sm:w-20 h-[1px] bg-gray-100" />
          End of Archive
          <span className="w-12 sm:w-20 h-[1px] bg-gray-100" />
        </div>
      </div>

    </main>
  )
}