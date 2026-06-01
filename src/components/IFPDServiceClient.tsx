"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChevronRight, ArrowUpRight } from "lucide-react"

export default function IFPDServiceClient() {
  const heroRef = useRef<HTMLElement>(null)
  const imageRevealRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const relatedRef = useRef<HTMLElement>(null)

  const [hoveredCard, setHoveredCard] = useState<number | null>(0)

  const relatedServices = [
    { title: "Shariah Advisory and Audit (SAA) Cluster", img: "/services/s5.webp", link: "/services/saa" },
    { title: "Islamic Banking (IsB) Cluster", img: "/services/s8.webp", link: "/services/isb" },
    { title: "Islamic Microfinance Cluster (IMFC)", img: "/services/s10.webp", link: "/services/imfc" },
    { title: "Takaful Cluster", img: "/services/s12.webp", link: "/services/takaful" }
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

    if (imageRevealRef.current) {
      const imgWrapper = imageRevealRef.current.querySelector(".img-window")
      const imgInner = imageRevealRef.current.querySelector(".img-inner")

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: imageRevealRef.current,
          start: "top 80%",
          toggleActions: "restart reverse restart reverse"
        }
      })

      tl.fromTo(imgWrapper,
        { clipPath: "inset(40% 10% 40% 10% round 2rem)" },
        { clipPath: "inset(0% 0% 0% 0% round 0rem)", duration: 1.5, ease: "power3.inOut" }
      )
      .fromTo(imgInner,
        { scale: 1.5 },
        { scale: 1, duration: 2, ease: "power2.out" },
        "-=(1.5)"
      )
    }

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.querySelectorAll(".text-block"),
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power2.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 75%",
            toggleActions: "restart reverse restart reverse"
          }
        }
      )
    }

    if (relatedRef.current) {
      gsap.fromTo(
        relatedRef.current.querySelectorAll(".accordion-card"),
        { y: 100, rotationX: -45, opacity: 0, transformPerspective: 1000 },
        {
          y: 0, rotationX: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: relatedRef.current,
            start: "top 80%",
            toggleActions: "restart reverse restart reverse"
          }
        }
      )
    }
  }, [])

  return (
    <main className="min-h-screen bg-white pt-[72px]">
      
      <section ref={heroRef} className="relative py-24 md:py-32 flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/services/s4.webp" 
            alt="Islamic Finance Policy Development Strategic Meeting" // SEO Alt Text
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-gray-900/60" />
        </div>

        <div className="relative z-10 max-w-[90rem] mx-auto px-6 w-full">
          <h1 className="hero-anim text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-widest uppercase leading-tight drop-shadow-lg">
            Islamic Finance Policy<br/>Development
          </h1>
        </div>
      </section>

      <div className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-[90rem] mx-auto px-6">
          <div className="flex items-center flex-wrap text-xs font-bold tracking-widest text-gray-400 uppercase gap-2">
            <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
            <ChevronRight size={14} className="text-gray-300" />
            <Link href="/services" className="hover:text-[#f7941d] transition-colors">Services</Link>
            <ChevronRight size={14} className="text-gray-300" />
            <span className="text-[#f7941d]">Islamic Finance Policy Development</span>
          </div>
        </div>
      </div>

      <section className="py-12 bg-white">
        <div className="max-w-[90rem] mx-auto px-6">
          <div ref={imageRevealRef} className="relative w-full h-[50vh] md:h-[70vh] min-h-[400px]">
            <div className="img-window absolute inset-0 overflow-hidden">
              <div className="img-inner absolute inset-0">
                <Image
                  src="/services/s3.webp" 
                  alt="Islamic Finance Regulatory Framework and Ecosystem" // SEO Alt Text
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div ref={contentRef} className="space-y-8">
            <h2 className="text-block text-3xl md:text-4xl font-black text-gray-900">
              Islamic Finance Policy Development
            </h2>
            <div className="text-block w-16 h-1 bg-[#f7941d] rounded-full" />
            <p className="text-block text-gray-500 leading-loose text-lg font-light">
              The IFPD cluster provides advisory and consultancy to the governments and regulators who are new or planning to jump in the Islamic finance industry for the development and implementation of Islamic finance policy. It also assists to develop the Shariah Governance structure including Shariah board and Shariah guidelines.
            </p>
          </div>
        </div>
      </section>

      <section ref={relatedRef} className="py-24 bg-gray-50 border-t border-gray-100 overflow-hidden">
        <div className="max-w-[90rem] mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl font-black text-gray-900 uppercase tracking-widest mb-4">
              Related Services
            </h2>
            <div className="w-full h-px bg-gray-200" />
          </div>

          <div className="flex flex-col md:flex-row gap-4 h-[600px] md:h-[450px]">
            {relatedServices.map((service, index) => (
              <Link 
                key={index} 
                href={service.link}
                onMouseEnter={() => setHoveredCard(index)}
                className={`accordion-card relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)] flex-grow ${hoveredCard === index ? "basis-1/2 md:basis-2/3" : "basis-1/6 md:basis-1/6"}`}
              >
                <Image
                  src={service.img}
                  alt={`${service.title} - Noor IFS`}
                  fill
                  className={`object-cover transition-transform duration-1000 ${hoveredCard === index ? "scale-105" : "scale-100"}`}
                />
                <div className={`absolute inset-0 bg-gray-900 transition-opacity duration-700 ${hoveredCard === index ? "opacity-40" : "opacity-70"}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent" />

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full bg-[#f7941d] flex items-center justify-center flex-shrink-0 transform transition-transform duration-500 ${hoveredCard === index ? "scale-100" : "scale-0 opacity-0"}`}>
                      <ArrowUpRight size={20} className="text-white" />
                    </div>
                    <h3 className={`text-white font-bold transition-all duration-500 origin-left ${hoveredCard === index ? "text-xl md:text-2xl" : "text-lg md:-rotate-90 md:origin-bottom-left md:translate-y-[-10px] md:translate-x-[20px] md:whitespace-nowrap md:absolute md:bottom-6 md:left-2"}`}>
                      {service.title}
                    </h3>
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