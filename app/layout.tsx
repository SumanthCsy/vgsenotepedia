import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import FormPopup from "../components/FormPopup"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "VGSE Notepedia – Vaageswari Engineering Notes PDF",
  description:
    "VGSE Notepedia provides free PDF notes, study materials, and question papers for Vaageswari College of Engineering students.",
  keywords: "VGSE Notepedia, Vaageswari notes, CSE notes pdf, JNTUH notes, engineering notes",
  authors: [{ name: "Sumanth Csy" }],
  generator: 'v0.app',
  openGraph: {
    title: "VGSE Notepedia – Vaageswari Engineering Notes PDF",
    description: "VGSE Notepedia provides free PDF notes, study materials, and question papers for Vaageswari College of Engineering students.",
    type: "website",
    url: "https://vgsenotepedia.netlify.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "VGSE Notepedia – Vaageswari Engineering Notes PDF",
    description: "VGSE Notepedia provides free PDF notes, study materials, and question papers for Vaageswari College of Engineering students.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://vgsenotepedia.netlify.app',
  },
  verification: {
    google: '3ed7443f775e80e7',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased bg-background text-foreground`}>
        {children}
        <FormPopup />
        <Analytics />
      </body>
    </html>
  )
}
