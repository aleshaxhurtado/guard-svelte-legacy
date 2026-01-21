<script>
  // Layouts
  import { Column, SizedBox, Scrollable } from '@layouts';
  
  // Atoms
  import { Text, MaterialIcon } from '@atoms';
  
  // Services
  import { debugLog } from '@lib/config.js';

  // Props
  export let show = false;
  export let visitorCI = '';
  export let onClose = () => {};
  export let onRegister = (visitor) => {};

  // Estado del formulario
  let ci = visitorCI;
  let firstName = '';
  let middleName = '';
  let lastName = '';
  let motherLastName = '';
  
  // Imágenes del carnet
  let frontImage = null;
  let backImage = null;
  let frontImageUrl = null;
  let backImageUrl = null;
  
  // Estado de UI
  let loading = false;
  let error = null;

  // Actualizar CI cuando cambia la prop
  $: if (visitorCI && !ci) {
    ci = visitorCI;
  }

  // ========================================
  // Handlers
  // ========================================
  
  function handleImageSelect(event, type) {
    const file = event.target.files?.[0];
    if (!file) return;
    
    // Validar que sea imagen
    if (!file.type.startsWith('image/')) {
      error = 'Por favor, selecciona una imagen válida';
      return;
    }
    
    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      error = 'La imagen es demasiado grande (máximo 5MB)';
      return;
    }
    
    // Crear URL temporal para preview
    const reader = new FileReader();
    reader.onload = (e) => {
      if (type === 'front') {
        frontImage = file;
        frontImageUrl = e.target.result;
      } else {
        backImage = file;
        backImageUrl = e.target.result;
      }
      error = null;
    };
    reader.readAsDataURL(file);
  }
  
  function handleRemoveImage(type) {
    if (type === 'front') {
      frontImage = null;
      frontImageUrl = null;
    } else {
      backImage = null;
      backImageUrl = null;
    }
  }
  
  async function handleRegister() {
    // Validaciones
    if (!ci.trim()) {
      error = 'El carnet de identidad es requerido';
      return;
    }
    
    if (!firstName.trim()) {
      error = 'El primer nombre es requerido';
      return;
    }
    
    if (!lastName.trim()) {
      error = 'El apellido paterno es requerido';
      return;
    }
    
    error = null;
    loading = true;
    
    try {
      debugLog('RegisterVisitorModal', 'Registrando visitante...', {
        ci,
        firstName,
        middleName,
        lastName,
        motherLastName
      });
      
      // No creamos el visitante por separado
      // Se creará automáticamente al crear el acceso
      // Solo retornamos los datos para que se usen en createAccess
      debugLog('RegisterVisitorModal', '✅ Datos del visitante recopilados');
      
      // Retornar datos del visitante para usar al crear el acceso
      onRegister({
        id: null, // Se creará al crear el acceso
        ci: ci.trim(),
        name: [firstName.trim(), lastName.trim()].filter(Boolean).join(' '),
        firstName: firstName.trim(),
        middleName: middleName.trim(),
        lastName: lastName.trim(),
        motherLastName: motherLastName.trim(),
        isNew: true // Marcar como nuevo para que se cree en el acceso
      });
      
      onClose();
    } catch (err) {
      debugLog('RegisterVisitorModal', '❌ Error:', err.message);
      error = err.message || 'Error al registrar el visitante';
    } finally {
      loading = false;
    }
  }
  
  function handleClose() {
    // Resetear formulario
    ci = visitorCI || '';
    firstName = '';
    middleName = '';
    lastName = '';
    motherLastName = '';
    frontImage = null;
    backImage = null;
    frontImageUrl = null;
    backImageUrl = null;
    error = null;
    loading = false;
    onClose();
  }
</script>

{#if show}
  <div class="modal-container">
    <button class="modal-backdrop" on:click={handleClose} aria-label="Cerrar modal"></button>
    <div class="modal-content" role="dialog" aria-modal="true">
      
      <!-- Header -->
      <div class="modal-header">
        <div class="header-text">
          <Text size="20px" weight="600" color="var(--color-neutral-100)">
            Persona no encontrada
          </Text>
          <Text size="14px" color="var(--color-neutral-400)">
            Agrega sus datos para registrarla
          </Text>
        </div>
        <button class="close-button" on:click={handleClose}>
          <MaterialIcon name="close" size="24px" color="var(--color-neutral-100)" />
        </button>
      </div>
      
      <!-- Contenido -->
      <Scrollable>
        <Column gap="20px" padding="16px">
          
          <!-- Imágenes del carnet -->
          <div class="images-section">
            <Text size="14px" weight="500" color="var(--color-neutral-100)">
              Carnet de identidad
            </Text>
            <SizedBox height="12px" />
            
            <div class="images-grid">
              <!-- Anverso -->
              <div class="image-upload">
                <input 
                  type="file" 
                  accept="image/*" 
                  id="front-image"
                  on:change={(e) => handleImageSelect(e, 'front')}
                  style="display: none;"
                />
                {#if frontImageUrl}
                  <div class="image-preview">
                    <img src={frontImageUrl} alt="Carnet anverso" />
                    <button class="remove-image" on:click={() => handleRemoveImage('front')}>
                      <MaterialIcon name="close" size="20px" color="var(--color-neutral-100)" />
                    </button>
                  </div>
                {:else}
                  <label for="front-image" class="image-upload-button">
                    <MaterialIcon name="camera_alt" size="32px" color="var(--color-neutral-400)" />
                    <Text size="12px" color="var(--color-neutral-400)">
                      Carnet anverso
                    </Text>
                  </label>
                {/if}
              </div>
              
              <!-- Reverso -->
              <div class="image-upload">
                <input 
                  type="file" 
                  accept="image/*" 
                  id="back-image"
                  on:change={(e) => handleImageSelect(e, 'back')}
                  style="display: none;"
                />
                {#if backImageUrl}
                  <div class="image-preview">
                    <img src={backImageUrl} alt="Carnet reverso" />
                    <button class="remove-image" on:click={() => handleRemoveImage('back')}>
                      <MaterialIcon name="close" size="20px" color="var(--color-neutral-100)" />
                    </button>
                  </div>
                {:else}
                  <label for="back-image" class="image-upload-button">
                    <MaterialIcon name="camera_alt" size="32px" color="var(--color-neutral-400)" />
                    <Text size="12px" color="var(--color-neutral-400)">
                      Carnet reverso
                    </Text>
                  </label>
                {/if}
              </div>
            </div>
          </div>
          
          <!-- Campos de texto -->
          <div class="form-section">
            <input 
              type="text" 
              class="input-field"
              placeholder="Carnet de identidad"
              bind:value={ci}
              disabled={loading}
            />
            
            <input 
              type="text" 
              class="input-field"
              placeholder="Primer nombre"
              bind:value={firstName}
              disabled={loading}
            />
            
            <input 
              type="text" 
              class="input-field"
              placeholder="Segundo nombre (Opc)"
              bind:value={middleName}
              disabled={loading}
            />
            
            <input 
              type="text" 
              class="input-field"
              placeholder="Apellido paterno"
              bind:value={lastName}
              disabled={loading}
            />
            
            <input 
              type="text" 
              class="input-field"
              placeholder="Apellido materno (Opc)"
              bind:value={motherLastName}
              disabled={loading}
            />
          </div>
          
          <!-- Error -->
          {#if error}
            <div class="error-message">
              <MaterialIcon name="error" size="20px" color="#ff5252" />
              <Text size="14px" color="#ff5252">
                {error}
              </Text>
            </div>
          {/if}
          
        </Column>
      </Scrollable>
      
      <!-- Botón de acción -->
      <div class="modal-footer">
        <button 
          class="register-button" 
          on:click={handleRegister}
          disabled={loading || !ci.trim() || !firstName.trim() || !lastName.trim()}
        >
          {#if loading}
            <Text size="16px" weight="600" color="var(--color-neutral-900)">
              Registrando...
            </Text>
          {:else}
            <Text size="16px" weight="600" color="var(--color-neutral-900)">
              Registrar
            </Text>
          {/if}
        </button>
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
    padding: 16px;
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
  }

  .modal-content {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 500px;
    max-height: 90vh;
    background: var(--color-bg);
    border-radius: 16px;
    overflow: hidden;
    z-index: 1;
  }

  .modal-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 20px;
    border-bottom: 1px solid var(--color-neutral-800);
  }

  .header-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .close-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 8px;
    background: transparent;
    transition: background-color 0.15s ease;
  }

  .close-button:hover {
    background-color: var(--color-neutral-800);
  }

  .images-section {
    display: flex;
    flex-direction: column;
  }

  .images-grid {
    display: flex;
    gap: 12px;
  }

  .image-upload {
    flex: 1;
    position: relative;
  }

  .image-upload-button {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 120px;
    padding: 16px;
    background: var(--color-neutral-800);
    border: 2px dashed var(--color-neutral-600);
    border-radius: 12px;
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  .image-upload-button:active {
    border-color: var(--color-brand-primary);
  }

  .image-preview {
    position: relative;
    width: 100%;
    min-height: 120px;
    border-radius: 12px;
    overflow: hidden;
  }

  .image-preview img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .remove-image {
    position: absolute;
    top: 8px;
    right: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    background: rgba(0, 0, 0, 0.6);
    border-radius: 50%;
    border: none;
  }

  .form-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .input-field {
    width: 100%;
    padding: 16px;
    background: var(--color-neutral-800);
    border: 1px solid var(--color-neutral-700);
    border-radius: 12px;
    color: var(--color-neutral-100);
    font-size: 16px;
  }

  .input-field::placeholder {
    color: var(--color-neutral-500);
  }

  .input-field:disabled {
    opacity: 0.5;
  }

  .error-message {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px;
    background: rgba(255, 82, 82, 0.1);
    border-radius: 8px;
  }

  .modal-footer {
    padding: 16px 20px;
    padding-bottom: calc(16px + var(--safe-area-bottom));
    border-top: 1px solid var(--color-neutral-800);
    background: var(--color-bg);
  }

  .register-button {
    width: 100%;
    padding: 18px;
    background: var(--color-brand-primary);
    border-radius: 12px;
    transition: opacity 0.2s ease;
  }

  .register-button:disabled {
    opacity: 0.5;
  }

  .register-button:active:not(:disabled) {
    opacity: 0.8;
  }
</style>
