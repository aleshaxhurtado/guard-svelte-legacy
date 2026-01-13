# Guard Svelte

Aplicación Svelte con arquitectura Atomic Design, integración con Firebase y Capacitor para desarrollo móvil.

## 🚀 Setup para Nuevos Desarrolladores

### Requisitos Previos

1. **Node.js** (versión especificada en `.nvmrc`)
   ```bash
   # Si usas nvm
   nvm install
   nvm use
   ```

2. **pnpm** (gestor de paquetes)
   ```bash
   npm install -g pnpm
   ```

3. **VS Code** con extensión Svelte (se instalará automáticamente al abrir el proyecto)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/aleshaxhurtado/guard-svelte.git
   cd guard-svelte
   ```

2. **Instalar dependencias**
   ```bash
   pnpm install
   ```

3. **Configurar Firebase** (si es necesario)
   - El archivo `.firebaserc` ya está incluido
   - Configura tus credenciales de Firebase según la documentación en `docs/FIREBASE.md`

4. **Configurar Cursor/VS Code**
   - El archivo `.cursorrules` está incluido y se aplicará automáticamente en Cursor
   - Las extensiones recomendadas se instalarán automáticamente en VS Code

5. **Ejecutar el proyecto**
   ```bash
   pnpm dev
   ```

### Archivos Importantes Incluidos

- `.cursorrules` - Reglas de desarrollo para Cursor AI
- `.nvmrc` - Versión de Node.js requerida
- `.vscode/extensions.json` - Extensiones recomendadas para VS Code
- `pnpm-workspace.yaml` - Configuración de workspace de pnpm
- `firebase.json` - Configuración de Firebase
- `.firebaserc` - Proyecto de Firebase
- `firestore.rules` - Reglas de seguridad de Firestore
- `firestore.indexes.json` - Índices de Firestore
- `capacitor.config.js` - Configuración de Capacitor

### Documentación

- `docs/FIREBASE.md` - Configuración y uso de Firebase
- `docs/CAPACITOR_SETUP.md` - Setup de Capacitor para móvil
- `docs/COMPONENTS.md` - Documentación de componentes

## 📦 Scripts Disponibles

- `pnpm dev` - Inicia servidor de desarrollo
- `pnpm build` - Construye para producción
- `pnpm preview` - Previsualiza build de producción
- `pnpm deploy` - Build y deploy a Firebase Hosting
- `pnpm firebase:deploy` - Deploy completo de Firebase
- `pnpm firebase:deploy:hosting` - Deploy solo de hosting
- `pnpm firebase:deploy:firestore` - Deploy de Firestore
- `pnpm cap:sync` - Sincroniza con Capacitor
- `pnpm cap:open:android` - Abre proyecto Android
- `pnpm cap:open:ios` - Abre proyecto iOS

## 🏗️ Arquitectura

El proyecto sigue **Atomic Design**:

- **atoms/** - Componentes básicos (Button, Input, Icon)
- **molecules/** - Composiciones simples (Card, AppBar)
- **organisms/** - Secciones complejas (Header, Sidebar)
- **templates/** - Estructuras de página
- **pages/** - Páginas con lógica y datos

## 🧭 Router

Router personalizado sin dependencias ubicado en `src/lib/router.js`. Ver `.cursorrules` para más detalles.

## 📝 Convenciones de Commit

Los commits siguen el estándar **Conventional Commits** en español:

- `feat(ámbito): descripción` - Nueva funcionalidad
- `fix(ámbito): descripción` - Corrección de bug
- `docs(ámbito): descripción` - Documentación
- `refactor(ámbito): descripción` - Refactorización
- `chore(ámbito): descripción` - Tareas de mantenimiento

Ejemplo: `feat(auth): agregar página de login`
