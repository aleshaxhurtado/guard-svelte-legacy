<script>
  // Layouts
  import { Scaffold, Column, SizedBox, Scrollable } from '@layouts';
  
  // Atoms
  import { Text, MaterialIcon } from '@atoms';
  
  // Molecules
  import { AppBar } from '@molecules';
  
  // Services
  import { goBack, goto } from '@lib/router.js';
  import { debugLog } from '@lib/config.js';
  import { getAccessById, confirmAccess, rejectAccess, markAccessExit } from '@services';

  // ========================================
  // Estado
  // ========================================
  let accessId = null;
  let access = null;
  let loading = true;
  let error = null;
  let accessMessages = null;
  
  // Obtener título según estado
  function getStatusTitle() {
    if (!access) return 'Detalle de Acceso';
    if (access.status === 'waiting') return 'Esperando aprobación';
    if (access.status === 'approved') return 'Aprobado';
    if (access.status === 'rejected') return 'Rechazado';
    if (access.status === 'inside') return 'Adentro';
    if (access.status === 'completed') return 'Completado';
    return 'Detalle de Acceso';
  }
  
  // Obtener lista de residentes/propietarios
  function getResidents() {
    if (!access || !access._raw) return [];
    
    const owner = access._raw.owner || {};
    const residents = [];
    
    // Agregar propietario principal
    if (owner.id) {
      residents.push({
        id: owner.id,
        name: [owner.name, owner.middle_name, owner.last_name, owner.mother_last_name].filter(Boolean).join(' '),
        role: 'Propietario',
        phone: owner.phone,
        avatar: owner.url_avatar
      });
    }
    
    // Agregar dependientes si existen (dptos_homeowner)
    // Esta información puede venir en diferentes estructuras según la API
    if (owner.dptos_homeowner && Array.isArray(owner.dptos_homeowner) && owner.dptos_homeowner.length > 0) {
      owner.dptos_homeowner.forEach(dependent => {
        if (dependent && dependent.id && dependent.id !== owner.id) {
          residents.push({
            id: dependent.id,
            name: [dependent.name, dependent.middle_name, dependent.last_name, dependent.mother_last_name].filter(Boolean).join(' '),
            role: 'Dependiente',
            phone: dependent.phone,
            avatar: dependent.url_avatar
          });
        }
      });
    }
    
    // Si no hay residentes, al menos mostrar el propietario principal
    if (residents.length === 0 && owner.id) {
      residents.push({
        id: owner.id,
        name: access.destination.residentName || [owner.name, owner.last_name].filter(Boolean).join(' '),
        role: 'Propietario',
        phone: owner.phone || access.destination.phone,
        avatar: owner.url_avatar
      });
    }
    
    return residents;
  }
  
  // Obtener texto de destino
  function getDestinationText() {
    if (!access) return '';
    const unitType = access.destination.unitType || '';
    const unit = access.destination.unit || '';
    return `Visita a ${unitType} ${unit}`.trim();
  }
  
  // Abrir WhatsApp
  function openWhatsApp(phone) {
    if (!phone) return;
    const cleanPhone = phone.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
  }
  
  // Obtener iniciales para avatar
  function getInitials(name) {
    if (!name) return '?';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  // ========================================
  // Obtener ID de la URL
  // ========================================
  function getAccessIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    // Si no está en query params, intentar del pathname
    if (!id) {
      const pathParts = window.location.pathname.split('/');
      const lastPart = pathParts[pathParts.length - 1];
      if (lastPart && lastPart !== 'access-detail') {
        return lastPart;
      }
    }
    
    return id;
  }

  // ========================================
  // Cargar acceso
  // ========================================
  async function loadAccess() {
    accessId = getAccessIdFromUrl();
    
    if (!accessId) {
      error = 'No se proporcionó un ID de acceso';
      loading = false;
      return;
    }
    
    debugLog('AccessDetail', 'Cargando acceso:', accessId);
    
    try {
      const result = await getAccessById(accessId);
      
      if (result) {
        access = result;
        // Los mensajes de aprobación/rechazo vienen en el response
        // Por ahora los ignoramos, pero podrían usarse para mostrar opciones
        debugLog('AccessDetail', 'Acceso cargado:', access);
      } else {
        error = 'No se encontró el acceso';
      }
    } catch (err) {
      debugLog('AccessDetail', 'Error al cargar acceso:', err.message);
      error = err.message || 'Error al cargar el acceso';
    } finally {
      loading = false;
    }
  }

  // Cargar al montar
  loadAccess();

  // ========================================
  // Handlers
  // ========================================
  async function handleConfirm(msgId = 4) {
    if (!access) return;
    
    loading = true;
    try {
      const result = await confirmAccess({
        accessId: access.id,
        msgId: msgId,
        obs: ''
      });
      
      if (result.success) {
        debugLog('AccessDetail', '✅ Acceso aprobado exitosamente');
        // Volver a Home después de aprobar
        setTimeout(() => {
          goto('/home');
        }, 500);
      } else {
        alert(`Error: ${result.error || 'Error al confirmar'}`);
      }
    } catch (err) {
      debugLog('AccessDetail', '❌ Error al aprobar:', err.message);
      alert(`Error: ${err.message}`);
    } finally {
      loading = false;
    }
  }
  
  async function handleRegisterEntry() {
    if (!access) return;
    
    loading = true;
    try {
      // Registrar ingreso es igual a confirmar/aprobar (marca como inside)
      const result = await confirmAccess({
        accessId: access.id,
        msgId: 4, // Aprobado por mensaje
        obs: ''
      });
      
      if (result.success) {
        debugLog('AccessDetail', '✅ Ingreso registrado exitosamente');
        // Volver a Home después de registrar ingreso
        setTimeout(() => {
          goto('/home');
        }, 500);
      } else {
        alert(`Error: ${result.error || 'Error al registrar ingreso'}`);
      }
    } catch (err) {
      debugLog('AccessDetail', '❌ Error al registrar ingreso:', err.message);
      alert(`Error: ${err.message}`);
    } finally {
      loading = false;
    }
  }

  async function handleReject(msgId = 5) {
    if (!access) return;
    
    loading = true;
    try {
      const result = await rejectAccess({
        accessId: access.id,
        msgId: msgId,
        obs: ''
      });
      
      if (result.success) {
        debugLog('AccessDetail', '✅ Acceso rechazado exitosamente');
        // Volver a Home después de rechazar
        setTimeout(() => {
          goto('/home');
        }, 500);
      } else {
        alert(`Error: ${result.error || 'Error al rechazar'}`);
      }
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      loading = false;
    }
  }

  async function handleExit() {
    if (!access) return;
    
    loading = true;
    try {
      const result = await markAccessExit(access.id);
      
      if (result.success) {
        // Recargar acceso para ver estado actualizado
        await loadAccess();
      } else {
        alert(`Error: ${result.error || 'Error al marcar salida'}`);
      }
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      loading = false;
    }
  }
</script>

<Scaffold useSafeArea={false}>
  <!-- AppBar -->
  <div class="app-bar-wrapper">
    <AppBar centerTitle={true}>
      <div slot="leading">
        <button class="back-button" on:click={goBack}>
          <MaterialIcon name="arrow_back" size="24px" color="var(--color-neutral-100)" />
        </button>
      </div>
      <span slot="title">{getStatusTitle()}</span>
    </AppBar>
  </div>
  
  <!-- Contenido -->
  <div class="content">
    {#if loading}
      <div class="loading-container">
        <Text size="16px" color="var(--color-neutral-400)">Cargando...</Text>
      </div>
    {:else if error}
      <div class="error-container">
        <MaterialIcon name="error" size="48px" color="#ff5252" />
        <SizedBox height="16px" />
        <Text size="16px" color="#ff5252">{error}</Text>
        <SizedBox height="24px" />
        <button class="retry-button" on:click={loadAccess}>
          <Text size="14px" weight="500" color="var(--color-neutral-100)">Reintentar</Text>
        </button>
      </div>
    {:else if access}
      <Scrollable>
        <Column gap="20px" padding="16px">
          
          <!-- Información del Visitante -->
          <div class="section">
            <Text size="18px" weight="600" color="var(--color-neutral-100)">
              Visitante
            </Text>
            <SizedBox height="12px" />
            <div class="visitor-card">
              <div class="avatar">
                {#if access.visitor.photo}
                  <img src={access.visitor.photo} alt={access.visitor.name} />
                {:else}
                  <div class="avatar-placeholder">
                    {getInitials(access.visitor.name)}
                  </div>
                {/if}
              </div>
              <div class="visitor-info">
                <Text size="16px" weight="600" color="var(--color-neutral-100)">
                  {access.visitor.name}
                </Text>
                <Text size="14px" color="var(--color-neutral-400)">
                  CI: {access.visitor.ci}
                </Text>
              </div>
            </div>
          </div>
          
          <!-- Lista de Residentes -->
          <div class="section">
            <Text size="18px" weight="600" color="var(--color-neutral-100)">
              {getDestinationText()}
            </Text>
            <SizedBox height="12px" />
            {#each getResidents() as resident}
              <div class="resident-card">
                <div class="avatar">
                  {#if resident.avatar}
                    <img src={resident.avatar} alt={resident.name} />
                  {:else}
                    <div class="avatar-placeholder">
                      {getInitials(resident.name)}
                    </div>
                  {/if}
                </div>
                <div class="resident-info">
                  <Text size="16px" weight="600" color="var(--color-neutral-100)">
                    {resident.name}
                  </Text>
                  <Text size="14px" color="var(--color-neutral-400)">
                    {resident.role}
                  </Text>
                </div>
                {#if resident.phone}
                  <button 
                    class="whatsapp-button" 
                    on:click={() => openWhatsApp(resident.phone)}
                  >
                    <MaterialIcon name="chat" size="20px" color="#ffffff" />
                    <Text size="12px" weight="500" color="#ffffff">Whatsapp</Text>
                  </button>
                {/if}
              </div>
            {/each}
          </div>
          
          <!-- Acciones según estado -->
          {#if access.status === 'waiting'}
            <div class="actions-section">
              <button 
                class="action-button confirm-button" 
                on:click={() => handleConfirm(4)}
                disabled={loading}
              >
                {#if loading}
                  <Text size="16px" weight="600" color="var(--color-neutral-900)">
                    Procesando...
                  </Text>
                {:else}
                  <Text size="16px" weight="600" color="var(--color-neutral-900)">
                    Aprobar
                  </Text>
                {/if}
              </button>
              <button 
                class="action-button reject-button" 
                on:click={() => handleReject(5)}
                disabled={loading}
              >
                {#if loading}
                  <Text size="16px" weight="600" color="var(--color-neutral-100)">
                    Procesando...
                  </Text>
                {:else}
                  <Text size="16px" weight="600" color="var(--color-neutral-100)">
                    Rechazar
                  </Text>
                {/if}
              </button>
            </div>
          {:else if access.status === 'approved'}
            <div class="actions-section">
              <button 
                class="action-button enter-button" 
                on:click={handleRegisterEntry}
                disabled={loading}
              >
                {#if loading}
                  <Text size="16px" weight="600" color="var(--color-neutral-900)">
                    Procesando...
                  </Text>
                {:else}
                  <Text size="16px" weight="600" color="var(--color-neutral-900)">
                    Registrar ingreso
                  </Text>
                {/if}
              </button>
              <button 
                class="action-button reject-button" 
                on:click={() => handleReject(5)}
                disabled={loading}
              >
                {#if loading}
                  <Text size="16px" weight="600" color="var(--color-neutral-100)">
                    Procesando...
                  </Text>
                {:else}
                  <Text size="16px" weight="600" color="var(--color-neutral-100)">
                    Rechazar
                  </Text>
                {/if}
              </button>
            </div>
          {:else if access.status === 'inside'}
            <div class="actions-section">
              <button 
                class="action-button exit-button" 
                on:click={handleExit}
                disabled={loading}
              >
                {#if loading}
                  <Text size="16px" weight="600" color="var(--color-neutral-100)">
                    Procesando...
                  </Text>
                {:else}
                  <Text size="16px" weight="600" color="var(--color-neutral-100)">
                    Marcar salida
                  </Text>
                {/if}
              </button>
            </div>
          {/if}
          
        </Column>
      </Scrollable>
    {/if}
  </div>
</Scaffold>

<style>
  .app-bar-wrapper {
    padding-top: var(--safe-area-top);
    background-color: var(--color-bg);
    border-bottom: 1px solid var(--color-neutral-800);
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
  
  .content {
    flex: 1;
    overflow: hidden;
  }
  
  .loading-container,
  .error-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 48px 24px;
    min-height: 200px;
  }
  
  .retry-button {
    padding: 12px 24px;
    background: var(--color-neutral-800);
    border-radius: 8px;
  }
  
  .section {
    display: flex;
    flex-direction: column;
  }
  
  .info-card {
    padding: 16px;
    background: var(--color-neutral-800);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  
  .visitor-card {
    padding: 16px;
    background: var(--color-neutral-800);
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  
  .resident-card {
    padding: 16px;
    background: var(--color-neutral-800);
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 12px;
  }
  
  .resident-card:last-child {
    margin-bottom: 0;
  }
  
  .avatar {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    flex-shrink: 0;
    overflow: hidden;
    background: var(--color-neutral-700);
  }
  
  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .avatar-placeholder {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--color-brand-primary);
    color: var(--color-neutral-900);
    font-size: 20px;
    font-weight: 600;
  }
  
  .visitor-info,
  .resident-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  
  .whatsapp-button {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    background: #25D366;
    border-radius: 20px;
    border: none;
    cursor: pointer;
    transition: opacity 0.2s ease;
    flex-shrink: 0;
  }
  
  .whatsapp-button:active {
    opacity: 0.8;
  }
  
  .status-badge {
    display: inline-block;
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
  }
  
  .status-waiting {
    background: rgba(255, 193, 7, 0.2);
    color: #ffc107;
  }
  
  .status-approved {
    background: rgba(76, 175, 80, 0.2);
    color: #4caf50;
  }
  
  .status-rejected {
    background: rgba(244, 67, 54, 0.2);
    color: #f44336;
  }
  
  .status-inside {
    background: rgba(33, 150, 243, 0.2);
    color: #2196f3;
  }
  
  .status-completed {
    background: rgba(158, 158, 158, 0.2);
    color: #9e9e9e;
  }
  
  .actions-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding-top: 8px;
  }
  
  .action-button {
    width: 100%;
    padding: 18px;
    border-radius: 12px;
    transition: opacity 0.2s ease;
  }
  
  .action-button:disabled {
    opacity: 0.5;
  }
  
  .confirm-button,
  .enter-button {
    background: var(--color-brand-primary);
  }
  
  .reject-button,
  .exit-button {
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
  }
  
  .action-button:active:not(:disabled) {
    opacity: 0.8;
  }
</style>
