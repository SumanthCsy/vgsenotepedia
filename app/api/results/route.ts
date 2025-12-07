import { NextResponse } from 'next/server'
import { getResultFiles } from '@/lib/resultsData'

export async function GET() {
  try {
    const files = getResultFiles()
    return NextResponse.json({ files })
  } catch (error) {
    console.error('Error fetching result files:', error)
    return NextResponse.json({ error: 'Failed to fetch result files' }, { status: 500 })
  }
}