# Configuración de Capacitor

Este proyecto está configurado para funcionar tanto en web como en aplicaciones móviles (Android e iOS) usando Capacitor.

## Instalación

1. **Instalar dependencias:**
```bash
pnpm install
```

2. **Agregar plataformas móviles:**

Para Android:
```bash
pnpm run cap:add:android
```

Para iOS (solo en macOS):
```bash
pnpm run cap:add:ios
```

## Desarrollo

### Desarrollo Web
```bash
pnpm run dev
```

### Desarrollo Móvil

1. **Construir la aplicación web:**
```bash
pnpm run build
```

2. **Sincronizar con las plataformas móviles:**
```bash
pnpm run cap:sync
```

3. **Abrir en Android Studio o Xcode:**
```bash
# Android
pnpm run cap:open:android

# iOS
pnpm run cap:open:ios
```

## Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `pnpm run dev` | Servidor de desarrollo |
| `pnpm run build` | Build de producción |
| `pnpm run cap:sync` | Sincroniza código web con móvil |
| `pnpm run cap:add:android` | Agrega plataforma Android |
| `pnpm run cap:add:ios` | Agrega plataforma iOS |
| `pnpm run cap:open:android` | Abre en Android Studio |
| `pnpm run cap:open:ios` | Abre en Xcode |
| `pnpm run cap:build:android` | Build + sync para Android |
| `pnpm run cap:build:ios` | Build + sync para iOS |

## Plugins Instalados

- **@capacitor/status-bar**: Control de la barra de estado
- **@capacitor/keyboard**: Manejo del teclado virtual

## Safe Areas

El proyecto incluye soporte automático para safe areas (notch, home indicator, etc.):

```css
/* Variables disponibles */
var(--safe-area-top)
var(--safe-area-bottom)
var(--safe-area-left)
var(--safe-area-right)
```

## Status Bar

La status bar se configura automáticamente al iniciar la app. Puedes cambiarla dinámicamente:

```javascript
import { setStatusBarColor } from '@lib/capacitor.js';

// Cambiar color
await setStatusBarColor('#000000', 'DARK');
```

## Notas Importantes

- La aplicación funciona perfectamente en web sin cambios adicionales
- Las safe areas funcionan tanto en web (con `viewport-fit=cover`) como en móvil
- El directorio `dist` contiene el build de producción que Capacitor usa
- Las plataformas móviles (`android` e `ios`) están en `.gitignore` y se generan localmente
