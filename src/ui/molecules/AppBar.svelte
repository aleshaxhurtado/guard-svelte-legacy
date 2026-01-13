<script>
  // AppBar - Barra superior de la app
  // Similar al AppBar de Flutter
  
  export let title = '';
  export let backgroundColor = 'var(--color-surface-1)';
  export let elevation = false;
  export let centerTitle = false;
  export let className = '';
  
  // Slots: leading, title (o prop), actions
</script>

<div 
  class="app-bar {className}"
  class:elevation={elevation}
  style="background-color: {backgroundColor};"
>
  <div class="leading">
    <slot name="leading" />
  </div>
  
  <div class="title-container" class:center={centerTitle}>
    {#if title}
      <span class="title">{title}</span>
    {:else}
      <slot name="title" />
    {/if}
  </div>
  
  <div class="actions">
    <slot name="actions" />
  </div>
</div>

<style>
  .app-bar {
    display: flex;
    align-items: center;
    width: 100%;
    min-height: 56px;
    padding: 8px 16px;
    gap: 16px;
    flex-shrink: 0;
  }
  
  .elevation {
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }
  
  .leading {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
  
  .title-container {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0;
  }
  
  .title-container.center {
    justify-content: center;
  }
  
  .title {
    font-size: 18px;
    font-weight: 600;
    color: var(--color-neutral-100);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }
</style>
