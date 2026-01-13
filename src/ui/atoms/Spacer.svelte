<script>
  // Spacer - Espacio flexible que empuja elementos
  // Similar al Spacer de Flutter
  
  export let flex = 1;
</script>

<div class="spacer" style="flex: {flex};"></div>

<style>
  .spacer {
    min-width: 0;
    min-height: 0;
  }
</style>
