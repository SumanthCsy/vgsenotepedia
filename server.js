const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting to prevent abuse
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// User agent to avoid being blocked
const USER_AGENT = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';

// Helper function to normalize URLs
const normalizeUrl = (url, baseUrl) => {
  try {
    return new URL(url, baseUrl).href;
  } catch (error) {
    return url;
  }
};

// Helper function to extract PDF links from a page
const extractPdfLinks = async (url) => {
  try {
    const response = await axios.get(url, {
      headers: { 'User-Agent': USER_AGENT },
      timeout: 10000
    });
    
    const $ = cheerio.load(response.data);
    const pdfLinks = [];
    
    // Extract direct PDF links
    $('a[href*=".pdf"]').each((i, elem) => {
      const href = $(elem).attr('href');
      const title = $(elem).text().trim() || 'Untitled PDF';
      
      if (href) {
        const absoluteUrl = normalizeUrl(href, url);
        pdfLinks.push({
          title: title,
          url: absoluteUrl
        });
      }
    });
    
    return pdfLinks;
  } catch (error) {
    console.error(`Error extracting PDF links from ${url}:`, error.message);
    return [];
  }
};

// Main scraping function
const scrapeUniversityUpdates = async (searchTerm) => {
  const baseUrl = 'https://www.forum.universityupdates.in';
  const threadUrl = `${baseUrl}/threads/jntuh-study-materials-notes-important-questions.33519/`;
  
  try {
    // Fetch the main thread page
    const response = await axios.get(threadUrl, {
      headers: { 'User-Agent': USER_AGENT },
      timeout: 10000
    });
    
    const $ = cheerio.load(response.data);
    const results = [];
    const processedUrls = new Set();
    
    // Extract subject links from the thread
    $('.messageBody a[href]').each((i, elem) => {
      const href = $(elem).attr('href');
      const title = $(elem).text().trim();
      
      if (href && title) {
        // Check if the link contains the search term (case insensitive)
        if (searchTerm && !title.toLowerCase().includes(searchTerm.toLowerCase())) {
          return; // Skip if search term doesn't match
        }
        
        const absoluteUrl = normalizeUrl(href, baseUrl);
        
        // Avoid processing duplicate URLs
        if (processedUrls.has(absoluteUrl)) {
          return;
        }
        
        processedUrls.add(absoluteUrl);
        
        results.push({
          title: title,
          url: absoluteUrl,
          type: 'subject'
        });
      }
    });
    
    // Extract direct PDF links from the main thread
    const directPdfs = await extractPdfLinks(threadUrl);
    directPdfs.forEach(pdf => {
      if (searchTerm && !pdf.title.toLowerCase().includes(searchTerm.toLowerCase())) {
        return; // Skip if search term doesn't match
      }
      
      if (!processedUrls.has(pdf.url)) {
        processedUrls.add(pdf.url);
        results.push({
          title: pdf.title,
          url: pdf.url,
          type: 'pdf'
        });
      }
    });
    
    // For each subject link, extract PDFs from that page
    for (const result of results) {
      if (result.type === 'subject') {
        const pdfs = await extractPdfLinks(result.url);
        pdfs.forEach(pdf => {
          if (searchTerm && !pdf.title.toLowerCase().includes(searchTerm.toLowerCase())) {
            return; // Skip if search term doesn't match
          }
          
          if (!processedUrls.has(pdf.url)) {
            processedUrls.add(pdf.url);
            results.push({
              title: pdf.title,
              url: pdf.url,
              type: 'pdf',
              sourceSubject: result.title
            });
          }
        });
      }
    }
    
    // Filter results to only include PDFs when searching
    if (searchTerm) {
      return results.filter(item => item.type === 'pdf');
    }
    
    return results;
  } catch (error) {
    console.error('Error scraping UniversityUpdates:', error.message);
    throw new Error('Failed to fetch data from UniversityUpdates');
  }
};

// Proxy endpoint for PDF preview and download
app.get('/proxy', async (req, res) => {
  const { url, dl } = req.query;
  
  if (!url) {
    return res.status(400).json({ error: 'URL parameter is required' });
  }
  
  try {
    // Fetch the PDF
    const response = await axios.get(url, {
      headers: { 'User-Agent': USER_AGENT },
      responseType: 'stream',
      timeout: 15000
    });
    
    // Set appropriate headers
    res.setHeader('Content-Type', response.headers['content-type'] || 'application/pdf');
    
    if (dl === '1') {
      // Force download
      res.setHeader('Content-Disposition', 'attachment; filename="download.pdf"');
    } else {
      // Inline preview
      res.setHeader('Content-Disposition', 'inline; filename="preview.pdf"');
    }
    
    // Pipe the response
    response.data.pipe(res);
  } catch (error) {
    console.error('Proxy error:', error.message);
    res.status(500).json({ error: 'Failed to fetch PDF' });
  }
});

// Search endpoint
app.get('/api/search', async (req, res) => {
  const { q } = req.query;
  
  if (!q) {
    return res.status(400).json({ error: 'Search query (q) is required' });
  }
  
  try {
    const results = await scrapeUniversityUpdates(q);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`University Updates proxy server running on port ${PORT}`);
});

module.exports = app;