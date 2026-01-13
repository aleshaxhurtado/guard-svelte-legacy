<script>
  // BottomNavBar - Barra de navegación inferior
  // Similar al BottomNavigationBar de Flutter
  
  export let items = []; // Array de { icon, label, id }
  export let activeId = '';
  export let backgroundColor = 'var(--color-surface-1)';
  export let activeColor = 'var(--color-brand-primary)';
  export let inactiveColor = 'var(--color-neutral-400)';
  export let onSelect = null;
  export let className = '';
  
  function handleSelect(item) {
    if (onSelect) {
      onSelect(item);
    }
  }
</script>

<div class="bottom-nav-bar {className}" style="background-color: {backgroundColor};">
  {#each items as item}
    <button 
      class="nav-item"
      class:active={item.id === activeId}
      style="--active-color: {activeColor}; --inactive-color: {inactiveColor};"
      on:click={() => handleSelect(item)}
    >
      <div class="icon-wrapper">
        <slot name="icon" {item}>
          {#if item.icon}
            <span class="icon-placeholder">{item.icon}</span>
          {/if}
        </slot>
      </div>
      {#if item.label}
        <span class="label">{item.label}</span>
      {/if}
    </button>
  {/each}
</div>

<style>
  .bottom-nav-bar {
    display: flex;
    align-items: center;
    justify-content: space-around;
    width: 100%;
    min-height: 56px;
    padding: 8px 0;
    padding-bottom: calc(8px + var(--safe-area-bottom));
    flex-shrink: 0;
  }
  
  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 8px 16px;
    color: var(--inactive-color);
    transition: color 0.2s ease;
    flex: 1;
  }
  
  .nav-item.active {
    color: var(--active-color);
  }
  
  .icon-wrapper {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
  }
  
  .icon-placeholder {
    font-size: 20px;
  }
  
  .label {
    font-size: 12px;
    font-weight: 500;
  }
</style>
