// ========================================
// Auth Service - Autenticación con Laravel
// ========================================

import { post, setAuthToken, clearAuthToken, getAuthToken } from './api.js';
import { setSession, clearSession } from './session.js';
import { debugLog } from '../config.js';

// ----------------------------------------
// Login con email y password
// ----------------------------------------
export async function login(email, password) {
  try {
    debugLog('Auth', 'Iniciando login...');
    
    const response = await post('/guard-login', { email, password });
    
    // Extraer datos del response
    const token = response.data?.token;
    const user = response.data?.user;
    
    if (!token || !user) {
      throw new Error('Respuesta de login inválida');
    }
    
    debugLog('Auth', 'Login exitoso, guardia:', user.name);
    
    // Guardar token
    setAuthToken(token);
    
    // Extraer condominios/clientes donde trabaja
    const clients = user.clients || [];
    
    // Guardar sesión con datos del guardia
    setSession({
      authUid: user.id,
      person: {
        id: user.id,
        name: [user.name, user.last_name].filter(Boolean).join(' '),
        firstName: user.name,
        lastName: user.last_name,
        ci: user.ci,
        phone: user.phone,
        email: user.email,
        address: user.address,
        type: user.type,
        status: user.status
      },
      assignments: clients.map(client => ({
        id: client.pivot?.id,
        clientId: client.id,
        status: client.pivot?.status,
        condo: {
          id: client.id,
          name: client.name,
          type: client.type
        }
      })),
      condos: clients.map(client => ({
        id: client.id,
        name: client.name,
        type: client.type
      }))
    });
    
    return { 
      success: true, 
      user: user,
      person: user,
      assignments: clients
    };
  } catch (error) {
    debugLog('Auth', 'Error en login:', error.message);
    return { success: false, error: error.message };
  }
}

// ----------------------------------------
// Cerrar sesión
// ----------------------------------------
export async function logout() {
  try {
    debugLog('Auth', 'Cerrando sesión...');
    
    // Intentar notificar al servidor (opcional)
    try {
      await post('/guard-logout', {});
    } catch (e) {
      // Si falla el logout en servidor, no importa
    }
    
    clearAuthToken();
    clearSession();
    
    debugLog('Auth', 'Sesión cerrada');
    return { success: true };
  } catch (error) {
    // Limpiar de todos modos
    clearAuthToken();
    clearSession();
    return { success: true };
  }
}

// ----------------------------------------
// Verificar si está autenticado
// ----------------------------------------
export function isAuthenticated() {
  return getAuthToken() !== null;
}

// ----------------------------------------
// Verificar auth al iniciar (usando /guard-iam)
// ----------------------------------------
export async function checkAuth() {
  const token = getAuthToken();
  
  if (!token) {
    debugLog('Auth', 'No hay token guardado');
    return { authenticated: false, user: null };
  }
  
  try {
    debugLog('Auth', 'Verificando token con /guard-iam...');
    
    const response = await post('/guard-iam', {});
    const user = response.data?.user;
    
    if (!user) {
      throw new Error('No se recibieron datos del usuario');
    }
    
    debugLog('Auth', 'Token válido, guardia:', user.name);
    
    // Extraer condominios/clientes donde trabaja
    const clients = user.clients || [];
    
    // Guardar sesión con datos del guardia
    setSession({
      authUid: user.id,
      person: {
        id: user.id,
        name: [user.name, user.last_name].filter(Boolean).join(' '),
        firstName: user.name,
        lastName: user.last_name,
        ci: user.ci,
        phone: user.phone,
        email: user.email,
        address: user.address,
        type: user.type,
        status: user.status
      },
      assignments: clients.map(client => ({
        id: client.pivot?.id,
        clientId: client.id,
        status: client.pivot?.status,
        condo: {
          id: client.id,
          name: client.name,
          type: client.type
        }
      })),
      condos: clients.map(client => ({
        id: client.id,
        name: client.name,
        type: client.type
      }))
    });
    
    return { 
      authenticated: true, 
      user: user,
      person: user,
      assignments: clients
    };
  } catch (error) {
    debugLog('Auth', 'Token inválido:', error.message);
    clearAuthToken();
    clearSession();
    return { authenticated: false, user: null };
  }
}

// ----------------------------------------
// Recuperar contraseña
// ----------------------------------------
export async function resetPassword(email) {
  try {
    await post('/guard-forgot-password', { email });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

