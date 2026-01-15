<script>
  // Layouts
  import { Scaffold, Stack, Positioned, Column } from '@layouts';
  
  // Atoms
  import { Button } from '@atoms';
  
  // Services
  import { goto } from '@lib/router.js';

  // Assets
  import heroImage from '@assets/guard-example.png';
  import logo from '@assets/welcome-logo-guard.svg';

  // Navegación
  function handleStart() {
    goto('/login');
  }
</script>

<Scaffold useSafeArea={false}>
  <div class="onboarding">
    <Stack>
      <!-- Imagen Hero -->
      <div class="hero-container">
        <img 
          src={heroImage} 
          alt="Guardia de seguridad" 
          class="hero-image"
        />
      </div>
      
      <!-- Overlay con gradiente y contenido -->
      <Positioned bottom="0" left="0" right="0">
        <div class="content-overlay">
          <Column gap="40px" align="center" padding="16px">
            
            <img src={logo} alt="Condaty Guardia" class="logo" />
            
            <!-- Botón CTA -->
            <div class="button-container">
              <Button variant="primary" fullWidth={true} size="large" onClick={handleStart}>
                Comenzar
              </Button>
            </div>
            
            <!-- Términos y condiciones -->
            <div class="terms-text">
              <span>Al iniciar sesión aceptas los </span>
              <a href="/terms" class="terms-link" data-router-link>términos y condiciones</a>
              <br />
              <span>y nuestras </span>
              <a href="/privacy" class="terms-link" data-router-link>políticas de privacidad</a>
            </div>
            
          </Column>
        </div>
      </Positioned>
    </Stack>
  </div>
</Scaffold>

<style>
  .onboarding {
    width: 100%;
    height: 100%;
  }

  .hero-container {
    width: 100%;
    padding: 8px;
    padding-bottom: 0;
  }

  .hero-image {
    width: 100%;
    height: auto;
    max-height: 60vh;
    object-fit: cover;
    object-position: top center;
    border-radius: 28px 28px 0 0;
    mask-image: linear-gradient(
      to bottom,
      black 0%,
      black 60%,
      transparent 100%
    );
    -webkit-mask-image: linear-gradient(
      to bottom,
      black 0%,
      black 60%,
      transparent 100%
    );
  }

  .content-overlay {
    background: linear-gradient(
      to bottom,
      transparent 0%,
      var(--color-neutral-900) 25%,
      var(--color-neutral-900) 100%
    );
    padding-bottom: 32px;
  }

  .logo {
    max-width: 100%;
    width: 80%;
    height: auto;
  }

  .button-container {
    width: 100%;
    max-width: 400px;
  }

  .terms-text {
    font-size: 12px;
    color: #a2a2a2;
    text-align: center;
    line-height: 1.5;
  }

  .terms-link {
    color: var(--color-brand-primary);
    text-decoration: underline;
    text-decoration-skip-ink: none;
  }

  .terms-link:hover {
    opacity: 0.8;
  }
</style>
