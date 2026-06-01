"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Calendar, User } from "lucide-react";

export default function BlogSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const posts = [
    {
      id: 1,
      title: `Omans Islamic Banking Growth to Continue Despite Pandemic`,
      excerpt: `Fitch Ratings Dubai London 23 March 2021 Oman Islamic banking sector growth is likely to continue apace in 2021 2022 following strong momentum.`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      img: `/blogs/b1.webp`
    },
    {
      id: 2,
      title: `Pakistan reports 30 percent growth in Islamic banking assets`,
      excerpt: `Increase in assets, deposits highest since 2015 and 2012 respectively, says State Bank of Pakistan. Pakistan has recorded a 30 percent growth in Islamic banking.`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      img: `/blogs/b2.webp`
    },
    {
      id: 3,
      title: `AAOIFI and IFSB collaborating on Shariah governance standard`,
      excerpt: `LONDON Islamic finance industry infrastructure bodies AAOIFI and IFSB are working together to develop a standard on Shariah governance.`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      img: `/blogs/b3.webp` 
    }
  ];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const headerElements = headerRef.current?.children;
    const cardElements = cardsRef.current?.children;

    if (!section || !headerElements || !cardElements) return;

    const mm = gsap.matchMedia();

    mm.add(`(min-width: 1024px)`, () => {
      gsap.fromTo(
        headerElements,
        { opacity: 0, y: 50, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1,
          ease: `back.out(1.5)`,
          scrollTrigger: {
            trigger: section,
            start: `top 80%`,
            toggleActions: `play reverse play reverse`
          },
        }
      );

      gsap.fromTo(
        cardElements,
        { 
          y: 200, 
          opacity: 0, 
          rotationX: -45, 
          transformPerspective: 1000,
          filter: `blur(20px)`
        },
        {
          y: 0,
          opacity: 1,
          rotationX: 0,
          filter: `blur(0px)`,
          duration: 1.5,
          stagger: 0.2,
          ease: `elastic.out(1, 0.7)`,
          scrollTrigger: {
            trigger: section,
            start: `top 75%`,
            toggleActions: `play reverse play reverse`
          },
        }
      );
    });

    mm.add(`(max-width: 1023px)`, () => {
      gsap.fromTo(
        headerElements,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: section,
            start: `top 90%`,
          },
        }
      );

      gsap.fromTo(
        cardElements,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: `power2.out`,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: `top 85%`,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className={`py-16 md:py-32 bg-white overflow-hidden border-t border-gray-100`}>
      <div className={`max-w-[90rem] mx-auto px-6`}>
        
        <div ref={headerRef} className={`text-center max-w-4xl mx-auto mb-12 md:mb-20 space-y-4 md:space-y-6 flex flex-col items-center`}>
          <h2 className={`text-3xl md:text-5xl font-black text-gray-900 uppercase tracking-tight md:tracking-widest`}>
            Latest From <span className={`text-[#f7941d]`}>Blog</span>
          </h2>
          <div className={`w-16 md:w-24 h-1 bg-[#f7941d] rounded-full`} />
          <p className={`text-gray-500 text-base md:text-lg leading-relaxed font-light mt-4`}>
            Stay updated with the latest insights and developments in the global Shariah-compliant financial landscape.
          </p>
        </div>

        <div ref={cardsRef} className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10`}>
          {posts.map((post) => (
            <div key={post.id} className={`group flex flex-col h-full bg-white active:scale-[0.98] transition-all duration-300`}>
              
              <Link href={`/blogs/${post.id}`} className={`relative w-full aspect-[4/3] mb-6 overflow-hidden bg-gray-50 block rounded-2xl md:rounded-none`}>
                <Image
                  src={post.img}
                  alt={post.title}
                  fill
                  sizes={`(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw`}
                  className={`object-cover transform md:scale-90 md:rounded-[2rem] md:group-hover:scale-105 md:group-hover:rounded-none transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)]`}
                />
                <div className={`absolute inset-0 bg-[#f7941d]/20 md:scale-90 md:rounded-[2rem] opacity-0 md:group-hover:scale-105 md:group-hover:rounded-none md:group-hover:opacity-100 mix-blend-overlay transition-all duration-700 ease-[cubic-bezier(0.87,0,0.13,1)]`} />
              </Link>

              <div className={`flex flex-wrap items-center gap-4 text-[10px] md:text-xs font-semibold text-gray-400 mb-4 uppercase tracking-wider`}>
                <div className={`flex items-center gap-1`}>
                  <User size={14} className={`text-[#f7941d]`} />
                  <span className={`text-gray-800`}>By {post.author}</span>
                </div>
                <div className={`flex items-center gap-1`}>
                  <Calendar size={14} className={`text-[#f7941d]`} />
                  <span>{post.date}</span>
                </div>
              </div>

              <div className={`flex flex-col flex-grow transform md:group-hover:-translate-y-2 transition-transform duration-500`}>
                <Link href={`/blogs/${post.id}`}>
                  <h3 className={`text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-snug md:group-hover:text-[#f7941d] transition-colors duration-300`}>
                    {post.title}
                  </h3>
                </Link>
                
                <p className={`text-gray-500 text-sm leading-relaxed md:leading-loose font-light mb-6 md:mb-8 flex-grow`}>
                  {post.excerpt}
                </p>

                <Link href={`/blogs/${post.id}`} className={`mt-auto inline-flex items-center gap-2 text-[#f7941d] font-bold text-xs md:text-sm tracking-widest uppercase cursor-pointer group/link`}>
                  <span className={`relative overflow-hidden`}>
                    <span className={`inline-block transform md:group-hover:-translate-y-full transition-transform duration-300`}>
                      Read More
                    </span>
                    <span className={`absolute top-0 left-0 inline-block transform translate-y-full md:group-hover:translate-y-0 transition-transform duration-300 text-gray-900`}>
                      Read More
                    </span>
                  </span>
                  <ArrowRight size={16} className={`transform md:group-hover:translate-x-2 transition-transform duration-300 text-gray-900`} />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}