<script>
  // Center - Centra contenido vertical y horizontalmente
  
  export let width = null;
  export let height = null;
  export let className = '';
  
  // Padding options
  export let padding = null;
  export let paddingHorizontal = null;
  export let paddingVertical = null;
  export let paddingTop = null;
  export let paddingBottom = null;
  export let paddingLeft = null;
  export let paddingRight = null;
  
  // Calcular padding
  let pTop = paddingTop || paddingVertical || padding || '0';
  let pBottom = paddingBottom || paddingVertical || padding || '0';
  let pLeft = paddingLeft || paddingHorizontal || padding || '0';
  let pRight = paddingRight || paddingHorizontal || padding || '0';
  
  let style = `padding: ${pTop} ${pRight} ${pBottom} ${pLeft};`;
  if (width) {
    style += ` width: ${width};`;
  }
  if (height) {
    style += ` height: ${height};`;
  }
</script>

<div class="center {className}" {style}>
  <slot />
</div>

<style>
  .center {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    min-height: 100%;
    box-sizing: border-box;
  }
</style>
