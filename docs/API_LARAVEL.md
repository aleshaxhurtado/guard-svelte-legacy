# API Laravel - Documentación

## Base URL
```
https://phplaravel-1383823-5943224.cloudwaysapps.com/api
```

## Headers requeridos
```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {token}
```

---

## Autenticación

### POST /guard-login
Login de guardia.

**Request:**
```json
{
  "email": "guardia.a@gmail.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "token": "4410|C4nwNb1txpRUnwYnzirtYaaeeKoIjXcN4b1wUzZ474992a94",
    "user": {
      "id": "98d1f463-c2bb-4174-99f3-dd82171c7gg1",
      "name": "Andress",
      "middle_name": null,
      "last_name": "Arias",
      "mother_last_name": null,
      "ci": "12345678",
      "address": "Zona Norte",
      "phone": "71111111",
      "email": "guardia.a@gmail.com",
      "type": "GUA",
      "status": "A",
      "has_image": 0,
      "client_id": "uuid",
      "clients": [
        {
          "id": "uuid",
          "name": "Condominio Prueba",
          "type": "E",
          "pivot": {
            "guard_id": "uuid",
            "client_id": "uuid",
            "id": 1,
            "status": "A"
          }
        }
      ]
    },
    "status": "ok"
  }
}
```

**Notas:**
- El token tiene formato `{id}|{token_string}`
- El usuario incluye array `clients` con los condominios donde trabaja
- `user.type` = `GUA` indica que es un guardia

---

### POST /guard-iam
Verificar identidad del guardia autenticado (Who Am I).

**Request:** Body vacío `{}`

**Response:**
```json
{
  "success": true,
  "message": "iam",
  "data": {
    "user": {
      "id": "98d1f463-c2bb-4174-99f3-dd82171c7gg1",
      "name": "Andress",
      "middle_name": null,
      "last_name": "Arias",
      "mother_last_name": null,
      "ci": "12345678",
      "address": "Zona Norte",
      "phone": "71111111",
      "email": "guardia.a@gmail.com",
      "type": "GUA",
      "status": "A",
      "has_image": 0,
      "client_id": "uuid",
      "clients": [
        {
          "id": "uuid",
          "name": "Condominio Prueba",
          "type": "E",
          "pivot": {
            "guard_id": "uuid",
            "client_id": "uuid",
            "id": 1,
            "status": "A"
          }
        }
      ]
    },
    "status": "ok"
  }
}
```

**Campos del usuario/guardia:**
| Campo | Descripción |
|-------|-------------|
| `type` | Tipo de usuario: `GUA` = Guardia |
| `status` | Estado: `A` = Activo |
| `clients` | Array de condominios donde trabaja |

---

### POST /guard-logout
Cerrar sesión del guardia.

---

## Accesos

### GET /accesses
Obtener listado de accesos.

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `perPage` | int | Items por página. `-1` para todos |
| `page` | int | Página actual |
| `fullType` | string | Tipo de consulta (ver tabla abajo) |
| `searchBy` | string | Término de búsqueda o ID del acceso |

**Valores de `fullType`:**
| Valor | Descripción |
|-------|-------------|
| `P` | Pendientes de salida (personas adentro, status=I) |
| `DET` | Detalle de un acceso específico (usar searchBy con ID) |

**Response (listado):**
```json
{
  "success": true,
  "message": { "total": 20 },
  "data": {
    "accesses": [ ... ],
    "others": [ ... ],
    "residents": [ ... ]
  }
}
```

**Response (detalle con fullType=DET):**
```json
{
  "success": true,
  "data": {
    "access": { ... },
    "accessMsg": {
      "aprv": [ ... ],
      "rej": [ ... ]
    }
  }
}
```

---

## Acciones de Accesos

### POST /accesses/confirm
Confirmar/aprobar un acceso (permitir entrada).

**Request:**
```json
{
  "access_id": 79034,
  "msg_id": 4,
  "obs": "Observación opcional"
}
```

**Valores de `msg_id` para aprobación:**
| ID | Mensaje |
|----|---------|
| 1 | Aprobado por el Residente |
| 2 | Aprobado por el Propietario |
| 3 | Aprobado por llamada |
| 4 | Aprobado por mensaje |

**Response:**
```json
{
  "success": true,
  "message": "Confirmado con éxito",
  "data": {
    "data": { /* Access object actualizado */ },
    "info": [ /* Información adicional */ ]
  }
}
```

---

### POST /accesses/reject
Rechazar un acceso.

**Request:**
```json
{
  "access_id": 79034,
  "msg_id": 5,
  "obs": "Observación opcional"
}
```

**Valores de `msg_id` para rechazo:**
| ID | Mensaje |
|----|---------|
| 5 | Rechazado por el Propietario |
| 6 | Casa equivocada |
| 7 | El visitante se equivocó de casa |
| 8 | Rechazado por llamada |
| 9 | Rechazado por mensaje |

---

### POST /accesses/exit
Registrar salida de un acceso (visitante salió).

**Request:**
```json
{
  "access_id": 79034
}
```

---

## Visitantes

### GET /visit-exist
Buscar si un visitante existe por su CI.

**Query Parameters:**
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `perPage` | int | Items por página (-1 para todos) |
| `page` | int | Página actual |
| `fullType` | string | `L` para búsqueda |
| `searchBy` | string | CI del visitante |

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "ci": "6364548",
    "name": "Diego",
    "last_name": "Vargas",
    "middle_name": "Alexander",
    "mother_last_name": "Hurtado",
    "has_image": 0,
    "url_image_a": null,
    "url_image_r": null,
    "plate": null,
    "owner_exist": false,
    "isInside": true,
    "access_id": 79056,
    "visits_owners": [
      {
        "id": 16404,
        "visit_id": "uuid",
        "owner_id": "uuid",
        "guard_id": "uuid",
        "nick": null
      }
    ]
  }
}
```

**Campos importantes:**
| Campo | Descripción |
|-------|-------------|
| `isInside` | `true` si el visitante está actualmente adentro |
| `access_id` | ID del acceso activo (si está adentro) |
| `owner_exist` | Si tiene propietario asociado |
| `visits_owners` | Array de relaciones visitante-propietario |

---

## Estructura de Datos

### Objeto Access (listado)
```json
{
  "id": 79034,
  "type": "C",
  "confirm": "Y",
  "confirm_at": "2026-01-19 13:31:35",
  "in_at": "2026-01-19 13:31:35",
  "out_at": null,
  "status": "I",
  "visit_id": "uuid",
  "owner_id": "uuid",
  "plate": "1234ABC",
  "other_id": null,
  "client_id": "uuid",
  "access_id": null,
  "taxi": "Y",
  "updated_at": "2026-01-19T17:31:35.000000Z",
  "visit": { ... },
  "owner": { ... },
  "other": null
}
```

### Objeto Access (detalle)
Incluye campos adicionales:
```json
{
  "id": 79034,
  "begin_at": "2026-01-19 13:30:45",
  "type": "C",
  "confirm": "Y",
  "confirm_at": "2026-01-19 13:31:35",
  "in_at": "2026-01-19 13:31:35",
  "out_at": null,
  "obs_guard": null,
  "obs_in": null,
  "obs_out": null,
  "obs_confirm": "Aprobado por mensaje",
  "status": "I",
  "visit_id": "uuid",
  "guard_id": "uuid",
  "out_guard_id": null,
  "plate": null,
  "url_image_p": null,
  "owner_id": "uuid",
  "invitation_id": null,
  "other_id": null,
  "client_id": "uuid",
  "access_id": null,
  "taxi": "Y",
  "rejected_guard_id": "uuid",
  "hasContactedViaWhatsApp": false,
  "visit": { ... },
  "owner": { ... },
  "guardia": { ... },
  "out_guard": null,
  "invitation": null,
  "accesses": [],
  "access": null
}
```

---

## Mapeo de Campos

### Campo `status` (Estado del acceso)
El estado real se determina combinando `status`, `confirm` y `confirm_at`:

| Valor | Significado | Condiciones | UI |
|-------|-------------|-------------|-----|
| `W` | Waiting | - | `waiting` - Esperando aprobación |
| `A` | Approved | `confirm: "N"` o `confirm_at: null` | `waiting` - Esperando aprobación |
| `A` | Approved | `confirm: "Y"` y `confirm_at` existe y `in_at: null` | `approved` - Aprobado (listo para entrar) |
| `A` | Approved | `confirm: "Y"` y `in_at` existe | `inside` - Adentro (pendiente de salir) |
| `R` | Rejected | - | `rejected` - Rechazado |
| `I` | Inside | - | `inside` - Adentro (pendiente de salir) |
| `O` | Out | - | `completed` - Completado (ya salió) |

**Nota importante:** Un acceso con `status: "A"` pero `confirm: "N"` y `confirm_at: null` se considera **"waiting"** (esperando aprobación), no "approved".

### Campo `type` (Tipo de acceso)
| Valor | Significado | UI |
|-------|-------------|-----|
| `C` | Common/Casual | `visit` - Visita común |
| `I` | Invitation | `invitation` - Invitación |
| `D` | Delivery | `delivery` - Pedido/Delivery |
| `P` | Provider | `provider` - Proveedor |

### Campo `taxi` (Tipo de visitante)
| Valor | Significado |
|-------|-------------|
| `Y` | Yes - Es taxi/conductor principal |
| `N` | No - No es taxi (visita normal) |
| `C` | Companion - Acompañante (vinculado via `access_id`) |

### Campo `confirm` (Confirmación)
| Valor | Significado |
|-------|-------------|
| `Y` | Yes - Confirmado/Aprobado |
| `N` | No - No confirmado |

---

## Objetos Relacionados

### Visit (Visitante)
```json
{
  "id": "uuid",
  "ci": "12345678",
  "name": "Juan",
  "middle_name": "",
  "last_name": "Perez",
  "mother_last_name": "",
  "phone": null,
  "email": null,
  "type": "G",
  "has_image": 0,
  "url_image_a": null,
  "url_image_r": null
}
```

**Tipos de visitante (`visit.type`):**
| Valor | Significado |
|-------|-------------|
| `G` | Guest - Visitante registrado por guardia |

### Owner (Propietario/Residente)
```json
{
  "id": "uuid",
  "ci": "12345678",
  "name": "Ana",
  "middle_name": null,
  "last_name": "Arteaga",
  "mother_last_name": null,
  "phone": "62172011",
  "email": "ana@example.com",
  "type": "OWN",
  "dpto": [
    {
      "id": 1,
      "nro": "101",
      "description": "Departamento 101 - Condominio A"
    }
  ]
}
```

**Tipos de propietario (`owner.type`):**
| Valor | Significado |
|-------|-------------|
| `OWN` | Owner - Propietario |

### Guardia
```json
{
  "id": "uuid",
  "name": "Andres",
  "middle_name": null,
  "last_name": "Arias",
  "mother_last_name": null
}
```

---

## Mensajes de Aprobación/Rechazo

En el detalle (`fullType=DET`) se incluyen mensajes predefinidos:

### Aprobación (`accessMsg.aprv`)
```json
[
  { "id": 1, "message": "Aprobado por el Residente" },
  { "id": 2, "message": "Aprobado por el Propietario" },
  { "id": 3, "message": "Aprobado por llamada" },
  { "id": 4, "message": "Aprobado por mensaje" }
]
```

### Rechazo (`accessMsg.rej`)
```json
[
  { "id": 5, "message": "Rechazado por el Propietario" },
  { "id": 6, "message": "Casa equivocada" },
  { "id": 7, "message": "El visitante se equivocó de casa" },
  { "id": 8, "message": "Rechazado por llamada" },
  { "id": 9, "message": "Rechazado por mensaje" }
]
```

---

## Residentes (en listado)

El response de listado incluye array de residentes relacionados:
```json
{
  "residents": [
    {
      "id": "uuid",
      "name": "Ana",
      "middle_name": null,
      "last_name": "Arteaga",
      "mother_last_name": null,
      "ci": "12345678",
      "dpto_nro": "101",
      "type_name": "Casa"
    }
  ]
}
```

---

# Unidades (Dptos)

## GET `/dptos`

Obtener lista de unidades/departamentos con sus propietarios e inquilinos.

### Parámetros Query

| Parámetro   | Tipo    | Descripción                                     |
|-------------|---------|------------------------------------------------|
| fullType    | string  | `L` = Lista                                     |
| perPage     | number  | Items por página (default 20, -1 = todos)       |
| page        | number  | Página actual                                   |
| searchBy    | string  | Búsqueda por unidad, nombre o CI               |
| extraData   | boolean | Incluir datos extra (types, homeowners, etc.)   |

### Response

```json
{
  "success": true,
  "message": { "total": 3 },
  "extraData": {
    "type": [
      { "id": 1, "name": "Casa" },
      { "id": 2, "name": "Departamento" },
      { "id": 3, "name": "Lote" }
    ],
    "homeowners": [...],
    "tenants": [...],
    "units": { "total_units": 3, "Casa": 2, "Lote": 1 },
    "searchMsg": "Busque por unidad, propietario o titular..."
  },
  "data": [
    {
      "id": 1,
      "nro": "101",
      "description": "Departamento 101 - Condominio A",
      "dimension": "75.50",
      "expense_amount": "1500.00",
      "homeowner_id": "uuid",
      "tenant_id": "uuid",
      "holder": "H",
      "type_id": 1,
      "status": "A",
      "homeowner": {
        "id": "uuid",
        "ci": "12345678",
        "phone": "74444444",
        "name": "Anaa",
        "middle_name": null,
        "last_name": "Arteaga",
        "mother_last_name": null,
        "has_image": 0
      },
      "tenant": { ... },
      "type": {
        "id": 1,
        "name": "Casa",
        "description": "",
        "status": "A"
      }
    }
  ]
}
```

### Holder (Residente Principal)

| Valor | Descripción              |
|-------|--------------------------|
| H     | Homeowner (Propietario)  |
| T     | Tenant (Inquilino)       |

### Servicio: `searchUnits(options)`

```javascript
import { searchUnits } from '@services';

// Buscar unidades
const result = await searchUnits({ 
  searchBy: 'Ana',  // Búsqueda
  perPage: 20,      // Items
  page: 1           // Página
});

// result.units = Array de unidades transformadas
// result.total = Total de resultados
// result.extraData = Datos adicionales
```

### Estructura Transformada (UI)

```javascript
{
  id: 1,
  nro: "101",
  description: "Departamento 101",
  typeName: "Casa",
  displayName: "Casa 101",  // Para mostrar
  
  resident: {               // Residente principal
    id: "uuid",
    name: "Ana Arteaga",
    firstName: "Ana",
    lastName: "Arteaga",
    ci: "12345678",
    phone: "74444444"
  },
  
  homeowner: { ... },       // Propietario
  tenant: null,             // Inquilino (si es diferente)
  holder: "H"               // H=Owner, T=Tenant
}
```

---

## Notas de Implementación

1. **Token de autenticación:** Se guarda en `localStorage` con key `guard_token`

2. **Polling de accesos:** La app usa polling cada 10 segundos para simular tiempo real (Laravel no tiene WebSockets por defecto)

3. **Transformación de datos:** Los datos de Laravel se transforman al formato UI en los servicios correspondientes:
   - `src/lib/services/accesses.js` - Transformación de accesos
   - `src/lib/services/units.js` - Transformación de unidades

4. **CORS:** Requiere `credentials: 'include'` en fetch para cookies cross-origin
