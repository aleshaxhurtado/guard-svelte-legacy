<script>
  // Atoms
  import { MaterialIcon } from '@atoms';

  // Props
  export let activeItem = 'inicio';
  export let fabActive = false;
  export let onNavSelect = () => {};
  export let onFabClick = () => {};

  // Nav items
  const navItems = [
    { id: 'inicio', label: 'Inicio', icon: 'home' },
    { id: 'alertas', label: 'Alertas', icon: 'notifications' },
    { id: 'fab', label: '', icon: '' }, // Placeholder para el FAB
    { id: 'historial', label: 'Historial', icon: 'schedule' },
    { id: 'bitacora', label: 'Bitácora', icon: 'assignment' }
  ];
</script>

<nav class="bottom-nav">
  {#each navItems as item}
    {#if item.id === 'fab'}
      <!-- FAB Central -->
      <div class="fab-container">
        <button class="fab-button {fabActive ? 'active' : ''}" on:click={onFabClick}>
          <MaterialIcon name="add" size="28px" color="#FFFFFF" />
        </button>
        <span class="fab-label">Registrar</span>
      </div>
    {:else}
      <button 
        class="nav-item {activeItem === item.id ? 'active' : ''}"
        on:click={() => onNavSelect(item.id)}
      >
        <MaterialIcon 
          name={item.icon} 
          size="24px" 
          color={activeItem === item.id ? 'var(--color-brand-primary)' : 'var(--color-neutral-400)'} 
        />
        <span class="nav-label">{item.label}</span>
      </button>
    {/if}
  {/each}
</nav>

<style>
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
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    position: relative;
    width: 72px;
    padding-top: 28px;
  }

  .fab-button {
    position: absolute;
    top: -28px;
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

  .fab-label {
    font-size: 12px;
    font-weight: 400;
    color: var(--color-neutral-400);
    margin-top: 4px;
  }
</style>
