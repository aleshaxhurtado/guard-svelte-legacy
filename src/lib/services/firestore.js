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
  assignment2: 'seed_assignment_002',
  // Residentes de prueba
  resident1: 'seed_resident_001',
  resident2: 'seed_resident_002',
  resident3: 'seed_resident_003',
  // Visitantes frecuentes
  visitor1: 'seed_visitor_001',
  visitor2: 'seed_visitor_002',
  // Accesos de prueba
  access1: 'seed_access_001',
  access2: 'seed_access_002',
  access3: 'seed_access_003',
  access4: 'seed_access_004',
  access5: 'seed_access_005',
  access6: 'seed_access_006',
  access7: 'seed_access_007',
  access8: 'seed_access_008',
  access9: 'seed_access_009'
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

    // 4. Crear residentes de prueba
    await setDoc(doc(db, 'people', SEED_IDS.resident1), {
      name: 'Daniel Valencia Benavides',
      phone: '+52 55 9876 5432',
      email: 'daniel.valencia@email.com',
      authUid: null,
      createdAt: serverTimestamp()
    });

    await setDoc(doc(db, 'people', SEED_IDS.resident2), {
      name: 'Antonella Dávalos Puente',
      phone: '+52 55 8765 4321',
      email: 'antonella.davalos@email.com',
      authUid: null,
      createdAt: serverTimestamp()
    });

    await setDoc(doc(db, 'people', SEED_IDS.resident3), {
      name: 'Ricardo Barrientos Tapia',
      phone: '+52 55 7654 3210',
      email: 'ricardo.barrientos@email.com',
      authUid: null,
      createdAt: serverTimestamp()
    });

    // 5. Crear visitantes frecuentes
    await setDoc(doc(db, 'visitors', SEED_IDS.visitor1), {
      name: 'Sofia Alcazar de la Torre',
      phone: '+52 55 1111 2222',
      plate: 'ABC-123',
      photo: null,
      condoId: SEED_IDS.condo1,
      createdAt: serverTimestamp()
    });

    await setDoc(doc(db, 'visitors', SEED_IDS.visitor2), {
      name: 'Marco Vidal Ponce',
      phone: '+52 55 3333 4444',
      plate: 'XYZ-789',
      photo: null,
      condoId: SEED_IDS.condo1,
      createdAt: serverTimestamp()
    });

    // 6. Crear accesos de prueba (vehicleType: car, motorcycle, bicycle, walk)
    const accessesData = [
      { id: SEED_IDS.access1, visitor: { id: SEED_IDS.visitor1, name: 'Sofia Alcazar de la Torre', phone: '+52 55 1111 2222', plate: 'ABC-123', vehicleType: 'car' }, destination: { unit: 'CASA M3-01', residentId: SEED_IDS.resident1, residentName: 'Daniel Valencia Benavides' }, status: 'approved', type: 'visit' },
      { id: SEED_IDS.access2, visitor: { id: null, name: 'Ernesto Perez Zambrano', phone: null, plate: null, vehicleType: 'walk' }, destination: { unit: 'CASA M15-02', residentId: SEED_IDS.resident2, residentName: 'Antonella Dávalos Puente' }, status: 'approved', type: 'visit' },
      { id: SEED_IDS.access3, visitor: { id: null, name: 'Valeria Montesinos Ugarte', phone: '+52 55 5555 6666', plate: null, vehicleType: 'walk' }, destination: { unit: 'CASA M7-13', residentId: SEED_IDS.resident3, residentName: 'Ricardo Barrientos Tapia' }, status: 'approved', type: 'visit' },
      { id: SEED_IDS.access4, visitor: { id: null, name: 'Gonzalo Iturralde Landa', phone: null, plate: 'DEF-456', vehicleType: 'car' }, destination: { unit: 'CASA M8-11', residentId: SEED_IDS.resident1, residentName: 'Daniel Valencia Benavides' }, status: 'waiting', type: 'visit' },
      { id: SEED_IDS.access5, visitor: { id: null, name: 'Ximena Bustamante Otero', phone: null, plate: null, vehicleType: 'bicycle' }, destination: { unit: 'CASA M12-05', residentId: SEED_IDS.resident2, residentName: 'Antonella Dávalos Puente' }, status: 'rejected', type: 'visit' },
      { id: SEED_IDS.access6, visitor: { id: null, name: 'Delivery Pedidos Ya', phone: null, plate: 'MOTO-01', vehicleType: 'motorcycle' }, destination: { unit: 'CASA M2-08', residentId: SEED_IDS.resident3, residentName: 'Ricardo Barrientos Tapia' }, status: 'waiting', type: 'delivery' },
      { id: SEED_IDS.access7, visitor: { id: null, name: 'Delivery Rappi', phone: null, plate: 'MOTO-02', vehicleType: 'motorcycle' }, destination: { unit: 'CASA M5-03', residentId: SEED_IDS.resident1, residentName: 'Daniel Valencia Benavides' }, status: 'approved', type: 'delivery' },
      { id: SEED_IDS.access8, visitor: { id: SEED_IDS.visitor2, name: 'Marco Vidal Ponce', phone: '+52 55 3333 4444', plate: 'XYZ-789', vehicleType: 'car' }, destination: { unit: 'CASA M1-01', residentId: SEED_IDS.resident2, residentName: 'Antonella Dávalos Puente' }, status: 'inside', type: 'visit' },
      { id: SEED_IDS.access9, visitor: { id: null, name: 'Patricia Rojas Luna', phone: '+52 55 7777 8888', plate: null, vehicleType: 'walk' }, destination: { unit: 'CASA M9-04', residentId: SEED_IDS.resident3, residentName: 'Ricardo Barrientos Tapia' }, status: 'inside', type: 'visit' }
    ];

    for (const access of accessesData) {
      await setDoc(doc(db, 'accesses', access.id), {
        condoId: SEED_IDS.condo1,
        visitor: access.visitor,
        destination: access.destination,
        status: access.status,
        type: access.type,
        registeredBy: SEED_IDS.person,
        createdAt: serverTimestamp(),
        approvedAt: access.status === 'approved' || access.status === 'inside' ? serverTimestamp() : null,
        approvedBy: access.status === 'approved' || access.status === 'inside' ? access.destination.residentId : null,
        enteredAt: access.status === 'inside' ? serverTimestamp() : null,
        exitedAt: null,
        isActive: access.status !== 'completed' && access.status !== 'rejected'
      });
    }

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
    // Borrar accesos
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access1));
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access2));
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access3));
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access4));
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access5));
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access6));
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access7));
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access8));
    await deleteDoc(doc(db, 'accesses', SEED_IDS.access9));

    // Borrar visitantes
    await deleteDoc(doc(db, 'visitors', SEED_IDS.visitor1));
    await deleteDoc(doc(db, 'visitors', SEED_IDS.visitor2));

    // Borrar asignaciones
    await deleteDoc(doc(db, 'assignments', SEED_IDS.assignment1));
    await deleteDoc(doc(db, 'assignments', SEED_IDS.assignment2));

    // Borrar condominios
    await deleteDoc(doc(db, 'condos', SEED_IDS.condo1));
    await deleteDoc(doc(db, 'condos', SEED_IDS.condo2));

    // Borrar residentes
    await deleteDoc(doc(db, 'people', SEED_IDS.resident1));
    await deleteDoc(doc(db, 'people', SEED_IDS.resident2));
    await deleteDoc(doc(db, 'people', SEED_IDS.resident3));

    // Borrar guardia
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
    console.log('checkTestData: Iniciando verificación...');
    
    console.log('checkTestData: Obteniendo persona...');
    const personDoc = await getDoc(doc(db, 'people', SEED_IDS.person));
    console.log('checkTestData: Persona obtenida:', personDoc.exists());
    
    console.log('checkTestData: Obteniendo condos...');
    const condo1Doc = await getDoc(doc(db, 'condos', SEED_IDS.condo1));
    const condo2Doc = await getDoc(doc(db, 'condos', SEED_IDS.condo2));
    console.log('checkTestData: Condos obtenidos');
    
    console.log('checkTestData: Obteniendo asignaciones...');
    const assign1Doc = await getDoc(doc(db, 'assignments', SEED_IDS.assignment1));
    const assign2Doc = await getDoc(doc(db, 'assignments', SEED_IDS.assignment2));
    console.log('checkTestData: Asignaciones obtenidas');
    
    // Verificar accesos (solo revisar algunos)
    console.log('checkTestData: Obteniendo accesos...');
    const access1Doc = await getDoc(doc(db, 'accesses', SEED_IDS.access1));
    const access4Doc = await getDoc(doc(db, 'accesses', SEED_IDS.access4));
    const access8Doc = await getDoc(doc(db, 'accesses', SEED_IDS.access8));
    console.log('checkTestData: Accesos obtenidos');

    // Contar accesos existentes
    const accessCount = [access1Doc.exists(), access4Doc.exists(), access8Doc.exists()].filter(Boolean).length;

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
      accesses: accessCount > 0 ? { count: 9, sample: accessCount } : null,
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
