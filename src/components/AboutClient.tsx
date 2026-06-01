'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronRight } from 'lucide-react'

export default function AboutClient() {
  const offerRef = useRef<HTMLElement>(null)
  const servicesRef = useRef<HTMLElement>(null)
  const managementRef = useRef<HTMLElement>(null)
  
  const [activeCard, setActiveCard] = useState<number | null>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const offerSection = offerRef.current
    if (offerSection) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: offerSection,
          start: `top 65%`,
          toggleActions: `restart reverse restart reverse`,
        }
      })

      tl.to(offerSection.querySelector(`.offer-heading`), { y: 0, duration: 1, ease: `power4.out` })
        .to(offerSection.querySelector(`.offer-line`), { width: `6rem`, duration: 0.8, ease: `power3.inOut` }, `-=0.6`)
        .to(offerSection.querySelector(`.offer-texts`), { opacity: 1, y: 0, duration: 1, ease: `power3.out` }, `-=0.5`)
        .fromTo(offerSection.querySelector(`.offer-img-wrapper`),
          { clipPath: `circle(0% at 50% 50%)` },
          { clipPath: `circle(150% at 50% 50%)`, duration: 1.8, ease: `power3.inOut` }, `-=1.2`
        )
        .to(offerSection.querySelector(`.offer-img`), { scale: 1, duration: 2, ease: `power2.out` }, `-=1.8`)
        .to(offerSection.querySelector(`.offer-overlay`), { opacity: 0, duration: 1.5, ease: `power2.inOut` }, `-=1.8`)

      gsap.to(offerSection.querySelector(`.offer-img-wrapper`), {
        y: 15,
        duration: 4,
        yoyo: true,
        repeat: -1,
        ease: `sine.inOut`
      })
    }

    const servicesSection = servicesRef.current
    if (servicesSection) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: servicesSection,
          start: `top 75%`,
          toggleActions: `restart reverse restart reverse`
        }
      })

      tl.fromTo(servicesSection.querySelector(`.services-bg-text`),
        { scale: 0.5, opacity: 0, y: 100 },
        { scale: 1, opacity: 0.03, y: 0, duration: 1.5, ease: `power3.out` }
      )
      .fromTo(servicesSection.querySelector(`.services-box`),
        { scale: 0.8, opacity: 0, rotationX: 45, transformPerspective: 1000 },
        { scale: 1, opacity: 1, rotationX: 0, duration: 1.2, ease: `expo.out` }, `-=1`
      )
      .fromTo(servicesSection.querySelector(`.services-title`),
        { y: 50, opacity: 0, filter: `blur(10px)` },
        { y: 0, opacity: 1, filter: `blur(0px)`, duration: 1, ease: `power3.out` }, `-=0.8`
      )
      .fromTo(servicesSection.querySelector(`.services-desc`),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: `power3.out` }, `-=0.6`
      )
      .fromTo(servicesSection.querySelector(`.services-highlight`),
        { x: `-100%` },
        { x: `100%`, duration: 2.5, ease: `sine.inOut`, repeat: -1 }, `-=0.5`
      )
    }

    const managementSection = managementRef.current
    if (managementSection) {
      const cards = managementSection.querySelectorAll(`.management-card`)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: managementSection,
          start: `top 65%`,
          toggleActions: `restart reverse restart reverse`
        }
      })

      tl.fromTo(managementSection.querySelector(`.management-header`),
        { y: -30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: `power2.out` }
      )

      if(cards.length === 3) {
        tl.fromTo(cards[1],
          { y: 200, opacity: 0, scale: 0.8 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: `back.out(1.2)` }, `-=0.4`
        )
        .fromTo(cards[0],
          { x: `100%`, y: 150, rotation: 35, opacity: 0, scale: 0.5 },
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1, duration: 1.2, ease: `power4.out` }, `-=0.8`
        )
        .fromTo(cards[2],
          { x: `-100%`, y: 150, rotation: -35, opacity: 0, scale: 0.5 },
          { x: 0, y: 0, rotation: 0, opacity: 1, scale: 1, duration: 1.2, ease: `power4.out` }, `-=1.2`
        )
      }
    }
  }, [])

  return (
    <main className={`min-h-screen bg-white pt-[72px]`}>
      
      <section className={`relative h-[55vh] min-h-[400px] flex items-center justify-center overflow-hidden`}>
        <div className={`absolute inset-0 z-0`}>
          <Image
            src={`/about/a1.webp`}
            alt={`About Noor Islamic Finance Solutions - Shariah Advisory`}
            fill
            className={`object-cover`}
            priority
          />
          <div className={`absolute inset-0 bg-gradient-to-b from-gray-900/80 to-gray-900/60`} />
        </div>

        <div className={`relative z-10 text-center px-6 mt-16`}>
          <h1 className={`text-5xl md:text-7xl font-black text-white mb-6 tracking-widest uppercase drop-shadow-lg`}>
            About Us
          </h1>
          <p className={`text-lg md:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed`}>
            Guiding you towards ethical financial growth with deep-rooted Shariah-compliant expertise and visionary strategies.
          </p>
        </div>
      </section>

      <div className={`bg-white border-b border-gray-100 py-4`}>
        <div className={`max-w-[90rem] mx-auto px-6`}>
          <div className={`flex items-center text-xs font-bold tracking-widest text-gray-400 uppercase`}>
            <Link href={`/`} className={`hover:text-[#f7941d] transition-colors`}>
              Home
            </Link>
            <ChevronRight size={14} className={`mx-2`} />
            <span className={`text-[#f7941d]`}>About Us</span>
          </div>
        </div>
      </div>

      <section ref={offerRef} className={`py-32 bg-white overflow-hidden`}>
        <div className={`max-w-[90rem] mx-auto px-6 grid lg:grid-cols-12 gap-16 items-center`}>
          <div className={`lg:col-span-5 relative z-20`}>
            <div className={`overflow-hidden pb-4`}>
              <h2 className={`offer-heading text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-widest transform translate-y-[120%]`}>
                We Offer
              </h2>
            </div>
            <div className={`offer-line w-0 h-1.5 bg-[#f7941d] mb-10 rounded-r-full`} />
            <div className={`offer-texts opacity-0 transform translate-y-10 space-y-8`}>
              <p className={`text-gray-600 leading-relaxed text-lg font-medium border-l-4 border-[#f7941d]/30 pl-6`}>
                Noor Islamic Finance Solutions (IFS) working with passion to promote Islamic banking and finance for sustainable growth over the globe through its specialized services of Consultancy - Shariah Advisory - Product Development - Research - Training and Education.
              </p>
              <p className={`text-gray-500 leading-loose text-base font-light`}>
                Noor IFS provides consultancy services in all the areas of Islamic finance industry including Islamic banking, Islamic microfinance, Takaful, Sukuk, Islamic fund management etc. with the vibrant international team members on the basis of innovative and best practices.
              </p>
            </div>
          </div>

          <div className={`lg:col-span-7 relative h-[600px] w-full`}>
            <div className={`offer-img-wrapper absolute inset-0 overflow-hidden rounded-[3rem] shadow-2xl bg-gray-100`}>
              <Image
                src={`/about/a2.webp`}
                alt={`Islamic Finance Consultancy and Product Development`}
                fill
                className={`offer-img object-cover scale-150 transform origin-center`}
              />
              <div className={`offer-overlay absolute inset-0 bg-[#f7941d] mix-blend-color opacity-100`} />
            </div>
          </div>
        </div>
      </section>

      <section ref={servicesRef} className={`relative py-40 bg-white border-y border-gray-100 overflow-hidden`}>
        <div className={`services-bg-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none`}>
          <h2 className={`text-[15vw] font-black leading-none text-gray-900 whitespace-nowrap`}>
            SERVICES
          </h2>
        </div>
        <div className={`relative z-10 max-w-5xl mx-auto px-6`}>
          <div className={`services-box relative p-12 md:p-20 bg-white/70 backdrop-blur-2xl border border-gray-200 rounded-[3rem] overflow-hidden shadow-2xl`}>
            <div className={`services-highlight absolute top-0 left-0 w-1/2 h-1 bg-gradient-to-r from-transparent via-[#f7941d] to-transparent`} />
            <h2 className={`services-title text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-widest mb-8 text-center`}>
              Our Key Services
            </h2>
            <p className={`services-desc text-gray-600 leading-relaxed text-lg md:text-xl font-light text-center max-w-3xl mx-auto`}>
              Noor Islamic Finance Solutions (IFS) offers Advisory - Consultancy - Product Development - Research - Training - Certifications.
            </p>
          </div>
        </div>
      </section>

      <section ref={managementRef} className={`py-32 bg-gray-50 overflow-hidden`}>
        <div className={`max-w-[90rem] mx-auto px-6`}>
          <div className={`management-header text-center max-w-4xl mx-auto mb-24 flex flex-col items-center`}>
            <h2 className={`text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-widest mb-6`}>
              Our Management
            </h2>
            <div className={`w-24 h-1.5 bg-[#f7941d] rounded-full mb-8`} />
          </div>

          <div className={`grid md:grid-cols-3 gap-8`}>
            {[
              {
                title: `Our Mission`,
                img: `/about/a3.webp`,
                desc: `To promote sustainable economic growth through innovative Shariah-compliant financial solutions empowering businesses with ethical practices transparency and expert guidance globally.`
              },
              {
                title: `Press Release`,
                img: `/about/a4.webp`,
                desc: `Stay updated with our latest milestones strategic partnerships and industry insights as we continue to shape the future of Islamic banking and finance.`
              },
              {
                title: `Business Growth`,
                img: `/about/a5.webp`,
                desc: `We drive enterprise expansion by developing robust ethical financial architectures ensuring your investments align with universal values of justice and shared prosperity.`
              }
            ].map((card, index) => (
              <div 
                key={index}
                onClick={() => setActiveCard(activeCard === index ? null : index)}
                className={`management-card relative group h-[450px] rounded-[2rem] overflow-hidden shadow-xl cursor-pointer transition-all duration-500`}
              >
                <Image
                  src={card.img}
                  alt={card.title}
                  fill
                  className={`object-cover transform transition-transform duration-700 ${activeCard === index ? `scale-110` : `group-hover:scale-110`}`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent transition-opacity duration-500 ${activeCard === index ? `opacity-100` : `opacity-80 group-hover:opacity-100`}`} />
                
                <div className={`absolute bottom-0 left-0 w-full p-6 md:p-8 transition-all duration-500 ease-out ${activeCard === index ? `translate-y-0` : `translate-y-[40%] group-hover:translate-y-0`}`}>
                  <h3 className={`text-xl md:text-2xl font-bold text-white mb-3`}>{card.title}</h3>
                  <div className={`w-10 h-1 bg-[#f7941d] rounded-full mb-4 transition-opacity duration-500 ${activeCard === index ? `opacity-100` : `opacity-0 group-hover:opacity-100`}`} />
                  <p className={`text-gray-300 text-sm leading-relaxed font-light transition-opacity duration-500 ${activeCard === index ? `opacity-100` : `opacity-0 group-hover:opacity-100`}`}>
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}