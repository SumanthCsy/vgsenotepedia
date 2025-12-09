import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Define the structure of our local note data
interface NoteLink {
  name: string;
  link: string;
}

interface NoteTopic {
  topic: string;
  subTopics: string[];
}

interface NoteUnit {
  name: string;
  topics: NoteTopic[];
}

interface NoteSubject {
  name: string;
  code: string;
  units: NoteUnit[];
  links: NoteLink[];
}

// Function to search through local notes
const searchLocalNotes = async (searchTerm: string) => {
  const results: { title: string; url: string; type: string; subject?: string }[] = [];
  
  // Path to the info directory
  const infoDir = path.join(process.cwd(), 'public', 'info');
  
  // Read all JSON files in the info directory
  const files = fs.readdirSync(infoDir).filter(file => file.endsWith('.json'));
  
  // Process each file
  for (const file of files) {
    try {
      const filePath = path.join(infoDir, file);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const subjects: NoteSubject[] = JSON.parse(fileContent);
      
      // Process each subject in the file
      for (const subject of subjects) {
        // Check if subject name or code matches search term
        const subjectMatch = 
          subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          subject.code.toLowerCase().includes(searchTerm.toLowerCase());
        
        // Check subject links
        for (const link of subject.links) {
          // Check if link name matches search term or if subject matches
          if (subjectMatch || link.name.toLowerCase().includes(searchTerm.toLowerCase())) {
            results.push({
              title: link.name,
              url: link.link,
              type: 'pdf',
              subject: subject.name
            });
          }
        }
        
        // Check units and topics
        for (const unit of subject.units) {
          // Check if unit name matches search term or if subject matches
          if (subjectMatch || unit.name.toLowerCase().includes(searchTerm.toLowerCase())) {
            // Add all links for this subject since the unit matches
            for (const link of subject.links) {
              results.push({
                title: link.name,
                url: link.link,
                type: 'pdf',
                subject: subject.name
              });
            }
            break; // No need to check other units for this subject
          }
          
          // Check topics
          for (const topic of unit.topics) {
            // Check if topic matches search term or if subject matches
            if (subjectMatch || 
                topic.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
                topic.subTopics.some(subTopic => subTopic.toLowerCase().includes(searchTerm.toLowerCase()))) {
              // Add all links for this subject since the topic matches
              for (const link of subject.links) {
                results.push({
                  title: link.name,
                  url: link.link,
                  type: 'pdf',
                  subject: subject.name
                });
              }
              break; // No need to check other topics for this subject
            }
          }
        }
      }
    } catch (error: any) {
      console.error(`Error processing file ${file}:`, error.message);
      // Continue with other files even if one fails
    }
  }
  
  // Remove duplicates based on URL
  const uniqueResults = results.filter((item, index, self) =>
    index === self.findIndex(t => t.url === item.url)
  );
  
  return uniqueResults;
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  
  if (!query) {
    return NextResponse.json({ error: 'Search query (q) is required' }, { status: 400 });
  }
  
  try {
    const results = await searchLocalNotes(query);
    return NextResponse.json(results);
  } catch (error: any) {
    console.error('API route error:', error);
    return NextResponse.json({ error: 'Failed to fetch search results' }, { status: 500 });
  }
}