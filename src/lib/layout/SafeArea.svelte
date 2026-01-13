<script>
  // SafeArea - Aplica safe area insets
  // Similar al SafeArea de Flutter
  
  export let top = true;
  export let bottom = true;
  export let left = true;
  export let right = true;
  export let className = '';
</script>

<div 
  class="safe-area {className}"
  class:safe-top={top}
  class:safe-bottom={bottom}
  class:safe-left={left}
  class:safe-right={right}
>
  <slot />
</div>

<style>
  .safe-area {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
  }
  
  .safe-top {
    padding-top: var(--safe-area-top);
  }
  
  .safe-bottom {
    padding-bottom: var(--safe-area-bottom);
  }
  
  .safe-left {
    padding-left: var(--safe-area-left);
  }
  
  .safe-right {
    padding-right: var(--safe-area-right);
  }
</style>
