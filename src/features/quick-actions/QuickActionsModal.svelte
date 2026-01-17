<script>
  // Atoms
  import { Icon } from '@atoms';

  // Props
  export let show = false;
  export let onClose = () => {};
  export let onRegistroManual = () => {};
  export let onEscanearQR = () => {};
  export let onRegistrarPedido = () => {};
  export let onRegistrarTaxi = () => {};
  export let onRegistrarProveedor = () => {};

  // Acciones disponibles
  const actions = [
    { id: 'registro', label: 'Registro manual', icon: 'user-plus', color: '#5c6bc0', handler: () => { onRegistroManual(); onClose(); } },
    { id: 'qr', label: 'Escanear QR', icon: 'qr-code', color: '#00af90', handler: () => { onEscanearQR(); onClose(); } },
    { id: 'pedido', label: 'Registrar pedido', icon: 'package', color: '#ff7043', handler: () => { onRegistrarPedido(); onClose(); } },
    { id: 'taxi', label: 'Registrar taxi', icon: 'car', color: '#ffca28', handler: () => { onRegistrarTaxi(); onClose(); } },
    { id: 'proveedor', label: 'Registrar proveedor', icon: 'truck', color: '#26c6da', handler: () => { onRegistrarProveedor(); onClose(); } }
  ];
</script>

{#if show}
  <div class="modal-container">
    <button class="modal-backdrop" on:click={onClose} aria-label="Cerrar modal"></button>
    <div class="modal-content" role="dialog" aria-modal="true" aria-label="Acciones rápidas">
      <div class="actions-list">
        {#each actions as action}
          <button class="action-button" on:click={action.handler}>
            <Icon name={action.icon} size="24px" color={action.color} />
            <span class="action-text">{action.label}</span>
          </button>
        {/each}
      </div>
    </div>
  </div>
{/if}

<style>
  .modal-container {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .modal-backdrop {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: none;
    padding: 0;
    cursor: default;
    animation: fadeInBackdrop 0.15s ease forwards;
  }

  @keyframes fadeInBackdrop {
    from {
      opacity: 0;
      backdrop-filter: blur(0px);
      -webkit-backdrop-filter: blur(0px);
    }
    to {
      opacity: 1;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
  }

  .modal-content {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 24px;
    padding: 24px;
    z-index: 1;
    animation: scaleIn 0.2s ease 0.1s forwards;
    opacity: 0;
  }

  @keyframes scaleIn {
    from {
      opacity: 0;
      transform: scale(0.9);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .actions-list {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .action-button {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px;
    background-color: rgba(40, 45, 53, 0.95);
    border-radius: 999px;
    transition: background-color 0.2s ease, transform 0.15s ease;
  }

  .action-button:active {
    background-color: rgba(51, 56, 66, 0.95);
    transform: scale(0.96);
  }

  .action-text {
    font-size: 14px;
    font-weight: 500;
    color: var(--color-neutral-100);
    text-align: left;
  }
</style>
