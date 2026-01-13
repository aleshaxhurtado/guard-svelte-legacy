// Router minimalista usando solo History API nativo
// Funciones simples: goto() y goBack()

let currentRoute = '/';
let routes = {};
let currentComponent = null;

// Función para navegar a una ruta
export function goto(route) {
  if (route === currentRoute) return;
  
  currentRoute = route;
  window.history.pushState({ route }, '', route);
  
  // Buscar el componente para esta ruta
  const component = routes[route];
  if (component) {
    currentComponent = component;
    // Disparar evento para que App.svelte se actualice
    window.dispatchEvent(new CustomEvent('routechange', { detail: { route, component } }));
  }
}

// Función para volver atrás
export function goBack() {
  window.history.back();
}

// Función para registrar rutas
export function setRoutes(newRoutes) {
  routes = newRoutes;
  
  // Inicializar con la ruta actual sin disparar evento
  const initialRoute = window.location.pathname || '/';
  currentRoute = initialRoute;
  const component = routes[initialRoute];
  if (component) {
    currentComponent = component;
  }
}

// Inicializar el router
export function initRouter() {
  // Escuchar cambios del historial (botón atrás/adelante del navegador)
  window.addEventListener('popstate', (event) => {
    const route = event.state?.route || window.location.pathname || '/';
    currentRoute = route;
    
    const component = routes[route];
    if (component) {
      currentComponent = component;
      window.dispatchEvent(new CustomEvent('routechange', { detail: { route, component } }));
    }
  });
  
  // Manejar clicks en enlaces
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[data-router-link]');
    if (link) {
      event.preventDefault();
      const href = link.getAttribute('href');
      goto(href);
    }
  });
}

// Obtener la ruta actual
export function getCurrentRoute() {
  return currentRoute;
}

// Obtener el componente actual
export function getCurrentComponent() {
  return currentComponent;
}
