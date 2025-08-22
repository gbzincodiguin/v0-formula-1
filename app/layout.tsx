import type React from "react"
import type { Metadata } from "next"
import { Geist, Manrope, Orbitron } from "next/font/google"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
})

export const metadata: Metadata = {
  title: "Formula 1 Championship | LIGA CCM",
  description: "A Liga de Automobilismo Virtual - Onde cada milésimo vale a vitória",
  generator: "v0.app",
  keywords: "Formula 1, F1, Championship, Racing, Virtual Racing, LIGA CCM",
  authors: [{ name: "LIGA CCM" }],
  viewport: "width=device-width, initial-scale=1",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${geist.variable} ${manrope.variable} ${orbitron.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
