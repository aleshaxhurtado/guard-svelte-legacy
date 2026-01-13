<script>
  // Padding - Wrapper que agrega padding
  // Similar al Padding de Flutter
  
  export let all = null;
  export let horizontal = null;
  export let vertical = null;
  export let top = null;
  export let bottom = null;
  export let left = null;
  export let right = null;
  export let className = '';
  
  // Construir padding
  let paddingTop = top || vertical || all || '0px';
  let paddingBottom = bottom || vertical || all || '0px';
  let paddingLeft = left || horizontal || all || '0px';
  let paddingRight = right || horizontal || all || '0px';
  
  let style = `padding: ${paddingTop} ${paddingRight} ${paddingBottom} ${paddingLeft};`;
</script>

<div class="padding-wrapper {className}" {style}>
  <slot />
</div>

<style>
  .padding-wrapper {
    display: flex;
    flex-direction: column;
    width: 100%;
  }
</style>
