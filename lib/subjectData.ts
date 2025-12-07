import fs from 'fs';
import path from 'path';

// Function to get all subject data from JSON files
export async function getAllSubjects() {
  const infoDir = path.join(process.cwd(), 'public', 'info');
  
  // Check if directory exists
  if (!fs.existsSync(infoDir)) {
    console.warn('Info directory does not exist:', infoDir);
    return [];
  }
  
  const files = fs.readdirSync(infoDir);
  const subjects = [];
  
  for (const file of files) {
    if (file.endsWith('.json')) {
      try {
        const filePath = path.join(infoDir, file);
        const jsonData = fs.readFileSync(filePath, 'utf8');
        const subjectData = JSON.parse(jsonData);
        
        // Process links to convert relative paths to absolute paths
        if (subjectData[0].links && Array.isArray(subjectData[0].links)) {
          subjectData[0].links = subjectData[0].links.map((link: any) => {
            if (link.link && link.link.startsWith('./')) {
              // Convert relative path to absolute path
              link.link = link.link.replace('./', '/'); // Remove ./ and make it absolute
            }
            return link;
          });
        }
        
        // Add the subject code as a property for easier identification
        const subjectCode = file.replace('.json', '');
        subjects.push({
          ...subjectData[0],
          code: subjectCode
        });
      } catch (error) {
        console.error(`Error reading ${file}:`, error);
      }
    }
  }
  
  return subjects;
}

// Function to get subject data by code
export async function getSubjectByCode(code: string) {
  try {
    const filePath = path.join(process.cwd(), 'public', 'info', `${code.toUpperCase()}.json`);
    if (!fs.existsSync(filePath)) {
      console.warn(`Subject file does not exist: ${filePath}`);
      return null;
    }
    
    const jsonData = fs.readFileSync(filePath, 'utf8');
    const subjectData = JSON.parse(jsonData);
    
    // Process links to convert relative paths to absolute paths
    if (subjectData[0].links && Array.isArray(subjectData[0].links)) {
      subjectData[0].links = subjectData[0].links.map((link: any) => {
        if (link.link && link.link.startsWith('./')) {
          // Convert relative path to absolute path
          link.link = link.link.replace('./', '/'); // Remove ./ and make it absolute
        }
        return link;
      });
    }
    
    return subjectData[0];
  } catch (error) {
    console.error(`Error reading ${code}.json:`, error);
    return null;
  }
}

// Function to get subjects by year
export async function getSubjectsByYear(year: string) {
  const allSubjects = await getAllSubjects();
  
  // Map year names to folder names
  const yearMap: Record<string, string> = {
    'i-year': '1st Year',
    'ii-year': '2nd Year',
    'iii-year': '3rd Year',
    'iv-year': '4th Year'
  };
  
  const folderName = yearMap[year.toLowerCase()] || year;
  
  // Filter subjects that have notes in the specified year folder
  return allSubjects.filter(subject => {
    if (!subject.links || subject.links.length === 0) return false;
    
    // Check if any link points to the specified year folder
    return subject.links.some((link: { link: string }) => 
      link.link && link.link.includes(`/resources/${folderName}/`)
    );
  });
}