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
- **@capacitor/splash-screen**: Control de la pantalla de inicio (splash screen)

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

## Splash Screen

El splash screen se muestra automáticamente al iniciar la app nativa. La configuración está en `capacitor.config.js`:

```javascript
SplashScreen: {
  launchShowDuration: 2000,        // Duración en ms
  launchAutoHide: true,            // Ocultar automáticamente
  backgroundColor: '#0C0E11',      // Color de fondo
  showSpinner: false,              // Mostrar spinner
  androidSplashResourceName: 'splash',  // Nombre del recurso en Android
  splashFullScreen: true           // Pantalla completa
}
```

### Control Manual del Splash Screen

Puedes controlar el splash screen manualmente si necesitas ocultarlo después de cargar datos:

```javascript
import { hideSplashScreen, showSplashScreen } from '@lib/capacitor.js';

// Ocultar splash screen
await hideSplashScreen();

// Mostrar splash screen
await showSplashScreen();
```

### Agregar Imágenes de Splash Screen

**Android:**
- Agrega las imágenes en `android/app/src/main/res/drawable/` o en las carpetas `drawable-*` según la densidad (mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi)
- El nombre del recurso debe coincidir con `androidSplashResourceName` (por defecto: `splash`)

**iOS:**
- Abre el proyecto en Xcode
- Ve a `Assets.xcassets` > `LaunchImage`
- Agrega las imágenes para los diferentes tamaños de pantalla

## Notas Importantes

- La aplicación funciona perfectamente en web sin cambios adicionales
- Las safe areas funcionan tanto en web (con `viewport-fit=cover`) como en móvil
- El directorio `dist` contiene el build de producción que Capacitor usa
- Las plataformas móviles (`android` e `ios`) están en `.gitignore` y se generan localmente
