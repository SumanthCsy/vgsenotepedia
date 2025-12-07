import { NextResponse } from 'next/server'
import { getResultData } from '@/lib/resultsData'

export async function GET(request: Request, { params }: { params: Promise<{ filename: string }> }) {
  try {
    const { filename } = await params
    
    // Validate filename
    if (!filename || !filename.endsWith('.json')) {
      return NextResponse.json({ error: 'Invalid filename' }, { status: 400 })
    }
    
    const data = getResultData(filename)
    
    if (!data) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }
    
    return NextResponse.json({ data })
  } catch (error) {
    console.error('Error fetching result data:', error)
    return NextResponse.json({ error: 'Failed to fetch result data' }, { status: 500 })
  }
}