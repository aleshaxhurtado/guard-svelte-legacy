<script>
  import { goto } from '../lib/router.js';
  import { scaleIn } from '@transitions';
  import splashLogo from '@assets/splash-logo.png';

  let showLogo = false;

  // Mostrar logo con animación después de un momento
  setTimeout(() => {
    showLogo = true;
  }, 100);

  // Navegar a home después de 3 segundos
  setTimeout(() => {
    goto('/home');
  }, 3000);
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
