// ========================================
// Capacitor Helper - Inicialización de app móvil
// ========================================

import { Capacitor } from '@capacitor/core';

// Verificar si estamos en una plataforma nativa
export function isNative() {
  return Capacitor.isNativePlatform();
}

// Verificar plataforma específica
export function isAndroid() {
  return Capacitor.getPlatform() === 'android';
}

export function isIOS() {
  return Capacitor.getPlatform() === 'ios';
}

export function isWeb() {
  return Capacitor.getPlatform() === 'web';
}

// Configurar Status Bar
export async function setupStatusBar(options = {}) {
  if (!isNative()) return;
  
  try {
    const { StatusBar } = await import('@capacitor/status-bar');
    
    // Opciones por defecto
    const config = {
      style: options.style || 'DARK', // 'DARK' = iconos claros, 'LIGHT' = iconos oscuros
      backgroundColor: options.backgroundColor || '#0C0E11',
      overlay: options.overlay !== undefined ? options.overlay : true,
      ...options
    };
    
    // Configurar estilo (color de iconos)
    if (config.style === 'DARK') {
      await StatusBar.setStyle({ style: 'DARK' });
    } else {
      await StatusBar.setStyle({ style: 'LIGHT' });
    }
    
    // En Android, configurar color de fondo
    if (isAndroid()) {
      await StatusBar.setBackgroundColor({ color: config.backgroundColor });
    }
    
    // Overlay mode (la app se dibuja debajo de la status bar)
    if (config.overlay) {
      await StatusBar.setOverlaysWebView({ overlay: true });
    }
    
  } catch (error) {
    console.warn('StatusBar plugin not available:', error);
  }
}

// Configurar Keyboard
export async function setupKeyboard() {
  if (!isNative()) return;
  
  try {
    const { Keyboard } = await import('@capacitor/keyboard');
    
    // Configurar comportamiento del teclado
    if (isIOS()) {
      await Keyboard.setAccessoryBarVisible({ isVisible: false });
      await Keyboard.setScroll({ isDisabled: false });
    }
    
    // Escuchar eventos del teclado
    Keyboard.addListener('keyboardWillShow', (info) => {
      document.documentElement.style.setProperty('--keyboard-height', info.keyboardHeight + 'px');
      document.body.classList.add('keyboard-open');
    });
    
    Keyboard.addListener('keyboardWillHide', () => {
      document.documentElement.style.setProperty('--keyboard-height', '0px');
      document.body.classList.remove('keyboard-open');
    });
    
  } catch (error) {
    console.warn('Keyboard plugin not available:', error);
  }
}

// Configurar Splash Screen
export async function setupSplashScreen(options = {}) {
  if (!isNative()) return;
  
  try {
    const { SplashScreen } = await import('@capacitor/splash-screen');
    
    // El splash screen se muestra automáticamente al iniciar la app
    // Si launchAutoHide está en false, puedes controlarlo manualmente
    // Por defecto, se oculta automáticamente después de launchShowDuration
    
  } catch (error) {
    console.warn('SplashScreen plugin not available:', error);
  }
}

// Ocultar splash screen manualmente
export async function hideSplashScreen() {
  if (!isNative()) return;
  
  try {
    const { SplashScreen } = await import('@capacitor/splash-screen');
    await SplashScreen.hide();
  } catch (error) {
    console.warn('SplashScreen hide failed:', error);
  }
}

// Mostrar splash screen manualmente
export async function showSplashScreen() {
  if (!isNative()) return;
  
  try {
    const { SplashScreen } = await import('@capacitor/splash-screen');
    await SplashScreen.show({
      showDuration: 2000,
      autoHide: true
    });
  } catch (error) {
    console.warn('SplashScreen show failed:', error);
  }
}

// Inicialización completa de la app
export async function initApp(options = {}) {
  // Configurar CSS variable para plataforma
  document.documentElement.dataset.platform = Capacitor.getPlatform();
  
  // Solo en plataformas nativas
  if (isNative()) {
    await setupStatusBar(options.statusBar || {});
    await setupKeyboard();
    await setupSplashScreen(options.splashScreen || {});
    
    // Agregar clase para estilos específicos de móvil
    document.body.classList.add('native-app');
    
    if (isAndroid()) {
      document.body.classList.add('android');
    }
    
    if (isIOS()) {
      document.body.classList.add('ios');
    }
  }
  
  console.log('App initialized on:', Capacitor.getPlatform());
}

// Ocultar/mostrar status bar
export async function hideStatusBar() {
  if (!isNative()) return;
  
  try {
    const { StatusBar } = await import('@capacitor/status-bar');
    await StatusBar.hide();
  } catch (error) {
    console.warn('StatusBar hide failed:', error);
  }
}

export async function showStatusBar() {
  if (!isNative()) return;
  
  try {
    const { StatusBar } = await import('@capacitor/status-bar');
    await StatusBar.show();
  } catch (error) {
    console.warn('StatusBar show failed:', error);
  }
}

// Cambiar color de status bar dinámicamente
export async function setStatusBarColor(color, style = 'DARK') {
  if (!isNative()) return;
  
  try {
    const { StatusBar } = await import('@capacitor/status-bar');
    
    if (isAndroid()) {
      await StatusBar.setBackgroundColor({ color });
    }
    
    await StatusBar.setStyle({ style });
    
  } catch (error) {
    console.warn('StatusBar setColor failed:', error);
  }
}
