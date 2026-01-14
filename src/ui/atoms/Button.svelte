<script>
  // Button - Botón básico
  // Similar al ElevatedButton de Flutter
  
  export let variant = 'primary'; // 'primary', 'secondary', 'outline', 'ghost'
  export let size = 'medium'; // 'small', 'medium', 'large'
  export let fullWidth = false;
  export let disabled = false;
  export let className = '';
  export let onClick = null;
  
  function handleClick(event) {
    if (!disabled && onClick) {
      onClick(event);
    }
  }
</script>

<button 
  class="button {variant} {size} {className}"
  class:full-width={fullWidth}
  {disabled}
  on:click={handleClick}
>
  <slot />
</button>

<style>
  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 999px;
    font-weight: 500;
    transition: all 0.1s ease;
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  
  /* Sizes */
  .small {
    padding: 8px 16px;
    font-size: 12px;
    min-height: 32px;
  }
  
  .medium {
    padding: 12px 24px;
    font-size: 14px;
    min-height: 44px;
  }
  
  .large {
    padding: 16px 32px;
    font-size: 16px;
    min-height: 52px;
  }
  
  /* Variants */
  .primary {
    background-color: var(--color-brand-primary);
    color: var(--color-neutral-900);
  }
  
  .primary:hover {
    filter: brightness(1.1);
  }
  
  .primary:active {
    filter: brightness(0.95);
    transform: scale(0.98);
  }
  
  .secondary {
    background-color: var(--color-surface-2);
    color: var(--color-neutral-100);
  }
  
  .secondary:hover {
    background-color: var(--color-surface-3);
  }
  
  .secondary:active {
    transform: scale(0.98);
  }
  
  .outline {
    background-color: transparent;
    color: var(--color-brand-primary);
    border: 1px solid var(--color-brand-primary);
  }
  
  .outline:hover {
    background-color: rgba(0, 227, 140, 0.1);
  }
  
  .outline:active {
    transform: scale(0.98);
  }
  
  .ghost {
    background-color: transparent;
    color: var(--color-neutral-100);
  }
  
  .ghost:hover {
    background-color: var(--color-surface-2);
  }
  
  .ghost:active {
    transform: scale(0.98);
  }
  
  /* States */
  .full-width {
    width: 100%;
  }
  
  .button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
</style>
