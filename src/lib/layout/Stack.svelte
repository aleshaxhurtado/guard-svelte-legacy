<script>
  // Stack - Contenedor para posicionamiento absoluto
  // Similar al Stack de Flutter
  
  export let width = '100%';
  export let height = '100%';
  export let className = '';
</script>

<div class="stack {className}" style="width: {width}; height: {height};">
  <slot />
</div>

<style>
  .stack {
    position: relative;
    display: flex;
  }
</style>
