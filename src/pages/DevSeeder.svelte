<script>
  // Layouts
  import { Scaffold, Column, Row, Scrollable, SizedBox } from '@layouts';
  
  // Atoms
  import { Text, Button } from '@atoms';
  
  // Services
  import { goto } from '@lib/router.js';
  import { login, checkAuth, isAuthenticated } from '@services';
  import { getAccesses, confirmAccess } from '@services';
  import { debugLog } from '@lib/config.js';

  // Estado
  let email = '';
  let password = '';
  let loading = false;
  let message = '';
  let messageType = 'info';
  let authData = null;
  let accessesData = null;

  // Probar login
  async function handleTestLogin() {
    if (!email || !password) {
      showMessage('Ingresa email y password', 'error');
      return;
    }
    
    loading = true;
    message = '';
    
    try {
      debugLog('DevSeeder', 'Probando login...');
      const result = await login(email, password);
      debugLog('DevSeeder', 'Resultado login:', result);
      
      if (result.success) {
        showMessage('Login exitoso!', 'success');
        authData = result;
      } else {
        showMessage(result.error, 'error');
      }
    } catch (error) {
      debugLog('DevSeeder', 'Error:', error);
      showMessage(error.message, 'error');
    }
    
    loading = false;
  }

  // Probar checkAuth (guard-iam)
  async function handleTestIam() {
    loading = true;
    message = '';
    
    try {
      debugLog('DevSeeder', 'Probando /guard-iam...');
      const result = await checkAuth();
      debugLog('DevSeeder', 'Resultado IAM:', result);
      
      if (result.authenticated) {
        showMessage('Token válido!', 'success');
        authData = result;
      } else {
        showMessage('No autenticado', 'error');
      }
    } catch (error) {
      debugLog('DevSeeder', 'Error:', error);
      showMessage(error.message, 'error');
    }
    
    loading = false;
  }

  // Probar accesos
  async function handleTestAccesses() {
    loading = true;
    message = '';
    
    try {
      debugLog('DevSeeder', 'Probando /accesses?fullType=P...');
      const result = await getAccesses({ fullType: 'P' });
      debugLog('DevSeeder', 'Resultado accesos:', result);
      
      accessesData = result;
      showMessage(`${result.length} accesos obtenidos`, 'success');
    } catch (error) {
      debugLog('DevSeeder', 'Error:', error);
      showMessage(error.message, 'error');
    }
    
    loading = false;
  }

  // Mostrar mensaje temporal
  function showMessage(text, type) {
    message = text;
    messageType = type;
    setTimeout(() => {
      message = '';
    }, 5000);
  }

  // Volver al home
  function handleBack() {
    goto('/home');
  }
</script>

<Scaffold>
  <Scrollable>
    <Column gap="16px" padding="24px">
      <!-- Header -->
      <Row justify="space-between" align="center">
        <Text size="24px" weight="700" color="var(--color-neutral-100)">
          API Tester
        </Text>
        <Button variant="ghost" size="small" onClick={handleBack}>
          Cerrar
        </Button>
      </Row>

      <Text size="14px" color="var(--color-neutral-400)">
        Herramienta para probar la API de Laravel
      </Text>

      <SizedBox height="8px" />

      <!-- Test Login -->
      <div class="card">
        <Text size="12px" weight="600" color="var(--color-neutral-400)">
          TEST LOGIN
        </Text>
        <SizedBox height="12px" />
        
        <Column gap="12px">
          <input 
            type="email" 
            placeholder="Email" 
            bind:value={email}
            class="input"
          />
          <input 
            type="password" 
            placeholder="Password" 
            bind:value={password}
            class="input"
          />
          <Button 
            variant="primary" 
            size="medium" 
            fullWidth={true} 
            onClick={handleTestLogin}
            disabled={loading}
          >
            {loading ? 'Probando...' : 'Probar Login'}
          </Button>
        </Column>
      </div>

      <!-- Test IAM -->
      <div class="card">
        <Text size="12px" weight="600" color="var(--color-neutral-400)">
          TEST /guard-iam
        </Text>
        <SizedBox height="12px" />
        
        <Button 
          variant="secondary" 
          size="medium" 
          fullWidth={true} 
          onClick={handleTestIam}
          disabled={loading}
        >
          Verificar Token
        </Button>
      </div>

      <!-- Test Accesses -->
      <div class="card">
        <Text size="12px" weight="600" color="var(--color-neutral-400)">
          TEST /accesses
        </Text>
        <SizedBox height="12px" />
        
        <Button 
          variant="secondary" 
          size="medium" 
          fullWidth={true} 
          onClick={handleTestAccesses}
          disabled={loading}
        >
          Obtener Accesos (fullType=P)
        </Button>
      </div>

      <!-- Mensaje -->
      {#if message}
        <div class="message {messageType}">
          <Text size="14px" color="inherit">{message}</Text>
        </div>
      {/if}

      <!-- Resultado Auth -->
      {#if authData}
        <div class="card">
          <Text size="12px" weight="600" color="var(--color-neutral-400)">
            RESULTADO AUTH
          </Text>
          <SizedBox height="8px" />
          <pre class="json">{JSON.stringify(authData, null, 2)}</pre>
        </div>
      {/if}

      <!-- Resultado Accesses -->
      {#if accessesData}
        <div class="card">
          <Text size="12px" weight="600" color="var(--color-neutral-400)">
            RESULTADO ACCESSES ({accessesData.length})
          </Text>
          <SizedBox height="8px" />
          <pre class="json">{JSON.stringify(accessesData.slice(0, 3), null, 2)}</pre>
          {#if accessesData.length > 3}
            <Text size="12px" color="var(--color-neutral-500)">
              ... y {accessesData.length - 3} más
            </Text>
          {/if}
        </div>
      {/if}

      <SizedBox height="24px" />
    </Column>
  </Scrollable>
</Scaffold>

<style>
  .card {
    background: var(--color-neutral-900);
    border: 1px solid var(--color-neutral-800);
    border-radius: 12px;
    padding: 16px;
  }

  .input {
    width: 100%;
    padding: 12px;
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    border-radius: 8px;
    color: var(--color-neutral-100);
    font-size: 14px;
  }

  .input::placeholder {
    color: var(--color-neutral-500);
  }

  .message {
    padding: 12px 16px;
    border-radius: 8px;
    text-align: center;
  }

  .message.success {
    background: var(--color-success-500);
    color: white;
  }

  .message.error {
    background: var(--color-error-500);
    color: white;
  }

  .message.info {
    background: var(--color-neutral-700);
    color: var(--color-neutral-200);
  }

  .json {
    background: var(--color-neutral-800);
    border-radius: 8px;
    padding: 12px;
    font-size: 11px;
    color: var(--color-neutral-300);
    overflow-x: auto;
    white-space: pre-wrap;
    word-break: break-all;
    max-height: 300px;
    overflow-y: auto;
  }
</style>
