"use client"

import Link from "next/link"
import { ArrowLeft, BookOpen, ChevronRight } from "lucide-react"
import NotesSearchResults from "../../components/NotesSearchResults"
import MaterialsContent from "./MaterialsContent"

export default function MaterialsPage() {
  const years = ["I Year", "II Year", "III Year", "IV Year"]

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <MaterialsContent />
    </div>
  )
}
