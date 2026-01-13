<script>
  // Scaffold - Layout principal de la app (como Flutter)
  // Maneja safe areas automáticamente
  
  export let backgroundColor = 'var(--color-bg)';
  export let useSafeArea = true;
  export let className = '';
</script>

<div 
  class="scaffold {className}" 
  class:safe-area={useSafeArea}
  style="background-color: {backgroundColor};"
>
  <slot />
</div>

<style>
  .scaffold {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    min-height: 100%;
    position: relative;
    overflow: hidden;
  }
  
  .scaffold.safe-area {
    padding-top: var(--safe-area-top);
    padding-bottom: var(--safe-area-bottom);
    padding-left: var(--safe-area-left);
    padding-right: var(--safe-area-right);
  }
</style>
