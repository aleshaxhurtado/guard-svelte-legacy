<script>
  // Card - Tarjeta con elevación
  // Similar al Card de Flutter
  
  export let color = 'var(--color-surface-1)';
  export let borderRadius = '12px';
  export let padding = '16px';
  export let elevation = 1; // 0, 1, 2, 3
  export let className = '';
</script>

<div 
  class="card elevation-{elevation} {className}"
  style="
    background-color: {color};
    border-radius: {borderRadius};
    padding: {padding};
  "
>
  <slot />
</div>

<style>
  .card {
    display: flex;
    flex-direction: column;
  }
  
  .elevation-0 {
    box-shadow: none;
  }
  
  .elevation-1 {
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
  }
  
  .elevation-2 {
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.12);
  }
  
  .elevation-3 {
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15), 0 3px 6px rgba(0, 0, 0, 0.1);
  }
</style>
