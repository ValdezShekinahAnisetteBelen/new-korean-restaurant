"use client"

import { Phone, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
import { useState } from "react"

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/people/Oppa-NE-Korean-restaurant/61571526094896/?mibextid=ZbWKwL",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    bgColor: "bg-blue-600 hover:bg-blue-700",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/oppanekoreanrestaurant?igsh=d3dwY2M4dXh1NThl",
    icon: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.849 0-3.204.013-3.583.072-4.948.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    bgColor: "bg-pink-600 hover:bg-pink-700",
  },
  {
    name: "Tiktok",
    url: "https://www.tiktok.com/@oppanekoreanrestaurant",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
    bgColor: "bg-black hover:bg-gray-800",
  },
  {
    name: "Email",
    url: "mailto:fgbaoin@yahoo.com",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
    bgColor: "bg-blue-500 hover:bg-blue-600",
  },
  {
    name: "Phone",
    url: "tel:+639068622412",
    icon: <Phone className="w-6 h-6" />,
    bgColor: "bg-green-600 hover:bg-green-700",
  },
]

export function FloatingSocMed() {
  const pathname = usePathname()
  const isAdminPage = pathname.startsWith("/admin")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  if (isAdminPage) return null

  return (
    <>
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
        {socialLinks.map((link) => (
          <Button
            key={link.name}
            asChild
            size="icon"
            className={`w-12 h-12 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${link.bgColor} text-white border-2 border-white/20`}
          >
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="flex items-center justify-center"
            >
              {link.icon}
            </a>
          </Button>
        ))}
      </div>

      <div className="fixed right-8 bottom-24 z-50 md:hidden">
        {/* Mobile social links - shown when menu is open */}
        {isMobileMenuOpen && (
          <div className="flex flex-col gap-3 mb-3 animate-in slide-in-from-bottom-2 duration-300">
            {socialLinks.map((link) => (
              <Button
                key={link.name}
                asChild
                size="icon"
                className={`w-12 h-12 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${link.bgColor} text-white border-2 border-white/20`}
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="flex items-center justify-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.icon}
                </a>
              </Button>
            ))}
          </div>
        )}

        {/* Toggle button */}
        <Button
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
            isMobileMenuOpen ? "bg-red-600 hover:bg-red-700 rotate-45" : "bg-blue-600 hover:bg-blue-700"
          } text-white border-2 border-white/20`}
          aria-label={isMobileMenuOpen ? "Close social menu" : "Open social menu"}
        >
          {isMobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <Share2 className="w-6 h-6" />
          )}
        </Button>
      </div>
    </>
  )
}
