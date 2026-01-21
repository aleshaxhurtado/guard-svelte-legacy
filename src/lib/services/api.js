// ========================================
// API Service - Conexión con backend Laravel
// ========================================

import { API_BASE_URL, debugLog } from '../config.js';

// ----------------------------------------
// Configuración base para fetch
// ----------------------------------------
const defaultHeaders = {
  'Content-Type': 'application/json',
  'Accept': 'application/json'
};

// Token de autenticación (se establece después del login)
let authToken = null;

// ----------------------------------------
// Establecer token de autenticación
// ----------------------------------------
export function setAuthToken(token) {
  authToken = token;
  if (token) {
    localStorage.setItem('guard_token', token);
  } else {
    localStorage.removeItem('guard_token');
  }
}

// ----------------------------------------
// Obtener token de autenticación
// ----------------------------------------
export function getAuthToken() {
  if (!authToken) {
    authToken = localStorage.getItem('guard_token');
  }
  return authToken;
}

// ----------------------------------------
// Limpiar token de autenticación
// ----------------------------------------
export function clearAuthToken() {
  authToken = null;
  localStorage.removeItem('guard_token');
}

// ----------------------------------------
// Request genérico
// ----------------------------------------
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    ...defaultHeaders,
    ...options.headers
  };
  
  // Agregar token si existe
  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const config = {
    ...options,
    headers,
    credentials: 'include' // Importante para CORS
  };
  
  debugLog('API', `${options.method || 'GET'} ${endpoint}`);
  
  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      debugLog('API', `Error ${response.status}:`, data.message || 'Error desconocido');
      throw new Error(data.message || `Error ${response.status}`);
    }
    
    return data;
  } catch (error) {
    debugLog('API', 'Request failed:', error.message);
    throw error;
  }
}

// ----------------------------------------
// Métodos HTTP
// ----------------------------------------
export function get(endpoint) {
  return request(endpoint, { method: 'GET' });
}

export function post(endpoint, body) {
  return request(endpoint, {
    method: 'POST',
    body: JSON.stringify(body)
  });
}

export function put(endpoint, body) {
  return request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(body)
  });
}

export function del(endpoint) {
  return request(endpoint, { method: 'DELETE' });
}
