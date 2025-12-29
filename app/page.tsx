import Link from "next/link"
import { BookOpen, Bell, FileText, CheckCircle, ArrowRight, Zap, Moon, Download } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 flex items-center justify-center">
              <img src="/vgsenplogo.png" alt="VGSE NOTEPEDIA Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-3xl font-bold gradient-text">VGSE NOTEPEDIA</span>
          </div>
          <div className="text-sm text-muted-foreground">Vaageswari College of Engineering</div>
        </div>
      </nav>

      {/* Gradient Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="glow-gradient absolute top-40 -left-40 w-80 h-80"></div>
        <div
          className="glow-gradient absolute bottom-40 -right-40 w-80 h-80"
          style={{ backgroundImage: "linear-gradient(135deg, rgba(236, 72, 153, 0.3), rgba(59, 130, 246, 0.3))" }}
        ></div>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-purple-500/10 rounded-full border border-purple-500/30 backdrop-blur">
            <span className="text-sm font-semibold text-purple-300">🏫 Welcome to VGSE NOTEPEDIA</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">VGSE Notepedia</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-muted-foreground">
            Vaageswari College Engineering Notes
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            VGSE NOTEPEDIA is a smart and modern platform designed exclusively for the students of Vaageswari College of
            Engineering. This web app brings together everything you need for your academics — all in one simple, fast,
            and beautifully designed space.
          </p>

          <p className="text-base md:text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
            Stay updated with the latest college notices, access study materials, download notes, check your results,
            and explore previous year question papers anytime, anywhere. Whether you're preparing for exams, searching
            for study notes, or looking for important announcements, VGSE NOTEPEDIA is built to keep your learning
            smooth, organized, and efficient.
          </p>

          {/* Key Features Badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-2 bg-red-500/10 rounded-full border border-red-500/20 text-sm text-red-300">
              <Bell className="w-4 h-4" />
              Latest Notices
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-2 bg-purple-500/10 rounded-full border border-purple-500/20 text-sm text-purple-300">
              <BookOpen className="w-4 h-4" />
              Study Materials
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-2 bg-cyan-500/10 rounded-full border border-cyan-500/20 text-sm text-cyan-300">
              <FileText className="w-4 h-4" />
              Question Papers
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-2 bg-green-500/10 rounded-full border border-green-500/20 text-sm text-green-300">
              <CheckCircle className="w-4 h-4" />
              Results
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">🔥 Key Features</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Notices */}
            <Link href="/notices">
              <div className="group h-full bg-card/50 backdrop-blur border border-red-500/20 rounded-2xl p-6 hover:border-red-500/50 hover:bg-red-500/5 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center group-hover:bg-red-500/30 transition mb-4">
                  <Bell className="w-6 h-6 text-red-400" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">📢 Instant Notices</h3>
                <p className="text-sm text-muted-foreground">Access latest college announcements</p>
                <div className="flex items-center gap-2 text-red-400 text-sm mt-4 group-hover:translate-x-1 transition">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Materials */}
            <Link href="/materials">
              <div className="group h-full bg-card/50 backdrop-blur border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 hover:bg-purple-500/5 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center group-hover:bg-purple-500/30 transition mb-4">
                  <BookOpen className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">📘 Study Materials</h3>
                <p className="text-sm text-muted-foreground">Notes & resources by year</p>
                <div className="flex items-center gap-2 text-purple-400 text-sm mt-4 group-hover:translate-x-1 transition">
                  <span>Browse</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Results */}
            <Link href="/results">
              <div className="group h-full bg-card/50 backdrop-blur border border-green-500/20 rounded-2xl p-6 hover:border-green-500/50 hover:bg-green-500/5 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center group-hover:bg-green-500/30 transition mb-4">
                  <CheckCircle className="w-6 h-6 text-green-400" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">📝 View Results</h3>
                <p className="text-sm text-muted-foreground">Check semester results</p>
                <div className="flex items-center gap-2 text-green-400 text-sm mt-4 group-hover:translate-x-1 transition">
                  <span>Check</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Papers */}
            <Link href="/papers">
              <div className="group h-full bg-card/50 backdrop-blur border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all duration-300 cursor-pointer hover:-translate-y-2">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center group-hover:bg-cyan-500/30 transition mb-4">
                  <FileText className="w-6 h-6 text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">📄 Question Papers</h3>
                <p className="text-sm text-muted-foreground">Previous year papers</p>
                <div className="flex items-center gap-2 text-cyan-400 text-sm mt-4 group-hover:translate-x-1 transition">
                  <span>Download</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="relative py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Why Choose VGSE NOTEPEDIA?</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Moon, label: "🌙 Dark Theme", desc: "Easy on the eyes for late-night studying" },
              { icon: Zap, label: "⚡ Lightning Fast", desc: "Optimized performance across all devices" },
              { icon: Download, label: "📥 Easy Downloads", desc: "One-click access to all materials" },
            ].map((item, i) => (
              <div key={i} className="bg-card/30 backdrop-blur border border-border rounded-xl p-6">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold text-foreground mb-2">{item.label}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-orange-500/20 border border-purple-500/30 rounded-2xl p-12 backdrop-blur">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Explore all your academic resources and stay on top of your studies with VGSE NOTEPEDIA.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/materials">
                <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition transform hover:scale-105">
                  Explore Materials
                </button>
              </Link>
              <Link href="/notices">
                <button className="px-8 py-3 border border-purple-500/50 text-purple-300 rounded-lg font-semibold hover:bg-purple-500/10 transition">
                  View Notices
                </button>
              </Link>
              <Link href="/improvements">
                <button className="px-8 py-3 border border-green-500/50 text-green-300 rounded-lg font-semibold hover:bg-green-500/10 transition">
                  Share Feedback
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 bg-card/30 backdrop-blur">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-8">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 flex items-center justify-center">
                  <img src="/vgsenplogo.png" alt="VGSE NOTEPEDIA Logo" className="w-full h-full object-contain" />
                </div>
                <span className="text-2xl font-bold gradient-text">VGSE NOTEPEDIA</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your complete academic resource platform designed for students of Vaageswari College of Engineering.
                Stay organized, stay updated, stay ahead.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-foreground mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <Link href="/notices" className="hover:text-purple-400 transition">
                      Notices
                    </Link>
                  </li>
                  <li>
                    <Link href="/materials" className="hover:text-purple-400 transition">
                      Materials
                    </Link>
                  </li>
                  <li>
                    <Link href="/results" className="hover:text-purple-400 transition">
                      Results
                    </Link>
                  </li>
                  <li>
                    <Link href="/papers" className="hover:text-purple-400 transition">
                      Question Papers
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-4">About</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <Link href="/about" className="hover:text-purple-400 transition">
                      About Developer
                    </Link>
                  </li>
                  <li>
                    <Link href="/improvements" className="hover:text-purple-400 transition">
                      Improvements
                    </Link>
                  </li>
                  <li>About Us</li>
                  <li>Contact</li>
                  <li>Support</li>
                  <li>Privacy Policy</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2025 VGSE NOTEPEDIA. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Designed & Developed by <Link href="/about" className="text-purple-400 hover:underline">@Sumanth Csy</Link> ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
