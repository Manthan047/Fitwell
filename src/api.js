const API_BASE = 'http://localhost:5000/api';

export async function apiRequest(path, method = 'GET', body = null, token = null) {
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['x-auth-token'] = token;
    
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    
    // Check if response is ok
    if (!res.ok) {
      // Try to parse error message
      let errorMessage = 'Server error';
      try {
        const errorData = await res.json();
        errorMessage = errorData.msg || errorMessage;
      } catch (parseError) {
        // If we can't parse JSON, use status text
        errorMessage = res.statusText || 'Server error';
      }
      throw new Error(errorMessage);
    }
    
    // Try to parse response as JSON
    try {
      const data = await res.json();
      return data;
    } catch (parseError) {
      throw new Error('Invalid response from server');
    }
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error('Cannot connect to server. Please make sure the backend is running.');
    }
    throw error;
  }
} 