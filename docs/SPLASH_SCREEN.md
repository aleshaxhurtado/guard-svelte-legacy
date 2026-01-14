# Splash Screen - Configuración

Guía para configurar la pantalla de inicio (splash screen) en las aplicaciones nativas de Android e iOS.

## Configuración General

La configuración del splash screen está en `capacitor.config.json`:

```json
{
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 2000,
      "launchAutoHide": true,
      "backgroundColor": "#0C0E11",
      "showSpinner": false,
      "spinnerColor": "#ffffff",
      "androidSplashResourceName": "splash",
      "androidScaleType": "CENTER_CROP",
      "splashFullScreen": true,
      "splashImmersive": false,
      "iosSpinnerStyle": "small",
      "androidSpinnerStyle": "large"
    }
  }
}
```

## Opciones Disponibles

| Opción | Tipo | Descripción |
|--------|------|-------------|
| `launchShowDuration` | number | Duración en milisegundos (default: 500) |
| `launchAutoHide` | boolean | Ocultar automáticamente después de la duración |
| `backgroundColor` | string | Color de fondo en formato hex (#RRGGBB) |
| `showSpinner` | boolean | Mostrar spinner de carga |
| `spinnerColor` | string | Color del spinner en formato hex |
| `splashFullScreen` | boolean | Ocultar la status bar durante el splash |
| `splashImmersive` | boolean | Modo inmersivo (oculta status bar y navigation bar) |

### Opciones Android

| Opción | Tipo | Descripción |
|--------|------|-------------|
| `androidSplashResourceName` | string | Nombre del recurso drawable (default: "splash") |
| `androidScaleType` | string | Cómo escalar la imagen |
| `androidSpinnerStyle` | string | Estilo del spinner |

**Valores de `androidScaleType`:**
- `CENTER` - Centra la imagen sin escalar
- `CENTER_CROP` - Escala manteniendo proporción, recorta si es necesario
- `CENTER_INSIDE` - Escala para que quepa dentro, sin recortar
- `FIT_CENTER` - Escala para que quepa, centrado
- `FIT_XY` - Escala para llenar (puede distorsionar)

**Valores de `androidSpinnerStyle`:**
- `horizontal`
- `small`
- `large` (default)
- `inverse`
- `smallInverse`
- `largeInverse`

### Opciones iOS

| Opción | Tipo | Descripción |
|--------|------|-------------|
| `iosSpinnerStyle` | string | Estilo del spinner: `large` o `small` |

## Agregar Imágenes del Splash Screen

### Android

1. Crea la imagen `splash.png` en diferentes resoluciones
2. Colócalas en las carpetas correspondientes:

```
android/app/src/main/res/
├── drawable/splash.png           (default)
├── drawable-mdpi/splash.png      (320x480)
├── drawable-hdpi/splash.png      (480x800)
├── drawable-xhdpi/splash.png     (720x1280)
├── drawable-xxhdpi/splash.png    (1080x1920)
├── drawable-xxxhdpi/splash.png   (1440x2560)
```

**Tamaños recomendados:**

| Densidad | Tamaño recomendado |
|----------|-------------------|
| mdpi | 320 x 480 px |
| hdpi | 480 x 800 px |
| xhdpi | 720 x 1280 px |
| xxhdpi | 1080 x 1920 px |
| xxxhdpi | 1440 x 2560 px |

### iOS

1. Abre el proyecto en Xcode:
   ```bash
   pnpm run cap:open:ios
   ```

2. En el navegador de archivos, ve a:
   ```
   App → App → Assets.xcassets
   ```

3. Haz clic derecho → "New Image Set" → Nómbralo "Splash"

4. Arrastra las imágenes para cada escala:
   - 1x: Imagen base
   - 2x: Imagen al doble de resolución
   - 3x: Imagen al triple de resolución

**Tamaños recomendados para iOS:**

| Escala | Tamaño recomendado |
|--------|-------------------|
| 1x | 375 x 667 px |
| 2x | 750 x 1334 px |
| 3x | 1125 x 2001 px |

## Control Programático

Puedes controlar el splash screen desde tu código JavaScript:

### Importar funciones

```javascript
import { hideSplashScreen, showSplashScreen } from './lib/capacitor.js';
```

### Ocultar splash screen manualmente

Útil cuando necesitas esperar a que carguen datos antes de mostrar la app:

```javascript
// En capacitor.config.json, establece:
// "launchAutoHide": false

// Luego en tu código, cuando estés listo:
await hideSplashScreen();
```

### Mostrar splash screen

```javascript
await showSplashScreen();
```

## Ejemplos de Configuración

### Splash simple con color sólido

```json
{
  "SplashScreen": {
    "launchShowDuration": 1000,
    "launchAutoHide": true,
    "backgroundColor": "#0C0E11",
    "showSpinner": false
  }
}
```

### Splash con spinner de carga

```json
{
  "SplashScreen": {
    "launchShowDuration": 3000,
    "launchAutoHide": true,
    "backgroundColor": "#0C0E11",
    "showSpinner": true,
    "spinnerColor": "#ffffff",
    "androidSpinnerStyle": "large",
    "iosSpinnerStyle": "large"
  }
}
```

### Splash controlado manualmente

```json
{
  "SplashScreen": {
    "launchAutoHide": false,
    "backgroundColor": "#0C0E11",
    "showSpinner": true,
    "spinnerColor": "#ffffff"
  }
}
```

```javascript
// En tu App.svelte o componente principal
import { hideSplashScreen } from './lib/capacitor.js';

// Después de cargar datos iniciales
async function initializeApp() {
  await loadUserData();
  await loadConfiguration();
  
  // Ocultar splash cuando todo esté listo
  await hideSplashScreen();
}

initializeApp();
```

### Splash inmersivo (pantalla completa sin barras)

```json
{
  "SplashScreen": {
    "launchShowDuration": 2000,
    "launchAutoHide": true,
    "backgroundColor": "#0C0E11",
    "splashFullScreen": true,
    "splashImmersive": true
  }
}
```

## Después de Cambiar la Configuración

Cada vez que modifiques `capacitor.config.json`, sincroniza los cambios:

```bash
pnpm run cap:sync
```

## Troubleshooting

### La imagen no aparece
- Verifica que el nombre del archivo coincida con `androidSplashResourceName`
- Asegúrate de que la imagen esté en formato PNG
- Ejecuta `pnpm run cap:sync` después de agregar imágenes

### El splash no se oculta
- Verifica que `launchAutoHide` sea `true`
- Si usas control manual, asegúrate de llamar `hideSplashScreen()`

### El spinner no aparece
- Verifica que `showSpinner` sea `true`
- Asegúrate de que `spinnerColor` tenga contraste con `backgroundColor`
