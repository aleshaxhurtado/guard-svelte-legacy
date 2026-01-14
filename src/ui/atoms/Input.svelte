<script>
  // Input - Campo de entrada de texto
  // Similar al TextField de Flutter
  
  export let type = 'text'; // 'text', 'email', 'password', 'number', 'tel'
  export let placeholder = '';
  export let value = '';
  export let disabled = false;
  export let error = false;
  export let fullWidth = true;
  export let className = '';
  
  function handleInput(event) {
    value = event.target.value;
  }
</script>

<div class="input-wrapper {className}" class:full-width={fullWidth}>
  <input 
    {type}
    {placeholder}
    {value}
    {disabled}
    class:error
    on:input={handleInput}
    on:focus
    on:blur
    on:keydown
    on:keyup
  />
</div>

<style>
  .input-wrapper {
    display: flex;
  }
  
  .full-width {
    width: 100%;
  }
  
  input {
    width: 100%;
    padding: 14px 16px;
    font-size: 16px;
    font-family: inherit;
    color: var(--color-neutral-100);
    background-color: var(--color-surface-2);
    border: 1px solid var(--color-surface-3);
    border-radius: 8px;
    transition: border-color 0.2s ease;
  }
  
  input::placeholder {
    color: var(--color-neutral-400);
  }
  
  input:focus {
    outline: none;
    border-color: var(--color-brand-primary);
  }
  
  input.error {
    border-color: var(--color-error);
  }
  
  input.error:focus {
    border-color: var(--color-error);
  }
  
  input:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
</style>
