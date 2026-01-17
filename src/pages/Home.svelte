<script>
  import { onDestroy } from 'svelte';
  
  // Layouts
  import { Scaffold, Column, Row, SizedBox } from '@layouts';
  
  // Atoms
  import { Text, Icon } from '@atoms';
  
  // Services
  import { goto } from '@lib/router.js';
  import { 
    getPerson, 
    getAssignments, 
    getCurrentAssignment
  } from '@services';

  // Obtener datos de sesión
  let person = getPerson();
  let currentAssignment = getCurrentAssignment();

  // Tabs: 'cola' = En Cola, 'pedidos' = Pedidos, 'adentro' = Adentro
  let activeTab = 'cola';
  
  // Filtros de búsqueda
  let searchQuery = '';
  let isKeyboardOpen = false;

  // Detectar teclado virtual usando visualViewport API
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

  // Datos mock de accesos con nueva estructura
  // Estados: waiting | approved | rejected | inside | delivery
  let accessList = [
    {
      id: 1,
      visitor: {
        name: 'Sofia Alcazar de la Torre',
      },
      destination: {
        unit: 'CASA M3-01',
        residentName: 'Daniel Valencia Benavides'
      },
      status: 'approved',
      type: 'visit'
    },
    {
      id: 2,
      visitor: {
        name: 'Ernesto Perez Zambrano',
      },
      destination: {
        unit: 'CASA M15-02',
        residentName: 'Antonella Dávalos Puente'
      },
      status: 'approved',
      type: 'visit'
    },
    {
      id: 3,
      visitor: {
        name: 'Valeria Montesinos Ugarte',
      },
      destination: {
        unit: 'CASA M7-13',
        residentName: 'Ricardo Barrientos Tapia'
      },
      status: 'approved',
      type: 'visit'
    },
    {
      id: 4,
      visitor: {
        name: 'Gonzalo Iturralde Landa',
      },
      destination: {
        unit: 'CASA M8-11',
        residentName: 'Amanda Morales Yañez'
      },
      status: 'waiting',
      type: 'visit'
    },
    {
      id: 5,
      visitor: {
        name: 'Ximena Bustamante Otero',
      },
      destination: {
        unit: 'CASA M12-05',
        residentName: 'Rodrigo Costa Paz'
      },
      status: 'rejected',
      type: 'visit'
    },
    {
      id: 6,
      visitor: {
        name: 'Delivery Pedidos Ya',
      },
      destination: {
        unit: 'CASA M2-08',
        residentName: 'Carolina Mendez'
      },
      status: 'waiting',
      type: 'delivery'
    },
    {
      id: 7,
      visitor: {
        name: 'Delivery Rappi',
      },
      destination: {
        unit: 'CASA M5-03',
        residentName: 'Fernando Salazar'
      },
      status: 'approved',
      type: 'delivery'
    },
    {
      id: 8,
      visitor: {
        name: 'Marco Vidal Ponce',
      },
      destination: {
        unit: 'CASA M1-01',
        residentName: 'Lucia Terrazas'
      },
      status: 'inside',
      type: 'visit'
    },
    {
      id: 9,
      visitor: {
        name: 'Patricia Rojas Luna',
      },
      destination: {
        unit: 'CASA M9-04',
        residentName: 'Alberto Quiroga'
      },
      status: 'inside',
      type: 'visit'
    }
  ];

  // Tab navigation
  let activeNavItem = 'inicio';

  // Modal de acciones rápidas
  let showActionsModal = false;
  
  function toggleActionsModal() {
    showActionsModal = !showActionsModal;
  }
  
  function closeActionsModal() {
    showActionsModal = false;
  }
  
  // Acciones del modal
  function handleRegistroManual() {
    console.log('Registro manual');
    closeActionsModal();
  }
  
  function handleEscanearQR() {
    console.log('Escanear QR');
    closeActionsModal();
  }
  
  function handleRegistrarPedido() {
    console.log('Registrar pedido');
    closeActionsModal();
  }
  
  function handleRegistrarTaxi() {
    console.log('Registrar taxi');
    closeActionsModal();
  }
  
  function handleRegistrarProveedor() {
    console.log('Registrar proveedor');
    closeActionsModal();
  }

  // Filtrar lista según tab activo y agrupar por estado
  function getFilteredByStatus(status) {
    let filtered = accessList.filter(item => {
      // Filtrar por tab
      if (activeTab === 'cola') {
        if (item.status === 'inside') return false;
        if (item.type === 'delivery') return false;
      } else if (activeTab === 'pedidos') {
        if (item.type !== 'delivery') return false;
        if (item.status === 'inside') return false;
      } else if (activeTab === 'adentro') {
        if (item.status !== 'inside') return false;
      }
      
      // Filtrar por estado específico
      if (item.status !== status) return false;
      
      // Filtrar por búsqueda
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          item.visitor.name.toLowerCase().includes(query) ||
          item.destination.residentName.toLowerCase().includes(query) ||
          item.destination.unit.toLowerCase().includes(query)
        );
      }
      
      return true;
    });
    
    return filtered;
  }

  // Verificar si hay items en el tab actual
  function hasItemsInTab() {
    if (activeTab === 'cola') {
      return accessList.some(item => item.status !== 'inside' && item.type !== 'delivery');
    } else if (activeTab === 'pedidos') {
      return accessList.some(item => item.type === 'delivery' && item.status !== 'inside');
    } else if (activeTab === 'adentro') {
      return accessList.some(item => item.status === 'inside');
    }
    return false;
  }

  // Funciones
  function handleTabChange(tab) {
    activeTab = tab;
  }

  function handleNavSelect(id) {
    activeNavItem = id;
  }

  function handleSearch(event) {
    searchQuery = event.target.value;
  }

  function handleCardClick(item) {
    console.log('Card clicked:', item);
  }

  function handleMenu() {
    console.log('Menu clicked');
  }

  function handleNotifications() {
    console.log('Notifications clicked');
  }

  // Obtener clase de estado para badge
  function getStatusClass(status) {
    if (status === 'approved') return 'badge-approved';
    if (status === 'waiting') return 'badge-waiting';
    if (status === 'rejected') return 'badge-rejected';
    if (status === 'inside') return 'badge-inside';
    return '';
  }

  // Obtener texto de estado
  function getStatusText(status) {
    if (status === 'approved') return 'Aprobado';
    if (status === 'waiting') return 'Esperando';
    if (status === 'rejected') return 'Rechazado';
    if (status === 'inside') return 'Adentro';
    return '';
  }

  // Contar items por tab
  function getColaCount() {
    return accessList.filter(item => 
      item.status !== 'inside' && item.type !== 'delivery'
    ).length;
  }

  function getPedidosCount() {
    return accessList.filter(item => 
      item.type === 'delivery' && item.status !== 'inside'
    ).length;
  }

  function getAdentroCount() {
    return accessList.filter(item => item.status === 'inside').length;
  }
</script>

<Scaffold useSafeArea={false}>
  <div class="home-container">
    
    <!-- Header / AppBar -->
    <header class="header">
      <button class="icon-button" on:click={handleMenu}>
        <Icon name="menu" size="22px" color="var(--color-neutral-100)" />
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
        <Icon name="bell" size="22px" color="var(--color-neutral-100)" />
      </button>
    </header>

    <!-- Content Area -->
    <div class="content-area">
      
      <!-- Fixed Section: Tabs + Search -->
      <div class="fixed-section">
        <!-- Tabs -->
        <div class="tabs-container">
          <button 
            class="tab {activeTab === 'cola' ? 'active' : ''}"
            on:click={() => handleTabChange('cola')}
          >
            En cola ({getColaCount()})
          </button>
          <button 
            class="tab {activeTab === 'pedidos' ? 'active' : ''}"
            on:click={() => handleTabChange('pedidos')}
          >
            Pedidos ({getPedidosCount()})
          </button>
          <button 
            class="tab {activeTab === 'adentro' ? 'active' : ''}"
            on:click={() => handleTabChange('adentro')}
          >
            Adentro ({getAdentroCount()})
          </button>
        </div>

        <!-- Search Bar -->
        <div class="search-bar">
          <Icon name="search" size="24px" color="var(--color-neutral-400)" />
          <input 
            type="text" 
            placeholder="Buscar por unidad, residente, visitante o placa..."
            value={searchQuery}
            on:input={handleSearch}
          />
        </div>
      </div>

      <!-- Scrollable List -->
      <div class="scrollable-list">
        
        {#if activeTab === 'cola'}
          <!-- Sección Aprobados -->
          {#if getFilteredByStatus('approved').length > 0}
            <div class="section">
              <h3 class="section-title">Aprobados</h3>
              <div class="cards-list">
                {#each getFilteredByStatus('approved') as item (item.id)}
                  <button class="visit-card" on:click={() => handleCardClick(item)}>
                    <div class="card-content">
                      <div class="unit-badge">{item.destination.unit}</div>
                      <p class="visitor-name">{item.visitor.name}</p>
                      <p class="resident-info">Visita a {item.destination.residentName}</p>
                    </div>
                    <div class="status-badge {getStatusClass(item.status)}">
                      {getStatusText(item.status)}
                    </div>
                  </button>
                {/each}
              </div>
            </div>
          {/if}

          <!-- Sección Esperando -->
          {#if getFilteredByStatus('waiting').length > 0}
            <div class="section">
              <h3 class="section-title">Esperando</h3>
              <div class="cards-list">
                {#each getFilteredByStatus('waiting') as item (item.id)}
                  <button class="visit-card" on:click={() => handleCardClick(item)}>
                    <div class="card-content">
                      <div class="unit-badge">{item.destination.unit}</div>
                      <p class="visitor-name">{item.visitor.name}</p>
                      <p class="resident-info">Visita a {item.destination.residentName}</p>
                    </div>
                    <div class="status-badge {getStatusClass(item.status)}">
                      {getStatusText(item.status)}
                    </div>
                  </button>
                {/each}
              </div>
            </div>
          {/if}

          <!-- Sección Rechazados -->
          {#if getFilteredByStatus('rejected').length > 0}
            <div class="section">
              <h3 class="section-title">Rechazados</h3>
              <div class="cards-list">
                {#each getFilteredByStatus('rejected') as item (item.id)}
                  <button class="visit-card" on:click={() => handleCardClick(item)}>
                    <div class="card-content">
                      <div class="unit-badge">{item.destination.unit}</div>
                      <p class="visitor-name">{item.visitor.name}</p>
                      <p class="resident-info">Visita a {item.destination.residentName}</p>
                    </div>
                    <div class="status-badge {getStatusClass(item.status)}">
                      {getStatusText(item.status)}
                    </div>
                  </button>
                {/each}
              </div>
            </div>
          {/if}
        {/if}

        {#if activeTab === 'pedidos'}
          <!-- Sección Aprobados (Deliveries) -->
          {#if getFilteredByStatus('approved').length > 0}
            <div class="section">
              <h3 class="section-title">Aprobados</h3>
              <div class="cards-list">
                {#each getFilteredByStatus('approved') as item (item.id)}
                  <button class="visit-card" on:click={() => handleCardClick(item)}>
                    <div class="card-content">
                      <div class="unit-badge">{item.destination.unit}</div>
                      <p class="visitor-name">{item.visitor.name}</p>
                      <p class="resident-info">Entrega a {item.destination.residentName}</p>
                    </div>
                    <div class="status-badge {getStatusClass(item.status)}">
                      {getStatusText(item.status)}
                    </div>
                  </button>
                {/each}
              </div>
            </div>
          {/if}

          <!-- Sección Esperando (Deliveries) -->
          {#if getFilteredByStatus('waiting').length > 0}
            <div class="section">
              <h3 class="section-title">Esperando</h3>
              <div class="cards-list">
                {#each getFilteredByStatus('waiting') as item (item.id)}
                  <button class="visit-card" on:click={() => handleCardClick(item)}>
                    <div class="card-content">
                      <div class="unit-badge">{item.destination.unit}</div>
                      <p class="visitor-name">{item.visitor.name}</p>
                      <p class="resident-info">Entrega a {item.destination.residentName}</p>
                    </div>
                    <div class="status-badge {getStatusClass(item.status)}">
                      {getStatusText(item.status)}
                    </div>
                  </button>
                {/each}
              </div>
            </div>
          {/if}
        {/if}

        {#if activeTab === 'adentro'}
          <!-- Sección Adentro -->
          {#if getFilteredByStatus('inside').length > 0}
            <div class="section">
              <h3 class="section-title">Actualmente adentro</h3>
              <div class="cards-list">
                {#each getFilteredByStatus('inside') as item (item.id)}
                  <button class="visit-card" on:click={() => handleCardClick(item)}>
                    <div class="card-content">
                      <div class="unit-badge">{item.destination.unit}</div>
                      <p class="visitor-name">{item.visitor.name}</p>
                      <p class="resident-info">Visita a {item.destination.residentName}</p>
                    </div>
                    <div class="status-badge {getStatusClass(item.status)}">
                      {getStatusText(item.status)}
                    </div>
                  </button>
                {/each}
              </div>
            </div>
          {/if}
        {/if}

        <!-- Empty State -->
        {#if !hasItemsInTab()}
          <div class="empty-state">
            <Icon name="users" size="48px" color="var(--color-neutral-500)" />
            <SizedBox height="12px" />
            <Text size="14px" color="var(--color-neutral-400)">
              {#if activeTab === 'cola'}
                No hay visitas en cola
              {:else if activeTab === 'pedidos'}
                No hay pedidos pendientes
              {:else}
                No hay visitas adentro
              {/if}
            </Text>
          </div>
        {/if}
      </div>
    </div>

    <!-- Bottom Navigation con FAB central - Oculto cuando el teclado está abierto -->
    {#if !isKeyboardOpen}
      <nav class="bottom-nav">
        <!-- Items izquierda -->
        <button 
          class="nav-item {activeNavItem === 'inicio' ? 'active' : ''}"
          on:click={() => handleNavSelect('inicio')}
        >
          <Icon 
            name="home" 
            size="20px" 
            color={activeNavItem === 'inicio' ? 'var(--color-brand-primary)' : 'var(--color-neutral-400)'} 
          />
          <span class="nav-label">Inicio</span>
        </button>
        
        <button 
          class="nav-item {activeNavItem === 'alertas' ? 'active' : ''}"
          on:click={() => handleNavSelect('alertas')}
        >
          <Icon 
            name="bell" 
            size="20px" 
            color={activeNavItem === 'alertas' ? 'var(--color-brand-primary)' : 'var(--color-neutral-400)'} 
          />
          <span class="nav-label">Alertas</span>
        </button>
        
        <!-- FAB Central -->
        <div class="fab-container">
          <button class="fab-button {showActionsModal ? 'active' : ''}" on:click={toggleActionsModal}>
            <Icon name="plus" size="28px" color="#FFFFFF" />
          </button>
        </div>
        
        <!-- Items derecha -->
        <button 
          class="nav-item {activeNavItem === 'historial' ? 'active' : ''}"
          on:click={() => handleNavSelect('historial')}
        >
          <Icon 
            name="clock" 
            size="20px" 
            color={activeNavItem === 'historial' ? 'var(--color-brand-primary)' : 'var(--color-neutral-400)'} 
          />
          <span class="nav-label">Historial</span>
        </button>
        
        <button 
          class="nav-item {activeNavItem === 'bitacora' ? 'active' : ''}"
          on:click={() => handleNavSelect('bitacora')}
        >
          <Icon 
            name="clipboard" 
            size="20px" 
            color={activeNavItem === 'bitacora' ? 'var(--color-brand-primary)' : 'var(--color-neutral-400)'} 
          />
          <span class="nav-label">Bitácora</span>
        </button>
      </nav>
    {/if}

    <!-- Modal de Acciones Rápidas -->
    {#if showActionsModal}
      <div class="actions-modal-container">
        <button class="actions-modal-backdrop" on:click={closeActionsModal} aria-label="Cerrar modal"></button>
        <div class="actions-modal" role="dialog" aria-modal="true" aria-label="Acciones rápidas">
          <div class="modal-actions">
            <button class="action-button" on:click={handleRegistroManual}>
              <Icon name="user-plus" size="24px" color="#5c6bc0" />
              <span class="action-text">Registro manual</span>
            </button>
            
            <button class="action-button" on:click={handleEscanearQR}>
              <Icon name="qr-code" size="24px" color="#00af90" />
              <span class="action-text">Escanear QR</span>
            </button>
            
            <button class="action-button" on:click={handleRegistrarPedido}>
              <Icon name="package" size="24px" color="#ff7043" />
              <span class="action-text">Registrar pedido</span>
            </button>
            
            <button class="action-button" on:click={handleRegistrarTaxi}>
              <Icon name="car" size="24px" color="#ffca28" />
              <span class="action-text">Registrar taxi</span>
            </button>
            
            <button class="action-button" on:click={handleRegistrarProveedor}>
              <Icon name="truck" size="24px" color="#26c6da" />
              <span class="action-text">Registrar proveedor</span>
            </button>
          </div>
        </div>
      </div>
    {/if}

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

  /* Fixed Section */
  .fixed-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 12px;
    flex-shrink: 0;
  }

  /* Tabs - Figma Design */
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

  /* Search Bar - Figma Design */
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

  /* Sections */
  .section {
    margin-bottom: 16px;
  }

  .section-title {
    font-size: 15px;
    font-weight: 500;
    color: var(--color-neutral-100);
    margin-bottom: 12px;
  }

  .cards-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  /* Visit Card - Figma Design */
  .visit-card {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px;
    background-color: #1e2126;
    border: 1px solid #252930;
    border-radius: 16px;
    width: 100%;
    text-align: left;
    transition: background-color 0.2s ease;
  }

  .visit-card:active {
    background-color: #252930;
  }

  .card-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .unit-badge {
    display: inline-flex;
    align-items: center;
    padding: 4px 8px;
    background-color: #282d35;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    color: var(--color-neutral-100);
    width: fit-content;
  }

  .visitor-name {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-neutral-100);
    margin: 0;
  }

  .resident-info {
    font-size: 13px;
    font-weight: 400;
    color: #515762;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Status Badges - Figma Design */
  .status-badge {
    padding: 4px 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 450;
    flex-shrink: 0;
  }

  .status-badge.badge-approved {
    background: rgba(0, 175, 144, 0.2);
    color: #34a853;
  }

  .status-badge.badge-waiting {
    background: #2d241d;
    color: #b26f34;
  }

  .status-badge.badge-rejected {
    background: #2d1d1d;
    color: #b93a3a;
  }

  .status-badge.badge-inside {
    background: rgba(75, 150, 215, 0.2);
    color: #4b96d7;
  }

  /* Empty State */
  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 48px 24px;
  }

  /* Bottom Navigation */
  .bottom-nav {
    display: flex;
    align-items: center;
    justify-content: space-around;
    background-color: var(--color-bg);
    border-top: 1px solid #1e2126;
    padding: 12px 8px;
    padding-bottom: calc(12px + var(--safe-area-bottom));
    flex-shrink: 0;
  }

  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 8px;
    min-width: 72px;
    color: var(--color-neutral-400);
    transition: color 0.2s ease;
  }

  .nav-item.active {
    color: var(--color-brand-primary);
  }

  .nav-label {
    font-size: 12px;
    font-weight: 400;
  }

  .nav-item.active .nav-label {
    color: var(--color-brand-primary);
  }

  /* FAB Button */
  .fab-container {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 72px;
  }

  .fab-button {
    position: absolute;
    bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--color-brand-primary) 0%, #00a67d 100%);
    box-shadow: 0 4px 20px rgba(0, 175, 144, 0.4);
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
    z-index: 1001;
  }

  .fab-button:active {
    transform: scale(0.95);
    box-shadow: 0 2px 12px rgba(0, 175, 144, 0.3);
  }

  .fab-button.active {
    transform: rotate(45deg);
    background: linear-gradient(135deg, #ff5252 0%, #d32f2f 100%);
    box-shadow: 0 4px 20px rgba(255, 82, 82, 0.4);
  }

  /* Actions Modal Container */
  .actions-modal-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .actions-modal-backdrop {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: none;
    padding: 0;
    cursor: default;
    animation: fadeInBackdrop 0.15s ease forwards;
  }

  @keyframes fadeInBackdrop {
    from {
      opacity: 0;
      backdrop-filter: blur(0px);
      -webkit-backdrop-filter: blur(0px);
    }
    to {
      opacity: 1;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
  }

  .actions-modal {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    padding: 24px;
    z-index: 1;
    animation: scaleIn 0.2s ease 0.1s forwards;
    opacity: 0;
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .modal-actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .action-button {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    background-color: rgba(40, 45, 53, 0.95);
    border-radius: 999px;
    transition: background-color 0.2s ease, transform 0.15s ease;
  }

  .action-button:active {
    background-color: rgba(51, 56, 66, 0.95);
    transform: scale(0.96);
  }

  .action-text {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-neutral-100);
    text-align: left;
  }
</style>
