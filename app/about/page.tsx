"use client";

import { ArrowLeft, Github, Linkedin, Mail, User, Link as LinkIcon } from "lucide-react";
import Link from "next/link";

export default function AboutDeveloperPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition"
          >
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
              <User className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-sm font-semibold text-purple-400">👨‍💻 Developer</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">About the Developer</h1>
          <p className="text-lg text-muted-foreground">Learn more about the person behind this website</p>
        </div>
      </section>

      {/* Developer Profile */}
      <section className="relative py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card/30 backdrop-blur border border-border rounded-2xl p-8">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-shrink-0">
                <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-purple-500/20">
                  <img 
                    src="/csy2.jpg" 
                    alt="Sumanth Csy" 
                    className="w-full h-full object-cover"
                    width={192}
                    height={192}
                  />
                </div>
              </div>
              
              <div className="flex-grow text-center md:text-left">
                <h2 className="text-3xl font-bold text-foreground mb-2">Sumanth Csy</h2>
                <h3 className="text-xl font-semibold text-purple-400 mb-4">AI-Augmented Full Stack & Mobile App Developer</h3>
                <p className="text-lg text-muted-foreground mb-6">
                  I'm an undergraduate student of Vaageswari College Of Engineering, passionate about technology and an avid reader. I have a self-motivated and can-do attitude, thriving in challenging and dynamic environments. Seeking a competitive position to enhance my skills and contribute to a professional organization. I'm very much passionate to learn new stuff that interests me and can help me to get better.
                </p>
                
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <a 
                    href="mailto:" 
                    className="inline-flex items-center gap-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 py-2 px-4 rounded-lg transition"
                  >
                    <Mail className="w-4 h-4" />
                    Email
                  </a>
                  <a 
                    href="https://github.com/sumanthcsy" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 py-2 px-4 rounded-lg transition"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a 
                    href="https://linkedin.com/in/sumanthcherla/" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 py-2 px-4 rounded-lg transition"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a 
                    href="https://sumanthcsy.netlify.app" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg transition"
                  >
                    <LinkIcon className="w-4 h-4" />
                    View Portfolio
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}