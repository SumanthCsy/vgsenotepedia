import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';

// Helper function to read CSV data
function readCSVData() {
  const csvPath = path.join(process.cwd(), 'jntuh-mcp-server-main', 'results_data', 'jntuh_results.csv');
  
  if (!fs.existsSync(csvPath)) {
    throw new Error('JNTUH results CSV file not found');
  }
  
  const csvData = fs.readFileSync(csvPath, 'utf8');
  const parsed = Papa.parse(csvData, {
    header: true,
    skipEmptyLines: true
  });
  
  return parsed.data;
}

// GET endpoint to fetch all available results
export async function GET() {
  try {
    const data = readCSVData();
    
    // Transform data to match the expected format
    const results = data.map((item: any, index: number) => ({
      id: index,
      title: item.Title,
      examDate: item.Exam_Date,
      regulation: item.Regulation,
      year: item.Year,
      semester: item.Semester,
      examType: item.Exam_Type,
      examCode: item.examCode,
      degree: item.degree,
      isRcRv: item.Title.includes('RC/RV') || item.Title.includes('RCRV') ? 'Yes' : 'No',
      url: item.URL
    }));
    
    return NextResponse.json({ 
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('Error reading JNTUH results:', error);
    return NextResponse.json({ 
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch JNTUH results'
    }, { status: 500 });
  }
}

// POST endpoint to filter results
export async function POST(request: Request) {
  try {
    const filters = await request.json();
    const data = readCSVData();
    
    // Apply filters
    let filteredData = [...data];
    
    // Degree type filter
    if (filters.degreeType) {
      const degreeMap: Record<string, string[]> = {
        'BTech': ['btech'],
        'B.Pharmacy': ['bpharmacy'],
        'MTech': ['mtech'],
        'M.Pharmacy': ['mpharmacy']
      };
      
      const validDegrees = degreeMap[filters.degreeType] || [];
      if (validDegrees.length > 0) {
        filteredData = filteredData.filter((item: any) => 
          validDegrees.includes(item.degree?.toLowerCase())
        );
      }
    }
    
    // Year filter
    if (filters.year) {
      filteredData = filteredData.filter((item: any) => 
        item.Year?.toString().toLowerCase() === filters.year.toString().toLowerCase()
      );
    }
    
    // Semester filter
    if (filters.semester) {
      filteredData = filteredData.filter((item: any) => 
        item.Semester?.toString().toLowerCase() === filters.semester.toString().toLowerCase()
      );
    }
    
    // Regulation filter
    if (filters.regulation) {
      filteredData = filteredData.filter((item: any) => 
        item.Regulation?.toString().toUpperCase() === filters.regulation.toString().toUpperCase()
      );
    }
    
    // Exam type filter
    if (filters.examType) {
      if (filters.examType === 'Regular') {
        filteredData = filteredData.filter((item: any) => 
          item.Exam_Type?.toString().toLowerCase() === 'regular'
        );
      } else if (filters.examType === 'Supplementary') {
        filteredData = filteredData.filter((item: any) => 
          item.Exam_Type?.toString().toLowerCase().includes('supplementary')
        );
      }
    }
    
    // RC/RV filter
    if (filters.rcRv) {
      if (filters.rcRv === 'Yes') {
        filteredData = filteredData.filter((item: any) => 
          item.Title?.toString().toLowerCase().includes('rc/rv') || 
          item.Title?.toString().toLowerCase().includes('rcrv')
        );
      } else if (filters.rcRv === 'No') {
        filteredData = filteredData.filter((item: any) => 
          !item.Title?.toString().toLowerCase().includes('rc/rv') && 
          !item.Title?.toString().toLowerCase().includes('rcrv')
        );
      }
    }
    
    // Transform filtered data
    const results = filteredData.map((item: any, index: number) => ({
      id: index,
      title: item.Title,
      examDate: item.Exam_Date,
      regulation: item.Regulation,
      year: item.Year,
      semester: item.Semester,
      examType: item.Exam_Type,
      examCode: item.examCode,
      degree: item.degree,
      isRcRv: item.Title.includes('RC/RV') || item.Title.includes('RCRV') ? 'Yes' : 'No',
      url: item.URL
    }));
    
    return NextResponse.json({ 
      success: true,
      count: results.length,
      data: results
    });
  } catch (error) {
    console.error('Error filtering JNTUH results:', error);
    return NextResponse.json({ 
      success: false,
      error: error instanceof Error ? error.message : 'Failed to filter JNTUH results'
    }, { status: 500 });
  }
}