import Link from "next/link"
import { ArrowLeft, Bell, AlertCircle } from "lucide-react"

export default function NoticesPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 right-0 w-96 h-96"
          style={{
            background: "linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(236, 72, 153, 0.2))",
            filter: "blur(60px)",
          }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-red-400 hover:text-red-300 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back to Home</span>
          </Link>
        </div>
      </nav>

      {/* Header */}
      <section className="relative py-16 px-4 border-b border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
              <Bell className="w-6 h-6 text-red-400" />
            </div>
            <span className="text-sm font-semibold text-red-400">📢 Latest Updates</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">Notice Board</h1>
          <p className="text-lg text-muted-foreground">
            Stay informed with the latest college announcements and updates
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="relative py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 rounded-2xl p-8 hover:border-red-500/40 transition-all">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold bg-red-500/30 text-red-300 px-3 py-1 rounded-full">
                      Announcement
                    </span>
                    <span className="text-xs text-muted-foreground">Coming Soon</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">College Notices & Announcements</h3>
                  <p className="text-muted-foreground">
                    This section will display all important college notices, event announcements, and academic updates.
                    Check back frequently for the latest information!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-card/30 backdrop-blur border border-border rounded-2xl p-8 text-center">
            <Bell className="w-16 h-16 text-red-400/50 mx-auto mb-4" />
            <p className="text-muted-foreground text-lg">No notices to display yet</p>
          </div>
        </div>
      </section>
    </div>
  )
}
