"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronRight, Calendar, User, ArrowRight } from "lucide-react"
import gsap from "gsap"

export default function BlogsClient() {
  const containerRef = useRef<HTMLDivElement>(null)

  const blogPosts = [
    {
      id: 1,
      title: `Omans Islamic Banking Growth to Continue Despite Pandemic`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      excerpt: `Oman s Islamic banking sector growth is likely to continue apace in 2021-2022 following strong momentum in 2020 despite the pandemic and lower oil prices. Fitch Ratings says, Islamic financing in Oman grew by 9.5 percent in 2020...`,
      image: `/blogs/b1.webp`, 
    },
    {
      id: 2,
      title: `Pakistan reports 30 percent growth in Islamic banking assets`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      excerpt: `Pakistan has recorded a 30 percent growth in Islamic banking assets during the 2020 fiscal year. According to a report released by the State Bank of Pakistan, the overall deposits have also shown significant growth...`,
      image: `/blogs/b2.webp`,
    },
    {
      id: 3,
      title: `AAOIFI and IFSB collaborating on Shariah governance standard`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      excerpt: `Islamic finance industry infrastructure bodies AAOIFI and IFSB are working together to develop a standard on Shariah governance. The bodies signed a memorandum of understanding to cooperate by jointly undertaking technical activities...`,
      image: `/blogs/b3.webp`,
    },
    {
      id: 4,
      title: `Turkey to become attractive center for Islamic finance`,
      author: `Noorifs`,
      date: `March 21, 2021`,
      excerpt: `Turkey is likely to become an attractive center for interest-free Islamic finance after a new economic reform package was unveiled. Experts suggest Turkey is in a more advantageous position to attract foreign capital...`,
      image: `/blogs/b4.webp`,
    }
  ]

  useEffect(() => {
    gsap.fromTo(
      `.reveal-init`,
      { y: 60, opacity: 0, filter: `blur(10px)` },
      { y: 0, opacity: 1, filter: `blur(0px)`, duration: 1.2, stagger: 0.15, ease: `power3.out` }
    )
  }, [])

  return (
    <main className={`min-h-screen bg-[#f8f9fa] pt-[120px] pb-32 overflow-hidden`} ref={containerRef}>
      
      {/* --- BACKGROUND DECOR --- */}
      <div className={`absolute inset-0 pointer-events-none overflow-hidden`}>
        <div className={`absolute top-[-10%] right-[-5%] w-[800px] h-[800px] rounded-full bg-[#f7941d]/5 blur-[120px]`} />
      </div>

      <div className={`max-w-[75rem] mx-auto px-6 relative z-10`}>
        
        {/* --- HEADER --- */}
        <section className={`mb-20 text-center flex flex-col items-center`}>
          <div className={`reveal-init flex items-center gap-3 text-[#f7941d] font-bold tracking-[0.3em] uppercase text-xs mb-6`}>
            <span className={`w-8 h-[2px] bg-[#f7941d]`} />
            Industry Insights
            <span className={`w-8 h-[2px] bg-[#f7941d]`} />
          </div>
          <h1 className={`reveal-init text-5xl md:text-7xl font-black text-gray-900 uppercase tracking-tighter leading-none mb-8`}>
            Our Latest <span className={`text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-[#f7941d] to-gray-800`}>News</span>
          </h1>
          
          <div className={`reveal-init flex items-center gap-2 text-sm font-bold tracking-widest text-gray-400 uppercase`}>
            <Link href={`/`} className={`hover:text-[#f7941d] transition-colors`}>Home</Link>
            <ChevronRight size={14} />
            <span className={`text-gray-900`}>Blogs</span>
          </div>
        </section>

        {/* --- EDITORIAL FEED --- */}
        <section className={`flex flex-col gap-12`}>
          {blogPosts.map((post) => (
            <article 
              key={post.id} 
              className={`reveal-init group relative bg-white rounded-[2.5rem] p-6 md:p-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all duration-700 flex flex-col md:flex-row gap-8 md:gap-12 overflow-hidden items-center`}
            >
              <div className={`relative w-full md:w-2/5 aspect-[4/3] rounded-[1.5rem] overflow-hidden flex-shrink-0 bg-gray-100`}>
                <Image 
                  src={post.image} 
                  alt={`${post.title} - Islamic Finance Insights`} 
                  fill 
                  className={`object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out`}
                />
                <div className={`absolute inset-0 bg-gray-900/5 group-hover:bg-transparent transition-colors duration-500`} />
              </div>

              <div className={`w-full md:w-3/5 flex flex-col justify-center`}>
                
                <div className={`flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-gray-400 mb-4`}>
                  <div className={`flex items-center gap-1.5`}>
                    <User size={14} className={`text-[#f7941d]`} />
                    <span>{post.author}</span>
                  </div>
                  <div className={`w-1 h-1 rounded-full bg-gray-300`} />
                  <div className={`flex items-center gap-1.5`}>
                    <Calendar size={14} className={`text-[#f7941d]`} />
                    <span>{post.date}</span>
                  </div>
                </div>

                <h2 className={`text-2xl md:text-4xl font-black text-gray-900 leading-tight mb-4 tracking-tighter group-hover:text-[#f7941d] transition-colors duration-500`}>
                  {post.title}
                </h2>
                
                <p className={`text-gray-500 font-light leading-relaxed mb-8 max-w-2xl`}>
                  {post.excerpt}
                </p>

                <div>
                  <Link href={`/blogs/${post.id}`} className={`inline-flex items-center gap-3 bg-gray-50 text-gray-900 px-8 py-3 rounded-full font-bold uppercase text-xs tracking-widest transition-all duration-300 group-hover:bg-[#f7941d] group-hover:text-white group-hover:shadow-[0_10px_30px_rgba(247,148,29,0.2)] overflow-hidden relative cursor-pointer`}>
                    <span className={`relative z-10 flex items-center gap-2`}>
                      Read Article <ArrowRight size={16} className={`transform group-hover:translate-x-1 transition-transform`} />
                    </span>
                  </Link>
                </div>

              </div>

              <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-0 bg-[#f7941d] group-hover:h-3/4 transition-all duration-500 rounded-r-full ease-out`} />
            </article>
          ))}
        </section>

      </div>
    </main>
  )
}