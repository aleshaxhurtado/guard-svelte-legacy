<script>
    import { onDestroy } from 'svelte';
    
    // Layouts
    import { Scaffold, Column, Row, SizedBox } from '@layouts';
    
    // Atoms
    import { Text, MaterialIcon } from '@atoms';
    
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
  
    // Tabs
    let activeTab = 'visitas';
    
    // Filtros de búsqueda
    let searchQuery = '';
    let isKeyboardOpen = false;
  
    // Detectar teclado virtual usando visualViewport API
    // Esto detecta cuando el viewport cambia de tamaño (teclado abre/cierra)
    let initialHeight = 0;
    
    function handleViewportResize() {
      if (!window.visualViewport) return;
      
      const currentHeight = window.visualViewport.height;
      // Si la altura actual es significativamente menor que la inicial, el teclado está abierto
      // Usamos 150px como umbral mínimo para detectar el teclado
      isKeyboardOpen = (initialHeight - currentHeight) > 150;
    }
  
    // Inicializar listener de viewport
    if (typeof window !== 'undefined' && window.visualViewport) {
      initialHeight = window.visualViewport.height;
      window.visualViewport.addEventListener('resize', handleViewportResize);
    }
  
    // Limpiar listener al destruir el componente
    onDestroy(() => {
      if (typeof window !== 'undefined' && window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleViewportResize);
      }
    });
  
    // Datos mock de accesos
    // Estados para Visitas: approved (dejar ingresar), pending (esperando aprobación), rejected (rechazado)
    // Estados para Salidas: exit (dejar salir)
    let accessList = [
      {
        id: 1,
        name: 'Roberto Cossio LaMadrid',
        visitTo: 'Marcela Palacios Barrientos',
        avatar: null,
        status: 'approved'
      },
      {
        id: 2,
        name: 'Andrea Justiniano Vaca',
        visitTo: 'Juan Montoya Torrico',
        avatar: null,
        status: 'pending'
      },
      {
        id: 3,
        name: 'Sofia Talavera Ruiz',
        visitTo: 'Andres Quintero Roca',
        avatar: null,
        status: 'rejected'
      },
      {
        id: 4,
        name: 'Carlos Mendoza Perez',
        visitTo: 'Ana García López',
        avatar: null,
        status: 'exit'
      },
      {
        id: 5,
        name: 'María Elena Quispe',
        visitTo: 'Pedro Sanchez Ruiz',
        avatar: null,
        status: 'exit'
      }
    ];
  
    // Tab navigation
    let activeNavItem = 'inicio';
    
    const navItems = [
      { id: 'inicio', label: 'Inicio', icon: 'home' },
      { id: 'alertas', label: 'Alertas', icon: 'notifications' },
      { id: 'historial', label: 'Historial', icon: 'schedule' },
      { id: 'bitacora', label: 'Bitácora', icon: 'assignment' }
    ];
  
    // Panel de acceso rápido
    let showAccessPanel = true;
  
    // Filtrar lista según tab activo
    function getFilteredList() {
      let filtered = [];
      
      if (activeTab === 'visitas') {
        // Visitas: mostrar approved, pending, rejected
        filtered = accessList.filter(item => 
          item.status === 'approved' || 
          item.status === 'pending' || 
          item.status === 'rejected'
        );
      } else if (activeTab === 'salidas') {
        // Salidas: mostrar solo exit
        filtered = accessList.filter(item => item.status === 'exit');
      }
      
      // Filtrar por búsqueda
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(item => 
          item.name.toLowerCase().includes(query) ||
          item.visitTo.toLowerCase().includes(query)
        );
      }
      
      return filtered;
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
  
    function handleAccessItem(item) {
      console.log('Access item clicked:', item);
    }
  
    function handleSinQR() {
      console.log('Sin QR clicked');
    }
  
    function handleLeerQR() {
      console.log('Leer QR clicked');
    }
  
    function handleMenu() {
      console.log('Menu clicked');
    }
  
    function handleNotifications() {
      console.log('Notifications clicked');
    }
  
    function toggleAccessPanel() {
      showAccessPanel = !showAccessPanel;
    }
  
    // Obtener iniciales del nombre
    function getInitials(name) {
      if (!name) return 'G';
      const parts = name.split(' ');
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return name[0].toUpperCase();
    }
  
    // Obtener clase de estado
    function getStatusClass(status) {
      if (status === 'approved') return 'status-approved';
      if (status === 'pending') return 'status-pending';
      if (status === 'rejected') return 'status-rejected';
      if (status === 'exit') return 'status-exit';
      return '';
    }
  
    // Obtener texto de estado
    function getStatusText(status) {
      if (status === 'approved') return 'Dejar ingresar';
      if (status === 'pending') return 'Esperando aprobación';
      if (status === 'rejected') return 'Rechazado';
      if (status === 'exit') return 'Dejar salir';
      return '';
    }
  
    // Contar items por tab
    function getVisitasCount() {
      return accessList.filter(item => 
        item.status === 'approved' || 
        item.status === 'pending' || 
        item.status === 'rejected'
      ).length;
    }
  
    function getSalidasCount() {
      return accessList.filter(item => item.status === 'exit').length;
    }
  </script>
  
  <Scaffold useSafeArea={false}>
    <div class="home-container">
      
      <!-- Header / AppBar -->
      <header class="header">
        <button class="icon-button" on:click={handleMenu}>
          <MaterialIcon name="menu" size="24px" color="var(--color-neutral-100)" />
        </button>
        
        <div class="header-center">
          <Text size="14px" weight="500" color="var(--color-neutral-100)">
            {person?.name || 'Guardia'}
          </Text>
          <Text size="14px" color="var(--color-neutral-400)">
            {currentAssignment?.condo?.name || 'Sin asignar'}
          </Text>
        </div>
        
        <button class="icon-button" on:click={handleNotifications}>
          <MaterialIcon name="notifications" size="24px" color="var(--color-neutral-100)" />
        </button>
      </header>
  
      <!-- Content Area -->
      <div class="content-area">
        
        <!-- Fixed Section: Tabs + Search -->
        <div class="fixed-section">
          <!-- Tabs -->
          <div class="tabs-container">
            <button 
              class="tab {activeTab === 'visitas' ? 'active' : ''}"
              on:click={() => handleTabChange('visitas')}
            >
              Visitas ({getVisitasCount()})
            </button>
            <button 
              class="tab {activeTab === 'salidas' ? 'active' : ''}"
              on:click={() => handleTabChange('salidas')}
            >
              Salidas ({getSalidasCount()})
            </button>
          </div>
  
          <!-- Search Bar -->
          <div class="search-bar">
            <MaterialIcon name="search" size="24px" color="var(--color-neutral-400)" />
            <input 
              type="text" 
              placeholder="Buscar..."
              value={searchQuery}
              on:input={handleSearch}
            />
          </div>
        </div>
  
        <!-- Scrollable List -->
        <div class="scrollable-list">
          <div class="access-list">
            {#each getFilteredList() as item}
              <button class="access-item" on:click={() => handleAccessItem(item)}>
                <div class="access-avatar">
                  {getInitials(item.name)}
                </div>
                <div class="access-info">
                  <Text size="14px" weight="500" color="var(--color-neutral-100)">
                    {item.name}
                  </Text>
                  <Text size="14px" color="var(--color-neutral-400)">
                    Visita a: {item.visitTo}
                  </Text>
                </div>
                <div class="status-badge {getStatusClass(item.status)}">
                  {getStatusText(item.status)}
                </div>
              </button>
            {/each}
            
            {#if getFilteredList().length === 0}
              <div class="empty-state">
                <Text size="14px" color="var(--color-neutral-400)">
                  No hay registros
                </Text>
              </div>
            {/if}
          </div>
        </div>
      </div>
  
      <!-- Access Panel (Permitir ingreso) - Oculto cuando el teclado está abierto -->
      {#if !isKeyboardOpen}
        <div class="access-panel {showAccessPanel ? 'expanded' : 'collapsed'}">
          <button class="panel-toggle" on:click={toggleAccessPanel}>
            <MaterialIcon 
              name="expand_more" 
              size="24px" 
              color="var(--color-neutral-100)" 
            />
          </button>
          
          {#if showAccessPanel}
            <Text size="16px" weight="500" color="var(--color-neutral-100)" align="center">
              Permitir ingreso
            </Text>
            
            <SizedBox height="20px" />
            
            <div class="access-actions">
              <button class="access-action-card" on:click={handleSinQR}>
                <div class="action-icon">
                  <MaterialIcon name="person_add" size="32px" color="var(--color-neutral-100)" />
                </div>
                <Text size="14px" color="var(--color-neutral-100)">Sin QR</Text>
              </button>
              
              <button class="access-action-card" on:click={handleLeerQR}>
                <div class="action-icon">
                  <MaterialIcon name="qr_code_scanner" size="32px" color="var(--color-neutral-100)" />
                </div>
                <Text size="14px" color="var(--color-neutral-100)">Leer QR</Text>
              </button>
            </div>
          {/if}
        </div>
      {/if}
  
      <!-- Bottom Navigation - Oculto cuando el teclado está abierto -->
      {#if !isKeyboardOpen}
        <nav class="bottom-nav">
          {#each navItems as item}
            <button 
              class="nav-item {activeNavItem === item.id ? 'active' : ''}"
              on:click={() => handleNavSelect(item.id)}
            >
              <MaterialIcon 
                name={item.icon} 
                size="20px" 
                color={activeNavItem === item.id ? 'var(--color-brand-primary)' : 'var(--color-neutral-400)'} 
              />
              <span class="nav-label">{item.label}</span>
            </button>
          {/each}
        </nav>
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
      border-bottom: 0.5px solid var(--color-neutral-500);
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
  
    /* Tabs */
    .tabs-container {
      display: flex;
      gap: 8px;
    }
  
    .tab {
      flex: 1;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 400;
      color: var(--color-neutral-400);
      background: rgba(51, 53, 54, 0.2);
      border: 1px solid #494949;
      transition: all 0.2s ease;
    }
  
    .tab.active {
      background: rgba(36, 105, 80, 0.3);
      border-color: #246950;
      color: var(--color-neutral-100);
      font-weight: 500;
    }
  
    /* Search Bar */
    .search-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 48px;
      padding: 0 12px;
      background-color: #414141;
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
      color: var(--color-neutral-400);
    }
  
    /* Scrollable List */
    .scrollable-list {
      flex: 1;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 0 12px 12px;
    }
  
    /* Hide scrollbar but keep functionality */
    .scrollable-list::-webkit-scrollbar {
      width: 0px;
      background: transparent;
    }
  
    /* Access List */
    .access-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
  
    .access-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px;
      background-color: #414141;
      border-radius: 8px;
      width: 100%;
      text-align: left;
      transition: background-color 0.2s ease;
    }
  
    .access-item:active {
      background-color: #4a4a4a;
    }
  
    .access-avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      font-weight: 600;
      color: white;
      flex-shrink: 0;
    }
  
    .access-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      overflow: hidden;
    }
  
    .status-badge {
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 10px;
      font-weight: 400;
      flex-shrink: 0;
    }
  
    .status-badge.status-approved {
      background: rgba(0, 175, 144, 0.2);
      color: #34a853;
    }
  
    .status-badge.status-pending {
      background: rgba(225, 193, 81, 0.2);
      color: #e9b01e;
    }
  
    .status-badge.status-rejected {
      background: rgba(218, 93, 93, 0.2);
      color: #e46055;
    }
  
    .status-badge.status-exit {
      background: rgba(75, 150, 215, 0.2);
      color: #4b96d7;
    }
  
    .empty-state {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 32px;
    }
  
    /* Access Panel */
    .access-panel {
      display: flex;
      flex-direction: column;
      align-items: center;
      background-color: var(--color-bg);
      border-top: 0.5px solid var(--color-neutral-500);
      border-radius: 16px 16px 0 0;
      padding: 16px 36px 36px;
      flex-shrink: 0;
      transition: all 0.3s ease;
    }
  
    .access-panel.collapsed {
      padding: 12px 36px;
    }
  
    .panel-toggle {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 94px;
      height: 30px;
      background: transparent;
      margin-bottom: 8px;
      transition: transform 0.3s ease;
    }
  
    .access-panel.collapsed .panel-toggle {
      transform: rotate(180deg);
      margin-bottom: 0;
    }
  
    .access-actions {
      display: flex;
      gap: 32px;
      justify-content: center;
    }
  
    .access-action-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      width: 127px;
      height: 112px;
      background-color: #333536;
      border-radius: 12px;
      transition: background-color 0.2s ease, transform 0.15s ease;
    }
  
    .access-action-card:active {
      background-color: #404244;
      transform: scale(0.97);
    }
  
    .action-icon {
      width: 50px;
      height: 50px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  
    /* Bottom Navigation */
    .bottom-nav {
      display: flex;
      align-items: center;
      justify-content: space-around;
      background-color: var(--color-bg);
      border-top: 0.5px solid var(--color-neutral-500);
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
  </style>
  