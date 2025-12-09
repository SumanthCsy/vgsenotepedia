"use client";

import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";

export default function FormPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const popupTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pathname = usePathname();

  // Don't show popup on the improvements page itself
  const shouldShowPopup = pathname !== '/improvements';

  useEffect(() => {
    // Only set timeout if we should show the popup
    if (shouldShowPopup) {
      // Set timeout to show popup after 20 seconds
      popupTimeoutRef.current = setTimeout(() => {
        setIsOpen(true);
      }, 20000); // 20 seconds
    }

    // Cleanup timeout on unmount
    return () => {
      if (popupTimeoutRef.current) {
        clearTimeout(popupTimeoutRef.current);
      }
    };
  }, [shouldShowPopup]);

  const handleClose = () => {
    setIsOpen(false);
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current);
    }
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleIframeLoad = () => {
    try {
      // Check if iframe content is the submission confirmation page
      const iframe = iframeRef.current;
      if (iframe && iframe.contentDocument) {
        const iframeContent = iframe.contentDocument;
        // Look for signs that this is a confirmation page
        if (iframeContent.querySelector('.freebirdFormviewerViewResponseConfirmationMessage') ||
            iframeContent.querySelector('[role="alert"]') ||
            iframeContent.body.innerText.toLowerCase().includes('submitted')) {
          // Auto-close the popup after 5 seconds on confirmation page
          setTimeout(() => {
            handleClose();
          }, 5000);
        }
      }
    } catch (err) {
      // Cross-origin restrictions may prevent access
      console.log('Cannot access iframe content due to cross-origin restrictions');
    }
  };

  if (!isOpen || !shouldShowPopup) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div 
        className={`bg-background border border-border rounded-xl shadow-2xl transition-all duration-300 ${
          isMinimized ? 'w-80 h-16' : 'w-full max-w-2xl h-[80vh]'
        }`}
      >
        {/* Popup header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-foreground">
            {isMinimized ? 'Feedback Form' : 'Rate Us / Write Your Opinion'}
          </h3>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleMinimize}
              className="p-1 rounded-md hover:bg-muted transition"
              aria-label={isMinimized ? "Expand" : "Minimize"}
            >
              <div className="w-3 h-0.5 bg-foreground rounded"></div>
            </button>
            <button 
              onClick={handleClose}
              className="p-1 rounded-md hover:bg-muted transition"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Popup content */}
        {!isMinimized && (
          <div className="p-4 h-[calc(100%-4rem)]">
            <div className="rounded-lg overflow-hidden border border-border h-full">
              <iframe
                ref={iframeRef}
                src="https://forms.gle/UqrWZ2BXmcYsu9ceA"
                className="w-full h-full"
                frameBorder="0"
                onLoad={handleIframeLoad}
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}