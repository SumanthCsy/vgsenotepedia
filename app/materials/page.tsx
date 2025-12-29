"use client"

import { Metadata } from 'next';
import Link from "next/link"
import { ArrowLeft, BookOpen, ChevronRight } from "lucide-react"
import NotesSearchResults from "../../components/NotesSearchResults"

export const metadata: Metadata = {
  title: "CSE Notes PDF - Vaageswari Engineering Study Materials | VGSE Notepedia",
  description: "Download free CSE notes PDF and study materials for Vaageswari College of Engineering students. Complete semester-wise notes and resources.",
  keywords: "CSE notes pdf, Vaageswari notes, engineering notes, JNTUH notes, computer science notes",
  openGraph: {
    title: "CSE Notes PDF - Vaageswari Engineering Study Materials | VGSE Notepedia",
    description: "Download free CSE notes PDF and study materials for Vaageswari College of Engineering students. Complete semester-wise notes and resources.",
    type: "website",
    url: "https://vgsenotepedia.netlify.app/materials",
  },
};

export default function MaterialsPage() {
  const years = ["I Year", "II Year", "III Year", "IV Year"]

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Study Materials - VGSE Notepedia",
          "description": "Free PDF notes and study materials for Vaageswari College of Engineering students",
          "url": "https://vgsenotepedia.netlify.app/materials",
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [{
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://vgsenotepedia.netlify.app"
            }, {
              "@type": "ListItem",
              "position": 2,
              "name": "Study Materials",
              "item": "https://vgsenotepedia.netlify.app/materials"
            }]
          }
        })}
      </script>
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 left-0 w-96 h-96"
          style={{
            background: "linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(139, 92, 246, 0.2))",
            filter: "blur(60px)",
          }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="relative py-16 px-4 border-b border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-sm font-semibold text-purple-400">📘 Resources</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">Study Materials</h1>
          <p className="text-lg text-muted-foreground">Access comprehensive study materials organized by year</p>
        </div>
      </section>

      {/* Search Section */}
      <section className="relative py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-8 backdrop-blur">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Can't Find What You're Looking For?</h2>
              <p className="text-muted-foreground">Search for specific subjects or materials by name</p>
            </div>
            
            <NotesSearchResults />
            
            <div className="mt-4 text-center text-sm text-muted-foreground">
              <p>Didn't find what you were looking for? <a href="/improvements" className="text-purple-400 hover:underline">Request specific materials</a></p>
            </div>
          </div>
        </div>
      </section>

      {/* Years Grid */}
      <section className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {years.map((year) => (
              <Link key={year} href={`/materials/${year.toLowerCase().replace(" ", "-")}`}>
                <div className="group h-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 hover:bg-purple-500/15 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-purple-500/30 rounded-lg flex items-center justify-center group-hover:bg-purple-500/40 transition">
                      <BookOpen className="w-5 h-5 text-purple-300" />
                    </div>
                    <ChevronRight className="w-5 h-5 text-purple-300/60 group-hover:translate-x-1 transition" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{year}</h3>
                  <p className="text-sm text-muted-foreground mb-4">All subjects & courses</p>
                  <div className="text-purple-400 text-sm font-semibold group-hover:text-purple-300 transition">
                    View Materials →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card/30 backdrop-blur border border-border rounded-2xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-3">What's Inside?</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                Comprehensive lecture notes and study guides
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                Subject-wise organization for easy navigation
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                Practice problems and solutions
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                Important formulas and quick reference guides
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-purple-400 rounded-full"></span>
                Search functionality to find specific materials
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
