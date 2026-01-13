<script>
  // Divider - Línea separadora
  // Similar al Divider de Flutter
  
  export let color = 'var(--color-surface-3)';
  export let thickness = '1px';
  export let indent = '0px'; // padding izquierdo
  export let endIndent = '0px'; // padding derecho
  export let vertical = false;
  export let className = '';
</script>

{#if vertical}
  <div 
    class="divider vertical {className}" 
    style="
      width: {thickness};
      background-color: {color};
      margin-top: {indent};
      margin-bottom: {endIndent};
    "
  ></div>
{:else}
  <div 
    class="divider horizontal {className}" 
    style="
      height: {thickness};
      background-color: {color};
      margin-left: {indent};
      margin-right: {endIndent};
    "
  ></div>
{/if}

<style>
  .divider {
    flex-shrink: 0;
  }
  
  .horizontal {
    width: 100%;
  }
  
  .vertical {
    height: 100%;
  }
</style>
