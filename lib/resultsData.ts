import fs from 'fs';
import path from 'path';

// Function to get all result files
export function getResultFiles() {
  const resultsDir = path.join(process.cwd(), 'public', 'jntuh-semester-results-fetcher-main', 'results');
  
  // Check if directory exists
  if (!fs.existsSync(resultsDir)) {
    console.warn('Results directory does not exist:', resultsDir);
    return [];
  }
  
  const files = fs.readdirSync(resultsDir);
  return files.filter(file => file.endsWith('.json'));
}

// Function to get result data by filename
export function getResultData(filename: string) {
  try {
    const filePath = path.join(process.cwd(), 'public', 'jntuh-semester-results-fetcher-main', 'results', filename);
    
    if (!fs.existsSync(filePath)) {
      console.warn(`Result file does not exist: ${filePath}`);
      return null;
    }
    
    const jsonData = fs.readFileSync(filePath, 'utf8');
    const resultData = JSON.parse(jsonData);
    return resultData;
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return null;
  }
}

// Function to calculate SGPA for a student
export function calculateSGPA(subjects: any[]) {
  const gradePoints: Record<string, number> = {
    "O": 10,
    "A+": 9,
    "A": 8,
    "B+": 7,
    "B": 6,
    "C": 5,
    "F": 0
  };

  let totalPoints = 0;
  let totalCredits = 0;
  let totalMarks = 0;

  subjects.forEach(subject => {
    const grade = subject.grade;
    const credits = parseFloat(subject.credits);
    const points = gradePoints[grade] || 0;
    totalPoints += points * credits;
    totalCredits += credits;
    totalMarks += parseFloat(subject.total);
  });

  return {
    sgpa: (totalCredits === 0) ? 0 : (totalPoints / totalCredits),
    totalMarks: totalMarks
  };
}

// Function to capitalize names properly
export function capitalizeName(name: string) {
  return name.toLowerCase().replace(/(?:^|\s|\.)\w/g, function(match) {
    return match.toUpperCase();
  });
}