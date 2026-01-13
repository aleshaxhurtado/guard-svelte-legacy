<script>
  // Scrollable - Contenedor con scroll
  // Similar al SingleChildScrollView de Flutter
  
  export let direction = 'vertical'; // 'vertical', 'horizontal', 'both'
  export let className = '';
  
  let overflowX = direction === 'horizontal' || direction === 'both' ? 'auto' : 'hidden';
  let overflowY = direction === 'vertical' || direction === 'both' ? 'auto' : 'hidden';
</script>

<div 
  class="scrollable {className}" 
  style="overflow-x: {overflowX}; overflow-y: {overflowY};"
>
  <slot />
</div>

<style>
  .scrollable {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    -webkit-overflow-scrolling: touch;
  }
  
  /* Scrollbar personalizado para móvil */
  .scrollable::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }
  
  .scrollable::-webkit-scrollbar-track {
    background: transparent;
  }
  
  .scrollable::-webkit-scrollbar-thumb {
    background: var(--color-neutral-500);
    border-radius: 2px;
  }
</style>
