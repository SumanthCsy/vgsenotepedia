import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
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