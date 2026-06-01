"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      title: `Islamic Finance Policy Development`,
      desc: `The IFPD cluster focuses on shaping robust regulatory frameworks and ethical financial ecosystems.`,
      img: `/services/s3.webp`,
      link: `/services/ifpd`
    },
    {
      title: `Shariah Advisory And Audit (SAA) Cluster`,
      desc: `Shariah Advisory and comprehensive audit services ensuring complete compliance and transparency.`,
      img: `/services/s5.webp`,
      link: `/services/saa`
    },
    {
      title: `Islamic Banking (IsB) Cluster`,
      desc: `Banking industry is transforming with ethical values, risk-sharing, and asset-backed financing.`,
      img: `/services/s8.webp`,
      link: `/services/isb`
    },
    {
      title: `Islamic Microfinance Cluster (IMFC)`,
      desc: `IMFC provides state of the art microfinance solutions to empower communities and eradicate poverty.`,
      img: `/services/s10.webp`,
      link: `/services/imfc`
    },
    {
      title: `Takaful Cluster`,
      desc: `Islamic Insurance is built on mutual cooperation, shared responsibility, and ethical protection.`,
      img: `/services/s12.webp`,
      link: `/services/takaful`
    },
    {
      title: `Sukuk Cluster`,
      desc: `The Sukuk- Islamic bonds and investment certificates driving sustainable infrastructure and growth.`,
      img: `/services/s14.webp`,
      link: `/services/sukuk`
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const headerElements = headerRef.current?.children;
    const cardElements = cardsRef.current?.children;

    if (headerElements && cardElements) {
      // Header Fade In
      gsap.fromTo(
        headerElements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: `power3.out`,
          scrollTrigger: {
            trigger: section,
            start: `top 80%`,
            toggleActions: `play reverse play reverse`
          },
        }
      );

      // Advanced Curtain Reveal Animation for Cards
      gsap.utils.toArray(cardElements).forEach((card: any, i) => {
        const curtain = card.querySelector(`.curtain-reveal`);
        const content = card.querySelector(`.card-content`);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: `top 85%`,
            toggleActions: `play reverse play reverse`
          }
        });

        tl.fromTo(
          curtain,
          { scaleY: 0, transformOrigin: `bottom` },
          { scaleY: 1, duration: 0.5, ease: `power4.inOut` }
        )
        .set(content, { opacity: 1 })
        .to(
          curtain,
          { scaleY: 0, transformOrigin: `top`, duration: 0.5, ease: `power4.inOut` }
        );
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className={`py-32 bg-gray-50 overflow-hidden`}>
      <div className={`max-w-[90rem] mx-auto px-6`}>
        
        <div ref={headerRef} className={`text-center max-w-4xl mx-auto mb-20 space-y-6`}>
          <h2 className={`text-4xl md:text-5xl font-black text-gray-900 uppercase tracking-widest`}>
            What We <span className={`text-[#f7941d]`}>Do</span>
          </h2>
          <p className={`text-gray-500 text-lg leading-relaxed font-light`}>
            This is caption text details This is caption text details. First bring all she had brought creature does not above from may to fowl creepeth greater night make.
          </p>
        </div>

        <div ref={cardsRef} className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12`}>
          {services.map((service, index) => (
            <Link key={index} href={service.link} className={`group relative bg-white flex flex-col h-full rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-shadow duration-500 cursor-pointer block`}>
              
              <div className={`curtain-reveal absolute inset-0 bg-[#f7941d] z-20 pointer-events-none`} style={{ transform: `scaleY(0)` }} />

              <div className={`card-content opacity-0 flex flex-col h-full z-10`}>
                <div className={`relative w-full aspect-[4/3] overflow-hidden`}>
                  <Image src={service.img} alt={service.title} fill className={`object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out`} />
                  <div className={`absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500`} />
                </div>

                <div className={`p-8 flex flex-col flex-grow relative bg-white`}>
                  <div className={`absolute top-0 left-8 right-8 h-px bg-gray-100 group-hover:bg-[#f7941d] transition-colors duration-500`} />
                  
                  <h3 className={`text-xl font-bold text-gray-900 mb-4 group-hover:text-[#f7941d] transition-colors duration-300 pr-8`}>
                    {service.title}
                  </h3>
                  
                  <p className={`text-gray-500 text-sm leading-loose font-light flex-grow`}>
                    {service.desc}
                  </p>

                  <div className={`absolute top-8 right-8 text-gray-300 group-hover:text-[#f7941d] transform group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300`}>
                    <ArrowUpRight size={24} strokeWidth={2.5} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
