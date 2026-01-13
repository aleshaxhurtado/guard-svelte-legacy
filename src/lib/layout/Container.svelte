<script>
  // Container - Contenedor con propiedades de estilo
  // Similar al Container de Flutter
  
  export let width = null;
  export let height = null;
  export let padding = null;
  export let margin = null;
  export let color = null;
  export let borderRadius = null;
  export let border = null;
  export let className = '';
  
  // Construir style string
  let style = '';
  
  if (width) style += `width: ${width}; `;
  if (height) style += `height: ${height}; `;
  if (padding) style += `padding: ${padding}; `;
  if (margin) style += `margin: ${margin}; `;
  if (color) style += `background-color: ${color}; `;
  if (borderRadius) style += `border-radius: ${borderRadius}; `;
  if (border) style += `border: ${border}; `;
</script>

<div class="container {className}" {style}>
  <slot />
</div>

<style>
  .container {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
  }
</style>
