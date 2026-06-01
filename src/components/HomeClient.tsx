"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, GraduationCap, CheckCircle2 } from "lucide-react";

import AboutSection from "./AboutSection";
import ServicesSection from "./ServicesSection";
import BlogSection from "./BlogSection";

export default function HomeClient() {
  const [activeSlide, setActiveSlide] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const trainingRef = useRef<HTMLDivElement>(null);

  const slides = [
    {
      image: `/1.webp`,
      title: `Shariah-Compliant Growth`,
      description: `Experience transparent, risk-sharing investments visualized through sacred mathematics.`,
      btnText: `About Noor IFS`,
      btnPath: `/about`
    },
    {
      image: `/2.webp`,
      title: `Ethical Wealth Management`,
      description: `Align your financial future with universal values of justice and absolute transparency.`,
      btnText: `Our Services`,
      btnPath: `/services`
    },
    {
      image: `/3.webp`,
      title: `Global Financial Advisory`,
      description: `Empowering your enterprise with professional Shariah-compliant consultancy and strategy.`,
      btnText: `Contact Us`,
      btnPath: `/contact`
    }
  ];

  const featuredPrograms = [
    {
      title: `Islamic Banking & FinTech`,
      desc: `Modern operational mechanisms and sustainable financial trends.`,
      price: `$150`,
      path: `/events/training/fintech`,
      img: `/Events/e5.webp`
    },
    {
      title: `Takaful Product Development`,
      desc: `Specialized training on Islamic Insurance business models.`,
      price: `$150`,
      path: `/events/training/takaful`,
      img: `/Events/e3.webp`
    },
    {
      title: `Industrial Exposure Visits`,
      desc: `Global networking and on-site learning in Dubai and Malaysia.`,
      price: `$4,500`,
      path: `/events/training/visits`,
      img: `/Events/e4.webp`
    }
  ];

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(slideTimer);
  }, [slides.length]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 40, filter: `blur(10px)` },
        { 
          opacity: 1, 
          y: 0, 
          filter: `blur(0px)`,
          duration: 1.2, 
          stagger: 0.2, 
          ease: `power4.out`,
          overwrite: true 
        }
      );
    }

    if (trainingRef.current) {
      gsap.fromTo(
        trainingRef.current.querySelectorAll(`.train-card`),
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: `power3.out`,
          scrollTrigger: {
            trigger: trainingRef.current,
            start: `top 80%`,
          }
        }
      );
    }
  }, [activeSlide]);

  return (
    <main className={`bg-white w-full overflow-x-hidden touch-auto`}>
      
      {/* --- HERO SECTION --- */}
      <section className={`relative min-h-[100dvh] w-full overflow-hidden`}>
        <div className={`absolute inset-0 z-0`}>
          {slides.map((slide, index) => (
            <div 
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${index === activeSlide ? `opacity-100 scale-100` : `opacity-0 scale-105`}`}
              style={{ 
                backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.8)), url(${slide.image})`,
                backgroundSize: `cover`,
                backgroundPosition: `center`,
              }}
            />
          ))}
        </div>

        <div className={`relative z-10 flex flex-col items-center justify-center min-h-[100dvh] px-6`}>
          <div ref={contentRef} key={activeSlide} className={`flex flex-col items-center pointer-events-none w-full max-w-4xl`}>
            <h1 className={`text-4xl md:text-8xl font-black text-white text-center mb-6 tracking-tighter uppercase leading-[0.95]`}>
              {slides[activeSlide].title}
            </h1>
            <p className={`text-lg md:text-2xl text-gray-200 max-w-2xl text-center mb-10 font-light leading-relaxed`}>
              {slides[activeSlide].description}
            </p>
            <div className={`pointer-events-auto`}>
              <Link 
                href={slides[activeSlide].btnPath}
                className={`group bg-[#f7941d] border-2 border-[#f7941d] px-8 md:px-10 py-4 md:py-5 rounded-full text-[10px] md:text-xs font-black text-white uppercase tracking-[0.3em] transition-all md:hover:bg-transparent md:hover:text-[#f7941d] active:scale-95 shadow-2xl shadow-[#f7941d]/30 flex items-center gap-3`}
              >
                {slides[activeSlide].btnText}
                <ArrowRight size={18} className={`transform md:group-hover:translate-x-2 transition-transform duration-300`} />
              </Link>
            </div>
          </div>
        </div>

        {/* Removed left and right arrow buttons */}

        <div className={`absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20 items-center`}>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`transition-all duration-700 rounded-full ${index === activeSlide ? `w-12 md:w-16 h-1 bg-[#f7941d]` : `w-2 md:w-3 h-1 bg-white/50`}`}
            />
          ))}
        </div>
      </section>

      {/* --- TRAINING PROGRAMMES SECTION --- */}
      <section className={`py-16 md:py-24 bg-gray-50`} ref={trainingRef}>
        <div className={`max-w-[90rem] mx-auto px-6`}>
          <div className={`flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6`}>
            <div className={`reveal-init`}>
              <h2 className={`text-xs font-bold text-[#f7941d] uppercase tracking-[0.4em] mb-4`}>Specialized Learning</h2>
              <h3 className={`text-3xl md:text-6xl font-black text-gray-900 uppercase tracking-tighter leading-none`}>
                Training <br/> Programmes
              </h3>
            </div>
            <Link href={`/events/training`} className={`reveal-init flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400 md:hover:text-[#f7941d] transition-colors group active:text-[#f7941d]`}>
              View All Programs 
              <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full border border-gray-200 flex items-center justify-center md:group-hover:bg-[#f7941d] md:group-hover:border-[#f7941d] md:group-hover:text-white transition-all active:bg-[#f7941d]`}>
                <ArrowRight size={18} />
              </div>
            </Link>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8`}>
            {featuredPrograms.map((program, idx) => (
              <Link 
                key={idx} 
                href={program.path}
                className={`train-card group relative bg-white rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm md:hover:shadow-2xl active:shadow-lg transition-all duration-500`}
              >
                <div className={`relative h-56 md:h-64 overflow-hidden`}>
                  <Image 
                    src={program.img} 
                    alt={program.title} 
                    fill 
                    sizes={`(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw`}
                    className={`object-cover transform md:group-hover:scale-110 transition-transform duration-700`} 
                  />
                  <div className={`absolute top-4 right-4 md:top-6 md:right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-black text-gray-900 uppercase tracking-widest`}>
                    {program.price}
                  </div>
                </div>
                <div className={`p-6 md:p-8`}>
                  <div className={`flex items-center gap-2 text-[#f7941d] mb-4`}>
                    <GraduationCap size={16} />
                    <span className={`text-[10px] font-bold uppercase tracking-widest`}>Certified Course</span>
                  </div>
                  <h4 className={`text-lg md:text-xl font-bold text-gray-900 mb-4 md:group-hover:text-[#f7941d] transition-colors`}>{program.title}</h4>
                  <p className={`text-sm text-gray-500 leading-relaxed mb-6 md:mb-8`}>{program.desc}</p>
                  <div className={`flex items-center justify-between pt-6 border-t border-gray-50`}>
                    <span className={`text-[10px] font-bold uppercase tracking-widest text-gray-400`}>Learn More</span>
                    <CheckCircle2 size={20} className={`text-gray-100 md:group-hover:text-[#f7941d] transition-colors`} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AboutSection />
      <ServicesSection />
      <BlogSection />

    </main>
  );
}