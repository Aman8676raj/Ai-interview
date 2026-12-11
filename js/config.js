// =============================================
// APPLICATION CONFIGURATION
// =============================================
// This file contains environment-specific configuration

const APP_CONFIG = {
    // Backend API URL - Change this when deploying
    // Local development:
    BACKEND_URL: 'http://localhost:8000',
    
    // Production (Render):
    // BACKEND_URL: 'https://ai-interview-backend-xxxxx.onrender.com',
    
    // Settings
    API_TIMEOUT: 30000,
    MAX_UPLOAD_SIZE: 10 * 1024 * 1024, // 10MB
    ENABLE_DEBUG: true
};

// Auto-detect backend URL based on hostname
function getBackendUrl() {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;
    
    // Development (Local)
    if (hostname === 'localhost' || hostname === '127.0.0.1') {
        return 'http://localhost:8000';
    }
    
    // Vercel - Backend at same domain under /api
    if (hostname.includes('vercel.app')) {
        return `${protocol}//${hostname}`;  // e.g., https://your-project.vercel.app
    }
    
    // Netlify - Backend on separate Render domain
    if (hostname.includes('netlify') || hostname.includes('github')) {
        // Return your Render backend URL here
        return 'https://ai-interview-backend-xxxxx.onrender.com';
    }
    
    // Fallback
    return APP_CONFIG.BACKEND_URL;
}

const API_BASE_URL = getBackendUrl() + '/api';

// For Vercel: routePrefix is /api, so don't double the /api
// For Render/local: we need to add /api
function getAPIUrl() {
    const backendUrl = getBackendUrl();
    const hostname = window.location.hostname;
    
    // Vercel: backend already at /api route
    if (hostname.includes('vercel.app')) {
        return backendUrl + '/api';  // https://project.vercel.app/api
    }
    
    // Local/Render: add /api
    return backendUrl + '/api';
}

const API_BASE_URL = getBackendUrl() + '/api';

console.log('🔗 Backend URL:', API_BASE_URL);
