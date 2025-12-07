import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, BookOpen, FileText } from "lucide-react"
import { getSubjectsByYear } from "@/lib/subjectData"

// Define the props for the page
interface PageProps {
  params: Promise<{
    year: string
  }>
}

// Generate metadata for the page
export async function generateMetadata({ params }: PageProps) {
  const { year } = await params;
  const yearName = year
    .split("-")
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return {
    title: `${yearName} Study Materials`,
    description: `Study materials and resources for ${yearName}`
  }
}

export default async function YearMaterialsPage({ params }: PageProps) {
  const { year } = await params;
  const subjects = await getSubjectsByYear(year)
  
  const yearName = year
    .split("-")
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <Link
            href="/materials"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Materials</span>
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
            <span className="text-sm font-semibold text-purple-400">📚 Year Materials</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">{yearName}</h1>
          <p className="text-lg text-muted-foreground">All study materials and resources for this year</p>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {subjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((subject: any) => (
                <Link 
                  key={subject.code}
                  href={`/materials/${year}/${subject.code.toLowerCase()}`}
                  className="group h-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 hover:bg-purple-500/15 transition-all duration-300 cursor-pointer hover:-translate-y-2"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-purple-500/30 rounded-lg flex items-center justify-center group-hover:bg-purple-500/40 transition">
                      <FileText className="w-5 h-5 text-purple-300" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{subject.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{subject.code}</p>
                  <div className="text-purple-400 text-sm font-semibold group-hover:text-purple-300 transition">
                    View Notes →
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-card/30 backdrop-blur border border-border rounded-2xl p-12 text-center">
              <BookOpen className="w-16 h-16 text-purple-400/50 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">No Materials Available</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Study materials for {yearName} are not yet available. Check back soon for notes, guides, and practice problems!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}