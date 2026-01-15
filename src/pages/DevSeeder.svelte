<script>
  // Layouts
  import { Scaffold, Column, Row, Scrollable, SizedBox } from '@layouts';
  
  // Atoms
  import { Text, Button } from '@atoms';
  
  // Services
  import { goto } from '@lib/router.js';
  import { getCurrentUser, onAuthChange } from '@services';
  import { seedTestData, clearTestData, checkTestData, getSeedIds } from '@services';

  // Estado
  let user = null;
  let testData = null;
  let loading = true;
  let message = '';
  let messageType = 'info'; // 'info' | 'success' | 'error'

  // Escuchar cambios de auth para obtener el usuario
  onAuthChange((firebaseUser) => {
    user = firebaseUser;
    loadStatus();
  });

  // Cargar estado de datos de prueba
  async function loadStatus() {
    loading = true;
    testData = await checkTestData();
    loading = false;
  }

  // Crear datos de prueba
  async function handleSeed() {
    if (!user) {
      showMessage('Debes iniciar sesión primero', 'error');
      return;
    }
    
    loading = true;
    const result = await seedTestData(user.uid, user.email);
    
    if (result.success) {
      showMessage(result.message, 'success');
      await loadStatus();
    } else {
      showMessage(result.error, 'error');
    }
    loading = false;
  }

  // Borrar datos de prueba
  async function handleClear() {
    loading = true;
    const result = await clearTestData();
    
    if (result.success) {
      showMessage(result.message, 'success');
      await loadStatus();
    } else {
      showMessage(result.error, 'error');
    }
    loading = false;
  }

  // Restablecer (borrar y crear)
  async function handleReset() {
    loading = true;
    await clearTestData();
    const result = await seedTestData(user.uid, user.email);
    
    if (result.success) {
      showMessage('Datos restablecidos correctamente', 'success');
      await loadStatus();
    } else {
      showMessage(result.error, 'error');
    }
    loading = false;
  }

  // Mostrar mensaje temporal
  function showMessage(text, type) {
    message = text;
    messageType = type;
    setTimeout(() => {
      message = '';
    }, 3000);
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
          Dev Seeder
        </Text>
        <Button variant="ghost" size="small" onClick={handleBack}>
          Cerrar
        </Button>
      </Row>

      <Text size="14px" color="var(--color-neutral-400)">
        Herramienta para crear datos de prueba en Firestore
      </Text>

      <SizedBox height="8px" />

      <!-- Usuario actual -->
      <div class="card">
        <Text size="12px" weight="600" color="var(--color-neutral-400)">
          USUARIO ACTUAL
        </Text>
        <SizedBox height="8px" />
        
        {#if user}
          <Text size="14px" color="var(--color-neutral-100)">
            {user.email}
          </Text>
          <SizedBox height="4px" />
          <Text size="12px" color="var(--color-neutral-500)" family="monospace">
            UID: {user.uid}
          </Text>
        {:else}
          <Text size="14px" color="var(--color-error-400)">
            No hay sesión activa
          </Text>
        {/if}
      </div>

      <!-- Estado de datos -->
      <div class="card">
        <Text size="12px" weight="600" color="var(--color-neutral-400)">
          ESTADO DE DATOS DE PRUEBA
        </Text>
        <SizedBox height="12px" />

        {#if loading}
          <Text size="14px" color="var(--color-neutral-400)">
            Cargando...
          </Text>
        {:else if testData}
          <div class="status-grid">
            <div class="status-item">
              <div class="status-dot {testData.person ? 'active' : 'inactive'}"></div>
              <Text size="13px" color="var(--color-neutral-200)">Persona</Text>
            </div>
            <div class="status-item">
              <div class="status-dot {testData.condos?.length > 0 ? 'active' : 'inactive'}"></div>
              <Text size="13px" color="var(--color-neutral-200)">
                Condominios ({testData.condos?.length || 0})
              </Text>
            </div>
            <div class="status-item">
              <div class="status-dot {testData.assignments?.length > 0 ? 'active' : 'inactive'}"></div>
              <Text size="13px" color="var(--color-neutral-200)">
                Asignaciones ({testData.assignments?.length || 0})
              </Text>
            </div>
          </div>

          {#if testData.person}
            <SizedBox height="16px" />
            <div class="data-preview">
              <Text size="11px" weight="600" color="var(--color-neutral-500)">PERSONA</Text>
              <Text size="13px" color="var(--color-neutral-200)">{testData.person.name}</Text>
              <Text size="12px" color="var(--color-neutral-400)">{testData.person.email}</Text>
            </div>
          {/if}

          {#if testData.condos?.length > 0}
            <SizedBox height="12px" />
            <div class="data-preview">
              <Text size="11px" weight="600" color="var(--color-neutral-500)">CONDOMINIOS</Text>
              {#each testData.condos as condo}
                <Text size="13px" color="var(--color-neutral-200)">{condo.name}</Text>
              {/each}
            </div>
          {/if}

          {#if testData.assignments?.length > 0}
            <SizedBox height="12px" />
            <div class="data-preview">
              <Text size="11px" weight="600" color="var(--color-neutral-500)">ASIGNACIONES</Text>
              {#each testData.assignments as assignment}
                <Text size="13px" color="var(--color-neutral-200)">
                  {assignment.role} - {assignment.shift}
                  {#if assignment.company}
                    <span class="company">({assignment.company})</span>
                  {/if}
                </Text>
              {/each}
            </div>
          {/if}
        {/if}
      </div>

      <!-- Mensaje -->
      {#if message}
        <div class="message {messageType}">
          <Text size="14px" color="inherit">{message}</Text>
        </div>
      {/if}

      <!-- Acciones -->
      <div class="card">
        <Text size="12px" weight="600" color="var(--color-neutral-400)">
          ACCIONES
        </Text>
        <SizedBox height="12px" />

        <Column gap="12px">
          <Button 
            variant="primary" 
            size="medium" 
            fullWidth={true} 
            onClick={handleSeed}
            disabled={loading || !user || testData?.hasData}
          >
            Crear datos de prueba
          </Button>

          <Button 
            variant="secondary" 
            size="medium" 
            fullWidth={true} 
            onClick={handleReset}
            disabled={loading || !user}
          >
            Restablecer datos
          </Button>

          <Button 
            variant="ghost" 
            size="medium" 
            fullWidth={true} 
            onClick={handleClear}
            disabled={loading || !testData?.hasData}
          >
            Borrar datos de prueba
          </Button>
        </Column>
      </div>

      <!-- IDs de referencia -->
      <div class="card">
        <Text size="12px" weight="600" color="var(--color-neutral-400)">
          IDs DE DOCUMENTOS
        </Text>
        <SizedBox height="8px" />
        <div class="ids-list">
          {#each Object.entries(getSeedIds()) as [key, value]}
            <div class="id-row">
              <Text size="12px" color="var(--color-neutral-400)">{key}:</Text>
              <Text size="11px" color="var(--color-neutral-500)" family="monospace">{value}</Text>
            </div>
          {/each}
        </div>
      </div>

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

  .status-grid {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .status-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }

  .status-dot.active {
    background: var(--color-success-500);
  }

  .status-dot.inactive {
    background: var(--color-neutral-600);
  }

  .data-preview {
    background: var(--color-neutral-800);
    border-radius: 8px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .company {
    color: var(--color-neutral-400);
    font-size: 12px;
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

  .ids-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .id-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
</style>
