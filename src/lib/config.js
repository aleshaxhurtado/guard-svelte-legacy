// ========================================
// CONFIG — Configuración global de la app
// ========================================

// ----------------------------------------
// Debug Mode
// Cambiar a false en producción
// ----------------------------------------
export const DEBUG_MODE = true;

// ----------------------------------------
// API Configuration
// ----------------------------------------
export const API_BASE_URL = 'https://phplaravel-1383823-5943224.cloudwaysapps.com/api';

// ----------------------------------------
// Debug Logger
// Uso: debugLog('mensaje', data);
// ----------------------------------------
export function debugLog(context, ...args) {
  if (DEBUG_MODE) {
    console.log(`[${context}]`, ...args);
  }
}
