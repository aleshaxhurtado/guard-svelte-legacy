# Firebase - Guía de Uso y Deploy

Esta guía explica cómo configurar, usar y desplegar Firebase en el proyecto.

## 📋 Tabla de Contenidos

1. [Configuración Inicial](#configuración-inicial)
2. [Estructura de Archivos](#estructura-de-archivos)
3. [Reglas de Seguridad](#reglas-de-seguridad)
4. [Índices de Firestore](#índices-de-firestore)
5. [Deploy](#deploy)
6. [Inicialización en la App](#inicialización-en-la-app)
7. [Comandos Útiles](#comandos-útiles)
8. [Buenas Prácticas](#buenas-prácticas)

---

## 🔧 Configuración Inicial

### Proyecto Firebase

El proyecto está configurado en `.firebaserc`:

```json
{
  "projects": {
    "default": "condaty-app"
  }
}
```

### Instalación de Dependencias

Firebase ya está instalado en el proyecto:

```bash
pnpm add firebase
```

### Configuración de Firebase CLI

Si no tienes Firebase CLI instalado globalmente:

```bash
pnpm add -g firebase-tools
```

Iniciar sesión en Firebase:

```bash
firebase login
```

---

## 📁 Estructura de Archivos

```
guard-svelte/
├── .firebaserc              # Configuración del proyecto Firebase
├── firebase.json            # Configuración de servicios Firebase
├── firestore.rules          # Reglas de seguridad de Firestore
└── firestore.indexes.json   # Índices de Firestore
```

### firebase.json

Configuración de servicios Firebase:

```json
{
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  },
  "hosting": {
    "public": "dist",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/index.html"
      }
    ]
  }
}
```

---

## 🔒 Reglas de Seguridad

### Archivo: `firestore.rules`

Las reglas de seguridad controlan quién puede leer y escribir en tu base de datos.

**⚠️ IMPORTANTE:** Las reglas actuales son temporales y expiran el 12 de febrero de 2026. Debes actualizarlas antes de esa fecha.

### Estructura Básica

```javascript
rules_version='2'

service cloud.firestore {
  match /databases/{database}/documents {
    // Reglas aquí
  }
}
```

### Ejemplo de Reglas Seguras

```javascript
rules_version='2'

service cloud.firestore {
  match /databases/{database}/documents {
    // Colección de usuarios
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Colección pública (solo lectura)
    match /public/{document=**} {
      allow read: if true;
      allow write: if false;
    }
    
    // Colección privada (solo autenticados)
    match /private/{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Editar Reglas

1. Edita el archivo `firestore.rules` localmente
2. Despliega los cambios (ver sección [Deploy](#deploy))

**⚠️ NO edites las reglas directamente en la consola de Firebase** si quieres mantener sincronizados tus archivos locales.

---

## 📊 Índices de Firestore

### Archivo: `firestore.indexes.json`

Los índices mejoran el rendimiento de las consultas complejas.

### Estructura

```json
{
  "indexes": [
    {
      "collectionGroup": "usuarios",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "nombre", "mode": "ASCENDING" },
        { "fieldPath": "fechaCreacion", "mode": "DESCENDING" }
      ]
    }
  ],
  "fieldOverrides": []
}
```

### Ejemplo de Índice

Para una consulta como:

```javascript
db.collection('usuarios')
  .where('activo', '==', true)
  .orderBy('fechaCreacion', 'desc')
```

Necesitas un índice:

```json
{
  "indexes": [
    {
      "collectionGroup": "usuarios",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "activo", "mode": "ASCENDING" },
        { "fieldPath": "fechaCreacion", "mode": "DESCENDING" }
      ]
    }
  ]
}
```

### Crear Índices

1. Edita `firestore.indexes.json`
2. Despliega los cambios (ver sección [Deploy](#deploy))

---

## 🚀 Deploy

### Deploy de Reglas de Seguridad

```bash
firebase deploy --only firestore:rules
```

### Deploy de Índices

```bash
firebase deploy --only firestore:indexes
```

### Deploy de Firestore Completo

```bash
firebase deploy --only firestore
```

### Deploy de Hosting

```bash
firebase deploy --only hosting
```

### Deploy de Todo

```bash
firebase deploy
```

### Ver Estado del Deploy

```bash
firebase deploy:list
```

### Cancelar Deploy en Progreso

```bash
firebase deploy:cancel
```

---

## 🌐 Dominios y URLs

### URLs por Defecto

Firebase genera automáticamente dos URLs basadas en el ID de tu proyecto:

- `condaty-app.web.app`
- `condaty-app.firebaseapp.com`

El subdominio (`condaty-app`) viene del ID del proyecto configurado en `.firebaserc`.

### ¿Puedo Cambiar el Subdominio?

**❌ No directamente.** El subdominio está ligado al ID del proyecto. Para cambiarlo tendrías que:

1. Crear un nuevo proyecto Firebase con el ID deseado
2. Migrar toda la configuración (Firestore, reglas, etc.)
3. Actualizar `.firebaserc` y la configuración de la app

**⚠️ No recomendado** - Es mucho trabajo y puede causar problemas.

### Agregar Dominio Personalizado (Recomendado)

La mejor opción es agregar tu propio dominio personalizado:

#### Pasos:

1. **Ve a Firebase Console:**
   - [Firebase Console](https://console.firebase.google.com/)
   - Selecciona tu proyecto `condaty-app`
   - Ve a **Hosting** en el menú lateral

2. **Agrega un dominio:**
   - Haz clic en "Agregar dominio personalizado"
   - Ingresa tu dominio (ej: `mi-app.com` o `app.mi-dominio.com`)

3. **Verifica el dominio:**
   - Firebase te dará instrucciones para verificar la propiedad del dominio
   - Agrega los registros DNS que Firebase te proporcione

4. **Configuración automática:**
   - Firebase configurará SSL automáticamente
   - Tu app estará disponible en tu dominio personalizado

#### Ventajas:

- ✅ URL personalizada y profesional
- ✅ Las URLs por defecto siguen funcionando
- ✅ SSL automático (HTTPS)
- ✅ No afecta la configuración existente

#### Ejemplo:

Si agregas `guard-app.com`:
- Tu app estará en: `https://guard-app.com`
- También seguirá en: `https://condaty-app.web.app`

### Ver Dominios Configurados

```bash
firebase hosting:sites:list
```

---

## 💻 Inicialización en la App

### Crear Archivo de Configuración

Crea `src/lib/firebase.js`:

```javascript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Configuración de Firebase
// ⚠️ IMPORTANTE: En producción, usa variables de entorno
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "condaty-app.firebaseapp.com",
  projectId: "condaty-app",
  storageBucket: "condaty-app.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar servicios
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
```

### Obtener Configuración

1. Ve a [Firebase Console](https://console.firebase.google.com/)
2. Selecciona el proyecto `condaty-app`
3. Ve a Configuración del proyecto (⚙️)
4. En "Tus aplicaciones", selecciona la app web
5. Copia la configuración

### Usar en Componentes

```javascript
import { db } from '../lib/firebase.js';
import { collection, getDocs } from 'firebase/firestore';

// Ejemplo: Obtener documentos
async function obtenerUsuarios() {
  const usuariosRef = collection(db, 'usuarios');
  const snapshot = await getDocs(usuariosRef);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}
```

---

## 🛠️ Comandos Útiles

### Ver Reglas Actuales en Firebase

```bash
firebase firestore:rules:get
```

### Descargar Reglas desde Firebase

```bash
firebase firestore:rules:get > firestore.rules
```

### Ver Índices Actuales en Firebase

```bash
firebase firestore:indexes:get
```

### Descargar Índices desde Firebase

```bash
firebase firestore:indexes:get > firestore.indexes.json
```

### Probar Reglas Localmente

```bash
firebase emulators:start --only firestore
```

### Ver Logs de Firebase

```bash
firebase functions:log
```

### Listar Proyectos

```bash
firebase projects:list
```

### Cambiar Proyecto

```bash
firebase use condaty-app
```

---

## ✅ Buenas Prácticas

### 1. Trabajar Localmente

- ✅ **SÍ:** Edita `firestore.rules` y `firestore.indexes.json` localmente
- ✅ **SÍ:** Despliega con `firebase deploy`
- ❌ **NO:** Edites reglas/índices directamente en la consola (a menos que sea emergencia)

### 2. Sincronización

Si cambias algo en la consola por error, descarga los cambios:

```bash
firebase firestore:rules:get > firestore.rules
firebase firestore:indexes:get > firestore.indexes.json
```

### 3. Reglas de Seguridad

- **Nunca** dejes reglas abiertas en producción
- Usa autenticación (`request.auth`) para proteger datos
- Valida datos con `request.resource.data`
- Prueba las reglas antes de desplegar

### 4. Índices

- Firestore crea índices automáticos para consultas simples
- Solo necesitas crear índices para consultas complejas
- Si ves un error de índice faltante, Firebase te dará un enlace para crearlo

### 5. Variables de Entorno

Para producción, usa variables de entorno para la configuración:

```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  // ...
};
```

Crea un archivo `.env`:

```
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=condaty-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=condaty-app
```

### 6. Versionado

- ✅ Commitea `firestore.rules` y `firestore.indexes.json` al repositorio
- ✅ Mantén un historial de cambios en las reglas
- ✅ Documenta cambios importantes en las reglas

---

## 🔍 Troubleshooting

### Error: "Permission denied"

- Verifica que las reglas de seguridad permitan la operación
- Verifica que el usuario esté autenticado si es necesario
- Revisa los logs en Firebase Console

### Error: "Index not found"

- Firestore te dará un enlace para crear el índice automáticamente
- O crea el índice manualmente en `firestore.indexes.json` y despliega

### Error: "Project not found"

- Verifica que estés usando el proyecto correcto: `firebase use condaty-app`
- Verifica `.firebaserc` tiene el proyecto correcto

### Deploy falla

- Verifica que estés autenticado: `firebase login`
- Verifica la sintaxis de `firestore.rules` (debe ser válido)
- Verifica la sintaxis de `firestore.indexes.json` (debe ser JSON válido)

---

## 📚 Recursos Adicionales

- [Documentación de Firestore](https://firebase.google.com/docs/firestore)
- [Reglas de Seguridad](https://firebase.google.com/docs/firestore/security/get-started)
- [Índices de Firestore](https://firebase.google.com/docs/firestore/query-data/indexing)
- [Firebase CLI](https://firebase.google.com/docs/cli)

---

## 📝 Notas Importantes

- ⚠️ Las reglas actuales expiran el **12 de febrero de 2026**
- ⚠️ Actualiza las reglas antes de esa fecha
- ⚠️ Nunca commitees credenciales o API keys al repositorio
- ⚠️ Usa variables de entorno para configuración sensible
