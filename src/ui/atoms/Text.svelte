<script>
  // Text - Componente de texto con estilos
  // Similar al Text de Flutter
  
  export let size = '14px';
  export let weight = '400';
  export let color = 'var(--color-neutral-100)';
  export let align = 'left';
  export let lineHeight = '1.4';
  export let maxLines = null;
  export let className = '';
  
  let style = `
    font-size: ${size};
    font-weight: ${weight};
    color: ${color};
    text-align: ${align};
    line-height: ${lineHeight};
  `;
  
  if (maxLines) {
    style += `
      display: -webkit-box;
      -webkit-line-clamp: ${maxLines};
      -webkit-box-orient: vertical;
      overflow: hidden;
    `;
  }
</script>

<span class="text {className}" {style}>
  <slot />
</span>

<style>
  .text {
    font-family: inherit;
    word-wrap: break-word;
  }
</style>
