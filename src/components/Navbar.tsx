"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, Variants, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeMobileDropdown, setActiveMobileDropdown] = useState<string | null>(null)

  const brandLines = ["NOOR ISLAMIC", "FINANCE SOLUTION"]
  
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { 
      name: "Services", 
      path: "/services",
      subLinks: [
        { name: "Islamic Finance Policy", path: "/services/ifpd" },
        { name: "Shariah Advisory & Audit", path: "/services/saa" },
        { name: "Islamic Banking", path: "/services/isb" },
        { name: "Islamic Microfinance", path: "/services/imfc" },
        { name: "Takaful", path: "/services/takaful" },
        { name: "Sukuk", path: "/services/sukuk" }
      ]
    },
    { 
      name: "Training Programmes", 
      path: "/events/training",
      subLinks: [
        { name: "Islamic FinTech", path: "/events/training/fintech" },
        { name: "Takaful (Islamic Insurance)", path: "/events/training/takaful" },
        { name: "Industrial Exposure Visits", path: "/events/training/visits" }
      ]
    },
    { 
      name: "Events", 
      path: "/events",
      subLinks: [
        { name: "Webinars", path: "/events/webinars" }
      ]
    },
    { 
      name: "Resources", 
      path: "/resources",
      subLinks: [
        { name: "Knowledge Center", path: "/resources/knowledge-center" },
        { name: "Picture Gallery", path: "/resources/gallery" }
      ]
    },
    { name: "Join Us", path: "/join" },
    { name: "Contact Us", path: "/contact" },
    { name: "Blogs", path: "/blogs" },
  ]

  const letterVariants: Variants = {
    hidden: { opacity: 0, y: 10, filter: "blur(10px)" },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  }

  const mobileMenuVariants: Variants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 30, staggerChildren: 0.05 }
    },
    exit: { 
      x: "100%", 
      opacity: 0,
      transition: { ease: "easeInOut", duration: 0.3 }
    }
  }

  const mobileItemVariants: Variants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  }

  const toggleMobileDropdown = (name: string) => {
    if (activeMobileDropdown === name) {
      setActiveMobileDropdown(null)
    } else {
      setActiveMobileDropdown(name)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 w-full">
      <div className="max-w-[95rem] mx-auto px-4 md:px-8 py-3 flex justify-between items-center w-full">
        
        {/* --- LOGO & UNIQUE BRAND TEXT --- */}
        <Link href="/" className="group flex items-center gap-3 sm:gap-4 z-50">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="relative flex items-center"
          >
            <Image 
              src="/logo.jpeg"
              alt="Noor Logo"
              width={100}
              height={40}
              className="h-9 sm:h-10 w-auto object-contain transition-all duration-500"
              priority
            />
          </motion.div>

          <div className="flex flex-col justify-center">
            <motion.div className="flex flex-col overflow-hidden gap-0.5 sm:gap-1">
              {brandLines.map((line, lineIndex) => (
                <div key={lineIndex} className="flex">
                  {line.split("").map((char, i) => (
                    <motion.span
                      key={i}
                      custom={i + (lineIndex * 15)} 
                      variants={letterVariants}
                      initial="hidden"
                      animate="visible"
                      className="text-[9px] sm:text-[10px] md:text-[12px] font-bold tracking-[0.22em] sm:tracking-[0.25em] text-gray-900 whitespace-pre leading-none"
                    >
                      {char}
                    </motion.span>
                  ))}
                </div>
              ))}
            </motion.div>
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.8, duration: 1 }}
              className="h-[1px] bg-gradient-to-r from-[#f7941d] to-transparent opacity-50 mt-1 sm:mt-1.5"
            />
          </div>
        </Link>

        {/* --- DESKTOP NAVIGATION --- */}
        <nav className="hidden lg:flex gap-3 xl:gap-5 items-center text-[10px] xl:text-[11px] font-bold tracking-[0.15em] text-black uppercase">
          {navLinks.map((link, index) => (
            <div key={index} className="relative group py-4">
              <Link 
                href={link.path} 
                className="hover:text-[#f7941d] transition-all duration-300 whitespace-nowrap flex items-center gap-1.5 group-hover:tracking-[0.25em]"
              >
                {link.name}
                {link.subLinks && (
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="12" 
                    height="12" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="transition-transform duration-300 group-hover:rotate-180"
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                )}
              </Link>
              
              {link.subLinks && (
                <div className="absolute top-full right-0 mt-0 w-72 bg-white/95 backdrop-blur-2xl border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 flex flex-col py-3 transform translate-y-4 group-hover:translate-y-0">
                  {link.subLinks.map((subLink, subIndex) => (
                    <Link 
                      key={subIndex} 
                      href={subLink.path}
                      className="px-8 py-3 text-[10px] tracking-widest text-black hover:bg-gray-50 hover:text-[#f7941d] hover:pl-10 transition-all duration-300 border-l-2 border-transparent hover:border-[#f7941d]"
                    >
                      {subLink.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* --- MOBILE TOGGLE HAMBURGER BUTTON --- */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-gray-900 hover:text-[#f7941d] transition-colors z-50 focus:outline-none"
          aria-label="Toggle navigation links menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* --- MOBILE RESPONSIVE DRAWER CONTENT --- */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 right-0 top-0 w-full max-w-[320px] sm:max-w-[360px] h-screen bg-white border-l border-gray-100 shadow-2xl z-40 p-6 pt-24 flex flex-col overflow-y-auto hide-scrollbar"
            >
              <div className="flex flex-col gap-4 text-xs font-bold tracking-widest text-gray-900 uppercase w-full">
                {navLinks.map((link, idx) => (
                  <motion.div key={idx} variants={mobileItemVariants} className="w-full flex flex-col">
                    {link.subLinks ? (
                      <div className="w-full">
                        {/* FIX: Left Link text opens parent layout path correctly, while right chevron toggle handles opening submenu elements */}
                        <div className="w-full flex items-center justify-between border-b border-gray-50">
                          <Link
                            href={link.path}
                            onClick={() => setIsOpen(false)}
                            className={`py-3 flex-grow text-left transition-colors font-bold tracking-widest uppercase ${activeMobileDropdown === link.name ? "text-[#f7941d]" : "text-gray-900"}`}
                          >
                            {link.name}
                          </Link>
                          <button
                            onClick={() => toggleMobileDropdown(link.name)}
                            className="py-3 pl-4 pr-2 text-gray-500 hover:text-[#f7941d] focus:outline-none"
                            aria-label="Toggle drop dropdown items menu list container list items row row toggle layout element box selection dropdown layout entry pointer trigger row toggle details link row elements toggle submenu list items"
                          >
                            <ChevronDown size={16} className={`transform transition-transform duration-300 ${activeMobileDropdown === link.name ? "rotate-180 text-[#f7941d]" : "rotate-0"}`} />
                          </button>
                        </div>
                        
                        <div className={`overflow-hidden transition-all duration-500 ease-in-out flex flex-col pl-4 bg-gray-50/50 rounded-xl ${activeMobileDropdown === link.name ? "max-h-[400px] py-2 mt-2 gap-1.5" : "max-h-0"}`}>
                          {link.subLinks.map((sub, sIdx) => (
                            <Link
                              key={sIdx}
                              href={sub.path}
                              onClick={() => setIsOpen(false)}
                              className="py-2 px-3 text-[10px] text-gray-500 hover:text-[#f7941d] tracking-widest block transition-colors w-full"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={link.path}
                        onClick={() => setIsOpen(false)}
                        className="py-3 border-b border-gray-50 block hover:text-[#f7941d] transition-colors w-full"
                      >
                        {link.name}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </header>
  )
}