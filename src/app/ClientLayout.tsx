"use client"

import type React from "react"
import { useState } from "react"
import { Toaster } from "@/components/ui/toaster"
import { Toaster as Sonner } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import OppaLoader from "@/components/oppa-loader"
import { usePathname } from "next/navigation"
import { MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Chatbot from "@/components/Chatbot"
import { FloatingSocMed } from "@/components/user/floating-social-menu" // optional

const queryClient = new QueryClient()

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const showHeader = pathname !== "/login" && pathname !== "/register"

  const [chatbotOpen, setChatbotOpen] = useState(false)

  return (
    <>
      <OppaLoader />
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="min-h-screen flex flex-col">
            {showHeader && <Header />}
            <main className="flex-1">{children}</main>
            {showHeader && <FloatingSocMed />} {/* optional social buttons */}
            {showHeader && <Footer />}
          </div>

          {/* 🧠 Chatbot Floating Button + Popup */}
          {showHeader && (
            <div className="fixed bottom-6 right-8 z-50">
              {!chatbotOpen ? (
                <Button
                  className="rounded-full w-14 h-14 shadow-lg flex items-center justify-center bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600"
                  onClick={() => setChatbotOpen(true)}
                >
                  <MessageCircle size={24} />
                </Button>
              ) : (
                <div className="relative">
                  <div
                    className="
                      fixed bottom-2 
                      w-[90%] max-w-[380px] h-[500px] bg-white rounded-lg shadow-xl overflow-hidden z-50
                      left-1/2 -translate-x-1/2     
                      sm:left-auto sm:right-0 sm:translate-x-0
                      relative
                    "
                  >
                    {/* Close button (top right) */}
                    <button
                      className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-gray-600 hover:bg-gray-700 text-white shadow"
                      onClick={() => setChatbotOpen(false)}
                    >
                      <X size={18} />
                    </button>

                    <Chatbot />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Toasts */}
          <Toaster />
          <Sonner />
        </TooltipProvider>
      </QueryClientProvider>
    </>
  )
}
