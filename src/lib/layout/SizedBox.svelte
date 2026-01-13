<script>
  // SizedBox - Caja con tamaño fijo (espaciador)
  // Similar al SizedBox de Flutter
  
  export let width = null;
  export let height = null;
  
  let style = '';
  if (width) style += `width: ${width}; `;
  if (height) style += `height: ${height}; `;
  
  // Si no tiene contenido, es un espaciador puro
</script>

<div class="sized-box" {style}>
  <slot />
</div>

<style>
  .sized-box {
    flex-shrink: 0;
  }
</style>
