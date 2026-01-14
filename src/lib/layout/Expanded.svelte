<script>
  // Expanded - Expande para llenar espacio disponible
  // Similar al Expanded de Flutter
  
  export let flex = 1;
  export let className = '';
</script>

<div class="expanded {className}" style="flex: {flex};">
  <slot />
</div>

<style>
  .expanded {
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    overflow: hidden;
  }
</style>
