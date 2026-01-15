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
  
  // Auth UID de Firebase
  authUid: null,
  
  // Datos de la persona (Firestore: people/)
  person: null,
  
  // Asignaciones activas (Firestore: assignments/)
  assignments: [],
  
  // Condominios donde trabaja (Firestore: condos/)
  condos: [],
  
  // Asignación actual seleccionada (si trabaja en varios)
  currentAssignment: null,
  
  // Timestamp de inicio de sesión
  loginAt: null
};

/**
 * Establece los datos de sesión después del login
 * @param {Object} data - Datos de sesión
 */
export function setSession(data) {
  session.isAuthenticated = true;
  session.authUid = data.authUid || null;
  session.person = data.person || null;
  session.assignments = data.assignments || [];
  session.condos = data.condos || [];
  session.currentAssignment = data.assignments?.[0] || null;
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
 * Obtiene la persona actual
 * @returns {Object|null}
 */
export function getPerson() {
  return session.person;
}

/**
 * Obtiene el ID de la persona actual
 * @returns {string|null}
 */
export function getPersonId() {
  return session.person?.id || null;
}

/**
 * Obtiene las asignaciones activas
 * @returns {Array}
 */
export function getAssignments() {
  return session.assignments;
}

/**
 * Obtiene la asignación actual seleccionada
 * @returns {Object|null}
 */
export function getCurrentAssignment() {
  return session.currentAssignment;
}

/**
 * Cambia la asignación actual (si trabaja en varios condominios)
 * @param {string} assignmentId
 */
export function setCurrentAssignment(assignmentId) {
  const assignment = session.assignments.find(a => a.id === assignmentId);
  if (assignment) {
    session.currentAssignment = assignment;
  }
}

/**
 * Obtiene el rol actual del guardia
 * @returns {string|null}
 */
export function getCurrentRole() {
  return session.currentAssignment?.role || null;
}

/**
 * Obtiene el condominio actual
 * @returns {Object|null}
 */
export function getCurrentCondo() {
  return session.currentAssignment?.condo || null;
}

/**
 * Limpia la sesión (logout)
 */
export function clearSession() {
  session.isAuthenticated = false;
  session.authUid = null;
  session.person = null;
  session.assignments = [];
  session.condos = [];
  session.currentAssignment = null;
  session.loginAt = null;
}
