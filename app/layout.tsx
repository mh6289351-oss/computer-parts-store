import type { Metadata } from "next"
import { siteLink } from "@/lib/site"

import "./globals.css"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CartDrawer } from "@/components/cart-drawer"
import { Toaster } from "@/components/ui/sonner"
import "@/components/ui/sonner.css"



export const metadata: Metadata = {
  title: { default: "Rtx-Store - متجر قطع الكمبيوتر", template: "%s | Rtx-Store" },
  alternates: { canonical: siteLink("/") },
  robots: { index: true, follow: true },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } } : {}),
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
