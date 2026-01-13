<script>
  export let width = null;
  export let height = null;
  export let className = '';
  
  let style = '';
  if (width) {
    style += `width: ${width}; `;
  }
  if (height) {
    style += `height: ${height}; `;
  }
</script>

<div class="center {className}" style={style}>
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
