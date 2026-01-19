<script>
  import { onDestroy } from 'svelte';
  import { Html5Qrcode } from 'html5-qrcode';
  
  // Atoms
  import { MaterialIcon, Text } from '@atoms';

  // Props
  export let show = false;
  export let onClose = () => {};
  export let onScanSuccess = (result) => {};

  // Estado
  let scanner = null;
  let isScanning = false;
  let error = null;
  let flashEnabled = false;
  let scannerElementId = 'qr-scanner-region';

  // Iniciar scanner cuando show cambia a true
  $: if (show) {
    startScanner();
  } else {
    stopScanner();
  }

  async function startScanner() {
    // Pequeño delay para asegurar que el DOM esté listo
    await new Promise(resolve => setTimeout(resolve, 100));
    
    try {
      error = null;
      scanner = new Html5Qrcode(scannerElementId);
      
      const config = {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0
      };

      await scanner.start(
        { facingMode: "environment" },
        config,
        handleScanSuccess,
        handleScanError
      );
      
      isScanning = true;
    } catch (err) {
      console.error('Error starting scanner:', err);
      error = getErrorMessage(err);
      isScanning = false;
    }
  }

  async function stopScanner() {
    if (scanner && isScanning) {
      try {
        await scanner.stop();
        scanner.clear();
      } catch (err) {
        console.error('Error stopping scanner:', err);
      }
    }
    scanner = null;
    isScanning = false;
    flashEnabled = false;
  }

  function handleScanSuccess(decodedText, decodedResult) {
    console.log('QR Code detected:', decodedText);
    
    // Vibrar si es posible
    if (navigator.vibrate) {
      navigator.vibrate(100);
    }
    
    // Detener scanner y notificar
    stopScanner();
    onScanSuccess(decodedText);
    onClose();
  }

  function handleScanError(errorMessage) {
    // Los errores de "no QR encontrado" son normales, no los mostramos
  }

  function getErrorMessage(err) {
    if (err.name === 'NotAllowedError') {
      return 'Permiso de cámara denegado. Por favor habilita el acceso a la cámara.';
    }
    if (err.name === 'NotFoundError') {
      return 'No se encontró ninguna cámara en el dispositivo.';
    }
    if (err.name === 'NotReadableError') {
      return 'La cámara está siendo usada por otra aplicación.';
    }
    return 'No se pudo iniciar la cámara. Intenta de nuevo.';
  }

  async function toggleFlash() {
    if (!scanner || !isScanning) return;
    
    try {
      const track = scanner.getRunningTrackCameraCapabilities();
      if (track && track.torchFeature && track.torchFeature().isSupported()) {
        flashEnabled = !flashEnabled;
        await track.torchFeature().apply(flashEnabled);
      } else {
        console.log('Flash no soportado en este dispositivo');
      }
    } catch (err) {
      console.error('Error toggling flash:', err);
    }
  }

  function handleClose() {
    stopScanner();
    onClose();
  }

  onDestroy(() => {
    stopScanner();
  });
</script>

{#if show}
  <div class="scanner-modal">
    <!-- Video de cámara (fondo) -->
    <div class="camera-container">
      <div id={scannerElementId} class="camera-view"></div>
    </div>
    
    <!-- Overlay oscuro con hueco en el centro -->
    <div class="scanner-overlay">
      <div class="overlay-top"></div>
      <div class="overlay-middle">
        <div class="overlay-side"></div>
        <div class="scan-window">
          <!-- Esquinas decorativas -->
          <div class="corner top-left"></div>
          <div class="corner top-right"></div>
          <div class="corner bottom-left"></div>
          <div class="corner bottom-right"></div>
          
          <!-- Línea de escaneo animada -->
          {#if isScanning}
            <div class="scan-line"></div>
          {/if}
        </div>
        <div class="overlay-side"></div>
      </div>
      <div class="overlay-bottom"></div>
    </div>
    
    <!-- Header -->
    <header class="scanner-header">
      <Text size="20px" weight="600" color="var(--color-neutral-100)">
        Escanear QR
      </Text>
      <button class="close-button" on:click={handleClose}>
        <MaterialIcon name="close" size="24px" color="var(--color-neutral-100)" />
      </button>
    </header>

    <!-- Mensaje de estado -->
    <div class="scanner-message">
      {#if error}
        <div class="error-message">
          <MaterialIcon name="error" size="24px" color="#ff5252" />
          <Text size="14px" color="#ff5252" align="center">{error}</Text>
        </div>
      {:else if !isScanning}
        <Text size="14px" color="var(--color-neutral-400)" align="center">
          Iniciando cámara...
        </Text>
      {:else}
        <Text size="14px" color="var(--color-neutral-400)" align="center">
          Coloca el código QR dentro del recuadro
        </Text>
      {/if}
    </div>

    <!-- Acciones inferiores -->
    <div class="scanner-actions">
      <button class="action-btn" on:click={toggleFlash} disabled={!isScanning}>
        <div class="action-icon {flashEnabled ? 'active' : ''}">
          <MaterialIcon 
            name={flashEnabled ? 'flash_on' : 'flash_off'} 
            size="24px" 
            color={flashEnabled ? 'var(--color-brand-primary)' : 'var(--color-neutral-100)'} 
          />
        </div>
        <span class="action-label">Flash</span>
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
    background: #000;
  }

  /* Contenedor de cámara */
  .camera-container {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
  }

  .camera-view {
    width: 100%;
    height: 100%;
  }

  /* Forzar que el video ocupe todo */
  :global(#qr-scanner-region video) {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }

  /* Ocultar elementos UI de html5-qrcode */
  :global(#qr-scanner-region img) {
    display: none !important;
  }

  :global(#qr-scanner-region > div) {
    border: none !important;
  }

  /* Overlay con hueco transparente */
  .scanner-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    pointer-events: none;
  }

  .overlay-top,
  .overlay-bottom {
    flex: 1;
    background: rgba(0, 0, 0, 0.7);
  }

  .overlay-middle {
    display: flex;
    height: 280px;
  }

  .overlay-side {
    flex: 1;
    background: rgba(0, 0, 0, 0.7);
  }

  .scan-window {
    position: relative;
    width: 280px;
    height: 280px;
    flex-shrink: 0;
  }

  /* Esquinas del frame */
  .corner {
    position: absolute;
    width: 40px;
    height: 40px;
    border-color: var(--color-brand-primary);
    border-style: solid;
    border-width: 0;
    z-index: 10;
  }

  .corner.top-left {
    top: 0;
    left: 0;
    border-top-width: 4px;
    border-left-width: 4px;
    border-top-left-radius: 16px;
  }

  .corner.top-right {
    top: 0;
    right: 0;
    border-top-width: 4px;
    border-right-width: 4px;
    border-top-right-radius: 16px;
  }

  .corner.bottom-left {
    bottom: 0;
    left: 0;
    border-bottom-width: 4px;
    border-left-width: 4px;
    border-bottom-left-radius: 16px;
  }

  .corner.bottom-right {
    bottom: 0;
    right: 0;
    border-bottom-width: 4px;
    border-right-width: 4px;
    border-bottom-right-radius: 16px;
  }

  /* Línea de escaneo animada */
  .scan-line {
    position: absolute;
    left: 16px;
    right: 16px;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--color-brand-primary), transparent);
    animation: scanAnimation 2s ease-in-out infinite;
    z-index: 10;
  }

  @keyframes scanAnimation {
    0% {
      top: 16px;
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      top: calc(100% - 16px);
      opacity: 0;
    }
  }

  /* Header */
  .scanner-header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    padding-top: calc(16px + var(--safe-area-top));
    z-index: 20;
    pointer-events: auto;
  }

  .close-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.5);
    transition: background-color 0.2s ease;
  }

  .close-button:active {
    background: rgba(0, 0, 0, 0.7);
  }

  /* Mensaje de estado */
  .scanner-message {
    position: absolute;
    bottom: 160px;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    padding: 0 24px;
    z-index: 20;
  }

  .error-message {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 16px 24px;
    background: rgba(0, 0, 0, 0.7);
    border-radius: 12px;
  }

  /* Acciones inferiores */
  .scanner-actions {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 32px;
    padding: 24px;
    padding-bottom: calc(32px + var(--safe-area-bottom));
    z-index: 20;
    pointer-events: auto;
  }

  .action-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .action-btn:disabled {
    opacity: 0.5;
  }

  .action-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: rgba(0, 0, 0, 0.5);
    transition: all 0.2s ease;
  }

  .action-icon.active {
    background: rgba(0, 175, 144, 0.3);
  }

  .action-btn:active .action-icon {
    transform: scale(0.95);
  }

  .action-label {
    font-size: 12px;
    font-weight: 500;
    color: var(--color-neutral-300);
  }
</style>
