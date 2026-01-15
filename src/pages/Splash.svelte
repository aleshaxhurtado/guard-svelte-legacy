<script>
  // Transitions
  import { scaleIn } from '@transitions';
  
  // Assets
  import splashLogo from '@assets/splash-logo.png';
  
  // Services
  import { goto } from '@lib/router.js';
  import { checkAuth } from '@services';

  let showLogo = false;

  // Mostrar logo con animación después de un momento
  setTimeout(() => {
    showLogo = true;
  }, 100);

  // Verificar autenticación y redirigir
  async function init() {
    // Esperar mínimo 2 segundos para mostrar splash
    const [authResult] = await Promise.all([
      checkAuth(),
      new Promise(resolve => setTimeout(resolve, 2000))
    ]);

    // Redirigir según estado de auth
    if (authResult.authenticated) {
      goto('/home');
    } else {
      goto('/onboarding');
    }
  }

  init();
</script>

<div class="splash">
  {#if showLogo}
    <img 
      src={splashLogo} 
      alt="Condaty Guardia" 
      class="logo" 
      in:scaleIn={{ duration: 500, start: 0.7 }}
    />
  {/if}
</div>

<style>
  .splash {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100vh;
    background-color: #0C0E11;
  }

  .logo {
    width: 70%;
    max-width: 400px;
    height: auto;
  }
</style>
