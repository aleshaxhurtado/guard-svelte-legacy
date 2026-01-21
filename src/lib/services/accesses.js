// ========================================
// Accesses Service - Gestión de accesos (Laravel)
// ========================================

import { get, post, put } from './api.js';
import { debugLog, DEBUG_MODE } from '../config.js';

// Set para evitar logs duplicados de estructuras
let seenStructures = new Set();

// ----------------------------------------
// Mapeo de estados de Laravel a UI
// ----------------------------------------
// El estado real se determina por:
// - status: 'W' (waiting), 'A' (approved), 'R' (rejected), 'I' (inside), 'O' (out)
// - confirm: 'Y' (confirmado), 'N' (no confirmado)
// - confirm_at: fecha de confirmación (null si no está confirmado)
// - in_at: fecha de entrada (null si no ha entrado)
//
// Un acceso con status='A' pero confirm='N' y confirm_at=null es "waiting"
// Un acceso con status='A' y confirm='Y' y confirm_at!=null es "approved"
const STATUS_MAP = {
  'W': 'waiting',    // Waiting - Esperando aprobación
  'A': 'approved',   // Approved - Aprobado (pero se valida con confirm)
  'R': 'rejected',   // Rejected - Rechazado
  'I': 'inside',     // Inside - Adentro (pendiente de salir)
  'O': 'completed'   // Out - Completado (ya salió)
};

const TYPE_MAP = {
  'C': 'visit',      // Común/Casual
  'I': 'invitation', // Invitación
  'D': 'delivery',   // Delivery/Pedido
  'P': 'provider'    // Proveedor
};

// Valores del campo taxi
// 'Y' = Yes (es taxi/conductor)
// 'N' = No (no es taxi)
// 'C' = Companion (acompañante, vinculado via access_id)

// ----------------------------------------
// Transformar acceso de Laravel a formato UI
// ----------------------------------------
function transformAccess(access) {
  const visit = access.visit || {};
  const owner = access.owner || {};
  const dpto = owner.dpto?.[0] || {};
  
  // Obtener tipo de unidad desde múltiples ubicaciones posibles
  // El tipo puede venir en diferentes lugares según la respuesta de la API
  let unitType = '';
  
  // Intentar obtener desde diferentes ubicaciones
  if (dpto.type?.name) {
    unitType = dpto.type.name;
  } else if (dpto.type_name) {
    unitType = dpto.type_name;
  } else if (owner.type_name) {
    unitType = owner.type_name;
  } else if (access._raw?.owner?.dpto?.[0]?.type?.name) {
    unitType = access._raw.owner.dpto[0].type.name;
  } else if (access._raw?.owner?.type_name) {
    unitType = access._raw.owner.type_name;
  } else if (dpto.type_id) {
    // Si solo tenemos el type_id, podríamos mapearlo, pero mejor buscar en raw
    // Por ahora dejamos vacío y se mostrará solo el número
  }
  
  // Debug: mostrar estructura si no encontramos el tipo (solo una vez por estructura única)
  if (!unitType && DEBUG_MODE) {
    const structureKey = `${owner.id}-${dpto.id || 'no-dpto'}`;
    if (!seenStructures) seenStructures = new Set();
    if (!seenStructures.has(structureKey)) {
      seenStructures.add(structureKey);
      debugLog('Accesses', '⚠️ Tipo de unidad no encontrado. Estructura:', {
        ownerId: owner.id,
        dptoId: dpto.id,
        dptoKeys: Object.keys(dpto),
        ownerKeys: Object.keys(owner),
        hasDpto: !!owner.dpto,
        dptoLength: owner.dpto?.length,
        dptoType: dpto.type,
        dptoTypeName: dpto.type_name
      });
    }
  }
  
  // Determinar tipo basado en campo taxi y type
  let accessType = TYPE_MAP[access.type] || 'visit';
  if (access.taxi === 'Y') {
    accessType = 'taxi';
  }
  
  // Determinar estado real considerando confirm y confirm_at
  let realStatus = STATUS_MAP[access.status] || access.status;
  
  // Si status es 'A' pero no está confirmado, es "waiting"
  if (access.status === 'A' && (access.confirm === 'N' || !access.confirm_at)) {
    realStatus = 'waiting';
  }
  // Si status es 'A' y está confirmado pero no ha entrado, es "approved"
  else if (access.status === 'A' && access.confirm === 'Y' && access.confirm_at && !access.in_at) {
    realStatus = 'approved';
  }
  // Si status es 'A' y ha entrado (in_at != null), es "inside"
  else if (access.status === 'A' && access.in_at) {
    realStatus = 'inside';
  }
  
  return {
    id: access.id,
    status: realStatus,
    type: accessType,
    
    // Es acompañante (vinculado a otro acceso)
    isCompanion: access.taxi === 'C',
    parentAccessId: access.access_id || null,
    
    // Visitante
    visitor: {
      id: visit.id,
      name: [visit.name, visit.last_name].filter(Boolean).join(' '),
      ci: visit.ci,
      phone: visit.phone,
      photo: visit.url_image_a
    },
    
    // Destino
    destination: {
      unit: dpto.nro || '',
      unitType: unitType,
      residentId: owner.id,
      residentName: [owner.name, owner.last_name].filter(Boolean).join(' '),
      phone: owner.phone
    },
    
    // Vehículo
    plate: access.plate,
    
    // Timestamps
    createdAt: access.created_at || access.begin_at,
    approvedAt: access.confirm_at,
    enteredAt: access.in_at,
    exitedAt: access.out_at,
    updatedAt: access.updated_at,
    
    // Observaciones
    obsConfirm: access.obs_confirm,
    
    // Guardia que registró
    registeredBy: access.guardia ? 
      [access.guardia.name, access.guardia.last_name].filter(Boolean).join(' ') : null,
    
    // Raw data por si se necesita
    _raw: access
  };
}

// ----------------------------------------
// TIEMPO REAL - Polling de accesos activos
// (Laravel no tiene WebSockets por defecto,
// usamos polling o implementar con Laravel Echo)
// ----------------------------------------

let pollingInterval = null;

/**
 * Obtener accesos desde la API
 * @param {object} options - Opciones de filtrado
 * @param {number} options.perPage - Items por página (-1 para todos)
 * @param {number} options.page - Página actual
 * @param {string} options.fullType - Tipo de consulta:
 *   - 'P' = Pendientes de salida (personas adentro)
 *   - 'DET' = Detalle de acceso específico (usar searchBy con ID)
 *   - TODO: Agregar tipos para cola de espera y deliveries
 * @param {string} options.searchBy - Término de búsqueda o ID del acceso
 * @returns {Promise<Array>} Lista de accesos
 */
export async function getAccesses(options = {}) {
  const params = new URLSearchParams();
  params.append('perPage', options.perPage ?? -1);
  params.append('page', options.page ?? 1);
  if (options.fullType) params.append('fullType', options.fullType);
  if (options.searchBy) params.append('searchBy', options.searchBy);
  
  const response = await get(`/accesses?${params.toString()}`);
  
  // La API devuelve { success, data: { accesses: [...] } } para listados
  // o { success, data: { access: {...} } } para detalle
  const data = response.data || response;
  
  // Listado: data.accesses es array
  if (data.accesses && Array.isArray(data.accesses)) {
    // Si hay residents en el response, crear un mapa para buscar tipos
    const residentsMap = {};
    if (data.residents && Array.isArray(data.residents)) {
      data.residents.forEach(resident => {
        if (resident.id && resident.type_name) {
          residentsMap[resident.id] = resident.type_name;
        }
      });
    }
    
    debugLog('Accesses', 'Residents map creado:', Object.keys(residentsMap).length, 'residents');
    
    // Transformar accesos y agregar tipo desde residents si está disponible
    return data.accesses.map(access => {
      const transformed = transformAccess(access);
      
      // Si no encontramos el tipo, intentar desde residents map
      if (!transformed.destination.unitType && residentsMap[access.owner_id]) {
        transformed.destination.unitType = residentsMap[access.owner_id];
        debugLog('Accesses', '✅ Tipo obtenido desde residents map:', transformed.destination.unitType);
      }
      
      // Si aún no tenemos tipo, intentar desde el dpto directamente
      if (!transformed.destination.unitType && access.owner?.dpto?.[0]) {
        const dpto = access.owner.dpto[0];
        // Intentar desde diferentes ubicaciones en dpto
        if (dpto.type?.name) {
          transformed.destination.unitType = dpto.type.name;
        } else if (dpto.type_name) {
          transformed.destination.unitType = dpto.type_name;
        } else if (dpto.type_id) {
          // Si solo tenemos type_id, podríamos mapearlo, pero por ahora dejamos vacío
          debugLog('Accesses', 'Solo tenemos type_id:', dpto.type_id);
        }
      }
      
      return transformed;
    });
  }
  
  // Detalle: data.access es objeto
  if (data.access) {
    return transformAccess(data.access);
  }
  
  // Si es array directo
  if (Array.isArray(data)) {
    return data.map(transformAccess);
  }
  
  return data;
}

/**
 * Suscribirse a accesos activos
 * Usa polling cada 10 segundos (ajustar según necesidad)
 * @param {string} condoId - ID del condominio (puede no usarse si la API filtra por token)
 * @param {function} callback - Función que recibe los accesos actualizados
 * @returns {function} Función para cancelar la suscripción
 */
export function subscribeToActiveAccesses(condoId, callback) {
  debugLog('Accesses', 'Iniciando polling de accesos');
  
  // Función para obtener accesos
  async function fetchAccesses() {
    try {
      // Obtener accesos pendientes (fullType=P)
      const accesses = await getAccesses({ fullType: 'P' });
      debugLog('Accesses', 'Accesos recibidos:', accesses.length);
      callback(accesses);
    } catch (error) {
      debugLog('Accesses', 'Error al obtener accesos:', error.message);
      callback([]);
    }
  }
  
  // Fetch inicial
  fetchAccesses();
  
  // Polling cada 10 segundos
  pollingInterval = setInterval(fetchAccesses, 10000);
  
  // Retornar función para cancelar
  return function unsubscribe() {
    debugLog('Accesses', 'Cancelando polling de accesos');
    if (pollingInterval) {
      clearInterval(pollingInterval);
      pollingInterval = null;
    }
  };
}

// ----------------------------------------
// CRUD - Crear acceso
// ----------------------------------------

/**
 * Crear un nuevo acceso manual (registro sin QR)
 * @param {object} accessData - Datos del acceso
 * @param {string} accessData.ownerId - ID del propietario/residente
 * @param {string} accessData.visitId - ID del visitante (opcional, se crea si no existe)
 * @param {string} accessData.visitorCI - CI del visitante (si es nuevo)
 * @param {string} accessData.visitorName - Nombre del visitante (si es nuevo)
 * @param {string} accessData.visitorLastName - Apellido del visitante (si es nuevo)
 * @param {string} accessData.entryType - Tipo de ingreso: 'foot' | 'vehicle' | 'taxi'
 * @param {string} accessData.plate - Placa del vehículo (opcional)
 * @param {string} accessData.observations - Observaciones (opcional)
 * @param {string} accessData.clientId - ID del condominio
 * @returns {object} Resultado con el acceso creado
 */
export async function createAccess(accessData) {
  try {
    debugLog('Accesses', 'Creando acceso manual:', accessData);
    
    // Obtener timestamp actual en formato Laravel (YYYY-MM-DD HH:mm:ss)
    const now = new Date();
    const beginAt = now.toISOString().slice(0, 19).replace('T', ' ');
    
    // Determinar si es taxi
    const isTaxi = accessData.entryType === 'taxi';
    const disabledTaxi = !isTaxi;
    
    // Preparar body según estructura requerida por Laravel
    const body = {
      begin_at: beginAt,
      owner_id: accessData.ownerId,
      plate: accessData.plate || '',
      disbledTaxi: disabledTaxi,
      obs_guard: accessData.observations || null
    };
    
    // Campos de taxi (vacíos si no es taxi)
    body.ci_taxi = '';
    body.name_taxi = '';
    body.middle_name_taxi = '';
    body.last_name_taxi = '';
    body.mother_last_name_taxi = '';
    body.ci_anverso_taxi = '';
    body.ci_reverso_taxi = '';
    
    // Si hay visit_id, el visitante ya existe
    // Si no hay visit_id, crear visitante nuevo con datos en el body principal
    if (accessData.visitId) {
      // Visitante existente: enviar visit_id
      body.visit_id = accessData.visitId;
      // No enviamos ci, name, last_name cuando el visitante existe
      debugLog('Accesses', 'Usando visitante existente, visit_id:', accessData.visitId);
    } else {
      // Crear visitante nuevo: enviar datos en el body principal
      const visitorName = accessData.visitorName?.trim();
      const visitorLastName = accessData.visitorLastName?.trim();
      
      if (!visitorName || !visitorLastName) {
        throw new Error('Debe ingresar el nombre completo del visitante del pedido');
      }
      
      body.ci = accessData.visitorCI;
      body.name = visitorName;
      body.last_name = visitorLastName;
      
      debugLog('Accesses', 'Creando visitante nuevo:', {
        ci: body.ci,
        name: body.name,
        last_name: body.last_name
      });
    }
    
    debugLog('Accesses', 'Body para crear acceso:', body);
    
    const response = await post('/accesses', body);
    
    debugLog('Accesses', 'Respuesta de creación:', response);
    
    // Verificar si hubo error
    if (!response.success) {
      const errorMsg = response.message || 'Error al crear el acceso';
      debugLog('Accesses', '❌ Error en respuesta:', errorMsg);
      throw new Error(errorMsg);
    }
    
    // La API devuelve el ID directamente en response.data.id
    // También puede incluir el acceso completo en response.data.data
    let accessId = null;
    let accessDataResult = null;
    
    // Extraer ID
    if (response.data?.id) {
      accessId = response.data.id;
    } else if (response.data?.data?.id) {
      accessId = response.data.data.id;
    } else if (response.id) {
      accessId = response.id;
    }
    
    // Extraer datos del acceso si están disponibles
    if (response.data?.data) {
      accessDataResult = response.data.data;
    } else if (response.data?.access) {
      accessDataResult = response.data.access;
    } else if (response.data && response.data.id) {
      // Si solo hay ID, crear objeto mínimo
      accessDataResult = { id: accessId };
    }
    
    debugLog('Accesses', '✅ Acceso creado exitosamente, ID:', accessId);
    
    return { 
      success: true, 
      access: accessDataResult ? transformAccess(accessDataResult) : null,
      accessId: accessId,
      message: response.message || 'Acceso creado exitosamente'
    };
  } catch (error) {
    debugLog('Accesses', 'Error al crear acceso:', error.message);
    return { success: false, error: error.message };
  }
}

// ----------------------------------------
// CRUD - Actualizar estado
// ----------------------------------------

/**
 * Actualizar el estado de un acceso
 * @param {string} accessId - ID del acceso
 * @param {string} status - Nuevo estado (waiting, approved, rejected, inside, completed)
 * @param {string} [approvedBy] - ID de quien aprobó (opcional)
 */
export async function updateAccessStatus(accessId, status, approvedBy = null) {
  try {
    const body = { status };
    if (approvedBy) body.approved_by = approvedBy;
    
    await put(`/accesses/${accessId}/status`, body);
    return { success: true };
  } catch (error) {
    debugLog('Accesses', 'Error al actualizar estado:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Marcar acceso como "adentro" (visitante entró)
 */
export async function markAsEntered(accessId) {
  return updateAccessStatus(accessId, 'inside');
}

/**
 * Marcar acceso como "completado" (visitante salió)
 */
export async function markAsExited(accessId) {
  return updateAccessStatus(accessId, 'completed');
}

// ----------------------------------------
// QUERIES - Consultas
// ----------------------------------------

/**
 * Obtener accesos con filtros
 * @param {object} options - Opciones de filtrado
 */
export async function getAccessesByStatus(options = {}) {
  try {
    return await getAccesses(options);
  } catch (error) {
    debugLog('Accesses', 'Error al obtener accesos:', error.message);
    return [];
  }
}

/**
 * Buscar accesos por término
 * @param {string} searchTerm - Término de búsqueda
 */
export async function searchAccesses(searchTerm) {
  try {
    return await getAccesses({ searchBy: searchTerm });
  } catch (error) {
    debugLog('Accesses', 'Error al buscar accesos:', error.message);
    return [];
  }
}

/**
 * Obtener un acceso por ID (usando fullType=DET)
 */
export async function getAccessById(accessId) {
  try {
    const result = await getAccesses({ fullType: 'DET', searchBy: accessId });
    return result;
  } catch (error) {
    debugLog('Accesses', 'Error al obtener acceso:', error.message);
    return null;
  }
}

// ----------------------------------------
// ACCIONES - Confirmar/Rechazar accesos
// ----------------------------------------

/**
 * Confirmar un acceso (aprobar entrada)
 * @param {object} confirmData - Datos de confirmación
 * @param {number} confirmData.accessId - ID del acceso
 * @param {number} confirmData.msgId - ID del mensaje de aprobación (1-4)
 * @param {string} confirmData.obs - Observación opcional
 * @returns {object} Resultado de la confirmación
 * 
 * Mensajes de aprobación disponibles:
 * 1 = "Aprobado por el Residente"
 * 2 = "Aprobado por el Propietario"
 * 3 = "Aprobado por llamada"
 * 4 = "Aprobado por mensaje"
 */
export async function confirmAccess(confirmData) {
  try {
    debugLog('Accesses', 'Confirmando acceso:', confirmData.accessId);
    
    const response = await post('/accesses/confirm', {
      access_id: confirmData.accessId,
      msg_id: confirmData.msgId || 4,
      obs: confirmData.obs || ''
    });
    
    debugLog('Accesses', 'Acceso confirmado exitosamente');
    
    // Retornar el acceso actualizado
    const accessData = response.data?.data;
    return { 
      success: true, 
      access: accessData ? transformAccess(accessData) : null,
      message: response.message
    };
  } catch (error) {
    debugLog('Accesses', 'Error al confirmar acceso:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Rechazar un acceso
 * @param {object} rejectData - Datos de rechazo
 * @param {number} rejectData.accessId - ID del acceso
 * @param {number} rejectData.msgId - ID del mensaje de rechazo (5-9)
 * @param {string} rejectData.obs - Observación opcional
 * @returns {object} Resultado del rechazo
 * 
 * Mensajes de rechazo disponibles:
 * 5 = "Rechazado por el Propietario"
 * 6 = "Casa equivocada"
 * 7 = "El visitante se equivocó de casa"
 * 8 = "Rechazado por llamada"
 * 9 = "Rechazado por mensaje"
 */
export async function rejectAccess(rejectData) {
  try {
    debugLog('Accesses', 'Rechazando acceso:', rejectData.accessId);
    
    const response = await post('/accesses/reject', {
      access_id: rejectData.accessId,
      msg_id: rejectData.msgId || 5,
      obs: rejectData.obs || ''
    });
    
    debugLog('Accesses', 'Acceso rechazado');
    
    return { 
      success: true, 
      message: response.message
    };
  } catch (error) {
    debugLog('Accesses', 'Error al rechazar acceso:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Marcar salida de un acceso
 * @param {number} accessId - ID del acceso
 * @returns {object} Resultado
 */
export async function markAccessExit(accessId) {
  try {
    debugLog('Accesses', 'Marcando salida de acceso:', accessId);
    
    const response = await post('/accesses/exit', {
      access_id: accessId
    });
    
    debugLog('Accesses', 'Salida registrada');
    
    return { 
      success: true, 
      message: response.message
    };
  } catch (error) {
    debugLog('Accesses', 'Error al marcar salida:', error.message);
    return { success: false, error: error.message };
  }
}
