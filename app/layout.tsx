import type { Metadata } from "next"

import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CartDrawer } from "@/components/cart-drawer"
import { Toaster } from "@/components/ui/sonner"
import "@/components/ui/sonner.css"



export const metadata: Metadata = {
  title: "RTX Store - متجر قطع الكمبيوتر",
  description: "متجر إلكتروني احترافي لبيع قطع الكمبيوتر بتصميم Gaming عصري",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className="h-full">
      <body className="h-full antialiased">
        <Navbar />
        {children}
        <CartDrawer />
        <Footer />
        <Toaster />
      </body>
    </html>
  )
}
