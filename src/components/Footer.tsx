"use client"

import React from "react"
import Link from "next/link"
import { MapPin, Phone, Mail, Globe, ArrowRight } from "lucide-react"

export default function Footer() {
  return (
    <footer className={`bg-[#f7941d] text-black pt-20 pb-10 border-t border-black/5`}>
      <div className={`max-w-[90rem] mx-auto px-6`}>
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mb-20`}>
          
          {/* --- COMPANY INFO & SOCIALS --- */}
          <div className={`space-y-8`}>
            <div>
              <h2 className={`text-xl font-black uppercase tracking-[0.2em] mb-2 text-black`}>
                Noor Islamic Finance <span className={`text-white`}>Solutions</span>
              </h2>
              <div className={`w-12 h-1 bg-white rounded-full`} />
            </div>
            <p className={`text-black leading-relaxed font-bold text-sm max-w-sm`}>
              Noor Islamic Finance Solutions offers its services: Advisory and Consultancy Product Development Trainings. Noor IFS provides consultancy services in all areas of Islamic finance industry including Islamic banking, Islamic microfinance, Takaful, Sukuk, Islamic fund etc.
            </p>
            
            {/* SOCIAL MEDIA ICONS (WHATSAPP REMOVED) */}
            <div className={`flex gap-4 pt-4`}>
              <div className={`w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-black hover:bg-white transition-all cursor-pointer`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </div>
              <div className={`w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-black hover:bg-white transition-all cursor-pointer`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </div>
              <div className={`w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-black hover:bg-white transition-all cursor-pointer`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </div>
            </div>
          </div>

          {/* --- NAVIGATION LINKS --- */}
          <div className={`space-y-8`}>
            <div>
              <h2 className={`text-xl font-black uppercase tracking-[0.2em] mb-2 text-black`}>
                Navigation <span className={`text-white`}>Links</span>
              </h2>
              <div className={`w-12 h-1 bg-white rounded-full`} />
            </div>
            <ul className={`grid grid-cols-1 gap-4`}>
              {[
                { name: `Home`, slug: `/` },
                { name: `About Us`, slug: `/about` },
                { name: `Services`, slug: `/services` },
                { name: `Blogs`, slug: `/blogs` },
                { name: `Contact Us`, slug: `/contact` }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.slug} 
                    className={`text-black hover:text-white text-sm font-bold transition-colors flex items-center gap-2 group`}
                  >
                    <ArrowRight size={14} className={`opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-white`} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- CONTACT INFO --- */}
          <div className={`space-y-8`}>
            <div>
              <h2 className={`text-xl font-black uppercase tracking-[0.2em] mb-2 text-black`}>
                Contact <span className={`text-white`}>Us</span>
              </h2>
              <div className={`w-12 h-1 bg-white rounded-full`} />
            </div>
            <ul className={`space-y-6`}>
              <li className={`flex items-start gap-4 text-sm text-black font-bold`}>
                <div className={`w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-black`}>
                  <MapPin size={18} />
                </div>
                <span className={`pt-2`}>75-B, Audit and Accounts Society, Lahore- Pakistan</span>
              </li>
              <li className={`flex items-center gap-4 text-sm text-black font-bold`}>
                <div className={`w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-black`}>
                  <Phone size={18} />
                </div>
                <span>+92 321 414 9969</span>
              </li>
              <li className={`flex items-center gap-4 text-sm text-black font-bold`}>
                <div className={`w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-black`}>
                  <Mail size={18} />
                </div>
                <span>info@noorifs.com</span>
              </li>
              <li className={`flex items-center gap-4 text-sm text-black font-bold`}>
                <div className={`w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-black`}>
                  <Globe size={18} />
                </div>
                <span>www.noorifs.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* --- COPYRIGHT BAR --- */}
        <div className={`pt-10 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-4`}>
          <p className={`text-black text-xs font-black uppercase tracking-widest`}>
            Copyright © 2026 Noorifs
          </p>
          <div className={`flex gap-8`}>
            <Link 
              href={`/privacy`} 
              className={`text-black hover:text-white text-[10px] uppercase font-black tracking-widest transition-colors cursor-pointer underline decoration-black/20 underline-offset-4 hover:decoration-white`}
            >
              Privacy Policy
            </Link>
            <Link 
              href={`/terms`} 
              className={`text-black hover:text-white text-[10px] uppercase font-black tracking-widest transition-colors cursor-pointer underline decoration-black/20 underline-offset-4 hover:decoration-white`}
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}