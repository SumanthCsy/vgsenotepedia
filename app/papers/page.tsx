import Link from "next/link"
import { ArrowLeft, FileText, Download } from "lucide-react"

export default function PapersPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 right-0 w-96 h-96"
          style={{
            background: "linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(14, 165, 233, 0.2))",
            filter: "blur(60px)",
          }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="relative py-16 px-4 border-b border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-sm font-semibold text-cyan-400">📄 Preparation</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">Previous Year Papers</h1>
          <p className="text-lg text-muted-foreground">
            Download and practice previous year question papers for exam preparation
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="relative py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-12 text-center">
            <div className="w-20 h-20 bg-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Download className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">Question Papers Coming Soon</h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Previous year question papers will be available for download here. These papers will help you understand
              the exam pattern and prepare effectively!
            </p>
            <div className="inline-block">
              <button className="px-6 py-2 bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 rounded-lg text-sm font-semibold hover:bg-cyan-500/30 transition">
                Set Reminder
              </button>
            </div>
          </div>

          <div className="mt-12 bg-card/30 backdrop-blur border border-border rounded-2xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-4">Why Practice Previous Year Papers?</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></span>
                <span>Understand the exam pattern and question types</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></span>
                <span>Improve time management and problem-solving skills</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></span>
                <span>Identify important topics and frequently asked questions</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></span>
                <span>Build confidence for the actual exam</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
