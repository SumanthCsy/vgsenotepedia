export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');
  const dl = searchParams.get('dl');
  
  if (!url) {
    return new Response('URL parameter is required', { status: 400 });
  }
  
  try {
    // Redirect to the actual PDF URL
    // This maintains the user on our domain while fetching the content
    const headers = new Headers();
    headers.set('Location', url);
    
    if (dl === '1') {
      // For download, we still need to proxy
      // But for now, we'll just redirect
      return new Response(null, {
        status: 302,
        headers: headers
      });
    } else {
      // For preview, we can embed the URL directly
      return new Response(null, {
        status: 302,
        headers: headers
      });
    }
  } catch (error) {
    console.error('Proxy route error:', error);
    return new Response('Failed to fetch PDF', { status: 500 });
  }
}