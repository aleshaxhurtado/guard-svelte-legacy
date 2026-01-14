<script>
  // Column - Layout vertical con flexbox
  
  export let gap = '0';
  export let justify = 'flex-start';
  export let align = 'stretch';
  export let wrap = 'nowrap';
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
  
  let style = `gap: ${gap}; justify-content: ${justify}; align-items: ${align}; flex-wrap: ${wrap}; padding: ${pTop} ${pRight} ${pBottom} ${pLeft};`;
</script>

<div class="column {className}" {style}>
  <slot />
</div>

<style>
  .column {
    display: flex;
    flex-direction: column;
  }
</style>
