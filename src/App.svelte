<script>
  import Center from '@layout/Center.svelte';
  import Scaffold from '@layout/Scaffold.svelte';
  import Login from '@pages/Login.svelte';
  import Home from '@pages/Home.svelte';
  import Splash from '@pages/Splash.svelte';
  import { setRoutes, initRouter, getCurrentComponent, getNavigationDirection } from './lib/router.js';
  import { initApp } from './lib/capacitor.js';
  import { pushIn, pushOut, popIn, popOut } from '@transitions';

  // Definir tus rutas aquí
  const routes = {
    '/': Splash,
    '/splash': Splash,
    '/login': Login,
    '/home': Home,
  };

  let currentComponent = null;
  let currentPath = '/';
  let isReady = false;

  // Transiciones dinámicas según dirección (obtiene dirección del router en tiempo real)
  function transitionIn(node, params) {
    const dir = getNavigationDirection();
    if (dir === 'back') {
      return popIn(node, params);
    }
    return pushIn(node, params);
  }

  function transitionOut(node, params) {
    const dir = getNavigationDirection();
    if (dir === 'back') {
      return popOut(node, params);
    }
    return pushOut(node, params);
  }

  // Función para manejar cambios de ruta
  function handleRouteChange(event) {
    currentComponent = event.detail.component;
    currentPath = event.detail.path || window.location.pathname;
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
    currentPath = window.location.pathname;
    isReady = true;
  })();

  // Escuchar cambios de ruta
  window.addEventListener('routechange', handleRouteChange);
</script>

{#if isReady && currentComponent}
  {#key currentPath}
    <div class="page-container" in:transitionIn out:transitionOut>
      <svelte:component this={currentComponent} />
    </div>
  {/key}
{:else}
  <Scaffold>
    <Center>
      <div class="loading">Cargando...</div>
    </Center>
  </Scaffold>
{/if}

<style>
  .page-container {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
  }

  .loading {
    color: var(--color-neutral-400);
    font-size: 14px;
  }
</style>
