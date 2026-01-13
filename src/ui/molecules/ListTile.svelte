<script>
  // ListTile - Elemento de lista
  // Similar al ListTile de Flutter
  
  export let title = '';
  export let subtitle = '';
  export let dense = false;
  export let onTap = null;
  export let className = '';
  
  function handleClick(event) {
    if (onTap) {
      onTap(event);
    }
  }
</script>

<div 
  class="list-tile {className}"
  class:dense={dense}
  class:tappable={onTap}
  on:click={handleClick}
  role={onTap ? 'button' : 'listitem'}
  tabindex={onTap ? 0 : undefined}
>
  <div class="leading">
    <slot name="leading" />
  </div>
  
  <div class="content">
    {#if title}
      <span class="title">{title}</span>
    {:else}
      <slot name="title" />
    {/if}
    
    {#if subtitle}
      <span class="subtitle">{subtitle}</span>
    {:else}
      <slot name="subtitle" />
    {/if}
  </div>
  
  <div class="trailing">
    <slot name="trailing" />
  </div>
</div>

<style>
  .list-tile {
    display: flex;
    align-items: center;
    width: 100%;
    padding: 12px 16px;
    gap: 16px;
  }
  
  .list-tile.dense {
    padding: 8px 16px;
  }
  
  .list-tile.tappable {
    cursor: pointer;
    transition: background-color 0.15s ease;
  }
  
  .list-tile.tappable:hover {
    background-color: var(--color-surface-2);
  }
  
  .list-tile.tappable:active {
    background-color: var(--color-surface-3);
  }
  
  .leading {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
  
  .content {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-width: 0;
    gap: 2px;
  }
  
  .title {
    font-size: 16px;
    font-weight: 500;
    color: var(--color-neutral-100);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .subtitle {
    font-size: 14px;
    color: var(--color-neutral-400);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .trailing {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
</style>
