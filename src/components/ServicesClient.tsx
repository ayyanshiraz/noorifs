"use client"

import React, { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronRight, ArrowRight } from 'lucide-react'

export default function ServicesClient() {
  const containerRef = useRef<HTMLDivElement>(null)

  const services = [
    {
      title: `Islamic Finance Policy Development`,
      desc: `The IFPD cluster focuses on shaping robust regulatory frameworks and ethical financial ecosystems to ensure sustainable economic growth aligned with Shariah principles.`,
      img: `/services/s3.webp`,
      icon: `01`,
      link: `/services/ifpd`
    },
    {
      title: `Shariah Advisory And Audit (SAA)`,
      desc: `Comprehensive Shariah Advisory and audit services ensuring complete compliance, operational transparency, and trust in your financial products and daily operations.`,
      img: `/services/s5.webp`,
      icon: `02`,
      link: `/services/saa`
    },
    {
      title: `Islamic Banking (IsB) Cluster`,
      desc: `The banking industry is transforming. We help integrate ethical values, risk-sharing mechanisms, and asset-backed financing into modern banking structures.`,
      img: `/services/s8.webp`,
      icon: `03`,
      link: `/services/isb`
    },
    {
      title: `Islamic Microfinance Cluster (IMFC)`,
      desc: `IMFC provides state-of-the-art microfinance solutions designed to empower local communities, foster entrepreneurship, and eradicate poverty ethically.`,
      img: `/services/s10.webp`,
      icon: `04`,
      link: `/services/imfc`
    },
    {
      title: `Takaful Cluster`,
      desc: `Islamic Insurance built on mutual cooperation, shared responsibility, and ethical protection, providing a Shariah-compliant safety net for businesses and individuals.`,
      img: `/services/s12.webp`,
      icon: `05`,
      link: `/services/takaful`
    },
    {
      title: `Sukuk Cluster`,
      desc: `Structuring Sukuk (Islamic bonds) and investment certificates that drive sustainable infrastructure development, corporate growth, and ethical capital raising.`,
      img: `/services/s14.webp`,
      icon: `06`,
      link: `/services/sukuk`
    }
  ]

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    if (containerRef.current) {
      const rows = containerRef.current.querySelectorAll(`.service-row`)

      rows.forEach((row, index) => {
        const textBlock = row.querySelector(`.service-text`)
        const imgBlock = row.querySelector(`.service-img`)
        const imgInner = row.querySelector(`.service-img-inner`)
        const isEven = index % 2 === 0
        
        const xOffset = window.innerWidth < 768 ? 20 : 100

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: `top 85%`,
            toggleActions: `restart reverse restart reverse`
          }
        })

        tl.fromTo(textBlock,
          { x: isEven ? -xOffset : xOffset, opacity: 0, filter: `blur(10px)` },
          { x: 0, opacity: 1, filter: `blur(0px)`, duration: 1.2, ease: `power3.out` }
        )
        .fromTo(imgBlock,
          { clipPath: isEven ? `inset(0 100% 0 0)` : `inset(0 0 0 100%)` },
          { clipPath: `inset(0 0% 0 0)`, duration: 1.2, ease: `power3.inOut` }, `-=1`
        )
        .fromTo(imgInner,
          { scale: 1.2 },
          { scale: 1, duration: 1.5, ease: `power2.out` }, `-=1.2`
        )
      })
    }
  }, [])

  return (
    <main className={`min-h-screen bg-white pt-[72px] overflow-x-hidden`}>
      <section className={`relative h-[60vh] md:h-[75vh] min-h-[400px] flex items-center justify-center overflow-hidden`}>
        <div className={`absolute inset-0 z-0`}>
          <Image src={`/services/s2.webp`} alt={`Shariah-Compliant Financial Solutions Overview`} fill className={`object-cover`} priority />
          <div className={`absolute inset-0 bg-gradient-to-b from-gray-900/80 to-gray-900/60`} />
        </div>
        <div className={`relative z-10 text-center px-6 mt-8`}>
          <h1 className={`text-4xl md:text-7xl font-black text-white mb-4 tracking-wider uppercase drop-shadow-lg`}>Our Services</h1>
          <p className={`text-base md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed`}>
            Comprehensive Shariah-compliant financial solutions tailored for sustainable global growth.
          </p>
        </div>
      </section>

      <div className={`bg-white border-b border-gray-100 py-4`}>
        <div className={`max-w-[90rem] mx-auto px-6`}>
          <div className={`flex items-center text-[10px] md:text-xs font-bold tracking-widest text-gray-400 uppercase`}>
            <Link href={`/`} className={`hover:text-[#f7941d] transition-colors`}>Home</Link>
            <ChevronRight size={14} className={`mx-1 md:mx-2`} />
            <span className={`text-[#f7941d]`}>Services</span>
          </div>
        </div>
      </div>

      <section className={`py-12 md:py-20 bg-white`}>
        <div className={`max-w-4xl mx-auto px-6 text-center space-y-4 md:space-y-6`}>
          <h2 className={`text-2xl md:text-4xl font-black text-gray-900 uppercase tracking-wider`}>
            Specialized <span className={`text-[#f7941d]`}>Clusters</span>
          </h2>
          <div className={`w-16 md:w-20 h-1 bg-[#f7941d] mx-auto rounded-full`} />
          <p className={`text-gray-500 leading-relaxed text-base md:text-lg font-light`}>
            Noor Islamic Finance Solutions offers its specialized services through its specialized cluster consisting on vibrant and vigilant experts.
          </p>
        </div>
      </section>

      <section ref={containerRef} className={`py-8 md:py-12 bg-white`}>
        <div className={`max-w-[90rem] mx-auto px-6 flex flex-col gap-16 md:gap-32`}>
          {services.map((service, index) => (
            <div key={index} className={`service-row flex flex-col md:flex-row items-center gap-8 md:gap-20 ${index % 2 !== 0 ? `md:flex-row-reverse` : ``}`}>
              <div className={`service-text flex-1 space-y-4 md:space-y-6 w-full`}>
                <div className={`text-[#f7941d] text-5xl md:text-8xl font-black opacity-20 leading-none tracking-tighter`}>{service.icon}</div>
                <h3 className={`text-2xl md:text-4xl font-black text-gray-900 uppercase tracking-wide leading-tight`}>{service.title}</h3>
                <div className={`w-12 md:w-16 h-1 bg-[#f7941d] rounded-full`} />
                <p className={`text-gray-500 leading-relaxed md:leading-loose text-base md:text-lg font-light`}>{service.desc}</p>
                <Link href={service.link} className={`mt-4 md:mt-8 group flex items-center gap-4 text-gray-900 font-bold uppercase tracking-widest inline-flex text-xs md:text-sm hover:text-[#f7941d] transition-colors`}>
                  <span>Explore Cluster</span>
                  <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-[#f7941d] group-hover:bg-[#f7941d] group-hover:text-white transition-all duration-300`}>
                    <ArrowRight size={14} />
                  </div>
                </Link>
              </div>

              <div className={`service-img flex-1 w-full relative`}>
                <Link href={service.link} className={`block relative w-full aspect-[4/3] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-xl md:shadow-2xl group`}>
                  <div className={`service-img-inner absolute inset-0`}>
                    <Image src={service.img} alt={`${service.title}`} fill className={`object-cover transform group-hover:scale-105 transition-transform duration-700`} />
                    <div className={`absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors duration-500`} />
                  </div>
                </Link>
                <div className={`absolute top-6 md:top-10 ${index % 2 === 0 ? `-right-4 md:-right-6` : `-left-4 md:-left-6`} w-full h-full border-2 border-[#f7941d]/20 rounded-[1.5rem] md:rounded-[2rem] -z-10`} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={`py-16 md:py-24 bg-gray-50 border-t border-gray-100`}>
        <div className={`max-w-4xl mx-auto px-6 text-center space-y-6`}>
          <h2 className={`text-2xl md:text-4xl font-black text-gray-900 uppercase tracking-wider`}>Professional Certifications</h2>
          <div className={`w-16 md:w-20 h-1 bg-[#f7941d] mx-auto rounded-full`} />
          <p className={`text-gray-500 leading-relaxed text-base md:text-lg font-light`}>
            Professional Certification to uplift the knowledge base of industry professionals and students.
          </p>
        </div>
      </section>

      <section className={`py-20 md:py-32 bg-[#f7941d] relative overflow-hidden`}>
        <div className={`absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent`} />
        <div className={`max-w-4xl mx-auto px-6 text-center relative z-10 space-y-6 md:space-y-8`}>
          <h2 className={`text-3xl md:text-5xl font-black text-white uppercase tracking-wider`}>Ready to Transform Your Financial Ecosystem?</h2>
          <Link href={`/contact`} className={`mt-6 md:mt-8 bg-white text-[#f7941d] px-8 md:px-10 py-3 md:py-4 rounded-full text-xs md:text-sm font-black uppercase tracking-widest shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 inline-block`}>
            Contact Our Consultants
          </Link>
        </div>
      </section>
    </main>
  )
}