<script>
  // Positioned - Hijo posicionado dentro de un Stack
  // Similar al Positioned de Flutter
  
  export let top = null;
  export let bottom = null;
  export let left = null;
  export let right = null;
  export let width = null;
  export let height = null;
  export let className = '';
  
  let style = 'position: absolute; ';
  if (top !== null) style += `top: ${top}; `;
  if (bottom !== null) style += `bottom: ${bottom}; `;
  if (left !== null) style += `left: ${left}; `;
  if (right !== null) style += `right: ${right}; `;
  if (width) style += `width: ${width}; `;
  if (height) style += `height: ${height}; `;
</script>

<div class="positioned {className}" {style}>
  <slot />
</div>

<style>
  .positioned {
    box-sizing: border-box;
  }
</style>
