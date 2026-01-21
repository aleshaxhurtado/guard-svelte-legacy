// ========================================
// Units Service - Gestión de unidades/dptos (Laravel)
// ========================================

import { get } from './api.js';
import { debugLog } from '../config.js';

// ----------------------------------------
// Buscar unidades
// ----------------------------------------

/**
 * Obtener lista de unidades con búsqueda
 * @param {object} options - Opciones de búsqueda
 * @param {string} options.searchBy - Término de búsqueda (nombre, CI, unidad)
 * @param {number} options.perPage - Items por página (default 20)
 * @param {number} options.page - Página actual
 * @param {boolean} options.extraData - Incluir datos extra (default true)
 * @returns {object} Lista de unidades transformadas
 */
export async function searchUnits(options = {}) {
  try {
    const params = new URLSearchParams();
    params.append('fullType', 'L');
    params.append('perPage', options.perPage ?? 20);
    params.append('page', options.page ?? 1);
    params.append('searchBy', options.searchBy ?? '');
    params.append('extraData', options.extraData !== false ? 'true' : 'false');
    
    debugLog('Units', 'Buscando unidades:', options.searchBy || '(todas)');
    
    const response = await get(`/dptos?${params.toString()}`);
    
    if (!response.success) {
      return { units: [], total: 0 };
    }
    
    const units = (response.data || []).map(transformUnit);
    
    debugLog('Units', 'Unidades encontradas:', units.length);
    
    return {
      units,
      total: response.message?.total || units.length,
      extraData: response.extraData
    };
  } catch (error) {
    debugLog('Units', 'Error buscando unidades:', error.message);
    return { units: [], total: 0 };
  }
}

/**
 * Transformar unidad de Laravel a formato UI
 */
function transformUnit(unit) {
  const homeowner = unit.homeowner || {};
  const tenant = unit.tenant || {};
  const type = unit.type || {};
  
  // Determinar el residente principal (inquilino o propietario)
  const resident = unit.holder === 'T' ? tenant : homeowner;
  
  return {
    id: unit.id,
    nro: unit.nro,
    description: unit.description,
    
    // Tipo de unidad (Casa, Departamento, Lote)
    typeName: type.name || 'Unidad',
    typeId: type.id,
    
    // Nombre para mostrar: "Casa 101" o "Lote 11"
    displayName: `${type.name || 'Unidad'} ${unit.nro}`,
    
    // Residente principal
    resident: {
      id: resident.id,
      name: [resident.name, resident.last_name].filter(Boolean).join(' '),
      firstName: resident.name,
      lastName: resident.last_name,
      ci: resident.ci,
      phone: resident.phone,
      hasImage: resident.has_image
    },
    
    // Propietario
    homeowner: {
      id: homeowner.id,
      name: [homeowner.name, homeowner.last_name].filter(Boolean).join(' '),
      ci: homeowner.ci,
      phone: homeowner.phone
    },
    
    // Inquilino (si es diferente al propietario)
    tenant: tenant.id !== homeowner.id ? {
      id: tenant.id,
      name: [tenant.name, tenant.last_name].filter(Boolean).join(' '),
      ci: tenant.ci,
      phone: tenant.phone
    } : null,
    
    // Holder: 'H' = Homeowner, 'T' = Tenant
    holder: unit.holder,
    
    // Raw data
    _raw: unit
  };
}

/**
 * Obtener una unidad por ID
 */
export async function getUnitById(unitId) {
  try {
    const result = await searchUnits({ searchBy: unitId, perPage: 1 });
    return result.units.find(u => u.id === unitId) || null;
  } catch (error) {
    debugLog('Units', 'Error obteniendo unidad:', error.message);
    return null;
  }
}
