// ========================================
// Firestore Service - Acceso a colecciones
// ========================================

import { db } from '../firebase.js';
import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc,
  deleteDoc,
  query, 
  where,
  orderBy,
  serverTimestamp
} from 'firebase/firestore';

// ----------------------------------------
// PEOPLE - Obtener persona por authUid
// ----------------------------------------
export async function getPersonByAuthUid(authUid) {
  try {
    const q = query(
      collection(db, 'people'),
      where('authUid', '==', authUid)
    );
    
    const snapshot = await getDocs(q);
    
    if (snapshot.empty) {
      return null;
    }
    
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() };
  } catch (error) {
    console.error('Error getting person:', error);
    return null;
  }
}

// ----------------------------------------
// PEOPLE - Obtener persona por ID
// ----------------------------------------
export async function getPersonById(personId) {
  try {
    const docRef = doc(db, 'people', personId);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      return null;
    }
    
    return { id: docSnap.id, ...docSnap.data() };
  } catch (error) {
    console.error('Error getting person:', error);
    return null;
  }
}

// ----------------------------------------
// ASSIGNMENTS - Obtener asignaciones activas de una persona
// ----------------------------------------
export async function getActiveAssignments(personId) {
  try {
    const q = query(
      collection(db, 'assignments'),
      where('personId', '==', personId),
      where('active', '==', true)
    );
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting assignments:', error);
    return [];
  }
}

// ----------------------------------------
// CONDOS - Obtener condominio por ID
// ----------------------------------------
export async function getCondoById(condoId) {
  try {
    const docRef = doc(db, 'condos', condoId);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      return null;
    }
    
    return { id: docSnap.id, ...docSnap.data() };
  } catch (error) {
    console.error('Error getting condo:', error);
    return null;
  }
}

// ----------------------------------------
// CONDOS - Obtener múltiples condominios por IDs
// ----------------------------------------
export async function getCondosByIds(condoIds) {
  try {
    if (!condoIds || condoIds.length === 0) {
      return [];
    }
    
    const condos = await Promise.all(
      condoIds.map(id => getCondoById(id))
    );
    
    return condos.filter(condo => condo !== null);
  } catch (error) {
    console.error('Error getting condos:', error);
    return [];
  }
}

// ----------------------------------------
// Cargar datos completos del guardia
// (persona + asignaciones + condominios)
// ----------------------------------------
export async function loadGuardData(authUid) {
  try {
    // 1. Obtener persona por authUid
    const person = await getPersonByAuthUid(authUid);
    
    if (!person) {
      return { 
        success: false, 
        error: 'No se encontró el perfil de usuario' 
      };
    }
    
    // 2. Obtener asignaciones activas
    const assignments = await getActiveAssignments(person.id);
    
    // 3. Obtener condominios de las asignaciones
    const condoIds = [...new Set(assignments.map(a => a.condoId))];
    const condos = await getCondosByIds(condoIds);
    
    // 4. Combinar asignaciones con datos del condominio
    const assignmentsWithCondos = assignments.map(assignment => {
      const condo = condos.find(c => c.id === assignment.condoId);
      return {
        ...assignment,
        condo: condo || null
      };
    });
    
    return {
      success: true,
      person,
      assignments: assignmentsWithCondos,
      condos
    };
  } catch (error) {
    console.error('Error loading guard data:', error);
    return { 
      success: false, 
      error: 'Error al cargar datos del usuario' 
    };
  }
}

// ========================================
// SEEDER - Funciones para datos de prueba
// ========================================

// IDs fijos para datos de prueba (facilita borrar)
const SEED_IDS = {
  person: 'seed_person_001',
  condo1: 'seed_condo_001',
  condo2: 'seed_condo_002',
  assignment1: 'seed_assignment_001',
  assignment2: 'seed_assignment_002'
};

/**
 * Crear datos de prueba para el usuario actual
 * @param {string} authUid - UID de Firebase Auth
 * @param {string} email - Email del usuario
 */
export async function seedTestData(authUid, email) {
  try {
    // 1. Crear persona
    await setDoc(doc(db, 'people', SEED_IDS.person), {
      name: 'Juan Pérez García',
      phone: '+52 55 1234 5678',
      email: email,
      authUid: authUid,
      createdAt: serverTimestamp()
    });

    // 2. Crear condominios
    await setDoc(doc(db, 'condos', SEED_IDS.condo1), {
      name: 'Bosques de la Colina',
      type: 'horizontal',
      address: 'Av. Principal #123, Col. Centro',
      createdAt: serverTimestamp()
    });

    await setDoc(doc(db, 'condos', SEED_IDS.condo2), {
      name: 'Torres del Valle',
      type: 'edificio',
      address: 'Blvd. Valle Real #456, Piso 12',
      createdAt: serverTimestamp()
    });

    // 3. Crear asignaciones
    await setDoc(doc(db, 'assignments', SEED_IDS.assignment1), {
      personId: SEED_IDS.person,
      condoId: SEED_IDS.condo1,
      role: 'guardia',
      shift: 'diurno',
      company: null,
      active: true,
      startDate: serverTimestamp(),
      endDate: null
    });

    await setDoc(doc(db, 'assignments', SEED_IDS.assignment2), {
      personId: SEED_IDS.person,
      condoId: SEED_IDS.condo2,
      role: 'portero',
      shift: 'nocturno',
      company: 'Grupo Sekur',
      active: true,
      startDate: serverTimestamp(),
      endDate: null
    });

    return { success: true, message: 'Datos de prueba creados correctamente' };
  } catch (error) {
    console.error('Error seeding data:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Borrar datos de prueba
 */
export async function clearTestData() {
  try {
    // Borrar en orden inverso (primero asignaciones, luego condos, luego persona)
    await deleteDoc(doc(db, 'assignments', SEED_IDS.assignment1));
    await deleteDoc(doc(db, 'assignments', SEED_IDS.assignment2));
    await deleteDoc(doc(db, 'condos', SEED_IDS.condo1));
    await deleteDoc(doc(db, 'condos', SEED_IDS.condo2));
    await deleteDoc(doc(db, 'people', SEED_IDS.person));

    return { success: true, message: 'Datos de prueba eliminados' };
  } catch (error) {
    console.error('Error clearing data:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Verificar si existen datos de prueba
 */
export async function checkTestData() {
  try {
    const personDoc = await getDoc(doc(db, 'people', SEED_IDS.person));
    const condo1Doc = await getDoc(doc(db, 'condos', SEED_IDS.condo1));
    const condo2Doc = await getDoc(doc(db, 'condos', SEED_IDS.condo2));
    const assign1Doc = await getDoc(doc(db, 'assignments', SEED_IDS.assignment1));
    const assign2Doc = await getDoc(doc(db, 'assignments', SEED_IDS.assignment2));

    return {
      person: personDoc.exists() ? { id: personDoc.id, ...personDoc.data() } : null,
      condos: [
        condo1Doc.exists() ? { id: condo1Doc.id, ...condo1Doc.data() } : null,
        condo2Doc.exists() ? { id: condo2Doc.id, ...condo2Doc.data() } : null
      ].filter(Boolean),
      assignments: [
        assign1Doc.exists() ? { id: assign1Doc.id, ...assign1Doc.data() } : null,
        assign2Doc.exists() ? { id: assign2Doc.id, ...assign2Doc.data() } : null
      ].filter(Boolean),
      hasData: personDoc.exists()
    };
  } catch (error) {
    console.error('Error checking data:', error);
    return { hasData: false, error: error.message };
  }
}

/**
 * Obtener los IDs de seed (para referencia)
 */
export function getSeedIds() {
  return SEED_IDS;
}
