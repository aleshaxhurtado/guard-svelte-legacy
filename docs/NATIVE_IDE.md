# Abrir Proyectos en IDEs Nativos

Guía para abrir y trabajar con los proyectos nativos de Android e iOS.

## Requisitos Previos

### Para Android
- [Android Studio](https://developer.android.com/studio) instalado
- Android SDK configurado
- Un emulador configurado o dispositivo físico conectado

### Para iOS (solo macOS)
- [Xcode](https://apps.apple.com/app/xcode/id497799835) instalado desde la App Store
- Command Line Tools de Xcode instalados
- Un simulador configurado o dispositivo físico conectado

## Abrir en Android Studio

```bash
pnpm run cap:open:android
```

Esto abrirá el proyecto de Android en Android Studio.

### Primera vez

1. Android Studio sincronizará Gradle automáticamente
2. Espera a que termine la indexación (puede tomar unos minutos)
3. Si pide actualizar Gradle, acepta la actualización

### Ejecutar en emulador

1. Selecciona un emulador en el menú desplegable de dispositivos
2. Haz clic en el botón ▶️ (Run)
3. Espera a que compile y se instale la app

### Ejecutar en dispositivo físico

1. Conecta tu dispositivo Android por USB
2. Habilita "Depuración USB" en las opciones de desarrollador del dispositivo
3. Selecciona tu dispositivo en el menú desplegable
4. Haz clic en ▶️ (Run)

## Abrir en Xcode

```bash
pnpm run cap:open:ios
```

Esto abrirá el proyecto de iOS en Xcode.

### Primera vez

1. Xcode cargará el proyecto y sus dependencias
2. Espera a que termine la indexación

### Configurar Signing (Firma)

Para ejecutar en un dispositivo físico necesitas configurar la firma:

1. Selecciona el proyecto "App" en el navegador de archivos
2. Ve a la pestaña "Signing & Capabilities"
3. Selecciona tu Team (cuenta de desarrollador)
4. Xcode generará automáticamente los perfiles de provisión

### Ejecutar en simulador

1. Selecciona un simulador en el menú desplegable (ej: "iPhone 15")
2. Haz clic en ▶️ (Run) o presiona `Cmd + R`
3. El simulador se abrirá y la app se instalará

### Ejecutar en dispositivo físico

1. Conecta tu iPhone/iPad por USB
2. Confía en la computadora cuando el dispositivo lo solicite
3. Selecciona tu dispositivo en el menú desplegable
4. Haz clic en ▶️ (Run)

## Flujo de Desarrollo

### Desarrollo rápido (Hot Reload)

Para desarrollo rápido sin recompilar el proyecto nativo:

1. Ejecuta el servidor de desarrollo:
   ```bash
   pnpm run dev
   ```

2. En `capacitor.config.json`, agrega temporalmente:
   ```json
   {
     "server": {
       "url": "http://TU_IP_LOCAL:5173",
       "cleartext": true
     }
   }
   ```

3. Sincroniza y ejecuta:
   ```bash
   pnpm run cap:sync
   ```

4. Los cambios en tu código se reflejarán automáticamente en la app

**⚠️ Importante:** Remueve la configuración de `server.url` antes de hacer un build de producción.

### Build de producción

1. Compila tu aplicación web:
   ```bash
   pnpm run build
   ```

2. Sincroniza con los proyectos nativos:
   ```bash
   pnpm run cap:sync
   ```

3. Abre el IDE y ejecuta:
   ```bash
   # Android
   pnpm run cap:open:android
   
   # iOS
   pnpm run cap:open:ios
   ```

### Scripts de conveniencia

El proyecto incluye scripts para build + sync:

```bash
# Build y sync para Android
pnpm run cap:build:android

# Build y sync para iOS
pnpm run cap:build:ios
```

## Generar APK/IPA para Distribución

### Android (APK/AAB)

1. Abre Android Studio: `pnpm run cap:open:android`
2. Ve a **Build → Generate Signed Bundle / APK**
3. Selecciona "APK" o "Android App Bundle"
4. Configura o crea un keystore para firmar la app
5. Selecciona "release" como build variant
6. El archivo se generará en `android/app/release/`

### iOS (IPA)

1. Abre Xcode: `pnpm run cap:open:ios`
2. Ve a **Product → Archive**
3. Espera a que termine la compilación
4. En el Organizer, selecciona tu archivo
5. Haz clic en "Distribute App"
6. Sigue los pasos según el método de distribución (App Store, Ad Hoc, etc.)

## Troubleshooting

### Android Studio no encuentra el SDK

1. Ve a **File → Project Structure → SDK Location**
2. Verifica que la ruta del Android SDK sea correcta
3. Si no está configurado, descarga el SDK desde **Tools → SDK Manager**

### Xcode: "No signing certificate"

1. Ve a **Xcode → Preferences → Accounts**
2. Agrega tu Apple ID
3. Vuelve al proyecto y selecciona tu Team en Signing & Capabilities

### La app no refleja los cambios

Asegúrate de ejecutar sync después de hacer cambios:

```bash
pnpm run build && pnpm run cap:sync
```

### Error de Gradle en Android

```bash
cd android && ./gradlew clean && cd ..
pnpm run cap:sync
```

### Error de CocoaPods en iOS

```bash
cd ios/App && pod install --repo-update && cd ../..
pnpm run cap:sync
```

## Comandos Útiles

| Comando | Descripción |
|---------|-------------|
| `pnpm run cap:sync` | Sincroniza código web con proyectos nativos |
| `pnpm run cap:open:android` | Abre en Android Studio |
| `pnpm run cap:open:ios` | Abre en Xcode |
| `pnpm run cap:build:android` | Build + sync para Android |
| `pnpm run cap:build:ios` | Build + sync para iOS |
