import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, FileText, Download, Eye } from "lucide-react"
import { getSubjectByCode } from "@/lib/subjectData"

// Define the props for the page
interface PageProps {
  params: Promise<{
    year: string
    subject: string
  }>
}

// Generate metadata for the page
export async function generateMetadata({ params }: PageProps) {
  const { subject } = await params;
  const subjectData = await getSubjectByCode(subject?.toUpperCase() || "")
  
  return {
    title: subjectData ? `${subjectData.name} Notes` : "Subject Notes",
    description: subjectData ? `Study materials and notes for ${subjectData.name}` : "Subject notes and study materials"
  }
}

export default async function SubjectNotesPage({ params }: PageProps) {
  const { year, subject } = await params;
  const subjectData = await getSubjectByCode(subject?.toUpperCase() || "")
  
  // If subject data doesn't exist, show 404 page
  if (!subjectData) {
    notFound()
  }
  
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
            href={`/materials/${year}`}
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to {yearName}</span>
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="relative py-16 px-4 border-b border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-sm font-semibold text-purple-400">📘 {subjectData.code}</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">{subjectData.name}</h1>
          <p className="text-lg text-muted-foreground">Access study materials and notes for this subject</p>
        </div>
      </section>

      {/* Notes Grid */}
      <section className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {subjectData.links && subjectData.links.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjectData.links.map((note: any, index: number) => (
                <div 
                  key={index}
                  className="group h-full bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 hover:bg-purple-500/15 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 bg-purple-500/30 rounded-lg flex items-center justify-center group-hover:bg-purple-500/40 transition">
                      <FileText className="w-5 h-5 text-purple-300" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-1">{note.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">PDF Document</p>
                  
                  <div className="flex gap-2 mt-4">
                    {/* Preview Button - Opens PDF in same window/tab */}
                    <a
                      href={note.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 py-2 px-3 rounded-lg text-sm font-medium transition"
                    >
                      <Eye className="w-4 h-4" />
                      Preview
                    </a>
                    
                    {/* Download Button - Forces download */}
                    <a
                      href={note.link}
                      download={note.name.replace(/\s+/g, '_') + '.pdf'}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white py-2 px-3 rounded-lg text-sm font-medium transition"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card/30 backdrop-blur border border-border rounded-2xl p-12 text-center">
              <FileText className="w-16 h-16 text-purple-400/50 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-foreground mb-2">No Notes Available</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Study notes for this subject are not yet available. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Units Section (if available) */}
      {subjectData.units && subjectData.units.length > 0 && (
        <section className="relative py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8">Syllabus Overview</h2>
            <div className="space-y-6">
              {subjectData.units.map((unit: any, unitIndex: number) => (
                <div key={unitIndex} className="bg-card/30 backdrop-blur border border-border rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-foreground mb-4">{unit.name}</h3>
                  <div className="space-y-4">
                    {unit.topics && unit.topics.map((topic: any, topicIndex: number) => (
                      <div key={topicIndex}>
                        <h4 className="text-lg font-semibold text-foreground mb-2">{topic.topic}</h4>
                        {topic.subTopics && topic.subTopics.length > 0 && (
                          <ul className="space-y-1">
                            {topic.subTopics.map((subTopic: string, subIndex: number) => (
                              <li key={subIndex} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2 flex-shrink-0"></span>
                                <span className="text-muted-foreground">{subTopic}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}