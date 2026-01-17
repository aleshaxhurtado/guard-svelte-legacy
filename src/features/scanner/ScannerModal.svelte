<script>
  // Atoms
  import { Icon, Text } from '@atoms';

  // Props
  export let show = false;
  export let onClose = () => {};
  export let onScanSuccess = () => {};
  export let onGallery = () => {};
  export let onManualCode = () => {};

  // Estado del flash
  let flashEnabled = false;

  function toggleFlash() {
    flashEnabled = !flashEnabled;
    console.log('Flash:', flashEnabled ? 'ON' : 'OFF');
  }

  function handleGallery() {
    console.log('Abrir galería');
    onGallery();
  }

  function handleManualCode() {
    console.log('Ingresar código manual');
    onManualCode();
  }
</script>

{#if show}
  <div class="scanner-modal">
    <!-- Fondo con opacidad -->
    <div class="scanner-backdrop"></div>
    
    <!-- Header -->
    <header class="scanner-header">
      <Text size="20px" weight="600" color="var(--color-neutral-100)">
        Escanear QR
      </Text>
      <button class="close-button" on:click={onClose}>
        <Icon name="x" size="24px" color="var(--color-neutral-100)" />
      </button>
    </header>

    <!-- Área de escaneo -->
    <div class="scanner-area">
      <div class="scanner-frame">
        <!-- Esquinas decorativas -->
        <div class="corner top-left"></div>
        <div class="corner top-right"></div>
        <div class="corner bottom-left"></div>
        <div class="corner bottom-right"></div>
        
        <!-- Línea de escaneo animada -->
        <div class="scan-line"></div>
      </div>
      
      <Text size="14px" color="var(--color-neutral-400)" align="center">
        Coloca el código QR dentro del recuadro
      </Text>
    </div>

    <!-- Acciones inferiores -->
    <div class="scanner-actions">
      <button class="action-btn" on:click={handleGallery}>
        <div class="action-icon">
          <Icon name="image" size="24px" color="var(--color-neutral-100)" />
        </div>
        <span class="action-label">Galería</span>
      </button>

      <button class="action-btn" on:click={toggleFlash}>
        <div class="action-icon {flashEnabled ? 'active' : ''}">
          <Icon name="zap" size="24px" color={flashEnabled ? 'var(--color-brand-primary)' : 'var(--color-neutral-100)'} />
        </div>
        <span class="action-label">Flash</span>
      </button>

      <button class="action-btn" on:click={handleManualCode}>
        <div class="action-icon">
          <Icon name="hash" size="24px" color="var(--color-neutral-100)" />
        </div>
        <span class="action-label">Código</span>
      </button>
    </div>
  </div>
{/if}

<style>
  .scanner-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    z-index: 2000;
    animation: fadeIn 0.2s ease forwards;
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .scanner-backdrop {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  /* Header */
  .scanner-header {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    padding-top: calc(16px + var(--safe-area-top));
    z-index: 1;
  }

  .close-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    transition: background-color 0.2s ease;
  }

  .close-button:active {
    background: rgba(255, 255, 255, 0.2);
  }

  /* Área de escaneo */
  .scanner-area {
    position: relative;
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 24px;
    padding: 24px;
    z-index: 1;
  }

  .scanner-frame {
    position: relative;
    width: 280px;
    height: 280px;
    background: transparent;
    border-radius: 24px;
    overflow: hidden;
  }

  /* Esquinas del frame */
  .corner {
    position: absolute;
    width: 40px;
    height: 40px;
    border-color: var(--color-brand-primary);
    border-style: solid;
    border-width: 0;
  }

  .corner.top-left {
    top: 0;
    left: 0;
    border-top-width: 4px;
    border-left-width: 4px;
    border-top-left-radius: 24px;
  }

  .corner.top-right {
    top: 0;
    right: 0;
    border-top-width: 4px;
    border-right-width: 4px;
    border-top-right-radius: 24px;
  }

  .corner.bottom-left {
    bottom: 0;
    left: 0;
    border-bottom-width: 4px;
    border-left-width: 4px;
    border-bottom-left-radius: 24px;
  }

  .corner.bottom-right {
    bottom: 0;
    right: 0;
    border-bottom-width: 4px;
    border-right-width: 4px;
    border-bottom-right-radius: 24px;
  }

  /* Línea de escaneo animada */
  .scan-line {
    position: absolute;
    left: 20px;
    right: 20px;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--color-brand-primary), transparent);
    animation: scanAnimation 2s ease-in-out infinite;
  }

  @keyframes scanAnimation {
    0% {
      top: 20px;
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      top: calc(100% - 20px);
      opacity: 0;
    }
  }

  /* Acciones inferiores */
  .scanner-actions {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 32px;
    padding: 24px;
    padding-bottom: calc(32px + var(--safe-area-bottom));
    z-index: 1;
  }

  .action-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .action-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    transition: all 0.2s ease;
  }

  .action-icon.active {
    background: rgba(0, 175, 144, 0.2);
  }

  .action-btn:active .action-icon {
    transform: scale(0.95);
    background: rgba(255, 255, 255, 0.15);
  }

  .action-label {
    font-size: 12px;
    font-weight: 500;
    color: var(--color-neutral-300);
  }
</style>
