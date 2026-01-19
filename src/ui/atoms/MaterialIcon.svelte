<script>
  // MaterialIcon - Iconos de Google Material Symbols Rounded
  // Usa nombres de iconos de: https://fonts.google.com/icons?icon.style=Rounded
  
  export let name = 'home';
  export let size = '24px';
  export let color = 'currentColor';
  export let fill = false;
  export let weight = 400;
  export let className = '';
</script>

<span 
  class="material-symbols-rounded {className}"
  style="
    font-size: {size};
    color: {color};
    font-variation-settings: 'FILL' {fill ? 1 : 0}, 'wght' {weight}, 'GRAD' 0, 'opsz' 24;
  "
>
  {name}
</span>

<style>
  .material-symbols-rounded {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    user-select: none;
    -webkit-user-select: none;
  }
</style>
