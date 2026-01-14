// ========================================
// SESSION — Singleton de estado global
// ========================================
// NO usar stores de Svelte
// NO usar variables en window
// NO usar reactividad
// 👉 Módulo JS singleton (ES module)
// ========================================

const session = {
  // Estado de autenticación
  isAuthenticated: false,
  
  // Datos del usuario de Firebase Auth
  userId: null,
  email: null,
  displayName: null,
  photoURL: null,
  emailVerified: false,
  
  // Datos adicionales del usuario (Firestore)
  user: null,
  
  // Rol del usuario
  role: null,
  
  // Timestamp de inicio de sesión
  loginAt: null
};

/**
 * Establece los datos de sesión
 * @param {Object} data - Datos de sesión
 */
export function setSession(data) {
  session.isAuthenticated = true;
  session.userId = data.userId || null;
  session.email = data.email || null;
  session.displayName = data.displayName || null;
  session.photoURL = data.photoURL || null;
  session.emailVerified = data.emailVerified || false;
  session.user = data.user || null;
  session.role = data.role || null;
  session.loginAt = Date.now();
}

/**
 * Obtiene los datos de sesión actuales
 * @returns {Object} Datos de sesión
 */
export function getSession() {
  return session;
}

/**
 * Verifica si hay una sesión activa
 * @returns {boolean}
 */
export function isLoggedIn() {
  return session.isAuthenticated;
}

/**
 * Obtiene el ID del usuario actual
 * @returns {string|null}
 */
export function getUserId() {
  return session.userId;
}

/**
 * Obtiene el rol del usuario actual
 * @returns {string|null}
 */
export function getRole() {
  return session.role;
}

/**
 * Limpia la sesión (logout)
 */
export function clearSession() {
  session.isAuthenticated = false;
  session.userId = null;
  session.email = null;
  session.displayName = null;
  session.photoURL = null;
  session.emailVerified = false;
  session.user = null;
  session.role = null;
  session.loginAt = null;
}
