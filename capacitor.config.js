const config = {
  appId: 'com.testly.admin',
  appName: 'testly-admin',
  webDir: 'dist',
  
  // Configuración del servidor
  server: {
    androidScheme: 'https'
  },
  
  // Plugins de Capacitor
  plugins: {
    // Status Bar
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#0C0E11'
    },
    
    // Keyboard
    Keyboard: {
      resize: 'body',
      resizeOnFullScreen: true
    }
  },
  
  // Configuración Android
  android: {
    backgroundColor: '#0C0E11',
    // Permitir que la app se dibuje detrás de las barras del sistema
    allowMixedContent: true
  },
  
  // Configuración iOS
  ios: {
    backgroundColor: '#0C0E11',
    contentInset: 'automatic'
  }
};

export default config;
