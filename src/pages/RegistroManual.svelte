<script>
  // Layouts
  import { Scaffold, Column, Row, SizedBox, Scrollable } from '@layouts';
  
  // Atoms
  import { Text, Button, MaterialIcon } from '@atoms';
  
  // Molecules
  import { AppBar } from '@molecules';
  
  // Features
  import { RegisterVisitorModal } from '@features/visitor-registration';
  
  // Services
  import { goBack, goto } from '@lib/router.js';
  import { debugLog } from '@lib/config.js';
  import { searchVisitorByCI, searchUnits, createAccess, getCurrentAssignment } from '@services';
  
  // Transitions
  import { fadeIn } from '@transitions';

  // ========================================
  // Estado del formulario
  // ========================================
  
  // Unidades/Residentes
  let unitSearch = '';
  let unitsList = [];
  let showUnitDropdown = false;
  let selectedUnit = null;
  let loadingUnits = false;
  
  // Visitante principal
  let selectedVisitor = null;
  let visitorCI = '';
  let loadingVisitor = false;
  let showRegisterModal = false;
  
  // Acompañantes
  let companions = [];
  
  // Tipo de ingreso
  let entryType = 'foot'; // 'foot' | 'vehicle' | 'taxi'
  
  // Placa (solo si es vehículo o taxi)
  let plate = '';
  
  // Observaciones
  let observations = '';
  
  // Estado de UI
  let loading = false;
  let showToast = false;
  let toastMessage = '';

  // ========================================
  // Búsqueda de Unidades
  // ========================================
  
  let searchTimeout = null;
  
  async function handleUnitSearchInput() {
    // Debounce de 300ms
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(async () => {
      await loadUnits();
    }, 300);
  }
  
  async function loadUnits() {
    loadingUnits = true;
    showUnitDropdown = true;
    
    debugLog('RegistroManual', 'Buscando unidades:', unitSearch);
    
    const result = await searchUnits({ searchBy: unitSearch, perPage: 20 });
    unitsList = result.units || [];
    
    debugLog('RegistroManual', 'Unidades encontradas:', unitsList.length);
    loadingUnits = false;
  }
  
  function handleSelectUnit(unit) {
    selectedUnit = unit;
    unitSearch = '';
    showUnitDropdown = false;
    debugLog('RegistroManual', 'Unidad seleccionada:', unit.displayName);
  }
  
  function handleChangeUnit() {
    selectedUnit = null;
    unitSearch = '';
    unitsList = [];
  }
  
  function handleUnitInputFocus() {
    if (unitsList.length === 0) {
      loadUnits();
    } else {
      showUnitDropdown = true;
    }
  }
  
  function handleUnitInputBlur() {
    // Delay para permitir click en item
    setTimeout(() => {
      showUnitDropdown = false;
    }, 200);
  }

  // ========================================
  // Búsqueda de Visitante
  // ========================================
  
  async function handleVisitorSearch() {
    if (!visitorCI.trim() || visitorCI.length < 5) return;
    
    loadingVisitor = true;
    debugLog('RegistroManual', 'Buscando visitante por CI:', visitorCI);
    
    const visitor = await searchVisitorByCI(visitorCI);
    
    if (visitor) {
      selectedVisitor = visitor;
      
      // Si el visitante ya está adentro, mostrar alerta
      if (visitor.isInside && visitor.accessId) {
        debugLog('RegistroManual', '⚠️ Visitante ya está adentro, accessId:', visitor.accessId);
      }
    } else {
      // Visitante no encontrado, mostrar modal para registrarlo
      debugLog('RegistroManual', 'Visitante no encontrado, abriendo modal de registro');
      showRegisterModal = true;
    }
    
    loadingVisitor = false;
  }
  
  function handleVisitorRegistered(visitor) {
    debugLog('RegistroManual', 'Visitante registrado:', visitor);
    selectedVisitor = visitor;
    showRegisterModal = false;
  }
  
  function handleCloseRegisterModal() {
    showRegisterModal = false;
    // Si no se registró, limpiar el CI
    if (!selectedVisitor) {
      visitorCI = '';
    }
  }
  
  function handleChangeVisitor() {
    selectedVisitor = null;
    visitorCI = '';
  }
  
  function handleAddCompanion() {
    debugLog('RegistroManual', 'Agregar acompañante');
    // TODO: Abrir modal para agregar acompañante
  }
  
  function handleSelectEntryType(type) {
    entryType = type;
    if (type === 'foot') {
      plate = '';
    }
  }
  
  async function handleNotifyResident() {
    if (!selectedUnit || !selectedVisitor) return;
    
    loading = true;
    
    try {
      // Obtener datos de sesión
      const currentAssignment = getCurrentAssignment();
      const condoId = currentAssignment?.condo?.id;
      
      if (!condoId) {
        debugLog('RegistroManual', '❌ Error: No hay condoId en la sesión');
        alert('Error: No se encontró el condominio. Por favor, inicia sesión nuevamente.');
        loading = false;
        return;
      }
      
      // Obtener ownerId de la unidad
      const ownerId = selectedUnit.homeowner?.id;
      if (!ownerId) {
        debugLog('RegistroManual', '❌ Error: No hay ownerId en la unidad');
        alert('Error: No se encontró el propietario de la unidad.');
        loading = false;
        return;
      }
      
      debugLog('RegistroManual', 'Creando acceso...', {
        unit: selectedUnit.displayName,
        visitor: selectedVisitor.name || selectedVisitor.ci,
        entryType: entryType,
        plate: plate,
        observations: observations
      });
      
      // Preparar datos para crear acceso
      const accessData = {
        ownerId: ownerId,
        clientId: condoId,
        entryType: entryType,
        plate: plate || null,
        observations: observations || null
      };
      
      // Obtener datos del visitante
      // Si el visitante existe, usar primer nombre y apellido paterno del _raw
      // Si es nuevo, usar los datos que se registraron en el modal
      const rawVisitor = selectedVisitor._raw;
      
      let visitorName = '';
      let visitorLastName = '';
      
      if (rawVisitor && !selectedVisitor.isNew) {
        // Visitante existente: usar primer nombre y apellido paterno del _raw
        visitorName = rawVisitor.name || ''; // Primer nombre
        visitorLastName = rawVisitor.last_name || ''; // Apellido paterno
      } else if (selectedVisitor.firstName && selectedVisitor.lastName) {
        // Visitante nuevo registrado: usar datos del modal
        visitorName = selectedVisitor.firstName;
        visitorLastName = selectedVisitor.lastName;
      } else {
        // Fallback: intentar parsear del nombre completo
        const nameParts = (selectedVisitor.name || '').split(' ').filter(Boolean);
        visitorName = nameParts[0] || '';
        visitorLastName = nameParts.slice(1).join(' ') || '';
      }
      
      // Validar que tengamos nombre completo
      if (!visitorName || !visitorLastName) {
        debugLog('RegistroManual', '⚠️ Falta nombre completo del visitante', {
          rawVisitor,
          selectedVisitor,
          visitorName,
          visitorLastName
        });
        alert('Error: Se requiere el nombre completo del visitante. Por favor, verifica los datos del visitante.');
        loading = false;
        return;
      }
      
      // Preparar datos para el servicio
      accessData.visitorCI = selectedVisitor.ci;
      accessData.visitorName = visitorName;
      accessData.visitorLastName = visitorLastName;
      
      // Si el visitante existe, incluir su ID
      if (selectedVisitor.id && !selectedVisitor.isNew) {
        accessData.visitId = selectedVisitor.id;
      }
      
      debugLog('RegistroManual', 'Datos del visitante preparados:', {
        visitId: accessData.visitId,
        ci: accessData.visitorCI,
        name: accessData.visitorName,
        lastName: accessData.visitorLastName
      });
      
      // Crear el acceso
      const result = await createAccess(accessData);
      
      if (result.success) {
        debugLog('RegistroManual', '✅ Acceso creado exitosamente');
        
        // Mostrar toast de éxito
        toastMessage = 'Notificación enviada al residente';
        showToast = true;
        
        // Redirigir a Home después de un breve delay para que se vea el toast
        setTimeout(() => {
          goto('/home');
        }, 1500);
      } else {
        debugLog('RegistroManual', '❌ Error al crear acceso:', result.error);
        alert(`Error al crear el acceso: ${result.error || 'Error desconocido'}`);
      }
    } catch (error) {
      debugLog('RegistroManual', '❌ Excepción al crear acceso:', error.message);
      alert(`Error: ${error.message || 'Error desconocido'}`);
    } finally {
      loading = false;
    }
  }

  // Determinar si mostrar el formulario completo
  $: showFullForm = selectedUnit && selectedVisitor;
  
  // Texto del botón principal
  $: mainButtonText = !selectedUnit ? 'Buscar' : 
                      !selectedVisitor ? 'Buscar' : 
                      'Notificar al residente';
  
  // Determinar qué handler usar
  function handleMainButton() {
    if (showFullForm) {
      handleNotifyResident();
    } else if (!selectedUnit) {
      loadUnits();
    } else {
      handleVisitorSearch();
    }
  }
  
  // Determinar si el botón está deshabilitado
  $: mainButtonDisabled = loading || 
    (!selectedUnit && !unitSearch) || 
    (selectedUnit && !selectedVisitor && (!visitorCI || visitorCI.length < 5));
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
      <span slot="title">Registro sin QR</span>
    </AppBar>
  </div>
  
  <!-- Contenido -->
  <div class="content">
    <Scrollable>
      <Column gap="20px" padding="16px">
        
        <!-- Sección: ¿A quién visitas? -->
        <div class="section">
          <Text size="16px" weight="500" color="var(--color-neutral-100)">
            ¿A quién visitas?
          </Text>
          <SizedBox height="12px" />
          
          {#if selectedUnit}
            <!-- Unidad seleccionada -->
            <div class="selected-card">
              <div class="selected-info">
                <Text size="16px" weight="500" color="var(--color-neutral-100)">
                  {selectedUnit.displayName}
                </Text>
                <Text size="14px" color="var(--color-neutral-400)">
                  {selectedUnit.resident.name}
                </Text>
              </div>
              <button class="change-button" on:click={handleChangeUnit}>
                <Text size="14px" weight="500" color="var(--color-brand-primary)">
                  Cambiar
                </Text>
              </button>
            </div>
          {:else}
            <!-- Selector de unidad con búsqueda -->
            <div class="search-container">
              <input 
                type="text" 
                class="input-field"
                placeholder="¿A quién visita?"
                bind:value={unitSearch}
                on:input={handleUnitSearchInput}
                on:focus={handleUnitInputFocus}
                on:blur={handleUnitInputBlur}
              />
              
              {#if showUnitDropdown}
                <div class="dropdown">
                  {#if loadingUnits}
                    <div class="dropdown-loading">
                      <Text size="14px" color="var(--color-neutral-400)">Buscando...</Text>
                    </div>
                  {:else if unitsList.length === 0}
                    <div class="dropdown-empty">
                      <Text size="14px" color="var(--color-neutral-400)">No se encontraron resultados</Text>
                    </div>
                  {:else}
                    {#each unitsList as unit}
                      <button class="dropdown-item" on:click={() => handleSelectUnit(unit)}>
                        <div class="dropdown-item-info">
                          <Text size="14px" weight="500" color="var(--color-neutral-100)">
                            {unit.displayName}
                          </Text>
                          <Text size="13px" color="var(--color-neutral-400)">
                            {unit.resident.name}
                          </Text>
                        </div>
                      </button>
                    {/each}
                  {/if}
                </div>
              {/if}
            </div>
          {/if}
        </div>
        
        <!-- Sección: Visitante -->
        <div class="section">
          <Text size="16px" weight="500" color="var(--color-neutral-100)">
            Visitante
          </Text>
          <SizedBox height="12px" />
          
          {#if selectedVisitor}
            <!-- Visitante seleccionado -->
            <div class="selected-card">
              <div class="selected-info">
                <Text size="16px" weight="500" color="var(--color-neutral-100)">
                  {selectedVisitor.name || 'Nuevo visitante'}
                </Text>
                <Text size="14px" color="var(--color-neutral-400)">
                  CI: {selectedVisitor.ci}
                </Text>
                {#if selectedVisitor.isInside}
                  <Text size="12px" color="var(--color-warning-400)">
                    ⚠️ Ya está adentro
                  </Text>
                {/if}
              </div>
              <button class="change-button" on:click={handleChangeVisitor}>
                <Text size="14px" weight="500" color="var(--color-brand-primary)">
                  Cambiar
                </Text>
              </button>
            </div>
            
            <!-- Agregar acompañantes -->
            <SizedBox height="12px" />
            <button class="add-companion-button" on:click={handleAddCompanion}>
              <MaterialIcon name="add" size="20px" color="var(--color-brand-primary)" />
              <Text size="14px" weight="500" color="var(--color-brand-primary)">
                Agregar acompañantes
              </Text>
            </button>
          {:else}
            <!-- Input de CI -->
            <div class="ci-input-container">
              <input 
                type="text" 
                class="input-field"
                placeholder="Carnet del visitante"
                bind:value={visitorCI}
                disabled={!selectedUnit}
                on:keydown={(e) => e.key === 'Enter' && handleVisitorSearch()}
              />
              {#if loadingVisitor}
                <div class="ci-loading">
                  <Text size="12px" color="var(--color-neutral-400)">Buscando...</Text>
                </div>
              {/if}
            </div>
          {/if}
        </div>
        
        <!-- Sección: Tipo de ingreso (solo si hay visitante) -->
        {#if showFullForm}
          <div class="section">
            <Text size="16px" weight="500" color="var(--color-neutral-100)">
              Tipo de ingreso
            </Text>
            <SizedBox height="12px" />
            
            <div class="entry-type-options">
              <button 
                class="entry-type-button {entryType === 'foot' ? 'active' : ''}"
                on:click={() => handleSelectEntryType('foot')}
              >
                A pie
              </button>
              <button 
                class="entry-type-button {entryType === 'vehicle' ? 'active' : ''}"
                on:click={() => handleSelectEntryType('vehicle')}
              >
                En vehículo
              </button>
              <button 
                class="entry-type-button {entryType === 'taxi' ? 'active' : ''}"
                on:click={() => handleSelectEntryType('taxi')}
              >
                En taxi
              </button>
            </div>
            
            <!-- Placa (si es vehículo o taxi) -->
            {#if entryType === 'vehicle' || entryType === 'taxi'}
              <SizedBox height="12px" />
              <input 
                type="text" 
                class="input-field"
                placeholder="Placa del vehículo"
                bind:value={plate}
              />
            {/if}
          </div>
          
          <!-- Observaciones -->
          <div class="section">
            <input 
              type="text" 
              class="input-field"
              placeholder="Observaciones de ingreso (opcional)"
              bind:value={observations}
            />
          </div>
        {/if}
        
      </Column>
    </Scrollable>
    
    <!-- Botón principal fijo abajo -->
    <div class="bottom-button-wrapper">
      <button 
        class="main-button" 
        on:click={handleMainButton}
        disabled={mainButtonDisabled}
      >
        {#if loading}
          <Text size="16px" weight="600" color="var(--color-neutral-900)">
            Procesando...
          </Text>
        {:else}
          <Text size="16px" weight="600" color="var(--color-neutral-900)">
            {mainButtonText}
          </Text>
        {/if}
      </button>
    </div>
  </div>
  
  <!-- Modal de registro de visitante -->
  <RegisterVisitorModal 
    show={showRegisterModal}
    visitorCI={visitorCI}
    onClose={handleCloseRegisterModal}
    onRegister={handleVisitorRegistered}
  />
  
  <!-- Toast de notificación -->
  {#if showToast}
    <div class="toast" transition:fadeIn={{ duration: 300 }}>
      <MaterialIcon name="check_circle" size="20px" color="#4caf50" />
      <Text size="14px" weight="500" color="var(--color-neutral-100)">
        {toastMessage}
      </Text>
    </div>
  {/if}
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
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow: hidden;
  }
  
  .section {
    display: flex;
    flex-direction: column;
  }
  
  .search-container {
    position: relative;
  }
  
  .input-field {
    width: 100%;
    padding: 16px;
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    border-radius: 12px;
    color: var(--color-neutral-100);
    font-size: 16px;
  }
  
  .input-field::placeholder {
    color: var(--color-neutral-500);
  }
  
  .input-field:disabled {
    opacity: 0.5;
  }
  
  .dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    margin-top: 4px;
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    border-radius: 12px;
    max-height: 240px;
    overflow-y: auto;
    z-index: 100;
  }
  
  .dropdown-loading,
  .dropdown-empty {
    padding: 16px;
    text-align: center;
  }
  
  .dropdown-item {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 12px 16px;
    text-align: left;
    transition: background-color 0.15s ease;
  }
  
  .dropdown-item:hover {
    background-color: var(--color-neutral-700);
  }
  
  .dropdown-item:first-child {
    border-radius: 12px 12px 0 0;
  }
  
  .dropdown-item:last-child {
    border-radius: 0 0 12px 12px;
  }
  
  .dropdown-item-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  
  .ci-input-container {
    position: relative;
  }
  
  .ci-loading {
    position: absolute;
    right: 16px;
    top: 50%;
    transform: translateY(-50%);
  }
  
  .selected-card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    border-radius: 12px;
  }
  
  .selected-info {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  
  .change-button {
    padding: 8px 12px;
  }
  
  .add-companion-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 16px;
    border: 2px dashed var(--color-neutral-600);
    border-radius: 12px;
    background: transparent;
  }
  
  .entry-type-options {
    display: flex;
    gap: 8px;
  }
  
  .entry-type-button {
    flex: 1;
    padding: 14px 16px;
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    border-radius: 12px;
    color: var(--color-neutral-400);
    font-size: 14px;
    font-weight: 500;
    transition: all 0.2s ease;
  }
  
  .entry-type-button.active {
    background: var(--color-brand-primary);
    border-color: var(--color-brand-primary);
    color: var(--color-neutral-900);
  }
  
  .bottom-button-wrapper {
    padding: 16px;
    padding-bottom: calc(16px + var(--safe-area-bottom));
    background: var(--color-bg);
    border-top: 1px solid var(--color-neutral-800);
  }
  
  .main-button {
    width: 100%;
    padding: 18px;
    background: var(--color-brand-primary);
    border-radius: 12px;
    transition: opacity 0.2s ease;
  }
  
  .main-button:disabled {
    opacity: 0.5;
  }
  
  .main-button:active:not(:disabled) {
    opacity: 0.8;
  }
  
  .toast {
    position: fixed;
    bottom: calc(80px + var(--safe-area-bottom));
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 20px;
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    z-index: 2000;
    min-width: 200px;
    max-width: 90%;
  }
</style>
