"use client";

import { useState, useEffect } from "react";
import { Search, Eye, Download, ExternalLink } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

interface SearchResult {
  title: string;
  url: string;
  type: string;
  sourceSubject?: string;
}

export default function NotesSearchResults() {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      if (!response.ok) {
        throw new Error("Failed to fetch search results");
      }
      
      const data = await response.json();
      setResults(data);
    } catch (err) {
      setError("Failed to search notes. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = (pdfUrl: string) => {
    const proxyUrl = `/proxy?url=${encodeURIComponent(pdfUrl)}`;
    setPreviewUrl(proxyUrl);
    setIsPreviewOpen(true);
  };

  const handleDownload = (pdfUrl: string) => {
    const proxyUrl = `/proxy?url=${encodeURIComponent(pdfUrl)}&dl=1`;
    window.open(proxyUrl, "_blank");
  };

  const handleOpenSource = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="mt-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-8 backdrop-blur">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-2">Search Material/Notes</h2>
            <p className="text-muted-foreground">Find study materials by searchin Subject Name/Material</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Enter subject name or material (e.g. Electronics, DBMS, Maths)..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="w-full pl-10 pr-4 py-3 bg-background/80 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50"
              />
            </div>
            <button 
              onClick={handleSearch}
              disabled={loading}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition transform hover:scale-105 whitespace-nowrap flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Search className="w-4 h-4" />
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-center">
            <p className="text-red-300">{error}</p>
          </div>
        )}

        {results.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xl font-bold text-foreground mb-4">Search Results ({results.length})</h3>
            <div className="grid gap-4">
              {results.map((result, index) => (
                <div key={index} className="bg-card/30 backdrop-blur border border-border rounded-xl p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-semibold text-foreground">{result.title}</h4>
                      {result.sourceSubject && (
                        <p className="text-sm text-muted-foreground mt-1">
                          From: {result.sourceSubject}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handlePreview(result.url)}
                        className="flex items-center gap-2 px-3 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 rounded-lg transition"
                      >
                        <Eye className="w-4 h-4" />
                        Preview
                      </button>
                      <button
                        onClick={() => handleDownload(result.url)}
                        className="flex items-center gap-2 px-3 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 rounded-lg transition"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                      <button
                        onClick={() => handleOpenSource(result.url)}
                        className="flex items-center gap-2 px-3 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 rounded-lg transition"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Source
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {results.length === 0 && searchQuery && !loading && !error && (
          <div className="mt-8 text-center py-8">
            <p className="text-muted-foreground">No notes found for "{searchQuery}". Try a different search term.</p>
          </div>
        )}
      </div>

      {/* PDF Preview Modal */}
      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] p-0">
          <DialogHeader className="p-4 border-b border-border">
            <DialogTitle>PDF Preview</DialogTitle>
          </DialogHeader>
          <div className="h-[80vh]">
            {previewUrl ? (
              <iframe 
                src={previewUrl} 
                className="w-full h-full"
                title="PDF Preview"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <p>Loading preview...</p>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}