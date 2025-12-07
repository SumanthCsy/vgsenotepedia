import { NextResponse } from 'next/server';
import axios from 'axios';
import fs from 'fs';
import path from 'path';

// Helper function to parse URL parameters
function parseUrlParams(url: string): Record<string, string> {
  const params: Record<string, string> = {};
  
  if (url.includes('?')) {
    const queryString = url.split('?')[1];
    const pairs = queryString.split('&');
    
    pairs.forEach(pair => {
      const [key, value] = pair.split('=');
      if (key && value) {
        params[decodeURIComponent(key)] = decodeURIComponent(value);
      }
    });
  }
  
  return params;
}

// GET endpoint to fetch a specific result by exam code and hall ticket number
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const examCode = searchParams.get('examCode');
  const htno = searchParams.get('htno');
  
  if (!examCode || !htno) {
    return NextResponse.json({ 
      success: false,
      error: 'Missing required parameters: examCode and htno'
    }, { status: 400 });
  }
  
  try {
    // Fetch result data from JNTUH
    const resultData = await fetchResultFromJNTUH(examCode, htno);
    
    if (!resultData.success) {
      return NextResponse.json({ 
        success: false,
        error: resultData.error
      }, { status: 404 });
    }
    
    // Generate PDF from the result data
    const pdfBuffer = await generatePDFFromHTML(resultData.html);
    
    // Set headers for PDF download
    const headers = new Headers();
    headers.set('Content-Type', 'application/pdf');
    headers.set('Content-Disposition', `attachment; filename="result_${htno}_${examCode}.pdf"`);
    
    // Return the PDF buffer
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers
    });
  } catch (error) {
    console.error('Error generating JNTUH result PDF:', error);
    return NextResponse.json({ 
      success: false,
      error: error instanceof Error ? error.message : 'Failed to generate JNTUH result PDF'
    }, { status: 500 });
  }
}

// POST endpoint to fetch result data
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { examCode, htno } = body;
    
    if (!examCode || !htno) {
      return NextResponse.json({ 
        success: false,
        error: 'Missing required parameters: examCode and htno'
      }, { status: 400 });
    }
    
    // Fetch result data from JNTUH
    const resultData = await fetchResultFromJNTUH(examCode, htno);
    
    if (!resultData.success) {
      return NextResponse.json({ 
        success: false,
        error: resultData.error
      }, { status: 404 });
    }
    
    // Generate PDF from the result data
    const pdfBuffer = await generatePDFFromHTML(resultData.html);
    
    // Save PDF file
    const timestamp = new Date().getTime();
    const fileName = `result_${htno}_${examCode}_${timestamp}.pdf`;
    const pdfDir = path.join(process.cwd(), 'public', 'jntuh-results-pdfs');
    
    if (!fs.existsSync(pdfDir)) {
      fs.mkdirSync(pdfDir, { recursive: true });
    }
    
    const pdfPath = path.join(pdfDir, fileName);
    fs.writeFileSync(pdfPath, pdfBuffer);
    
    const downloadUrl = `/jntuh-results-pdfs/${fileName}`;
    
    return NextResponse.json({ 
      success: true,
      message: 'Result fetched successfully',
      html: resultData.html,
      downloadUrl,
      fileName
    });
  } catch (error) {
    console.error('Error fetching JNTUH result:', error);
    return NextResponse.json({ 
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch JNTUH result'
    }, { status: 500 });
  }
}

// Function to fetch result data from JNTUH
async function fetchResultFromJNTUH(examCode: string, htno: string) {
  try {
    // Make request to JNTUH result action endpoint
    const response = await axios.post('http://results.jntuh.ac.in/resultAction', 
      `examCode=${examCode}&htno=${htno}`, 
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
          'Referer': 'http://results.jntuh.ac.in/',
          'Origin': 'http://results.jntuh.ac.in'
        }
      }
    );
    
    // Check if result contains error indicators
    if (response.data.includes('Invalid Hall Ticket Number') || 
        response.data.includes('No Records Found') || 
        response.data.includes('Result Not Found')) {
      return {
        success: false,
        error: 'No results found for the given hall ticket number'
      };
    }
    
    return {
      success: true,
      html: response.data
    };
  } catch (error: any) {
    console.error('Error fetching result from JNTUH:', error.message);
    
    // Provide more detailed error information
    if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED') {
      return {
        success: false,
        error: 'Unable to connect to JNTUH server. Please check your internet connection and try again.'
      };
    } else if (error.response) {
      return {
        success: false,
        error: `JNTUH server responded with status ${error.response.status}. Please try again later.`
      };
    } else {
      return {
        success: false,
        error: 'Failed to fetch result from JNTUH server. Please try again later.'
      };
    }
  }
}

// Function to generate PDF from HTML content
async function generatePDFFromHTML(html: string): Promise<Buffer> {
  try {
    // For now, we'll return a simple text representation of the HTML
    // In a production environment, you would use a proper PDF generation library
    const textContent = `JNTUH Examination Result

This is a placeholder. In a production environment, this would contain the actual result data.

HTML content length: ${html.length} characters`;
    return Buffer.from(textContent, 'utf-8');
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('Failed to generate PDF from HTML');
  }
}