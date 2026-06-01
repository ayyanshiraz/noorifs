"use client"

import React from "react"
import Link from "next/link"

export default function WhatsAppButton() {
  const whatsappNumber = `923214149969`
  const message = `Hello Noor IFS, I would like to inquire about your services.`
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  return (
    <Link 
      href={whatsappUrl}
      target={`_blank`}
      rel={`noopener noreferrer`}
      className={`fixed bottom-8 right-8 z-[9999] group`}
      aria-label={`Chat on WhatsApp`}
    >
      {/* --- TOOLTIP --- */}
      <span className={`absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-[#1a1a1a] px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap border border-gray-100`}>
        Chat with us
      </span>

      {/* --- PULSE EFFECT --- */}
      <span className={`absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20`} />

      {/* --- MAIN BUTTON --- */}
      <div className={`relative w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center transition-all duration-500 hover:scale-110 active:scale-95`}>
        <svg 
          width={`32`} 
          height={`32`} 
          viewBox={`0 0 24 24`} 
          fill={`white`} 
          xmlns={`http://www.w3.org/2000/svg`}
        >
          <path d={`M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396 0 12.035c0 2.123.556 4.197 1.613 6.069L0 24l6.105-1.603a11.82 11.82 0 005.94 1.604h.005c6.637 0 12.032-5.396 12.035-12.036a11.83 11.83 0 00-3.535-8.502`} />
        </svg>
      </div>
    </Link>
  )
}