// API Configuration
const API_CONFIG = {
  // Change this port number to match your backend API port
  PORT: 5001,
  PROTOCOL: 'https',
  HOST: 'localhost',
};

// Build the base URL
export const API_BASE_URL = `${API_CONFIG.PROTOCOL}://${API_CONFIG.HOST}:${API_CONFIG.PORT}/api`;

// API Endpoints
export const API_ENDPOINTS = {
  GET_EMPLOYEES: `${API_BASE_URL}/Employee/getEmployees`,
  // Add more endpoints here as needed
};

export default API_CONFIG;
