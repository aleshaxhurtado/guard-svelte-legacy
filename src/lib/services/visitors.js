// ========================================
// Visitors Service - Gestión de visitantes (Laravel)
// ========================================

import { get, post, put, del } from './api.js';
import { debugLog } from '../config.js';

// ----------------------------------------
// Buscar visitante por CI
// ----------------------------------------

/**
 * Buscar si un visitante existe por su CI
 * @param {string} ci - Carnet de identidad del visitante
 * @returns {object} Datos del visitante o null
 */
export async function searchVisitorByCI(ci) {
  try {
    debugLog('Visitors', 'Buscando visitante por CI:', ci);
    
    const response = await get(`/visit-exist?perPage=-1&page=1&fullType=L&searchBy=${ci}`);
    
    if (!response.success || !response.data) {
      return null;
    }
    
    const visitor = response.data;
    
    debugLog('Visitors', 'Visitante encontrado:', visitor.name);
    
    // Transformar a formato UI
    return {
      id: visitor.id,
      ci: visitor.ci,
      name: [visitor.name, visitor.last_name].filter(Boolean).join(' '),
      firstName: visitor.name,
      middleName: visitor.middle_name,
      lastName: visitor.last_name,
      motherLastName: visitor.mother_last_name,
      hasImage: visitor.has_image,
      photo: visitor.url_image_a,
      plate: visitor.plate,
      // Estado actual
      isInside: visitor.isInside,
      accessId: visitor.access_id,
      ownerExist: visitor.owner_exist,
      // Residentes asociados
      visitsOwners: visitor.visits_owners || [],
      // Raw data
      _raw: visitor
    };
  } catch (error) {
    debugLog('Visitors', 'Error buscando visitante:', error.message);
    return null;
  }
}

// ----------------------------------------
// CRUD - Crear visitante
// ----------------------------------------

/**
 * Crear un nuevo visitante frecuente
 * @param {object} visitorData - Datos del visitante
 * @returns {object} Resultado con id del visitante creado
 */
export async function createVisitor(visitorData) {
  try {
    debugLog('Visitors', 'Creando visitante:', visitorData);
    
    const response = await post('/visitors', visitorData);
    
    debugLog('Visitors', 'Respuesta de creación:', response);
    
    // Verificar si hubo error
    if (!response.success) {
      const errorMsg = response.message || 'Error al crear el visitante';
      debugLog('Visitors', '❌ Error en respuesta:', errorMsg);
      return { success: false, error: errorMsg };
    }
    
    // Extraer ID del visitante creado
    let visitorId = null;
    if (response.data?.id) {
      visitorId = response.data.id;
    } else if (response.data?.visitor?.id) {
      visitorId = response.data.visitor.id;
    } else if (response.id) {
      visitorId = response.id;
    }
    
    debugLog('Visitors', '✅ Visitante creado exitosamente, ID:', visitorId);
    
    return { 
      success: true, 
      id: visitorId,
      data: response.data
    };
  } catch (error) {
    debugLog('Visitors', '❌ Error al crear visitante:', error.message);
    return { success: false, error: error.message };
  }
}

// ----------------------------------------
// CRUD - Obtener visitante
// ----------------------------------------

/**
 * Obtener un visitante por ID
 */
export async function getVisitorById(visitorId) {
  try {
    return await get(`/visitors/${visitorId}`);
  } catch (error) {
    debugLog('Visitors', 'Error al obtener visitante:', error.message);
    return null;
  }
}

// ----------------------------------------
// CRUD - Actualizar visitante
// ----------------------------------------

/**
 * Actualizar datos de un visitante
 * @param {string} visitorId - ID del visitante
 * @param {object} updates - Campos a actualizar
 */
export async function updateVisitor(visitorId, updates) {
  try {
    await put(`/visitors/${visitorId}`, updates);
    return { success: true };
  } catch (error) {
    debugLog('Visitors', 'Error al actualizar visitante:', error.message);
    return { success: false, error: error.message };
  }
}

// ----------------------------------------
// CRUD - Eliminar visitante
// ----------------------------------------

/**
 * Eliminar un visitante
 * @param {string} visitorId - ID del visitante
 */
export async function deleteVisitor(visitorId) {
  try {
    await del(`/visitors/${visitorId}`);
    return { success: true };
  } catch (error) {
    debugLog('Visitors', 'Error al eliminar visitante:', error.message);
    return { success: false, error: error.message };
  }
}

// ----------------------------------------
// QUERIES - Consultas
// ----------------------------------------

/**
 * Obtener todos los visitantes de un condominio
 * @param {string} condoId - ID del condominio
 */
export async function getVisitorsByCondoId(condoId) {
  try {
    return await get(`/condos/${condoId}/visitors`);
  } catch (error) {
    debugLog('Visitors', 'Error al obtener visitantes:', error.message);
    return [];
  }
}

/**
 * Buscar visitantes por nombre (para autocompletado)
 * @param {string} condoId - ID del condominio
 * @param {string} searchTerm - Término de búsqueda
 */
export async function searchVisitors(condoId, searchTerm) {
  try {
    return await get(`/condos/${condoId}/visitors/search?q=${encodeURIComponent(searchTerm)}`);
  } catch (error) {
    debugLog('Visitors', 'Error al buscar visitantes:', error.message);
    return [];
  }
}

/**
 * Buscar visitante por placa
 * @param {string} condoId - ID del condominio
 * @param {string} plate - Placa del vehículo
 */
export async function getVisitorByPlate(condoId, plate) {
  try {
    const visitors = await get(`/condos/${condoId}/visitors/by-plate?plate=${encodeURIComponent(plate)}`);
    return visitors.length > 0 ? visitors[0] : null;
  } catch (error) {
    debugLog('Visitors', 'Error al buscar por placa:', error.message);
    return null;
  }
}
