"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Globe, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function ResultsPage() {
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
              <Globe className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-sm font-semibold text-purple-400">🌐 JNTUH Results</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">JNTUH Results Browser</h1>
          <p className="text-lg text-muted-foreground">Access official JNTUH examination results directly within our website</p>
        </div>
      </section>

      {/* JNTUH Results Section */}
      <section className="relative py-12 px-4 flex-grow">
        <div className="max-w-6xl mx-auto h-full">
          <div className="bg-card/30 backdrop-blur border border-border rounded-2xl overflow-hidden h-full flex flex-col">
            <div className="bg-muted/50 px-6 py-3 border-b border-border">
              <h2 className="font-medium text-foreground">JNTUH Results Portal</h2>
            </div>
            <iframe 
              src="https://jntuhresults.vercel.app/" 
              className="w-full flex-grow border-none min-h-[600px]"
              title="JNTUH Results Browser"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}