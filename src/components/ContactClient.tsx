"use client"

import React, { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { MapPin, Phone, Mail, Send, ChevronRight } from "lucide-react"
import gsap from "gsap"

export default function ContactClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const magneticBtnRef = useRef<HTMLButtonElement>(null)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const contactDetails = [
    {
      id: "location",
      icon: <MapPin size={32} strokeWidth={1.5} />,
      title: "Headquarters",
      value: "Lahore, Pakistan",
      sub: "Global Operations Center",
    },
    {
      id: "phone",
      icon: <Phone size={32} strokeWidth={1.5} />,
      title: "Direct Line",
      value: "+92 321 414 9969",
      sub: "Available 9AM to 6PM PKT",
    },
    {
      id: "email",
      icon: <Mail size={32} strokeWidth={1.5} />,
      title: "Digital Comms",
      value: "info@noorifs.com",
      sub: "24/7 Support Desk",
    }
  ]

  useEffect(() => {
    // 1. Cinematic Staggered Entrance
    gsap.fromTo(
      ".reveal-init",
      { y: 50, opacity: 0, filter: "blur(10px)" },
      { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.2, stagger: 0.15, ease: "power3.out" }
    )

    // 2. Magnetic Button Physics
    const btn = magneticBtnRef.current
    if (btn) {
      const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "elastic.out(1, 0.3)" })
      const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "elastic.out(1, 0.3)" })

      const handleMouseMove = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect()
        const relX = e.clientX - rect.left
        const relY = e.clientY - rect.top
        xTo((relX - rect.width / 2) * 0.3)
        yTo((relY - rect.height / 2) * 0.3)
      }

      const handleMouseLeave = () => {
        xTo(0)
        yTo(0)
      }

      btn.addEventListener("mousemove", handleMouseMove)
      btn.addEventListener("mouseleave", handleMouseLeave)

      return () => {
        btn.removeEventListener("mousemove", handleMouseMove)
        btn.removeEventListener("mouseleave", handleMouseLeave)
      }
    }
  }, [])

  useEffect(() => {
    // 3. Map Hologram Tilt Physics
    const mapBox = document.querySelector(".map-container") as HTMLElement
    if (mapBox) {
      const handleMapMove = (e: MouseEvent) => {
        const rect = mapBox.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = (y - centerY) / 30
        const rotateY = (centerX - x) / 30

        gsap.to(mapBox, {
          rotateX: rotateX,
          rotateY: rotateY,
          transformPerspective: 1000,
          duration: 0.5,
          ease: "power2.out",
        })
      }

      const handleMapLeave = () => {
        gsap.to(mapBox, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.3)",
        })
      }

      mapBox.addEventListener("mousemove", handleMapMove)
      mapBox.addEventListener("mouseleave", handleMapLeave)

      return () => {
        mapBox.removeEventListener("mousemove", handleMapMove)
        mapBox.removeEventListener("mouseleave", handleMapLeave)
      }
    }
  }, [])

  return (
    <main className="min-h-screen bg-[#f8f9fa] pt-[120px] pb-32 overflow-hidden" ref={containerRef}>
      
      {/* --- FLOATING DECORATIVE BACKGROUND --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-[#f7941d]/5 blur-[100px]" />
        <div className="absolute bottom-10 left-[-10%] w-[500px] h-[500px] rounded-full bg-gray-300/20 blur-[100px]" />
      </div>

      <div className="max-w-[90rem] mx-auto px-6 relative z-10">
        
        {/* --- HERO WITH LIVE MAP --- */}
        <section className="mb-20 flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          <div className="w-full lg:w-5/12">
            <div className="reveal-init flex items-center gap-3 text-[#f7941d] font-bold tracking-[0.3em] uppercase text-xs mb-6">
              <span className="w-12 h-[2px] bg-[#f7941d]" />
              Global Reach
            </div>
            <h1 className="reveal-init text-6xl md:text-8xl font-black text-gray-900 uppercase tracking-tighter leading-[0.95] mb-8">
              Initiate <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-[#f7941d] to-gray-800">Contact</span>
            </h1>
            
            <div className="reveal-init flex items-center gap-2 text-sm font-bold tracking-widest text-gray-400 uppercase">
              <Link href="/" className="hover:text-[#f7941d] transition-colors">Home</Link>
              <ChevronRight size={14} />
              <span className="text-gray-900">Contact Us</span>
            </div>
          </div>

          {/* 3D Kinetic Live Map */}
          <div className="w-full lg:w-7/12 reveal-init perspective-[2000px]">
            <div className="relative w-full aspect-video rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-200 map-container group">
              
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54488.33071790943!2d74.19532144863282!3d31.3997778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391901754ddeda89%3A0x2da21cf4ec13bd8b!2sAudit%20%26%20Accounts%20Society%20Office%20Phase%201!5e0!3m2!1sen!2sus!4v1778134187284!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Noor Islamic Finance Solutions Headquarters Map Location" // SEO and Accessibility Title
                className="w-full h-full grayscale-[80%] group-hover:grayscale-0 transition-all duration-1000"
              />
              
              {/* Glassmorphic Location Marker */}
              <div className="absolute bottom-6 left-6 bg-white/80 backdrop-blur-xl border border-white/50 p-4 rounded-2xl flex items-center gap-4 shadow-[0_10px_30px_rgba(0,0,0,0.1)] pointer-events-none">
                <div className="w-10 h-10 bg-gray-900 text-white rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-[#f7941d] uppercase tracking-[0.2em] mb-1">Headquarters</p>
                  <p className="text-xs font-bold text-gray-900 uppercase tracking-widest">75-B, Audit & Accounts</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* --- DYNAMIC SPLIT LAYOUT --- */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* LEFT: HOLOGRAPHIC CONTACT CARDS */}
          <div className="w-full lg:w-5/12 flex flex-col gap-6">
            {contactDetails.map((detail) => (
              <div 
                key={detail.id}
                className="reveal-init group relative bg-white border border-gray-100 p-8 md:p-10 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden flex items-start gap-6"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#f7941d]/0 to-[#f7941d]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-[#f7941d] group-hover:text-white transition-colors duration-500 flex-shrink-0">
                  {detail.icon}
                </div>
                
                <div className="relative z-10 flex flex-col justify-center h-full pt-1">
                  <p className="text-[#f7941d] font-bold text-xs uppercase tracking-widest mb-1">{detail.title}</p>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight mb-2 group-hover:translate-x-2 transition-transform duration-500">
                    {detail.value}
                  </h3>
                  <p className="text-sm text-gray-500 font-light">{detail.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: THE SENTIENT FORM */}
          <div className="reveal-init w-full lg:w-7/12 bg-white rounded-[3rem] p-10 md:p-16 border border-gray-100 shadow-xl relative overflow-hidden">
            
            <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-2">Send a Direct Message</h2>
            <p className="text-gray-500 font-light mb-12">Our team will review your inquiry and respond promptly.</p>

            <form className="flex flex-col gap-8" onSubmit={(e) => e.preventDefault()}>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group">
                  <label className={`block text-xs font-bold tracking-widest uppercase mb-2 transition-colors duration-300 ${focusedField === "name" ? "text-[#f7941d]" : "text-gray-400"}`}>
                    Full Name
                  </label>
                  <div className="relative overflow-hidden rounded-xl">
                    <input 
                      type="text"
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-xl outline-none text-gray-900 transition-all duration-300 focus:bg-white"
                      placeholder="Enter your name"
                    />
                    <div className={`absolute bottom-0 left-0 h-1 bg-[#f7941d] transition-all duration-500 ease-out ${focusedField === "name" ? "w-full" : "w-0"}`} />
                  </div>
                </div>

                <div className="relative group">
                  <label className={`block text-xs font-bold tracking-widest uppercase mb-2 transition-colors duration-300 ${focusedField === "email" ? "text-[#f7941d]" : "text-gray-400"}`}>
                    Email Address
                  </label>
                  <div className="relative overflow-hidden rounded-xl">
                    <input 
                      type="email"
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-xl outline-none text-gray-900 transition-all duration-300 focus:bg-white"
                      placeholder="Enter your email"
                    />
                    <div className={`absolute bottom-0 left-0 h-1 bg-[#f7941d] transition-all duration-500 ease-out ${focusedField === "email" ? "w-full" : "w-0"}`} />
                  </div>
                </div>
              </div>

              <div className="relative group">
                <label className={`block text-xs font-bold tracking-widest uppercase mb-2 transition-colors duration-300 ${focusedField === "subject" ? "text-[#f7941d]" : "text-gray-400"}`}>
                  Inquiry Subject
                </label>
                <div className="relative overflow-hidden rounded-xl">
                  <input 
                    type="text"
                    onFocus={() => setFocusedField("subject")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-xl outline-none text-gray-900 transition-all duration-300 focus:bg-white"
                    placeholder="How can we help you?"
                  />
                  <div className={`absolute bottom-0 left-0 h-1 bg-[#f7941d] transition-all duration-500 ease-out ${focusedField === "subject" ? "w-full" : "w-0"}`} />
                </div>
              </div>

              <div className="relative group">
                <label className={`block text-xs font-bold tracking-widest uppercase mb-2 transition-colors duration-300 ${focusedField === "message" ? "text-[#f7941d]" : "text-gray-400"}`}>
                  Your Message
                </label>
                <div className="relative overflow-hidden rounded-xl">
                  <textarea 
                    rows={5}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-gray-50 border border-gray-100 px-6 py-4 rounded-xl outline-none text-gray-900 transition-all duration-300 focus:bg-white resize-none"
                    placeholder="Type your detailed message here..."
                  />
                  <div className={`absolute bottom-0 left-0 h-1 bg-[#f7941d] transition-all duration-500 ease-out ${focusedField === "message" ? "w-full" : "w-0"}`} />
                </div>
              </div>

              <div className="mt-4">
                <button 
                  ref={magneticBtnRef}
                  type="submit"
                  className="flex items-center gap-3 bg-gray-900 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#f7941d] transition-colors duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.1)]"
                >
                  Transmit Message <Send size={16} />
                </button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </main>
  )
}