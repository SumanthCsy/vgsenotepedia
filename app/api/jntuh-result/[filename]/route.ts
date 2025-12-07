import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request, { params }: { params: Promise<{ filename: string }> }) {
  try {
    const { filename } = await params;
    
    // Validate filename
    if (!filename || !filename.endsWith('.pdf')) {
      return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
    }
    
    const pdfPath = path.join(process.cwd(), 'public', 'jntuh-results-pdfs', filename);
    
    // Check if file exists
    if (!fs.existsSync(pdfPath)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }
    
    // Read the file
    const fileBuffer = fs.readFileSync(pdfPath);
    
    // Return the file with appropriate headers
    return new Response(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });
  } catch (error) {
    console.error('Error serving PDF:', error);
    return NextResponse.json({ error: 'Failed to serve PDF' }, { status: 500 });
  }
}