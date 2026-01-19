<script>
  import { onDestroy } from 'svelte';
  
  // Layouts
  import { Scaffold, Column, SizedBox } from '@layouts';
  
  // Atoms
  import { Text, MaterialIcon } from '@atoms';
  
  // Organisms
  import { AccessList, HomeBottomNav } from '@organisms';
  
  // Features
  import { QuickActionsModal } from '@features/quick-actions';
  import { ScannerModal } from '@features/scanner';
  
  // Services
  import { goto } from '@lib/router.js';
  import { getPerson, getCurrentAssignment } from '@services';

  // ========================================
  // Estado de sesión
  // ========================================
  let person = getPerson();
  let currentAssignment = getCurrentAssignment();

  // ========================================
  // Estado de UI
  // ========================================
  let activeTab = 'cola';
  let searchQuery = '';
  let isKeyboardOpen = false;
  let activeNavItem = 'inicio';
  
  // Modales
  let showActionsModal = false;
  let showScannerModal = false;

  // ========================================
  // Detectar teclado virtual
  // ========================================
  let initialHeight = 0;
  
  function handleViewportResize() {
    if (!window.visualViewport) return;
    const currentHeight = window.visualViewport.height;
    isKeyboardOpen = (initialHeight - currentHeight) > 150;
  }

  if (typeof window !== 'undefined' && window.visualViewport) {
    initialHeight = window.visualViewport.height;
    window.visualViewport.addEventListener('resize', handleViewportResize);
  }

  onDestroy(() => {
    if (typeof window !== 'undefined' && window.visualViewport) {
      window.visualViewport.removeEventListener('resize', handleViewportResize);
    }
  });

  // ========================================
  // Datos mock de accesos
  // ========================================
  let accessList = [
    { id: 1, visitor: { name: 'Sofia Alcazar de la Torre' }, destination: { unit: 'CASA M3-01', residentName: 'Daniel Valencia Benavides' }, status: 'approved', type: 'visit' },
    { id: 2, visitor: { name: 'Ernesto Perez Zambrano' }, destination: { unit: 'CASA M15-02', residentName: 'Antonella Dávalos Puente' }, status: 'approved', type: 'visit' },
    { id: 3, visitor: { name: 'Valeria Montesinos Ugarte' }, destination: { unit: 'CASA M7-13', residentName: 'Ricardo Barrientos Tapia' }, status: 'approved', type: 'visit' },
    { id: 4, visitor: { name: 'Gonzalo Iturralde Landa' }, destination: { unit: 'CASA M8-11', residentName: 'Amanda Morales Yañez' }, status: 'waiting', type: 'visit' },
    { id: 5, visitor: { name: 'Ximena Bustamante Otero' }, destination: { unit: 'CASA M12-05', residentName: 'Rodrigo Costa Paz' }, status: 'rejected', type: 'visit' },
    { id: 6, visitor: { name: 'Delivery Pedidos Ya' }, destination: { unit: 'CASA M2-08', residentName: 'Carolina Mendez' }, status: 'waiting', type: 'delivery' },
    { id: 7, visitor: { name: 'Delivery Rappi' }, destination: { unit: 'CASA M5-03', residentName: 'Fernando Salazar' }, status: 'approved', type: 'delivery' },
    { id: 8, visitor: { name: 'Marco Vidal Ponce' }, destination: { unit: 'CASA M1-01', residentName: 'Lucia Terrazas' }, status: 'inside', type: 'visit' },
    { id: 9, visitor: { name: 'Patricia Rojas Luna' }, destination: { unit: 'CASA M9-04', residentName: 'Alberto Quiroga' }, status: 'inside', type: 'visit' }
  ];

  // ========================================
  // Filtros y contadores
  // ========================================
  function getFilteredByStatus(status) {
    return accessList.filter(item => {
      // Filtrar por tab
      if (activeTab === 'cola' && (item.status === 'inside' || item.type === 'delivery')) return false;
      if (activeTab === 'pedidos' && (item.type !== 'delivery' || item.status === 'inside')) return false;
      if (activeTab === 'adentro' && item.status !== 'inside') return false;
      
      // Filtrar por estado
      if (item.status !== status) return false;
      
      // Filtrar por búsqueda
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return item.visitor.name.toLowerCase().includes(query) ||
               item.destination.residentName.toLowerCase().includes(query) ||
               item.destination.unit.toLowerCase().includes(query);
      }
      return true;
    });
  }

  function hasItemsInTab() {
    if (activeTab === 'cola') return accessList.some(i => i.status !== 'inside' && i.type !== 'delivery');
    if (activeTab === 'pedidos') return accessList.some(i => i.type === 'delivery' && i.status !== 'inside');
    if (activeTab === 'adentro') return accessList.some(i => i.status === 'inside');
    return false;
  }

  function getColaCount() { return accessList.filter(i => i.status !== 'inside' && i.type !== 'delivery').length; }
  function getPedidosCount() { return accessList.filter(i => i.type === 'delivery' && i.status !== 'inside').length; }
  function getAdentroCount() { return accessList.filter(i => i.status === 'inside').length; }

  // ========================================
  // Handlers
  // ========================================
  function handleTabChange(tab) { activeTab = tab; }
  function handleSearch(event) { searchQuery = event.target.value; }
  function handleCardClick(item) { console.log('Card clicked:', item); }
  function handleNavSelect(id) { activeNavItem = id; }
  function handleMenu() { console.log('Menu clicked'); }
  function handleNotifications() { console.log('Notifications clicked'); }
  
  // Modal handlers
  function toggleActionsModal() { showActionsModal = !showActionsModal; }
  function closeActionsModal() { showActionsModal = false; }
  
  // Scanner handlers
  function openScanner() { showScannerModal = true; }
  function closeScanner() { showScannerModal = false; }
  function handleScanSuccess(result) {
    console.log('QR escaneado:', result);
    alert('Código QR detectado:\n' + result);
  }
  
  // Quick actions handlers
  function handleRegistroManual() { console.log('Registro manual'); }
  function handleEscanearQR() { openScanner(); }
  function handleRegistrarPedido() { console.log('Registrar pedido'); }
  function handleRegistrarTaxi() { console.log('Registrar taxi'); }
  function handleRegistrarProveedor() { console.log('Registrar proveedor'); }
</script>

<Scaffold useSafeArea={false}>
  <div class="home-container">
    
    <!-- Header -->
    <header class="header">
      <button class="icon-button" on:click={handleMenu}>
        <MaterialIcon name="menu" size="24px" color="var(--color-neutral-100)" />
      </button>
      <div class="header-center">
        <Text size="14px" weight="500" color="var(--color-neutral-100)">
          {person?.name || 'Guardia'}
        </Text>
        <Text size="13px" color="var(--color-neutral-400)">
          {currentAssignment?.condo?.name || 'Sin asignar'}
        </Text>
      </div>
      <button class="icon-button" on:click={handleNotifications}>
        <MaterialIcon name="notifications" size="24px" color="var(--color-neutral-100)" />
      </button>
    </header>

    <!-- Content Area -->
    <div class="content-area">
      
      <!-- Tabs + Search -->
      <div class="fixed-section">
        <div class="tabs-container">
          <button class="tab {activeTab === 'cola' ? 'active' : ''}" on:click={() => handleTabChange('cola')}>
            En cola ({getColaCount()})
          </button>
          <button class="tab {activeTab === 'pedidos' ? 'active' : ''}" on:click={() => handleTabChange('pedidos')}>
            Pedidos ({getPedidosCount()})
          </button>
          <button class="tab {activeTab === 'adentro' ? 'active' : ''}" on:click={() => handleTabChange('adentro')}>
            Adentro ({getAdentroCount()})
          </button>
        </div>
        <div class="search-bar">
          <MaterialIcon name="search" size="24px" color="var(--color-neutral-400)" />
          <input type="text" placeholder="Buscar por unidad, residente, visitante o placa..." value={searchQuery} on:input={handleSearch} />
        </div>
      </div>

      <!-- Scrollable List -->
      <div class="scrollable-list">
        {#if activeTab === 'cola'}
          <AccessList items={getFilteredByStatus('approved')} title="Aprobados" onCardClick={handleCardClick} />
          <AccessList items={getFilteredByStatus('waiting')} title="Esperando" onCardClick={handleCardClick} />
          <AccessList items={getFilteredByStatus('rejected')} title="Rechazados" onCardClick={handleCardClick} />
        {/if}

        {#if activeTab === 'pedidos'}
          <AccessList items={getFilteredByStatus('approved')} title="Aprobados" onCardClick={handleCardClick} />
          <AccessList items={getFilteredByStatus('waiting')} title="Esperando" onCardClick={handleCardClick} />
        {/if}

        {#if activeTab === 'adentro'}
          <AccessList items={getFilteredByStatus('inside')} title="Actualmente adentro" onCardClick={handleCardClick} />
        {/if}

        <!-- Empty State -->
        {#if !hasItemsInTab()}
          <div class="empty-state">
            <MaterialIcon name="group" size="48px" color="var(--color-neutral-500)" />
            <SizedBox height="12px" />
            <Text size="14px" color="var(--color-neutral-400)">
              {#if activeTab === 'cola'}No hay visitas en cola
              {:else if activeTab === 'pedidos'}No hay pedidos pendientes
              {:else}No hay visitas adentro{/if}
            </Text>
          </div>
        {/if}
      </div>
    </div>

    <!-- Bottom Navigation -->
    {#if !isKeyboardOpen}
      <HomeBottomNav 
        activeItem={activeNavItem}
        fabActive={showActionsModal}
        onNavSelect={handleNavSelect}
        onFabClick={toggleActionsModal}
      />
    {/if}

    <!-- Modales -->
    <QuickActionsModal 
      show={showActionsModal}
      onClose={closeActionsModal}
      onRegistroManual={handleRegistroManual}
      onEscanearQR={handleEscanearQR}
      onRegistrarPedido={handleRegistrarPedido}
      onRegistrarTaxi={handleRegistrarTaxi}
      onRegistrarProveedor={handleRegistrarProveedor}
    />

    <ScannerModal 
      show={showScannerModal}
      onClose={closeScanner}
      onScanSuccess={handleScanSuccess}
    />

  </div>
</Scaffold>

<style>
  .home-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    background-color: var(--color-bg);
  }

  /* Header */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px;
    padding-top: calc(12px + var(--safe-area-top));
    background-color: var(--color-bg);
    border-bottom: 1px solid var(--color-neutral-700);
    flex-shrink: 0;
  }

  .icon-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: transparent;
    transition: background-color 0.2s ease;
  }

  .icon-button:active {
    background-color: var(--color-surface-2);
  }

  .header-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    flex: 1;
  }

  /* Content Area */
  .content-area {
    flex: 1;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .fixed-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 12px;
    flex-shrink: 0;
  }

  /* Tabs */
  .tabs-container {
    display: flex;
    gap: 8px;
  }

  .tab {
    flex: 1;
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 450;
    color: #515762;
    background: #0f1012;
    border: 1px solid #1e2126;
    transition: all 0.2s ease;
  }

  .tab.active {
    background: rgba(0, 227, 140, 0.1);
    border-color: var(--color-brand-primary);
    color: var(--color-neutral-100);
    font-weight: 500;
  }

  /* Search Bar */
  .search-bar {
    display: flex;
    align-items: center;
    gap: 8px;
    height: 48px;
    padding: 12px 8px;
    background-color: #181b20;
    border: 1px solid #1e2126;
    border-radius: 8px;
  }

  .search-bar input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    font-size: 14px;
    color: var(--color-neutral-100);
  }

  .search-bar input::placeholder {
    color: #515762;
  }

  /* Scrollable List */
  .scrollable-list {
    flex: 1;
    overflow-y: auto;
    overflow-x: hidden;
    padding: 0 12px 12px;
  }

  .scrollable-list::-webkit-scrollbar {
    width: 0px;
    background: transparent;
  }

  /* Empty State */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 48px 24px;
  }
</style>
