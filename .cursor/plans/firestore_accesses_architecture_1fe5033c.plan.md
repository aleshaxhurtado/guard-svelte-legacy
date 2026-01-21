---
name: Firestore Accesses Architecture
overview: Implementar colecciones de Firestore para accesos con tiempo real, historial persistente y visitantes frecuentes separados.
todos:
  - id: create-accesses-service
    content: Crear src/lib/services/accesses.js con CRUD y subscripcion tiempo real
    status: completed
  - id: create-visitors-service
    content: Crear src/lib/services/visitors.js con CRUD de visitantes frecuentes
    status: completed
  - id: update-exports
    content: Actualizar src/lib/services/index.js con nuevos exports
    status: completed
  - id: update-home
    content: Modificar Home.svelte para usar datos reales con onSnapshot
    status: completed
  - id: add-indexes
    content: Agregar indices necesarios a firestore.indexes.json
    status: completed
  - id: seed-test-data
    content: Crear datos de prueba para accesos en DevSeeder
    status: completed
---

# Arquitectura Firestore para Accesos

## Estructura de Colecciones

```mermaid
erDiagram
    CONDOS ||--o{ ACCESSES : has
    CONDOS ||--o{ VISITORS : has
    CONDOS ||--o{ UNITS : has
    PEOPLE ||--o{ ACCESSES : registers
    PEOPLE ||--o{ UNITS : livesIn
    VISITORS ||--o{ ACCESSES : creates
    
    ACCESSES {
        string condoId
        object visitor
        object destination
        string status
        string type
        timestamp createdAt
    }
    
    VISITORS {
        string name
        string phone
        string plate
        string condoId
    }
    
    UNITS {
        string name
        string condoId
        string residentId
    }
```

## Colecciones Nuevas

### 1. `visitors` - Visitantes Frecuentes

```javascript
{
  name: "Sofia Alcazar",
  phone: "+52 55 1234 5678",    // opcional
  plate: "ABC-123",             // opcional
  photo: "https://...",         // opcional, URL
  condoId: "seed_condo_001",
  createdAt: Timestamp
}
```

### 2. `accesses` - Registro de Accesos

```javascript
{
  condoId: "seed_condo_001",
  
  visitor: {
    id: "visitor_001" | null,   // null si es visitante nuevo
    name: "Sofia Alcazar",
    phone: "+52 55 1234 5678",
    plate: "ABC-123"
  },
  
  destination: {
    unit: "CASA M3-01",
    residentId: "person_resident_001",
    residentName: "Daniel Valencia"  // denormalizado para consultas rapidas
  },
  
  status: "waiting",  // waiting | approved | rejected | inside | completed
  type: "visit",      // visit | delivery | taxi | provider
  
  registeredBy: "seed_person_001",  // guardia que registro
  createdAt: Timestamp,
  approvedAt: Timestamp | null,
  approvedBy: "person_resident_001" | null,
  enteredAt: Timestamp | null,
  exitedAt: Timestamp | null,
  
  isActive: true  // false cuando status = 'completed'
}
```

### 3. `units` - Unidades del Condominio (opcional pero recomendado)

```javascript
{
  name: "CASA M3-01",
  condoId: "seed_condo_001",
  residentId: "person_resident_001",
  residentName: "Daniel Valencia"
}
```

## Archivos a Crear/Modificar

| Archivo | Accion |

|---------|--------|

| [`src/lib/services/accesses.js`](src/lib/services/accesses.js) | Crear - CRUD de accesos |

| [`src/lib/services/visitors.js`](src/lib/services/visitors.js) | Crear - CRUD de visitantes |

| [`src/lib/services/index.js`](src/lib/services/index.js) | Modificar - exportar nuevos servicios |

| [`src/pages/Home.svelte`](src/pages/Home.svelte) | Modificar - usar datos reales con onSnapshot |

## Funciones del Servicio `accesses.js`

```javascript
// Tiempo real - escuchar accesos activos del condominio
subscribeToActiveAccesses(condoId, callback)

// CRUD basico
createAccess(accessData)
updateAccessStatus(accessId, status)
markAsEntered(accessId)
markAsExited(accessId)

// Queries
getAccessesByStatus(condoId, status)
getAccessHistory(condoId, fromDate, toDate)
```

## Flujo de Datos con onSnapshot

```mermaid
sequenceDiagram
    participant Home as Home.svelte
    participant Service as accesses.js
    participant Firestore
    participant ResidentApp as App Residente
    
    Home->>Service: subscribeToActiveAccesses(condoId)
    Service->>Firestore: onSnapshot query
    Firestore-->>Service: datos iniciales
    Service-->>Home: callback(accesses)
    Home->>Home: renderiza lista
    
    Note over ResidentApp,Firestore: Residente aprueba visita
    ResidentApp->>Firestore: updateDoc(status: approved)
    Firestore-->>Service: snapshot actualizado
    Service-->>Home: callback(accesses)
    Home->>Home: lista se actualiza automaticamente
```

## Indices Firestore Necesarios

Agregar a [`firestore.indexes.json`](firestore.indexes.json):

```json
{
  "collectionGroup": "accesses",
  "queryScope": "COLLECTION",
  "fields": [
    { "fieldPath": "condoId", "order": "ASCENDING" },
    { "fieldPath": "isActive", "order": "ASCENDING" },
    { "fieldPath": "createdAt", "order": "DESCENDING" }
  ]
}
```

## Reglas de Seguridad

Agregar a [`firestore.rules`](firestore.rules) reglas para:

- Guardias pueden leer/crear accesos de su condominio asignado
- Residentes pueden aprobar/rechazar accesos a su unidad
- Solo el sistema puede marcar como completado