"use client"

import React, { useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"
import { ChevronRight, Calendar, User, ArrowLeft, Share2, ShieldCheck } from "lucide-react"
import gsap from "gsap"

type BlogSection = 
  | { type: "paragraph"; text: string; items?: never }
  | { type: "heading"; text: string; items?: never }
  | { type: "list"; items: string[]; text?: never }

interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  category: string;
  image: string;
  sections: BlogSection[];
  footer?: string;
}

export default function BlogDetailClient() {
  const containerRef = useRef<HTMLDivElement>(null)
  const params = useParams()
  const postId = params?.id ? parseInt(params.id as string) : null

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: `Omans Islamic Banking Growth to Continue Despite Pandemic`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      category: `Finance`,
      image: `/blogs/b1.webp`,
      sections: [
        {
          type: `paragraph`,
          text: `Oman s Islamic banking sector growth is likely to continue apace following strong momentum in 2020 despite the pandemic and lower oil prices. Islamic financing in Oman grew by 9.5 percent in 2020, significantly outperforming conventional banking growth.`
        },
        {
          type: `heading`,
          text: `Strategic Growth Factors`
        },
        {
          type: `list`,
          items: [
            `Increasing public demand for Sharia compliant products`,
            `Strong regulatory support from the Central Bank of Oman`,
            `Integration of Islamic windows within conventional banks`
          ]
        }
      ],
      footer: `Contact: Bashar Al Natoor. Courtesy by fitchratings.com`
    },
    {
      id: 2,
      title: `Pakistan reports 30 percent growth in Islamic banking assets`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      category: `Economy`,
      image: `/blogs/b2.webp`,
      sections: [
        {
          type: `paragraph`,
          text: `Pakistan has recorded a 30 percent growth in Islamic banking assets during the 2020 fiscal year. This represents the highest increase in assets in a single year since 2012.`
        },
        {
          type: `heading`,
          text: `Key Asset Performance`
        },
        {
          type: `list`,
          items: [
            `Assets reached 4269 billion Pakistani rupees`,
            `Deposits doubled in volume over a five year period`,
            `Islamic banking industry financing grew by 16 percent`
          ]
        }
      ],
      footer: `Courtesy by: aa.com.tr`
    },
    {
      id: 3,
      title: `AAOIFI and IFSB collaborating on Shariah governance standard`,
      author: `Noorifs`,
      date: `March 25, 2021`,
      category: `Regulation`,
      image: `/blogs/b3.webp`,
      sections: [
        {
          type: `paragraph`,
          text: `Islamic finance industry infrastructure bodies AAOIFI and IFSB are working together to develop a standard on Shariah governance intended to apply to the whole Islamic banking and finance industry.`
        },
        {
          type: `heading`,
          text: `Framework Standards`
        },
        {
          type: `list`,
          items: [
            `Revised Shariah Governance Framework Standard`,
            `Central Shariah Supervisory Board guidelines`,
            `Internal and External Shariah Audit focus`
          ]
        }
      ],
      footer: `Courtesy by: SalaamGateway.com`
    },
    {
      id: 4,
      title: `Turkey to become attractive center for Islamic finance`,
      author: `Noorifs`,
      date: `March 21, 2021`,
      category: `Investment`,
      image: `/blogs/b4.webp`,
      sections: [
        {
          type: `paragraph`,
          text: `Turkey is positioned to become an attractive global center for interest-free Islamic finance following the unveiling of a new economic reform package. Experts suggest that Turkey holds a more advantageous position than other vital players in terms of applying Islamic finance and attracting foreign capital.`
        },
        {
          type: `heading`,
          text: `Infrastructure and Legal Reform`
        },
        {
          type: `paragraph`,
          text: `To maximize this potential, there is an urgent focus on overcoming deficiencies in the legal infrastructure across banking, insurance, and fund management. The enactment of an interest-free finance law is expected to increase confidence and create a flow of domestic and overseas capital into Turkish markets.`
        },
        {
          type: `list`,
          items: [
            `Creation of uniform legislation for participation banking`,
            `Establishment of a Central Advisory Board for the sector`,
            `Supervision of compliance with Islamic financial principles`,
            `Development of specialized money and capital market products`
          ]
        },
        {
          type: `heading`,
          text: `The Role of the Advisory Board`
        },
        {
          type: `paragraph`,
          text: `The newly proposed Central Advisory Board will act as an arbitrator to eliminate application differences between institutions. By publishing standards and performing regular inspections, the board ensures the reliability and transparency of the entire interest-free financial system.`
        }
      ],
      footer: `Courtesy by: yenisafak.com`
    }
  ]

  const post = blogPosts.find((p) => p.id === postId)

  useEffect(() => {
    if (post) {
      gsap.fromTo(
        `.reveal-detail`,
        { y: 30, opacity: 0, filter: `blur(8px)` },
        { y: 0, opacity: 1, filter: `blur(0px)`, duration: 0.8, stagger: 0.1, ease: `power2.out` }
      )
    }
  }, [post])

  if (!post) {
    return (
      <div className={`min-h-screen flex items-center justify-center bg-[#f8f9fa]`}>
        <Link href={`/blogs`} className={`text-[#f7941d] font-bold`}>Return to Blogs</Link>
      </div>
    )
  }

  return (
    <main className={`min-h-screen bg-[#f8f9fa] pt-[120px] pb-32`} ref={containerRef}>
      <div className={`max-w-[56rem] mx-auto px-6 relative z-10`}>
        
        <nav className={`reveal-detail flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase mb-10`}>
          <Link href={`/`} className={`hover:text-[#f7941d] transition-colors`}>Home</Link>
          <ChevronRight size={12} />
          <Link href={`/blogs`} className={`hover:text-[#f7941d] transition-colors`}>Blogs</Link>
          <ChevronRight size={12} />
          <span className={`text-gray-900 truncate max-w-[150px]`}>{post.title}</span>
        </nav>

        <header className={`mb-12`}>
          <div className={`reveal-detail inline-block px-4 py-1.5 bg-[#f7941d]/10 text-[#f7941d] rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-6`}>
            {post.category}
          </div>
          <h1 className={`reveal-detail text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tighter mb-8 uppercase`}>
            {post.title}
          </h1>

          <div className={`reveal-detail flex flex-wrap items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 border-y border-gray-100 py-6`}>
            <div className={`flex items-center gap-2`}><User size={14} className={`text-[#f7941d]`} /><span>{post.author}</span></div>
            <div className={`flex items-center gap-2`}><Calendar size={14} className={`text-[#f7941d]`} /><span>{post.date}</span></div>
          </div>
        </header>

        <div className={`reveal-detail relative w-full aspect-video rounded-[2rem] overflow-hidden mb-16 shadow-2xl`}>
          <Image src={post.image} alt={`${post.title} - Islamic Finance Article`} fill priority className={`object-cover`} />
        </div>

        <article className={`reveal-detail space-y-8`}>
          {post.sections.map((section, idx: number) => (
            <div key={idx}>
              {section.type === `paragraph` && (
                <p className={`text-gray-600 text-lg md:text-xl leading-[1.8] font-light`}>
                  {section.text}
                </p>
              )}
              {section.type === `heading` && (
                <h3 className={`text-2xl md:text-3xl font-black text-gray-900 tracking-tight mt-12 mb-4 uppercase`}>
                  {section.text}
                </h3>
              )}
              {section.type === `list` && (
                <ul className={`grid gap-4 mt-6`}>
                  {section.items.map((listItem: string, i: number) => (
                    <li key={i} className={`flex items-start gap-3 text-gray-600 text-lg leading-relaxed`}>
                      <ShieldCheck size={20} className={`text-[#f7941d] mt-1 flex-shrink-0`} />
                      <span>{listItem}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {post.footer && (
            <div className={`mt-16 p-8 bg-white rounded-3xl border border-gray-100 shadow-sm`}>
              <p className={`text-xs font-bold text-gray-400 uppercase tracking-widest leading-relaxed`}>
                {post.footer}
              </p>
            </div>
          )}
        </article>

        <footer className={`reveal-detail mt-20 pt-10 border-t border-gray-100 flex items-center justify-between`}>
          <Link href={`/blogs`} className={`group flex items-center gap-3 text-gray-900 font-bold uppercase text-[10px] tracking-widest`}>
            <div className={`w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center group-hover:bg-[#f7941d] group-hover:text-white transition-all`}>
              <ArrowLeft size={16} />
            </div>
            Back to Feed
          </Link>
          <button className={`w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 hover:text-[#f7941d] transition-colors`}>
            <Share2 size={16} />
          </button>
        </footer>

      </div>
    </main>
  )
}