// ========================================
// Auth Service - Lógica de autenticación
// ========================================

import { auth } from '../firebase.js';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { setSession, clearSession } from './session.js';

// ----------------------------------------
// Login con email y password
// ----------------------------------------
export async function login(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Guardar sesión
    setSession({
      userId: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified
    });
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: getErrorMessage(error.code) };
  }
}

// ----------------------------------------
// Registro con email y password
// ----------------------------------------
export async function register(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Guardar sesión
    setSession({
      userId: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified
    });
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: getErrorMessage(error.code) };
  }
}

// ----------------------------------------
// Cerrar sesión
// ----------------------------------------
export async function logout() {
  try {
    await signOut(auth);
    clearSession();
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

// ----------------------------------------
// Recuperar contraseña
// ----------------------------------------
export async function resetPassword(email) {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (error) {
    return { success: false, error: getErrorMessage(error.code) };
  }
}

// ----------------------------------------
// Login con Google
// ----------------------------------------
export async function loginWithGoogle() {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    
    // Guardar sesión
    setSession({
      userId: user.uid,
      email: user.email,
      displayName: user.displayName,
      photoURL: user.photoURL,
      emailVerified: user.emailVerified
    });
    
    return { success: true, user };
  } catch (error) {
    return { success: false, error: getErrorMessage(error.code) };
  }
}

// ----------------------------------------
// Obtener usuario actual
// ----------------------------------------
export function getCurrentUser() {
  return auth.currentUser;
}

// ----------------------------------------
// Escuchar cambios de autenticación
// ----------------------------------------
export function onAuthChange(callback) {
  return onAuthStateChanged(auth, callback);
}

// ----------------------------------------
// Verificar si está autenticado
// ----------------------------------------
export function isAuthenticated() {
  return auth.currentUser !== null;
}

// ----------------------------------------
// Mensajes de error en español
// ----------------------------------------
function getErrorMessage(code) {
  const errors = {
    'auth/user-not-found': 'Usuario no encontrado',
    'auth/wrong-password': 'Contraseña incorrecta',
    'auth/email-already-in-use': 'El email ya está en uso',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
    'auth/invalid-email': 'Email inválido',
    'auth/too-many-requests': 'Demasiados intentos. Intenta más tarde',
    'auth/network-request-failed': 'Error de conexión',
    'auth/popup-closed-by-user': 'Inicio de sesión cancelado',
    'auth/invalid-credential': 'Credenciales inválidas',
  };
  
  return errors[code] || 'Error de autenticación';
}
