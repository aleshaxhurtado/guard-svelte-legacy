<script>
  import Scaffold from '@layout/Scaffold.svelte';
  import Column from '@layout/Column.svelte';
  import Row from '@layout/Row.svelte';
  import Center from '@layout/Center.svelte';
  import Expanded from '@layout/Expanded.svelte';
  import Padding from '@layout/Padding.svelte';
  import SizedBox from '@layout/SizedBox.svelte';
  
  import AppBar from '@molecules/AppBar.svelte';
  import Card from '@molecules/Card.svelte';
  
  import Text from '@atoms/Text.svelte';
  import Button from '@atoms/Button.svelte';
  import Icon from '@atoms/Icon.svelte';
  
  import { goto, goBack } from '../lib/router.js';
  import { login } from '@services/auth.js';

  // Estado del formulario
  let email = '';
  let password = '';
  let error = '';
  let loading = false;

  // Función para manejar el login
  async function handleLogin() {
    if (!email || !password) {
      error = 'Por favor completa todos los campos';
      return;
    }

    loading = true;
    error = '';

    const result = await login(email, password);

    if (result.success) {
      goto('/home');
    } else {
      error = result.error;
    }

    loading = false;
  }
</script>

<Scaffold useSafeArea={false}>
  <!-- AppBar -->
  <div class="app-bar-wrapper">
    <AppBar centerTitle={true}>
      <div slot="leading">
        <button class="back-button" on:click={goBack}>
          <Icon name="arrow-left" size="24px" color="var(--color-neutral-100)" />
        </button>
      </div>
      <span slot="title">Login</span>
    </AppBar>
  </div>
  
  <!-- Contenido -->
  <Expanded>
    <Center>
      <Padding horizontal="24px">
        <Card elevation={2} padding="32px">
          <Column gap="24px" align="center">
            
            <div class="logo">
              <Icon name="user" size="48px" color="var(--color-brand-primary)" />
            </div>
            
            <Column gap="8px" align="center">
              <Text size="24px" weight="600" align="center">
                Iniciar Sesión
              </Text>
              <Text size="14px" color="var(--color-neutral-400)" align="center">
                Ingresa tus credenciales para continuar
              </Text>
            </Column>
            
            <SizedBox height="8px" />
            
            <!-- Campos de formulario -->
            <div class="input-field">
              <input 
                type="email" 
                placeholder="Email" 
                bind:value={email}
                disabled={loading}
              />
            </div>
            
            <div class="input-field">
              <input 
                type="password" 
                placeholder="Contraseña" 
                bind:value={password}
                disabled={loading}
              />
            </div>

            {#if error}
              <Text size="14px" color="var(--color-error)" align="center">
                {error}
              </Text>
            {/if}
            
            <SizedBox height="8px" />
            
            <Button 
              variant="primary" 
              fullWidth={true} 
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? 'Ingresando...' : 'Ingresar'}
            </Button>
            
            <Button variant="ghost" onClick={() => goto('/forgot-password')}>
              <Text size="14px" color="var(--color-neutral-400)">
                ¿Olvidaste tu contraseña?
              </Text>
            </Button>
            
          </Column>
        </Card>
      </Padding>
    </Center>
  </Expanded>
</Scaffold>

<style>
  .app-bar-wrapper {
    padding-top: var(--safe-area-top);
    background-color: var(--color-bg);
  }
  
  .back-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    transition: background-color 0.15s ease;
  }
  
  .back-button:hover {
    background-color: var(--color-surface-2);
  }
  
  .logo {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background-color: var(--color-surface-2);
  }
  
  .input-field {
    width: 100%;
  }
  
  .input-field input {
    width: 100%;
    padding: 14px 16px;
    font-size: 16px;
    color: var(--color-neutral-100);
    background-color: var(--color-surface-2);
    border: 1px solid var(--color-surface-3);
    border-radius: 8px;
    transition: border-color 0.2s ease;
  }
  
  .input-field input::placeholder {
    color: var(--color-neutral-400);
  }
  
  .input-field input:focus {
    border-color: var(--color-brand-primary);
  }
</style>
