<script>
  import Center from '@layout/Center.svelte';
  import Scaffold from '@layout/Scaffold.svelte';
  import Login from '@pages/Login.svelte';
  import Home from '@pages/Home.svelte';
  import { setRoutes, initRouter, getCurrentComponent } from './lib/router.js';
  import { initApp } from './lib/capacitor.js';

  // Definir tus rutas aquí
  const routes = {
    '/': Home,
    '/login': Login,
    '/home': Home,
  };

  let currentComponent = null;
  let isReady = false;

  // Función para manejar cambios de ruta
  function handleRouteChange(event) {
    currentComponent = event.detail.component;
  }

  // Inicializar aplicación
  (async () => {
    // Inicializar Capacitor (status bar, keyboard, etc.)
    await initApp({
      statusBar: {
        style: 'DARK', // Iconos claros sobre fondo oscuro
        backgroundColor: '#0C0E11',
        overlay: true
      }
    });
    
    // Registrar rutas e inicializar router
    setRoutes(routes);
    initRouter();
    
    // Obtener componente inicial
    currentComponent = getCurrentComponent();
    isReady = true;
  })();

  // Escuchar cambios de ruta
  window.addEventListener('routechange', handleRouteChange);
</script>

{#if isReady && currentComponent}
  <svelte:component this={currentComponent} />
{:else}
  <Scaffold>
    <Center>
      <div class="loading">Cargando...</div>
    </Center>
  </Scaffold>
{/if}

<style>
  .loading {
    color: var(--color-neutral-400);
    font-size: 14px;
  }
</style>
