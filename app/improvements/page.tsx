"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function ImprovementsPage() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Prevent form from trying to break out of iframe
    const preventFormBreakout = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
      return '';
    };

    // Handle iframe load events to ensure it stays contained
    const handleIframeLoad = () => {
      try {
        // Try to access iframe content to confirm it's loaded
        const iframe = iframeRef.current;
        if (iframe && iframe.contentWindow) {
          // Add any additional containment logic here if needed
        }
      } catch (err) {
        // Cross-origin restrictions may prevent access, which is fine
        console.log('Cannot access iframe content due to cross-origin restrictions');
      }
    };

    window.addEventListener('beforeunload', preventFormBreakout);
    
    // Add iframe load listener
    const iframe = iframeRef.current;
    if (iframe) {
      iframe.addEventListener('load', handleIframeLoad);
    }
    
    // Clean up event listeners
    return () => {
      window.removeEventListener('beforeunload', preventFormBreakout);
      if (iframe) {
        iframe.removeEventListener('load', handleIframeLoad);
      }
    };
  }, []);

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
            <span className="text-sm font-semibold text-purple-400">📝 Feedback</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">Improvements & Feedback</h1>
          <p className="text-lg text-muted-foreground">Help us make VGSE NOTEPEDIA better for everyone</p>
        </div>
      </section>

      {/* Form Section */}
      <section className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-card/30 backdrop-blur border border-border rounded-2xl p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-foreground mb-2">Share Your Thoughts</h2>
              <p className="text-muted-foreground">
                We value your feedback! Please let us know about any improvements, updates, complaints, or help you need.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Note: The form is embedded securely within this page. After submission, you'll see a confirmation message within this same frame. All submissions are private and will only be seen by our team.
              </p>
            </div>
            
            {/* Embed Google Form in iframe */}
            <div className="rounded-xl overflow-hidden border border-border bg-background">
              <iframe 
                ref={iframeRef}
                src="https://forms.gle/UqrWZ2BXmcYsu9ceA" 
                className="w-full min-h-[800px]"
                frameBorder="0" 
                marginHeight={0} 
                marginWidth={0}
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
                loading="lazy"
              >
                Loading…
              </iframe>
            </div>
            
            <div className="mt-6 text-center text-sm text-muted-foreground">
              <p>If you have trouble accessing the form, please try refreshing the page or contact us directly.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}